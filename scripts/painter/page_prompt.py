"""Turns a page plan and an art style recipe into prompts FLUX.2 klein can follow.

Klein has no negative prompt: the makers say to describe what you want instead
(https://help.bfl.ai/articles/7734566352-does-flux-2-support-negative-prompting). So a plan's
`mustNot` list and a recipe's "Avoid" and "No ..." lines never reach the painter; they are for
checking the picture afterwards. What is left goes in the order the makers advise, most important
first, and style lines are added while they fit.
"""

from __future__ import annotations

import json
import re
from collections.abc import Callable
from dataclasses import dataclass
from pathlib import Path

from painter import TOKEN_LIMIT, Place

STYLES = Path(__file__).resolve().parents[2] / 'data/art-styles/styles.json'
# The recipe lines that change a picture's look most come first.
STYLE_ORDER = ['Art style', 'Texture', 'Line', 'Colours', 'Characters', 'Light', 'Backgrounds']
# A character's own prompt leaves out the lines that could bring other people or things into it.
PLACE_STYLE = ('Art style', 'Texture', 'Line', 'Colours')
NEGATIVE = re.compile(r'^(no|not|never|avoid|without|do not|don\'t)\b', re.IGNORECASE)
NEGATIVE_ASIDE = re.compile(r'\s*\((?:never|not|no)\b[^)]*\)', re.IGNORECASE)
NEGATIVE_TAIL = re.compile(r'(?:,| but)\s+(?:no|never|not)\b[^,;.]*', re.IGNORECASE)


@dataclass(frozen=True)
class PagePrompt:
    page: str
    places: list[Place]
    left_out: list[str]  # style lines that did not fit


def build(plan: dict, recipe: str, count_tokens: Callable[[str], int]) -> PagePrompt:
    scene = [
        plan['scene'],
        *(_who(c) for c in plan.get('cast', [])),
        *(f'{o["what"]}, {o["where"]}' for o in plan.get('objects', [])),
        *(plan[key] for key in ('setting', 'light', 'mood', 'camera', 'wordSpace') if key in plan),
    ]
    base = ' '.join(_sentence(part) for part in scene if part.strip())
    if count_tokens(base) > TOKEN_LIMIT:
        raise ValueError(f'The plan alone is over {TOKEN_LIMIT} tokens: shorten it.')
    style = style_lines(recipe)
    if 'light' in plan:  # a night page must not also ask for the recipe's sunshine
        style = [line for line in style if not line.startswith('Light:')]
    place_style = [line for line in style if line.startswith(PLACE_STYLE)]
    page, left_out = _add_while_it_fits(base, style, count_tokens)
    places = [
        Place(
            box=tuple(c['box']),
            prompt=_add_while_it_fits(_sentence(_who(c)), place_style, count_tokens)[0],
        )
        for c in plan.get('cast', [])
        if 'box' in c
    ]
    return PagePrompt(page=page, places=places, left_out=left_out)


def read_recipe(number: int) -> str:
    """The recipe of an art style, by its number in data/art-styles/styles.json."""
    for style in json.loads(STYLES.read_text()):
        if style['number'] == number and style['prompt']:
            return style['prompt']
    raise ValueError(f'Art style {number} has no recipe in {STYLES}.')


def style_lines(recipe: str) -> list[str]:
    """A recipe's lines about look, positive wording only, most important first."""
    kept = {}
    for raw in recipe.splitlines():
        name, colon, text = raw.strip().partition(':')
        if name.startswith('Art style'):
            name = 'Art style'
        if colon and name in STYLE_ORDER:
            text = positive(text)
            if text:
                kept[name] = f'{name}: {text}'
    return [kept[name] for name in STYLE_ORDER if name in kept]


def positive(text: str) -> str:
    """Drops the parts that say what not to paint."""
    text = NEGATIVE_ASIDE.sub('', text)
    clauses = [clause.strip() for clause in re.split(r'(?<=[.;])\s+', text)]
    kept = [NEGATIVE_TAIL.sub('', clause) for clause in clauses if not NEGATIVE.match(clause)]
    return ' '.join(clause for clause in kept if clause).strip()


def _who(character: dict) -> str:
    parts = [
        character['who'],
        character.get('look'),
        character.get('doing'),
        character.get('where'),
    ]
    return ', '.join(part.rstrip('.') for part in parts if part)


def _sentence(text: str) -> str:
    text = text.strip()
    text = text[0].upper() + text[1:]
    return text if text[-1] in '.!?' else f'{text}.'


def _add_while_it_fits(text: str, lines: list[str], count_tokens) -> tuple[str, list[str]]:
    left_out = []
    for line in lines:
        longer = f'{text} {_sentence(line)}'
        if count_tokens(longer) <= TOKEN_LIMIT:
            text = longer
        else:
            left_out.append(line.partition(':')[0])
    return text, left_out
