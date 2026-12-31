from pathlib import Path
import numpy as np
from model import Model, PI, TAU, mat

# Campus utility bike, dimensions from the existing SUSTech model.
R = 0.335
axle = 1.0675
z = axle / 2
C = np.array([0, 0.294, -0.086])
M = Model(
    mat(
        [
            [0, 0, 0],
            [0, 0.742, 0.43],
            [0, R, -z],
            [0, R, z],
            C,
            [0.146, 0.439, -0.086],
            [-0.146, 0.149, -0.086],
        ]
    )
)
black = 0x242527
rubber = 0x15191B
rim = 0xBED2D1
carbon = 0x373B3E
nickel = 0xDDDCD5
color1 = 0xEC6323
color2 = 0xC34913
emblem = 0xF7E2AC
M.kind = 9


def beam(a, b, r, c=color1, n=8, t=9, cap=False):
    M.rod(a, b, r, c, n=n, cap=cap, tag=t)


def wire(p, r, c=carbon, n=7, k=3, t=9):
    M.line(p, r, c, sub=k, n=n, tag=t)


def oval(o, r, c, n=9, m=6, t=9, hard=1):
    M.ell(o, r, c, n=n, m=m, hard=hard, tag=t)


def guard(side, center):
    start, end = (-1.91, 1.24) if side < 0 else (-1.17, 1.51)
    x = np.arange(5) / 4
    u = np.linspace(start, end, 21)
    pts = []
    for phase in u:
        pts.append(
            [
                (
                    (i - 0.5) * 0.063,
                    R + (0.351 + 0.012 * np.sin(i * PI)) * np.cos(phase),
                    center + (0.351 + 0.012 * np.sin(i * PI)) * np.sin(phase),
                )
                for i in x
            ]
        )
    M.grid(pts, color1, reverse=False)
    for j in [0, -1]:
        M.line(np.array(pts)[:, j], 0.0028, color2, n=4)


for s in [-1, 1]:
    # The rim, reflective stripe, spokes and amber spoke reflector rotate together.
    M.grp = 2 if s == -1 else 3
    o = [0, R, z * s]
    M.ring(o, 0.311, 0.024, rubber, n=52, k=10, tag=10)
    M.ring(o, 0.288, 0.011, rim, n=48, k=6)
    for side in [-1, 1]:
        M.ring([side * 0.021, R, z * s], 0.317, 0.00269, 0xBAB9AE, n=46, k=4)
        beam([side * 0.021, R, z * s], [side * 0.034, R, z * s], 0.031, rim, 12, cap=True)
    beam([-0.071, R, z * s], [0.071, R, z * s], 0.0175, carbon, 10, cap=True)
    beam([-0.036, R, z * s], [0.036, R, z * s], 0.023, rim, 10, cap=True)
    for j in range(26):
        a = j * TAU / 26
        side = 1 if j % 2 else -1
        anchor = np.array([side * 0.026, 0.019 * np.cos(a + 0.287), 0.019 * np.sin(a + 0.287)]) + o
        spoke = np.array([0, 0.281 * np.cos(a), 0.281 * np.sin(a)]) + o
        beam(anchor, spoke, 0.00138, 0x898D8B, 4)
        if j % 13 == 0:
            oval(
                np.array([0, 0.165 * np.cos(a), 0.165 * np.sin(a)]) + o,
                [0.007, 0.038, 0.013],
                0xE59B3D,
                7,
                5,
            )
M.grp = 0
guard(-1, -z)
for s in [-1, 1]:
    beam([s * 0.061, 0.336, -z], [s * 0.025, 0.292, -0.086], 0.014)
    beam([s * 0.058, 0.336, -z], [s * 0.013, 0.731, -0.196], 0.012)
    beam([s * 0.051, 0.37, -z], [s * 0.025, 0.543, -z - 0.247], 0.0042, carbon, 5)
    beam([s * 0.064, 0.35, -z], [s * 0.021, 0.729, -z - 0.075], 0.0078, black, 6)
# Step-through frame, wide seat and basket support.
beam([0, 0.289, -0.086], [0, 0.789, -0.22], 0.02451)
beam([0, 0.722, -0.201], [0, 0.875, -0.235], 0.0167, nickel)
beam([0, 0.765, -0.214], [0, 0.791, -0.221], 0.0282, carbon)
wire(
    [[0, 0.289, -0.089], [0, 0.317, 0.089], [0, 0.459, 0.248], [0, 0.74, 0.433]],
    0.034,
    color1,
    11,
    6,
)
wire(
    [[0, 0.567, -0.149], [0, 0.499, 0.106], [0, 0.528, 0.246], [0, 0.821, 0.406]],
    0.021,
    color1,
    10,
    5,
)
beam([0, 0.694, 0.452], [0, 0.877, 0.38], 0.0297)
beam([0, 0.732, 0.437], [0, 0.815, 0.403], 0.0308, emblem)
for i in [-1, 1]:
    beam([i * 0.044, 0.835, -0.174], [i * 0.061, 0.846, -0.302], 0.005, rim)
    beam([i * 0.061, 0.846, -0.302], [i * 0.05, 0.872, -0.324], 0.006, rim)
oval([0, 0.893, -0.293], [0.089, 0.035, 0.109], black, 15, 8, 10)
oval([0, 0.892, -0.171], [0.048, 0.027, 0.105], black, 13, 7, 10)
oval([0, 0.874, -0.31], [0.085, 0.025, 0.089], carbon, 12, 7, 10)
# Rear rack.
for s in [-1, 1]:
    beam([s * 0.061, 0.752, -0.743], [s * 0.061, 0.752, -0.402], 0.007, black)
    beam([s * 0.055, 0.751, -0.743], [s * 0.031, 0.346, -0.572], 0.005, carbon, 6)
    beam([s * 0.054, 0.741, -0.414], [s * 0.024, 0.756, -0.23], 0.006, carbon, 6)
for j in range(8):
    t = -0.732 + j * 0.046
    beam([-0.064, 0.751, t], [0.064, 0.751, t], 0.0049, 0x575D60, 6)
oval([0, 0.738, -0.746], [0.05, 0.025, 0.018], black, 10, 6, hard=0.32)
oval([0, 0.74, -0.763], [0.039, 0.018, 0.008], 0xD23824, 10, 6, hard=0.32)
beam([-0.068, 0.385, -0.076], [-0.068, 0.374, -z], 0.0048, 0x534938, 5)
beam([-0.068, 0.213, -0.09], [-0.068, 0.296, -z], 0.0048, 0x423C32, 5)
beam([-0.038, 0.345, -z], [-0.064, 0.342, -z], 0.064, carbon, 16, cap=True)
oval([-0.072, 0.341, -z], [0.0075, 0.047, 0.046], rim)
M.rod(
    [-0.075, 0.346, -0.061],
    [-0.075, 0.373, -0.533],
    0.0166,
    color1,
    v=0.033,
    n=8,
    pow=0.42,
    axis=[1, 0, 0],
    cap=True,
)
# Fork pivots independently, including the bell, basket and brake cables.
M.grp = 1
guard(1, z)
for s in [-1, 1]:
    wire(
        [
            [s * 0.024, 0.741, 0.434],
            [s * 0.057, 0.644, 0.469],
            [s * 0.062, 0.438, 0.509],
            [s * 0.061, 0.334, z],
        ],
        0.017,
        color1,
        9,
        4,
    )
    beam([s * 0.061, 0.374, z], [s * 0.024, 0.525, z + 0.254], 0.0036, carbon, 5)
    wire(
        [
            [0, 1.067, 0.508],
            [s * 0.133, 1.069, 0.521],
            [s * 0.176, 1.124, 0.487],
            [s * 0.29, 1.127, 0.436],
        ],
        0.0113,
        nickel,
        9,
        4,
    )

    def handle(q):
        return [s * (0.187 + q * 0.104), 1.126, 0.481 - q * 0.045]

    beam(handle(-0.053), handle(1.072), 0.0189, rubber, 11, 10)
    beam(handle(-0.087), handle(0.034), 0.0217, carbon)
    beam(handle(-0.18), handle(-0.043), 0.019, black)
    beam(handle(1.031), handle(1.096), 0.0202, carbon, 10, cap=True)
    for j in range(7):
        beam(handle(j / 7 + 0.044), handle(j / 7 + 0.067), 0.01943, 0x454949, 8, 10)
    beam(handle(-0.134), [s * 0.183, 1.105, 0.525], 0.009, black)
    wire(
        [
            [s * 0.183, 1.105, 0.525],
            [s * 0.184, 1.085, 0.542],
            [s * 0.257, 1.081, 0.531],
            [s * 0.283, 1.089, 0.518],
        ],
        0.00545,
        nickel,
        6,
    )
    oval([s * 0.283, 1.089, 0.518], [0.0073, 0.0069, 0.0077], nickel, 6, 4)
    wire(
        [
            [s * 0.173, 1.115, 0.5],
            [s * 0.153, 1.134, 0.553],
            [s * 0.069, 1.124, 0.594],
            [-s * 0.045, 0.977, 0.504],
            [-s * 0.058, 0.824, 0.47],
            [-s * 0.032, 0.668, 0.466],
        ],
        0.0035,
        black,
        5,
    )
beam([0, 0.876, 0.38], [0, 1.026, 0.366], 0.02, rim)
beam([0, 1.011, 0.367], [0, 1.069, 0.511], 0.018, carbon)
beam([-0.041, 1.07, 0.509], [0.041, 1.07, 0.509], 0.0247, black, 10, cap=True)
beam([-0.139, 1.096, 0.499], [-0.139, 1.16, 0.499], 0.019, black)
oval([-0.139, 1.162, 0.499], [0.029, 0.016, 0.029], rim, 13)
beam([-0.159, 1.153, 0.484], [-0.184, 1.145, 0.455], 0.0062, carbon)
oval([-0.182, 1.145, 0.455], [0.011, 0.006, 0.013], black)
oval([0, 0.766, 0.671], [0.163, 0.009, 0.121], 0x2D2E2D, 12, 5, hard=0.21)
for s in [-1, 1]:
    beam([0.049 * s, 0.384, 0.544], [0.086 * s, 0.773, 0.729], 0.0083, 0x4D4F4E)

    def corner(u, v, k):
        return [u * (0.162 + 0.036 * k), 0.773 + k * 0.239, 0.672 + v * (0.12 + 0.036 * k)]

    for j in np.linspace(-1, 1, 16):
        beam(corner(s, j, 0), corner(s, j, 1), 0.0021, black, 4)
        beam(corner(j, s, 0), corner(j, s, 1), 0.0021, black, 4)
    for i in [0, 0.35, 0.69, 1]:
        beam(corner(s, -1, i), corner(s, 1, i), 0.005 if i == 1 else 0.0028, black, 6)
        beam(corner(-1, s, i), corner(1, s, i), 0.005 if i == 1 else 0.0028, black, 6)
oval([0, 0.89, 0.814], [0.085, 0.067, 0.016], color1, 12, 6, hard=0.286)
for s in [-1, 1]:
    beam([0, 0.916, 0.836], [s * 0.052, 0.878, 0.836], 0.007, emblem, 6)
# Crank and free counter-rotating pedals.
M.grp = 4
beam([-0.087, 0.294, -0.086], [0.087, 0.294, -0.086], 0.021, carbon, 11)
beam([-0.052, 0.294, -0.086], [-0.079, 0.294, -0.086], 0.088, nickel, 21, cap=True)
beam([-0.081, 0.294, -0.086], [-0.094, 0.294, -0.086], 0.069, carbon, 21, cap=True)
for j in range(2):
    s = 1 - 2 * j
    M.grp = 4
    beam([s * 0.087, 0.294, -0.086], [s * 0.087, 0.294 + s * 0.145, -0.086], 0.013, carbon)
    beam(
        [s * 0.087, 0.294 + s * 0.145, -0.086],
        [s * 0.188, 0.294 + s * 0.145, -0.086],
        0.0087,
        rim,
        7,
    )
    M.grp = 5 + j
    o = M.rig[5 + j]
    oval(o, [0.047, 0.014, 0.034], black, 10, 6, hard=0.38)
    for k in [-1, 1]:
        oval(o + np.array([0, 0, 0.034 * k]), [0.029, 0.006, 0.003], 0xD39236, 7, 5, hard=0.5)
M.bake(Path("bike.bin"), samples=60)
