"""The astronaut kid and the star of the opening: solid figures to pose, painted like a cartoon.

Needs Blender as a Python module (`pip install bpy`). film.py poses them moment by moment.
A figure is built anew for each pose: its limbs are tubes bent through their joints. One unit is a
hundredth of the 360 x 460 picture box; x is right, z up, and the camera looks along y.
"""

import hashlib
import math

import bpy
import bmesh  # Blender brings it and mathutils, so they come after.
from mathutils import Matrix, Vector

V = Vector


# --- Paint --------------------------------------------------------------------------------------

# Where the light comes from: the upper left, wherever the figure turns.
LIGHT = V((-0.50, -0.45, 0.74)).normalized()


class Nodes:
    """Builds a material that glows in its own paint, so nothing shines or casts a shadow."""

    def __init__(self, name):
        self.material = bpy.data.materials.new(name)
        self.material.use_nodes = True
        self.tree = self.material.node_tree
        self.tree.nodes.remove(self.tree.nodes["Principled BSDF"])

    def add(self, kind, **values):
        """A node, with its inputs set or linked by name or number (as `_0`)."""
        node = self.tree.nodes.new(kind)
        for key, value in values.items():
            put = node.inputs[int(key[1:]) if key[0] == "_" else key]
            if isinstance(value, bpy.types.NodeSocket):
                self.tree.links.new(value, put)
            else:
                put.default_value = value
        return node

    def math(self, kind, a, b):
        node = self.add("ShaderNodeMath", _0=a, _1=b)
        node.operation = kind
        return node.outputs[0]

    def noise(self, size, detail=2.0):
        """Smooth noise from 0 to 1, stretched by `size` along x, y and z, that sticks to its part."""
        place = self.add("ShaderNodeTexCoord").outputs["Object"]
        stretch = self.add("ShaderNodeMapping", Vector=place, Scale=size).outputs[0]
        return self.add("ShaderNodeTexNoise", Vector=stretch, Scale=1, Detail=detail).outputs[0]

    def lit(self):
        """How much a spot faces the light, from 0 to 1."""
        normal = self.add("ShaderNodeNewGeometry").outputs["Normal"]
        dot = self.add("ShaderNodeVectorMath", _0=normal, _1=LIGHT)
        dot.operation = "DOT_PRODUCT"
        return self.math("ADD", self.math("MULTIPLY", dot.outputs["Value"], 0.5), 0.5)

    def colors(self, amount, *stops):
        node = self.add("ShaderNodeValToRGB", _0=amount)
        ramp = node.color_ramp
        while len(ramp.elements) < len(stops):
            ramp.elements.new(0.5)
        for element, (at, color) in zip(ramp.elements, stops):
            element.position, element.color = at, linear(color)
        return node.outputs[0]

    def shows(self, color, strength=1.0):
        glow = self.add("ShaderNodeEmission", Color=color, Strength=strength)
        return self.surface(glow)

    def surface(self, shader):
        self.tree.links.new(shader.outputs[0], self.tree.nodes["Material Output"].inputs["Surface"])
        return self.material


def linear(color):
    return (*[(c / 255) ** 2.2 for c in color], 1)


def flat(name, color):
    """One color all over: the face."""
    return bpy.data.materials.get(name) or Nodes(name).shows(linear(color))


def painted(name, shade, color, bright):
    """A soft wash from `shade` to `bright`, with the brush still showing."""
    known = bpy.data.materials.get(name)
    if known:
        return known
    nodes = Nodes(name)
    brush = nodes.math("MULTIPLY", nodes.math("SUBTRACT", nodes.noise((3, 3, 22), 3), 0.5), 0.35)
    amount = nodes.math("ADD", nodes.lit(), brush)
    return nodes.shows(nodes.colors(amount, (0.22, shade), (0.44, color), (0.90, bright)))


def suit():
    return painted("suit", (186, 176, 234), (240, 237, 253), (255, 255, 255))


def band():
    return painted("band", (148, 132, 216), (190, 178, 240), (222, 214, 252))


def thumb():
    return painted("thumb", (92, 66, 168), (128, 98, 206), (168, 142, 236))


def sole():
    return painted("sole", (64, 46, 128), (84, 62, 156), (110, 86, 190))


def purple():
    return painted("purple", (92, 66, 168), (128, 98, 206), (168, 142, 236))


def gold():
    return painted("gold", (240, 150, 40), (255, 190, 66), (255, 226, 130))


def leather():
    return painted("leather", (122, 66, 40), (164, 94, 54), (204, 132, 84))


def flap():
    return painted("flap", (134, 74, 44), (178, 104, 60), (214, 142, 92))


def visor():
    return painted("visor", (22, 16, 72), (38, 32, 110), (74, 70, 176))


def light():
    return flat("light", (255, 255, 255))


def blush():
    return flat("blush", (240, 138, 196))


def stardust():
    """The brushed, shimmering gold of the word's letters: pale at the top, amber at the bottom, with
    grains that catch the light."""
    known = bpy.data.materials.get("stardust")
    if known:
        return known
    nodes = Nodes("stardust")
    place = nodes.add("ShaderNodeTexCoord").outputs["Object"]
    height = nodes.add("ShaderNodeSeparateXYZ", Vector=place).outputs["Z"]
    height = nodes.math("ADD", nodes.math("MULTIPLY", height, 0.24), 0.10)
    brush = nodes.math("MULTIPLY", nodes.math("SUBTRACT", nodes.noise((8, 8, 30), 3), 0.5), 0.62)
    amount = nodes.math("ADD", nodes.math("ADD", height, brush), nodes.math("MULTIPLY", nodes.lit(), 0.68))
    gold_ = nodes.colors(
        amount, (0.12, (226, 118, 22)), (0.42, (250, 170, 42)), (0.68, (255, 208, 92)), (0.95, (255, 244, 196))
    )
    glints = nodes.colors(nodes.noise((52, 52, 52), 0), (0.66, (0, 0, 0)), (0.76, (255, 255, 255)))
    return nodes.shows(gold_, nodes.math("ADD", nodes.math("MULTIPLY", glints, 0.8), 1.0))


# --- Shapes ------------------------------------------------------------------------------------


def mesh(points, faces, material):
    data = bpy.data.meshes.new("part")
    data.from_pydata([tuple(p) for p in points], [], faces)
    shape = bmesh.new()
    shape.from_mesh(data)
    bmesh.ops.recalc_face_normals(shape, faces=shape.faces)
    shape.to_mesh(data)
    shape.free()
    data.polygons.foreach_set("use_smooth", [True] * len(data.polygons))
    data.materials.append(material)

    thing = bpy.data.objects.new("part", data)
    bpy.context.collection.objects.link(thing)
    return thing


def grid(point, around, along, material, caps=True, hole=None):
    """A closed surface from `point(u, v)`, u around and v from end to end, both 0 to 1. `hole(at)`
    says where it's open."""
    points = [point(i / around, j / along) for j in range(along + 1) for i in range(around)]
    faces = [
        (j * around + i, j * around + (i + 1) % around, (j + 1) * around + (i + 1) % around, (j + 1) * around + i)
        for j in range(along)
        for i in range(around)
    ]
    if caps:
        faces += [tuple(reversed(range(around))), tuple(range(along * around, (along + 1) * around))]
    if hole:
        faces = [face for face in faces if not all(hole(points[n]) for n in face)]
    return mesh(points, faces, material)


def ball(middle, size, material, turn=None, square=1.0, hole=None, fine=1):
    """An ellipsoid; `square` under 1 makes it a pillow."""
    size = V((size,) * 3 if isinstance(size, (int, float)) else size)
    turn = turn or Matrix()

    def point(u, v):
        a, b = u * math.tau, (0.001 + v * 0.998) * math.pi
        at = [math.sin(b) * math.cos(a), math.sin(b) * math.sin(a), -math.cos(b)]
        at = V([math.copysign(abs(part) ** square, part) for part in at])
        return V(middle) + turn.to_3x3() @ V((at.x * size.x, at.y * size.y, at.z * size.z))

    return grid(point, 48 * fine, 32 * fine, material, hole=hole)


def bend(points, count):
    """A smooth line through `points`."""
    points = [V(p) for p in points]
    out = []
    for i in range(count + 1):
        t = i / count * (len(points) - 1)
        n = min(int(t), len(points) - 2)
        s = t - n
        a, b, c, d = points[max(n - 1, 0)], points[n], points[n + 1], points[min(n + 2, len(points) - 1)]
        out.append(b + 0.5 * s * (c - a + s * (2 * a - 5 * b + 4 * c - d + s * (3 * (b - c) + d - a))))
    return out


def tube(points, width, material, count=36, flat=1.0, up=V((0, 1, 0)), closed=False):
    """A round tube through `points`, `width(v)` thick, with round ends."""
    line = bend(points, count)
    wide = width if callable(width) else (lambda v: width)
    frames = []
    side = None
    for i, at in enumerate(line):
        ahead = (line[min(i + 1, count)] - line[max(i - 1, 0)]).normalized()
        side = (side or up).copy()
        side = side - ahead * side.dot(ahead)
        if side.length < 1e-4:
            side = ahead.orthogonal()
        side.normalize()
        frames.append((at, ahead, side, ahead.cross(side)))
    rings = []
    ends = 0 if closed else 6
    for k in range(ends, 0, -1):
        a = k / ends * math.pi / 2 * 0.98
        at, ahead, one, two = frames[0]
        rings.append((at - ahead * math.sin(a) * wide(0), wide(0) * math.cos(a), one, two))
    rings += [(at, wide(i / count), one, two) for i, (at, _, one, two) in enumerate(frames)]
    for k in range(1, ends + 1):
        a = k / ends * math.pi / 2 * 0.98
        at, ahead, one, two = frames[-1]
        rings.append((at + ahead * math.sin(a) * wide(1), wide(1) * math.cos(a), one, two))

    def point(u, v):
        at, r, one, two = rings[round(v * (len(rings) - 1))]
        return at + (one * math.cos(u * math.tau) * flat + two * math.sin(u * math.tau)) * r

    return grid(point, 28, len(rings) - 1, material)


def loop(middle, across, thick, material, turn=None):
    """A ring; `across` is its half width, and half height if it isn't round. It lies flat unless turned."""
    turn = (turn or Matrix()).to_3x3()
    a, b = across if isinstance(across, tuple) else (across, across)

    def point(u, v):
        s, r = v * math.tau, u * math.tau
        out = V((math.cos(s), math.sin(s), 0))
        at = V((math.cos(s) * a, math.sin(s) * b, 0)) + out * math.cos(r) * thick + V((0, 0, math.sin(r) * thick))
        return V(middle) + turn @ at

    return grid(point, 16, 72, material, caps=False)


def star_reach(a, size):
    """How far a star goes at angle `a`: rounded points and soft valleys."""
    wave = (0.5 + 0.5 * math.cos(5 * (a - math.pi / 2))) ** 1.25
    return size * (0.64 + 0.36 * wave)


def on_star(x, z, size, thick):
    """The point on the front of a star at `x`, `z` from its middle."""
    out = min(math.hypot(x, z) / star_reach(math.atan2(z, x), size), 1) ** (1 / 0.62)
    return V((x, -thick * math.sqrt(1 - out * out), z))


def plump_star(middle, size, thick, material, turn=None):
    """A star blown up like a balloon, facing the camera."""
    turn = (turn or Matrix()).to_3x3()

    def point(u, v):
        a, b = u * math.tau, (0.001 + v * 0.998) * math.pi
        r = star_reach(a, size) * math.sin(b) ** 0.62
        deep = -math.cos(b) * thick
        return V(middle) + turn @ V((r * math.cos(a), deep, r * math.sin(a)))

    return grid(point, 160, 56, material)


def on_ellipsoid(x, z, middle, size, out=1.0):
    """The point of an ellipsoid's front at `x`, `z` from its middle."""
    left = max(0.0, 1 - (x / size[0]) ** 2 - (z / size[2]) ** 2)
    return V((middle[0] + x * out, middle[1] - size[1] * math.sqrt(left) * out, middle[2] + z * out))


# --- The figures -------------------------------------------------------------------------------


def elbow(start, end, long, side):
    """Where a joint goes between `start` and `end` for a limb `long` in all, bending to `side`."""
    middle, apart = (start + end) / 2, (end - start)
    high = math.sqrt(max((long / 2) ** 2 - (apart.length / 2) ** 2, 0))
    way = V(side) - apart.normalized() * V(side).dot(apart.normalized())
    return middle + way.normalized() * high


def move(things, matrix):
    for thing in things:
        thing.matrix_world = matrix @ thing.matrix_world


def built(make, part=None):
    """What `make` adds to the scene. Each paint on a `part` gets a line around it (see `trace`)."""
    before = set(bpy.data.objects)
    make()
    things = [thing for thing in bpy.data.objects if thing not in before]
    if part:
        for thing in things:
            name = thing.data.materials[0].name
            name = "visor" if name in ("light", "blush", "shine", "tongue") else name
            code = hashlib.md5(f"{part} {name}".encode()).digest()
            thing.color = (*[(1 + byte % 5) / 5 for byte in code[:3]], 1)
    return things


VISOR = (0.72, 0.60)


def in_visor(at, more=1.0):
    return at[1] < 0 and (at[0] / VISOR[0]) ** 2 + ((at[2] + 0.07) / VISOR[1]) ** 2 < more


def on_face(at):
    """Puts flat shapes (x, z) on a front, where `at(x, z)` is on it: a dot, a filled shape, a line."""

    def put(x, z, more=0.0):
        return at(x, z) + V((0, -more, 0))

    def fill(edge, material):
        heart = (sum(x for x, _ in edge) / len(edge), sum(z for _, z in edge) / len(edge))
        count, rings = len(edge), 8
        points = [put(*heart, 0.004)]
        for k in range(1, rings + 1):
            points += [put(heart[0] + (x - heart[0]) * k / rings, heart[1] + (z - heart[1]) * k / rings, 0.004) for x, z in edge]
        faces = [(0, 1 + i, 1 + (i + 1) % count) for i in range(count)]
        faces += [
            (1 + (k - 1) * count + i, 1 + k * count + i, 1 + k * count + (i + 1) % count, 1 + (k - 1) * count + (i + 1) % count)
            for k in range(1, rings)
            for i in range(count)
        ]
        mesh(points, faces, material)

    def draw(line, width, material):
        tube([put(x, z, 0.004) for x, z in line], width, material, count=max(24, len(line) * 2), flat=0.8)

    return put, fill, draw


def oval(x, z, wide, high):
    return [(x + math.cos(a / 40 * math.tau) * wide, z + math.sin(a / 40 * math.tau) * high) for a in range(40)]


def grin(wide, deep, top):
    """The edge of an open, laughing mouth."""
    below = [(math.cos(i / 24 * math.pi) * wide, top - math.sin(i / 24 * math.pi) ** 0.8 * deep) for i in range(25)]
    above = [(-wide + 2 * wide * i / 8, top - 0.015 * math.sin(i / 8 * math.pi)) for i in range(1, 8)]
    return below + above


def arch(x, z, wide, high):
    return [(x + (i / 8 * 2 - 1) * wide, z + math.sin(i / 8 * math.pi) * high) for i in range(9)]


def helmet(face, blink=0.0):
    """The head around (0, 0, 0). `face` goes from 0, a smile, to 1, a laugh."""
    size = (1.0, 0.97, 0.98)
    ball((0, 0, 0), size, suit(), hole=in_visor, fine=3)
    edge = [on_ellipsoid(x, z, (0, 0, 0), size, 0.99) for x, z in oval(0, -0.07, *VISOR)]
    tube(edge + edge[:3], 0.045, visor(), count=130, closed=True)
    for side in (-1, 1):
        ball((side * 1.0, 0.02, -0.06), (0.15, 0.18, 0.18), gold())
    inner = [side * 0.97 for side in size]
    ball((0, 0, 0), inner, visor(), fine=2)
    put, fill, draw = on_face(lambda x, z: on_ellipsoid(x, z - 0.07, (0, 0, 0), inner))
    for side in (-1, 1):
        x = side * 0.28
        if blink > 0.5:
            draw(arch(x, 0.07, 0.10, -0.04), 0.03, light())
        elif face < 0.5:
            fill(oval(x, 0.10, 0.095, 0.145), light())
        else:
            draw(arch(x, 0.05, 0.13, 0.12), 0.036, light())
        fill(oval(side * 0.47, -0.13, 0.085, 0.05), blush())
    # The sky in the glass: a long shine, a short one, and two far stars.
    shine = flat("shine", (166, 170, 232))
    draw([(-0.60 + 0.02 * k, 0.10 + 0.30 * math.sin(k / 16 * math.pi / 2)) for k in range(17)], lambda v: 0.010 + 0.028 * math.sin(v * math.pi), shine)
    fill(oval(-0.17, 0.43, 0.045, 0.024), shine)
    for x, z, wide in ((0.50, 0.27, 0.035), (0.40, 0.37, 0.018)):
        points = [(x + math.cos(k * math.pi / 4) * wide * (1 if k % 2 == 0 else 0.3), z + math.sin(k * math.pi / 4) * wide * (1.3 if k % 2 == 0 else 0.3)) for k in range(8)]
        fill(points, shine)
    if face < 0.5:
        draw(arch(0, -0.15, 0.15, -0.10), 0.032, light())
    else:
        lips = grin(0.19, 0.25, -0.10)
        fill(lips, flat("tongue", (255, 128, 172)))
        draw(lips + lips[:2], 0.028, light())


REST = dict(
    hands=((-1.36, -0.12, 2.12), (1.36, -0.12, 2.12)),
    feet=((-0.37, -0.02, 0.86), (0.37, -0.02, 0.86)),
    toes=((-10, 0), (10, 0)),
)


def kid(
    hands=REST["hands"],
    feet=REST["feet"],
    toes=REST["toes"],
    yaw=0.0,
    lean=0.0,
    roll=0.0,
    nod=0.0,
    look=0.0,
    tilt=0.0,
    lift=0.0,
    squash=1.0,
    face=0.0,
    blink=0.0,
    at=(0, 0, 0),
):
    """The astronaut kid. Hands and ankles are places before `yaw` turns the whole figure (degrees,
    to the viewer's right); `toes` are (yaw, pitch) of each boot; `lean` tips it forward, `roll`
    sideways; `nod`, `look` and `tilt` turn the head."""
    d = math.radians

    def upper():
        # The body: an egg down to its belt, where the trousers begin.
        def point(u, v):
            a = u * math.tau
            b = (0.002 + v * 0.996) * math.pi
            r = math.sin(b) ** 0.72
            z = -math.cos(b)
            wide = 0.70 - 0.07 * z
            return V((math.cos(a) * r * wide, math.sin(a) * r * 0.55, 2.09 + z * 0.65))

        grid(point, 56, 40, suit())
        loop((0, 0, 1.55), (0.60, 0.46), 0.085, band())
        loop((0, 0, 2.56), (0.50, 0.42), 0.13, band())
        plump_star((0, -0.565, 1.98), 0.21, 0.07, gold())
        # The backpack and its straps.
        ball((0, 0.70, 2.02), (0.52, 0.30, 0.56), leather(), square=0.6)
        ball((0, 0.98, 1.80), (0.34, 0.10, 0.19), flap(), square=0.6)
        ball((0, 0.76, 2.34), (0.545, 0.30, 0.26), flap(), square=0.6)
        ball((0, 1.07, 2.17), (0.09, 0.05, 0.09), gold())
        for side in (-1, 1):
            strap = [(0.34, 0.50, 2.42), (0.38, 0.05, 2.60), (0.39, -0.36, 2.40), (0.42, -0.52, 2.0), (0.47, -0.36, 1.62), (0.50, 0.15, 1.52)]
            tube([(side * x, y, z) for x, y, z in strap], 0.075, leather(), flat=0.6)

    def top():
        helmet(face, blink)

    body = built(upper, "body")
    head = built(top, "head")
    turn = Matrix.Rotation(d(-look), 4, "Z") @ Matrix.Rotation(d(nod), 4, "X") @ Matrix.Rotation(d(tilt), 4, "Y")
    move(head, Matrix.Translation((0, -0.03, 3.42)) @ turn)
    hips = V((0, 0, 1.45))
    lean_turn = Matrix.Translation(hips) @ Matrix.Rotation(d(lean), 4, "X") @ Matrix.Rotation(d(roll), 4, "Y") @ Matrix.Translation(-hips)
    move(body + head, lean_turn)

    def shoe():
        # The ankle is at (0, 0, 0) and the sole 0.28 below.
        ball((0, -0.15, -0.20), (0.30, 0.42, 0.095), sole())
        tube([(0, 0, 0.10), (0, -0.01, -0.06)], 0.235, purple())
        ball((0, -0.16, -0.08), (0.28, 0.40, 0.20), purple())

    def arm(n, side):
        shoulder = lean_turn @ V((side * 0.50, 0, 2.30))
        hand = V(hands[n])
        joint = elbow(shoulder, hand, 1.16, (side * 0.5, 0.35, -1.0))
        wrist = hand + (joint - hand).normalized() * 0.20
        tube(
            [shoulder, shoulder.lerp(joint, 0.85) + (joint - shoulder) * 0.05, wrist],
            lambda v: 0.235 - 0.035 * v,
            suit(),
            count=48,
        )
        way = (hand - joint).normalized()
        face_way = way.to_track_quat("Z", "Y").to_matrix().to_4x4()
        loop(wrist, 0.17, 0.075, band(), face_way)
        # A mitten, and a thumb on the side of the head.
        ball(hand + way * 0.07, (0.20, 0.225, 0.26), purple(), face_way)
        inner = V((-side * 0.5, -0.35, 1.0))
        inner = (inner - way * inner.dot(way)).normalized()
        tube([hand + inner * 0.10 - way * 0.02, hand + inner * 0.24 + way * 0.08], 0.085, thumb())

    def leg(n, side):
        hip = lean_turn @ V((side * 0.29, 0, 1.35))
        ankle = V(feet[n])
        knee = elbow(hip, ankle, 0.60, (side * 0.15, -1, 0.1))
        tube(
            [hip, knee, ankle + (knee - ankle).normalized() * 0.16],
            lambda v: 0.285 - 0.03 * v,
            suit(),
            count=48,
        )
        up = (knee - ankle).normalized()
        loop(ankle + up * 0.13, 0.215, 0.085, band(), up.to_track_quat("Z", "Y").to_matrix().to_4x4())
        boot = built(shoe)
        aim, pitch = toes[n]
        move(boot, Matrix.Translation(ankle) @ Matrix.Rotation(d(aim), 4, "Z") @ Matrix.Rotation(d(pitch), 4, "X"))

    limb = [
        thing
        for n, side in enumerate((-1, 1))
        for make, name in ((arm, "arm"), (leg, "leg"))
        for thing in built(lambda: make(n, side), f"{name} {n}")
    ]
    whole = body + head + limb
    ground = V((0, 0, 0.6))
    move(
        whole,
        Matrix.Translation(V(at) + V((0, 0, lift)))
        @ Matrix.Rotation(d(yaw), 4, "Z")
        @ Matrix.Translation(ground)
        @ Matrix.Diagonal((1 / math.sqrt(squash), 1 / math.sqrt(squash), squash, 1))
        @ Matrix.Translation(-ground),
    )
    return whole


def star(yaw=0.0, tilt=8.0, nod=0.0, laugh=1.0, blink=0.0, at=(0, 0, 0), size=1.18, stretch=1.0, swirl=0.0, flap=0.0):
    """The star friend around `at`. Its points can bend: `swirl` turns them (degrees), `flap` moves them
    to the back."""
    d = math.radians
    skin = stardust()
    dark = flat("star-eye", (62, 34, 40))
    white = light()
    rosy = flat("star-cheek", (255, 140, 96))
    red = flat("star-mouth", (176, 52, 62))

    def make():
        thick = 0.42
        plump_star((0, 0, 0), size, thick, skin)
        put, fill, draw = on_face(lambda x, z: on_star(x, z, size, thick))
        for side in (-1, 1):
            if blink > 0.5:
                draw(arch(side * 0.25, 0.05, 0.10, 0.08), 0.026, dark)
            else:
                ball(put(side * 0.25, 0.08, -0.02), (0.095, 0.07, 0.135), dark)
                ball(put(side * 0.25 - 0.03, 0.13, 0.11), 0.03, white)
            ball(put(side * 0.44, -0.12, -0.03), (0.11, 0.05, 0.07), rosy)
        lips = grin(0.13, 0.05 + 0.11 * laugh, -0.07)
        fill(lips, red)
        draw(lips + lips[:2], 0.017, dark)

    whole = built(make, "star")
    for thing in whole:
        thing.color = STAR
        for point in thing.data.vertices:
            far = min((point.co.x**2 + point.co.z**2) / size**2, 1)
            point.co = Matrix.Rotation(d(swirl) * far, 3, "Y") @ point.co + V((0, flap * far, 0))
    move(
        whole,
        Matrix.Translation(V(at))
        @ Matrix.Rotation(d(yaw), 4, "Z")
        @ Matrix.Rotation(d(nod), 4, "X")
        @ Matrix.Rotation(d(tilt), 4, "Y")
        @ Matrix.Diagonal((1 / math.sqrt(stretch), 1 / math.sqrt(stretch), stretch, 1)),
    )
    return whole


# --- The studio --------------------------------------------------------------------------------


def studio(samples=24):
    """An empty scene. The figures are painted with their own light, so it has none."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.render.dither_intensity = 0
    scene.cycles.samples = samples
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 0
    scene.cycles.transparent_max_bounces = 64
    scene.render.film_transparent = True
    scene.view_settings.view_transform = "Standard"
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA"
    camera = bpy.data.cameras.new("camera")
    eye = bpy.data.objects.new("camera", camera)
    scene.collection.objects.link(eye)
    scene.camera = eye
    return scene


def shoot(path, middle=(0, 2.3), size=(3.6, 4.6), pixels=480, high=0.5):
    """Paints the box `size` around `middle` (x, z), seen from a little above."""
    scene = bpy.context.scene
    eye, far = scene.camera, 16
    eye.location = (middle[0], -far, middle[1] + high)
    eye.rotation_euler = (math.pi / 2 - math.atan2(high, far), 0, 0)
    eye.data.sensor_fit = "HORIZONTAL"
    eye.data.sensor_width = 36
    eye.data.lens = 36 * math.hypot(far, high) / size[0]
    scene.render.resolution_x = pixels
    scene.render.resolution_y = round(pixels * size[1] / size[0])
    scene.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)


# The star has no line around it: it glows.
STAR = (1, 1, 1, 1)
# How much bigger `trace` is than the picture.
FINER = 3


def trace(path):
    """Takes the last picture again with each part in a color of its own, for its outline."""
    scene, layer = bpy.context.scene, bpy.context.view_layer
    nodes = Nodes("parts")
    layer.material_override = nodes.shows(nodes.add("ShaderNodeObjectInfo").outputs["Color"])
    before = scene.cycles.samples, scene.render.resolution_percentage, scene.cycles.filter_width
    scene.cycles.samples, scene.render.resolution_percentage, scene.cycles.filter_width = 1, FINER * 100, 0.01
    scene.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)
    scene.cycles.samples, scene.render.resolution_percentage, scene.cycles.filter_width = before
    layer.material_override = None
    bpy.data.materials.remove(nodes.material)


def clear():
    """Takes the figures away, and leaves the lights and the camera."""
    for thing in list(bpy.data.objects):
        if thing.type == "MESH":
            data = thing.data
            bpy.data.objects.remove(thing)
            bpy.data.meshes.remove(data)
