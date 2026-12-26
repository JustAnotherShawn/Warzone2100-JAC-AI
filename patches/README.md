# Two independent Warzone proposals

The log reader can be considered on its own. The commander patch is optional and does not change the existing bots. Both patches add files. Neither has been submitted to Warzone.

## 1 · AI duel summaries

[ai-duel-summary.patch](ai-duel-summary.patch) addresses [Warzone 2100 issue #4993](https://github.com/Warzone2100/warzone2100/issues/4993). It adds an offline summary tool, tests and instructions under tests/aibench. It reads two-bot game history logs and keeps map, spawn, scripts, difficulty and timeouts separate. It has no JAC dependency and collects no data from a running game.

Apply from a clean Warzone source checkout, with the patch file in the current directory.

~~~sh
git apply --check ai-duel-summary.patch
git apply ai-duel-summary.patch
python tests/aibench/test_summary.py
python tests/aibench/summary.py path/to/logs
~~~

Use a separate input directory per engine and mod build. Check any map or script names before sharing. Three-way games are outside the scope of this tool. An individual starting position winning is different from a particular bot winning.

## 2 · Optional commander data for review

[commanders-data.patch](commanders-data.patch) adds 56 files in data/mp/multiplay/skirmish. It includes the 24 named entries, Random, shared code and model files. Apply in an independent test branch.

~~~sh
git apply --check commanders-data.patch
git apply commanders-data.patch
~~~

Players should load the packaged mod instead. Do not use both installation methods together. The data patch does not change the lobby or build system. No full upstream game build has been performed. Incorporating the files in a distribution needs a separate integration and licensing review.

## Verification

We checked new filenames against the tracked trees for [4.7.0](https://github.com/Warzone2100/warzone2100/tree/7d3d8e51a61ceee89e6bf672a41337e1a9cd7392) and [the upstream snapshot](https://github.com/Warzone2100/warzone2100/tree/db34663197cc2dca2e9995597336beb21ea524e7). Both patches applied and passed reverse checks in a disposable Git directory. The 56 added data files matched the player mod exactly. The summary tool passed all five unit tests.

Before reversing either patch, use git apply --reverse --check on the same file and preserve any subsequent local work.
