#!/usr/bin/env bash
# Run from a fresh checkout's root, after exporting a complete scene to bake/.
set -euo pipefail
mkdir -p bake/paths docs/walk/{world,paths}
export OMP_NUM_THREADS="${OMP_NUM_THREADS:-8}"
cxx="${CXX:-c++}"
py="${PYTHON:-python3}"
read -r -a flags <<< "-O3 -std=c++17 -fopenmp ${CXXFLAGS:-}"
compile() { "$cxx" "${flags[@]}" "walk/$1.cpp" -o "bake/${1#cook/}" "${@:2}"; }
run() { compile "cook/$1" -lembree3 -lz; "bake/$1"; }

"$py" walk/cook/maps.py data
"$py" walk/cook/palette.py
"$py" walk/cook/special.py
compile cook/unfold -lmeshoptimizer
bake/unfold
bake/unfold --focus

WALK_EXPORT=1 WALK_PREVIEW=1 node walk/paths/bake.mjs bake bake/paths/base.bin
run visible
compile paths/paving
bake/paths/paving bake/cost.raw bake/cm.raw bake/paving.raw bake/floor.raw
"$py" walk/cook/paving.py
compile paths/walls
bake/paths/walls bake/cost.raw bake/floor.raw bake/walls.raw
WALK_MESH=bake node walk/paths/bake.mjs bake bake/paths/complete.bin
node walk/paths/split.mjs bake/paths/complete.bin docs/walk/paths
compile paths/libraries
node walk/paths/interior.mjs
node walk/paths/check.mjs --pairs

run exposure
run letters
"$py" walk/cook/atlas.py
run interior
"$py" walk/cook/reading.py
READING=1 "$py" walk/cook/atlas.py
run wetview
compile cook/page -lmeshoptimizer -lz
bake/page
bake/page --room
"$py" walk/cook/sizes.py
node walk/build.mjs
