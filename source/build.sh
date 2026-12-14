set -e
PYTHONPATH=../../work/lib ~/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/bin/python3 font.py
TESTING=1 node build.mjs
node build.mjs
