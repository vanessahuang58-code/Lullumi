"""Paints with FLUX.2 klein through mflux (https://github.com/filipstrand/mflux, MIT).

It adds two things mflux lacks for klein: a start from a small sketch instead of from noise (the
idea behind "Hires. fix" in Stable Diffusion's tools), and a refusal of prompts klein would cut.
"""

from __future__ import annotations

import math
from itertools import pairwise
from pathlib import Path

import mlx.core as mx
from mflux.models.common.config.model_config import ModelConfig
from mflux.models.common.schedulers.flow_match_euler_discrete_scheduler import (
    FlowMatchEulerDiscreteScheduler,
)
from mflux.models.common.vae.vae_util import VAEUtil
from mflux.models.flux2.latent_creator.flux2_latent_creator import Flux2LatentCreator
from mflux.models.flux2.variants import Flux2KleinEdit
from mflux.models.flux2.variants.edit.flux2_klein_edit_helpers import _Flux2KleinEditHelpers
from mflux.utils.image_util import ImageUtil
from PIL import Image

TOKEN = 16  # one latent token covers 16 x 16 pixels
TOKEN_LIMIT = 512  # klein reads this much of a prompt and silently drops the rest


class Painter:
    def __init__(self, model: Flux2KleinEdit):
        self.model = model

    @classmethod
    def load(cls, **options) -> Painter:
        options.setdefault('model_config', ModelConfig.flux2_klein_4b())
        return cls(Flux2KleinEdit(**options))

    def count_tokens(self, prompt: str) -> int:
        """Counts every token of a prompt, including those past the limit."""
        tokens = self.model.tokenizers['qwen3'].tokenize(prompt=prompt, max_length=8 * TOKEN_LIMIT)
        return int(tokens.attention_mask.sum())

    def paint(
        self,
        prompt: str,
        *,
        seed: int,
        size: tuple[int, int] = (1024, 1024),
        steps: int = 4,
        references: list[Image.Image] | None = None,
        start: Image.Image | None = None,
        strength: float = 1.0,
    ) -> Image.Image:
        """Paints one picture.

        `start` is a picture to begin from: `strength` 1 repaints it completely, lower keeps more.
        """
        if not 0 < strength <= 1:
            raise ValueError('Strength goes from just above 0 to 1.')
        if strength < 1 and start is None:
            raise ValueError('A strength below 1 needs a start picture.')
        width, height = size
        if width % TOKEN or height % TOKEN:
            raise ValueError(f'Width and height must be multiples of {TOKEN}.')
        rows, columns = height // TOKEN, width // TOKEN

        text = self._read(prompt)
        reference = self._references(references)

        noise, ids, _, _ = Flux2LatentCreator.prepare_packed_latents(
            seed=seed, height=height, width=width, batch_size=1
        )
        sigmas = schedule(steps, rows * columns, strength)
        latents = noise
        if start is not None:
            fitted = start if start.size == size else start.resize(size, Image.LANCZOS)
            latents = (1 - sigmas[0]) * self._encode(fitted) + sigmas[0] * noise

        for now, then in pairwise(sigmas):
            direction = self._direction(latents, ids, text, now, reference)
            latents = latents + (then - now) * direction
            latents = latents.astype(noise.dtype)
            mx.eval(latents)

        packed = latents.reshape(1, rows, columns, -1).transpose(0, 3, 1, 2)
        return ImageUtil.to_pil(self.model.vae.decode_packed_latents(packed))

    def _read(self, prompt: str) -> tuple[mx.array, mx.array]:
        count = self.count_tokens(prompt)
        if count > TOKEN_LIMIT:
            raise ValueError(
                f'The prompt is {count} tokens and klein reads {TOKEN_LIMIT}: shorten it.'
            )
        text = _Flux2KleinEditHelpers.encode_text(
            prompt, tokenizer=self.model.tokenizers['qwen3'], text_encoder=self.model.text_encoder
        )
        mx.eval(*text)
        return text

    def _references(self, pictures: list[Image.Image] | None) -> tuple[mx.array, mx.array] | None:
        if not pictures:
            return None
        reference = _Flux2KleinEditHelpers.prepare_reference_image_conditioning(
            vae=self.model.vae, tiling_config=None, image_paths=pictures
        )
        mx.eval(*reference)
        return reference

    def _encode(self, picture: Image.Image) -> mx.array:
        vae = self.model.vae
        encoded = VAEUtil.encode(vae=vae, image=ImageUtil.to_array(picture), tiling_config=None)
        encoded = Flux2LatentCreator.patchify_latents(
            _Flux2KleinEditHelpers.ensure_4d_latents(encoded)
        )
        encoded = _Flux2KleinEditHelpers.bn_normalize_vae_encoded_latents(encoded, vae=vae)
        return Flux2LatentCreator.pack_latents(encoded)

    def _direction(self, latents, ids, text, sigma: float, reference) -> mx.array:
        """Asks the model which way leads from noise to the picture."""
        words, word_ids = text
        seen, seen_ids = latents, ids
        if reference is not None:
            seen = mx.concatenate([latents, reference[0].astype(latents.dtype)], axis=1)
            seen_ids = mx.concatenate([ids, reference[1]], axis=1)
        direction = self.model.transformer(
            hidden_states=seen,
            encoder_hidden_states=words,
            timestep=mx.array(sigma * 1000, dtype=mx.float32),
            img_ids=seen_ids,
            txt_ids=word_ids,
            guidance=None,
        )
        return direction[:, : latents.shape[1]]


def save_whole(picture: Image.Image, path: Path) -> None:
    """Saves under `path` only once the file is complete, so a stop never leaves half a picture."""
    unfinished = path.with_suffix('.part.png')
    picture.save(unfinished)
    unfinished.rename(path)


def schedule(steps: int, tokens: int, strength: float) -> list[float]:
    """Klein's own noise levels, begun at `strength` instead of at pure noise."""
    if strength == 1:
        _, sigmas = FlowMatchEulerDiscreteScheduler.get_timesteps_and_sigmas(tokens, steps)
        return sigmas.tolist()
    # Undo klein's shift on the first level, space the rest evenly, then shift them all again.
    shift = math.exp(FlowMatchEulerDiscreteScheduler._compute_empirical_mu(tokens, steps))
    first = strength / (strength + shift * (1 - strength))
    evenly = [first * (1 - i / steps) for i in range(steps)]
    return [shift * t / (shift * t + 1 - t) for t in evenly] + [0.0]
