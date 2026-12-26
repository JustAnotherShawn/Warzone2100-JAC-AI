# Reproducing the pack and guide

Run these commands at the root of an extracted source checkout. Use Python 3.12 or later and Node.js 24. The checks use no network services. The base game and its own files are installed separately.

## Player package

~~~sh
node tests/QA.cjs pack
python tools/package.py dist/JAC-Commanders-24.wz
python benchmarks/observation/schedule.py
~~~

Choose an unused output path. The package command intentionally refuses to replace an existing file. The downloaded player mod is in [downloads](../downloads/). The test build used Python 3.13.14 and a fixed entry order and timestamp. Different compression libraries can change the ZIP hash. Compare the extracted files and their names too.

The pack has 25 pairs of descriptors and entry scripts. Runtime, controller, roster, two models and a license add six files. To create a new named entry by hand, duplicate a descriptor and its script, change the script ID in both, and add the matching roster entry. Keep a known tactical style to inherit that logic. Use [Commander Workshop](workshop.md) for the same operation without editing source. The profile label is descriptive. Tactical style, numerical controls and the preferred equipment family produce the behavior changes.

## Illustrated lessons

The repository includes finished guide pages, diagrams and real browser screenshots. Only maintainers who want to regenerate the images need Playwright and Chromium. Use a local Node installation that can load Playwright. Pass its module directory and the browser executable instead of the sample paths below.

~~~sh
node tools/illustrate.cjs path/to/playwright path/to/chrome
node tools/workshop-guide.cjs path/to/playwright path/to/chrome downloads/JAC-Commanders-24.wz dist/examples
python tools/check_lessons.py downloads/JAC-Commanders-24.wz dist/examples
python tools/guide.py dist/JAC-Commanders-Field-Guide.html
~~~

The renderer uses [lessons.json](commanders/lessons.json), the same roster shipped with the mod and the measured game rows. A lesson changes one gameplay field and gives the copy a new name and script ID. The archive check compares the old entries byte for byte, validates the new descriptor and script, and checks that the roster changed as described.

## Native test setup

The Windows test used the official [4.7.0 x64 archive](https://github.com/Warzone2100/warzone2100/releases/tag/4.7.0), a separate clean configuration directory per game and a spectator in slot 0. Keep a single copy of the mod in the chosen profile. For the native skirmish tests, use the following arguments.

~~~text
--autogame --headless --nosound --skirmish=duel.json --configdir=<absolute test profile>
--mod_mp=JAC-Commanders-24.wz --gamelog-output=log --gamelog-outputkey=playerindex
--gamelog-frameinterval=60 --gametimelimit=30 --debug=save --debugfile=<run.log>
~~~

Pass them together, substituting real paths. Use the exact basename present in the profile. The test runner used short aliases for the same archive. Put a skirmish JSON file in the profile's tests directory. The [sample configurations](../benchmarks/scenarios/) include two fixed duels and a three-way roster on each map. Capture stderr in the same profile. Verify which scripts actually started, their positions, building activity and terminal records before using any result. Use the recorder only on one JAC opponent against a stock bot. The three-way summaries are separate.

These scripts store no engine seed. Repeat games for fresh observations, not identical outcomes. The JavaScript verification compares decisions using the recorded legal choices, times and inputs. It does not replay physics or hidden information.
