# Train an opening and test what changed

A player only needs Warzone 2100 and the .wz pack. This page is for creators using Just Another Classifier 0.1.11 on Windows. Check your installed version before following the workflow. Use a throwaway Games folder and a separate export folder. Never give a public project your account files, approval codes, profiles, or raw player logs.

[Project home](../README.md) · [Customize without retraining](workshop.md) · [Illustrated guides](commanders/README.md)

## 1 · Reproduce the historical example

Open PowerShell at the source root. Copy **examples/recorded-openings.jsonl** into a new folder and use the Windows JAC commands below. You can also select the copied file in Games → Start.

~~~powershell
$lab = Join-Path $env:TEMP ("wz-lab-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $lab | Out-Null
Copy-Item -LiteralPath ".\examples\recorded-openings.jsonl" -Destination $lab
jac games validate --games-dir $lab --logs recorded-openings.jsonl --json
jac games balance --games-dir $lab --logs recorded-openings.jsonl --json
jac games train-report --games-dir $lab --logs recorded-openings.jsonl --kind win --holdout 0 --strength 0.5 --min-rows 10 --json
~~~

Expected on RC20: 47 unique matches, 47 rows, zero repeats, four options and four features including bias. The four opening families are FC (flamers and cannons), FR (flamers and rockets), MC (machine guns and cannons) and MR (machine guns and rockets). The training file has anonymous sequential IDs. It preserves the features and outcomes of 47 decisive forced-opening trials from the historical experiment. The other game reached the time limit. One row describes one decision at the start. Coordinates are divided by the map dimensions.

The report has 12 FC, 11 FR, 12 MC and 12 MR examples. The historical model picked MC in all 32 later assisted trials. A fixed MC rule would have made the same choices. The small sample and zero internal holdout reproduce a historical fit only. Use normal coverage checks and reserve full games, maps and opponents for any new performance claim.

## 2 · Fit and export

Use a separate Games project. Add the copied log and run **Train and save** with the same settings. The report is free. Saving or exporting a trained model requires an active trial or subscription. In **Games → Engines**, select **JavaScript**, tick the saved version and run **Check → Make plan**. A person must review the planned files and approve the export. Verify the written package.

These are also supported by the installed Games CLI and local MCP server. Use **jac games describe train.save** and **jac games describe export.plan** for the exact current argument shapes. The Windows reproduction used train.save, a human approval through MCP, export.apply and export.verify. The 35 files verified against the package manifest.

## 3 · Try your model

The [included Warzone runtime](../pack/multiplay/skirmish/jac/runtime.js) is a tested build. For other engines, new versions or the source modules, see [runtime versions and updates](runtime.md).

Keep the old .wz. In a separate checkout, run the commands below with paths replaced by the real package paths. The builder keeps the model bytes intact and bundles only the JS modules needed by Warzone. It verifies the four feature names in order and the four option IDs. Do not rename arbitrary features to make a different game fit.

~~~powershell
python tools/build_runtime.py "path-to-package\jac-game-brain" "path-to-package\jac-data\models\opening-v1.json"
node tests/QA.cjs pack
python tools/package.py dist/My-Opening.wz
~~~

Load one version of the pack at a time. The two .wz files contain the same bot IDs. Use a separate profile to compare. Look for **JACAI** in captured game stderr. Verify commander, map flag, normalized own start, plan and score. A **JACORDER** records a later tactical decision. A hold can leave no new receipt. **JACFALLBACK** means this is not a successful model test.

The Windows 2.0.0 runtime is an ES module graph. Warzone runs a classic script assembled from brain, personality and exp. It keeps the original license and fdlibm notice. On the earlier Mac fixture, 7,374 scores matched. One timed case (#36, zero-based) switches at 30 and 70 seconds in the current runtime instead of 40 and 80. Commitment expiry is checked sooner.

## 4 · Record fresh games

For a two-bot native 4.7.0 duel, use a clean config folder per match and capture the process's standard error as **stderr.log** in that folder. Enable **--gamelog-output=log --gamelog-outputkey=playerindex --gamelog-frameinterval=60**. Slot 0 is a spectator, slots 1 and 2 are opponents and slot 3 is closed. Use one JAC commander, one stock opponent, and one of the two supported maps. Run the converter on the finished folders.

~~~powershell
python tools/record.py recorded.jsonl .\duel-one .\duel-two
jac games validate --games-dir (Get-Location).Path --logs recorded.jsonl --json
~~~

The recorder writes only decisive openings. It rejects missing reports, duplicates, errors, unsupported seat configurations and fallback decisions. It excludes timeouts and reports their count. Inspect the match results separately. A log of choices a model already prefers is selection-biased. Force or randomize the legal options within independent training blocks before training a replacement. Never include the result or a later enemy observation in the opening features.

[All Game Brain runtimes and updates](https://github.com/JustAnotherShawn/game-brain-runtime) · [Just Another Classifier](https://neuraframestudio.com/just-another-classifier.html#games)
