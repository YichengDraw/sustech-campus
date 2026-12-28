// library/transport/film/atSeat.js
var seatA = -0.897;
var seatSin = Math.sin(seatA);
var seatCos = Math.cos(seatA);
var seatPoint = (u, h, d) => [-171.591494968 + seatCos * u + seatSin * d, 23.0753 + h, 224.291506 + seatSin * u - seatCos * d];
var seatBlend = (a2, b, x) => a2.map((v, j) => v + x * (b[j] - v));
var seatLen = (a2, b) => Math.hypot(...a2.map((x, j) => x - b[j]));
var seatFlips = [0.785, 2.741];
var seatMiddle = (x) => x * x * (3 - 2 * x);
var seatDefinitions = {
  chair: [[0.047, 0.803, 0.106], [-0.026, 0.789, 0.125], [6e-3, 0.336, 0.337], [-8e-3, 0.345, 0.361], [46.6, 46.4]],
  right: [[0.324, 0.677, 0.143], [0.255, 0.666, 0.202], [7e-3, 0.368, 0.366], [0.018, 0.372, 0.357], [42.1, 47.2]],
  left: [[-0.299, 0.678, 0.181], [-0.216, 0.709, 0.187], [0.014, 0.355, 0.371], [0.015, 0.349, 0.362], [47.6, 47.8]],
  low: [[0.331, 0.593, 0.221], [0.221, 0.599, 0.206], [0.02, 0.371, 0.355], [0.018, 0.362, 0.359], [48.5, 51.8]],
  wide: [[-0.258, 0.761, 0.178], [-0.083, 0.788, 0.119], [0.026, 0.345, 0.359], [6e-3, 0.342, 0.352], [45.3, 45.7]]
};
function seatPose(id, u) {
  const def = seatDefinitions[id], r = 0.53 * u + 0.47 * seatMiddle(u);
  const from = seatPoint(...seatBlend(def[0], def[1], r));
  const to = seatPoint(...seatBlend(def[2], def[3], r));
  const t = u * 5;
  const arc = Math.exp(-((t - seatFlips[0] - 0.509) ** 2) / 0.11) + Math.exp(-((t - seatFlips[1] - 0.509) ** 2) / 0.11);
  const reach = 0.049 + 0.032 * arc;
  to[0] += seatSin * reach;
  to[2] -= seatCos * reach;
  to[1] += 0.0137 * arc;
  return [from, to, def[4][0] + (def[4][1] - def[4][0]) * r + 0.994 * arc, Math.max(0.227, seatLen(from, to) - 0.056 * arc)];
}
function seatPerform(S, shot) {
  const p = S.player, m = S.D.landmarks.find((x) => x.name === "library").result;
  const book = m.toys.find((o) => o.reading?.standing && o.reading.index === 4), chair = m.seating[0];
  if (!chair?.readHere || !book) throw Error("Missing Lynn chair, book or reading action");
  p.warp({ pos: [-170.712, 24.307, 224.605], target: seatPoint(0, 0.29, 0), allowRaw: true });
  p.pick(book);
  if (!p.sit(chair) || !p.reading) throw Error("Could not start reading " + book.mesh.name);
  for (let i = 0; i < 41; i++) {
    p.view(1 / 20);
    m.update(1 / 20, S.U.time.value, S.camera, S.U.night.value);
  }
  const reading = p.reading;
  if (reading.stage !== "read") throw Error("The volume did not open");
  let j = 0, cursor = 0;
  function act(t, dt) {
    let now = cursor + dt;
    while (j < seatFlips.length && seatFlips[j] <= t + 1e-8) {
      const hit = seatFlips[j++];
      if (hit > now) reading.move(hit - now);
      reading.act();
      now = hit;
    }
    if (t > now + 1e-8) reading.move(t - now);
    cursor = t;
  }
  function reset() {
    if (p.seat === chair) p.stand();
    if (p.held === book) p.drop(true);
    for (let j2 = 0; j2 < 15; j2++) m.update(0.087, S.U.time.value, S.camera, S.U.night.value);
  }
  return { act, reset };
}
function seatCamera(id = "chair") {
  const k = seatPose(id, 0), z = seatPose(id, 1);
  return {
    keys: [[0, k[0], k[1]], [1, z[0], z[1]]],
    fov: k[2],
    stop: 5.5,
    hour: 11.575,
    travel: 0,
    perform: seatPerform,
    motion: (u) => seatPose(id, u)
  };
}
var stackBase = (x, y, z) => [-166.69 + x, 22.65 + y, 228.262 + z];
var shelves = {
  gallery: [[-4.738, 2.291, -12.159], [-3.674, 2.177, -11.478], [-0.523, 1.746, -7.278], [-0.526, 1.821, -6.976], [43.2, 46.5]],
  case: [[-1.812, 1.821, -9.262], [-1.491, 1.763, -7.886], [-0.436, 1.609, -7.924], [-0.441, 1.567, -6.614], [34.6, 36.1]],
  issues: [[-7.118, 1.759, -8.871], [-5.433, 1.681, -8.94], [-5.713, 1.265, -9.635], [-4.098, 1.258, -9.634], [39.1, 38.7]],
  ledge: [[-2.913, 1.671, -6.851], [-2.856, 1.612, -6.64], [-3.673, 1.274, -7.46], [-3.626, 1.179, -7.471], [33.4, 35.3]]
};
function shelfCamera(id = "gallery") {
  const def = shelves[id], keys = [[0, stackBase(...def[0]), stackBase(...def[2])], [1, stackBase(...def[1]), stackBase(...def[3])]];
  return {
    keys,
    fov: def[4],
    stop: 5.5,
    hour: 11.326,
    travel: 0.35,
    focus: keys.map(([u, eye, at]) => seatLen(eye, at))
  };
}

// engineering/mae/maetake.js
var a = 8.42 * Math.PI / 180;
var c = Math.cos(a);
var s = Math.sin(a);
var W = (x, y, z) => [-491.65 + x * c + z * s, 39.8 + y, -497.222 - x * s + z * c];
var blend = (a2, b, x) => a2 + (b - a2) * x;
var smooth = (x, lo = 0, hi = 1) => {
  const h = Math.max(0, Math.min(1, (x - lo) / (hi - lo)));
  return h * h * (3 - 2 * h);
};
function ease(u) {
  return 0.67 * u + 0.33 * smooth(u);
}
function entry(u) {
  const v = ease(u), f = smooth(u, 0.31, 0.97), r = v * v;
  const eye = W(112.052 + 8.13 * v - 0.188 * r, 1.629 + 0.264 * v + 0.303 * f, 7.386 - 3.315 * v + 0.297 * Math.sin(v * Math.PI));
  const at = W(119.044 + 1.513 * f, 1.799 + 0.324 * v + 0.048 * f, 3.509 - 0.538 * v);
  return [eye, at, blend(43.7, 48.7, f), Math.max(1.13, Math.hypot(...at.map((x, j) => x - eye[j])) - 0.532)];
}
function aim(u) {
  const v = smooth(u, 0.016, 0.669), w = smooth(u, 0.455, 1);
  return {
    pitch: -0.586 + 0.44 * v + 0.063 * w,
    yaw: -0.052 - 0.133 * v + 0.087 * w,
    fov: 55.7 - 8.4 * v - 8.4 * w,
    focus: 0.617 + 1.059 * smooth(u, 0.15, 0.67)
  };
}
function stand(u) {
  const { fov, focus } = aim(u);
  return [W(119.872, 2.32, 3.27), W(121.036, 2.067, 3.169), fov, focus];
}
function pilotStage(S, curr) {
  const p = S.player, eng = S.D.landmarks.find((o) => o.name === "engineering").result;
  const f = eng.mae.flight, duration = curr.N / 24;
  const old = p.game;
  if (old) old.exit?.(p, true);
  p.warp(eng.spawns.find((x) => x.name.endsWith("飞行模拟实验室")));
  const message = f.board(p, true);
  if (!f.rider()) throw Error(message);
  const T = S.THREE, camera = new T.PerspectiveCamera(), up = new T.Vector3();
  const steer = (t) => {
    const u = t / duration;
    return { roll: 0.731 * (smooth(u, 0.044, 0.253) - smooth(u, 0.651, 1.027)), pull: -0.094 * smooth(u, -0.229, 0.13) + 0.208 * smooth(u, 0.349, 0.623) - 0.109 * smooth(u, 0.76, 1) };
  };
  f.stage(0, steer, 3.685);
  return { act(t, dt, z) {
    const u = Math.min(1, t / duration), v = aim(u);
    f.stage(t, steer, 3.685);
    p.pitch = v.pitch;
    p.yaw = Math.PI / 2 - a + v.yaw;
    f.game.view(camera);
    up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    z.eye = camera.position.toArray();
    z.at = camera.getWorldDirection(new T.Vector3()).multiplyScalar(v.focus).add(camera.position).toArray();
    camera.lookAt(...z.at);
    up.applyQuaternion(camera.quaternion.invert());
    z.roll = -Math.atan2(up.x, up.y) * 180 / Math.PI;
    z.fov = v.fov;
    z.focus = v.focus;
  }, read() {
    const { x, z, y, v, bank, heading, elapsed } = f.state;
    return { x, z, y, v, bank, heading, elapsed, shells: f.screen.shells() };
  }, reset() {
    f.game.exit(p, true);
  } };
}
function addMae({ shot }) {
  for (const [id, motion, opt] of [
    ["hangar", entry, { stop: 3.6, exposure: -0.14 }],
    ["cockpit", stand, { stop: 4.5, exposure: 9e-3, perform: pilotStage }]
  ]) {
    const [e, t, F] = motion(0), [b, q] = motion(1);
    shot(id, F, e, t, b, q, { ...opt, motion, hour: 14.5, weather: 0, day: 265, travel: 0 });
  }
}

// film/sequence/blue.json
var blue_default = [[0, [-32.39558, 25.117, 365.13862], [-47.74026, 24.7, 362.29276]], [0.1, [-32.79177, 25.05803, 364.84785], [-47.75247, 24.7163, 362.11545]], [0.2, [-33.20361, 24.99336, 364.54466], [-47.76203, 24.73292, 361.928]], [0.3, [-33.64674, 24.91729, 364.21663], [-47.76632, 24.75015, 361.7203]], [0.4, [-34.1368, 24.82413, 363.85134], [-47.7627, 24.76832, 361.4822]], [0.5, [-34.68595, 24.70948, 363.43923], [-47.74985, 24.78814, 361.20621]], [0.6, [-35.27025, 24.58228, 363.00019], [-47.7402, 24.81453, 360.91198]], [0.7000000000000001, [-35.84444, 24.4594, 362.57155], [-47.75428, 24.85491, 360.63515]], [0.8, [-36.37108, 24.35475, 362.18409], [-47.80827, 24.91487, 360.40486]], [0.9, [-36.85624, 24.26592, 361.83224], [-47.89428, 24.99011, 360.21377]], [1, [-37.32066, 24.185, 361.49822], [-47.99629, 25.073, 360.0423]]];

// film/sequence/noon.js
function addNoon({ card, shot, dolly }) {
  dolly.pages = seatCamera("chair");
  dolly.shelf = shelfCamera("gallery");
  card("blueSeats", 46.86, blue_default, { travel: 0.036, focus: [6.8, 10.65], stop: 4.16 });
  shot("pressure", 39, [163.146, 61.458, -792.321], [155.18, 61.362, -793.638], [161.49, 61.099, -793.024], [155.2, 61.483, -793.313], { stop: 4.87 });
  addMae({ shot });
  card("soar", 38, [
    [0, [-390, 149.66, -436], [-32, 141.78, -680]],
    [0.33, [-301, 193.22, -512], [21, 114, -727]],
    [0.72, [-154, 207, -535], [138, 84, -783]],
    [1, [-40, 187, -541], [187, 52, -746]]
  ], { travel: 0.27, roll: [-3.2, 1.53], white: [1.026, 1, 0.979], exposure: -0.014 });
  shot("create", 52, [236.302, 54.232, -684.035], [227.772, 53.933, -690.315], [233.047, 54.317, -685.23], [226.069, 53.528, -688.735], { travel: 0.11, stop: 4.7 });
  function rotateSphere({ D }) {
    const p = D.landmarks.find((a2) => a2.result?.gallery304)?.result.gallery304.projector;
    if (!p) return;
    const angle = p.ui.target, degrees = p.orb.material.uniforms.yaw;
    const cue = (t) => {
      p.ui.target = angle - t * Math.PI / 30;
      degrees.value = p.ui.target;
    };
    return { act(t) {
      cue(t);
    }, reset() {
      cue(0);
    } };
  }
  shot("orb", 39, [85.409, 58.823, -783.699], [88.705, 58.789, -788.371], [87.37, 58.571, -785.701], [89.855, 59.018, -787.034], { travel: 0.285, stop: 3.33, perform: rotateSphere });
  shot("quiet", 55, [-306.779, 41.508, -498.639], [-304.925, 42.947, -488.888], [-304.917, 42.81, -496.896], [-305.557, 44.694, -488.43], { travel: 0.196, stop: 5.61 });
  shot("loaf", 29, [269.3245, 36.112, -339.8543], [269.7613, 35.856, -340.2763], [269.2986, 36.049, -339.8367], [269.7917, 35.847, -340.2367], { travel: 0.36, focus: [0.628, 0.598], stop: 4.8 });
  shot("shade", 59, [277.657, 33.841, -204.416], [272.375, 34.598, -212.932], [275.131, 34.935, -207.966], [270.72, 37.294, -216.747], { travel: 0.125 });
  shot("stepsFall", 42, [-133.018, 30.92, -137.735], [-130.842, 29.706, -141.198], [-131.032, 30.51, -136.721], [-130.97, 29.616, -140.893], { travel: 0.33, stop: 4.25 });
}
export {
  addNoon
};
