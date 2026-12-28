#!/bin/bash
set -eu
cd "$(dirname "$0")"
tool=${LD_WASM:-wasm-ld-18}
clang-18 -O3 -std=c11 -ffreestanding -fno-math-errno -mbulk-memory -msimd128 --target=wasm32 -c fft.c -o fft.o
"$tool" fft.o --no-entry --export-memory --allow-undefined --strip-all -o fft.wasm
python3 - <<'PY'
from pathlib import Path
from base64 import b64encode
p=Path('fft.wasm').read_bytes()
print("spectrum bytes",len(p))
Path('kernel.js').write_text('// Compiled from fft.c with build.sh. Stores no external resources.\nexport const kernel="'+b64encode(p).decode()+'";\n')
PY
