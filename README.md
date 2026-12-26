# JAC Commanders for Warzone 2100

![Original field-guide artwork of scouts, builders and a desert base](docs/art/field-guide.png)

**24 commanders, a Random selector and an offline editor.** The player mod is 32,470 bytes. The game supplies the engine, art and rules. You can play or customize a commander without an account, a subscription, a model server or an installation of JAC.

[Download the .wz](https://github.com/JustAnotherShawn/Warzone2100-JAC-AI/raw/refs/heads/main/downloads/JAC-Commanders-24.wz) · [Full project ZIP](https://github.com/JustAnotherShawn/Warzone2100-JAC-AI/archive/refs/heads/main.zip) · [Illustrated guides](docs/commanders/README.md) · [Make a commander](docs/workshop.md) · [Map comparisons](benchmarks/maps.md) · [Two optional patches](patches/README.md)

**Windows playtest · 4.7.0.** Download this repository as a ZIP and extract it. That gives you the mod, editor, worked example and source. If downloading an individual file from GitHub, use **Download raw file**. After extraction, open **Commander Field Guide.html** for the illustrated lessons and **Commander Workshop.html** to create a variant. Both run locally in a current browser. This is an independent community project.

## Game Brain runtime and updates

The [JavaScript runtime](pack/multiplay/skirmish/jac/runtime.js) is **included in both .wz files**. This build uses JAC Game Brain 2.0.0. The game loads it locally. No additional runtime download is needed to play.

For the latest versions, examples and other engines, visit [JAC Game Brain · all runtimes and updates](https://github.com/JustAnotherShawn/game-brain-runtime). It covers Godot, Roblox, Unity, Unreal Engine and JavaScript for browsers and Node.js. Your installed mod stays on the tested version until you replace it. See [the runtime guide](docs/runtime.md) for the exact source revision and how to rebuild.

## Play on Windows

1. Close [Warzone 2100](https://github.com/Warzone2100/warzone2100/releases/tag/4.7.0). Keep **JAC-Commanders-24.wz** intact. Do not extract the .wz.
2. Open PowerShell in the folder containing the .wz file. In a source checkout this is **downloads**. Set the first line to the path to your Warzone executable. The example keeps test games in a separate profile.

~~~powershell
$exe = "C:\Games\Warzone 2100\bin\warzone2100.exe"
$cfg = Join-Path $env:LOCALAPPDATA "Warzone-JAC-Playtest"
$mods = Join-Path $cfg "mods\4.7.0\multiplay"
New-Item -ItemType Directory -Path $mods -Force | Out-Null
Copy-Item -LiteralPath ".\JAC-Commanders-24.wz" -Destination $mods
& $exe "--configdir=$cfg" "--mod_mp=JAC-Commanders-24.wz"
~~~

3. Try **Urban Chaos** with General, Warlord and Firebrand in a local skirmish. Use Medium, tech 1, normal power, no bases, alliances or scavengers. Try the same lineup on **Urban Duel**, keeping each opponent in the same seat. Look for differences in the first wave, oil income and how much of the force survives.
4. Close the test and start Warzone without the extra arguments to return to your usual setup. Remove only the test .wz from the separate profile if you want to uninstall it. Keep saves with the pack that made them.

The supported test scope is the native Windows 4.7.0 headless skirmish engine on those two land maps. Interactive lobby selection and native save/reload still need manual testing. Other maps, water routes, network play and other operating systems have no compatibility claim yet. [Read the evidence and limits](benchmarks/RESULTS.md).

## Make your first commander

Open [Commander Workshop.html](Commander%20Workshop.html) from the extracted folder. Load the original pack, select **Warlord**, name the copy **Breakwater** and change **Wave size** from 3 to 6. Choose **Add commander**, then **Download .wz**. The new pack contains 25 named commanders and Random. Only enable one version at a time.

[![Warlord and Breakwater. Copy Warlord and change wave size from three to six.](docs/commanders/images/warlord.png)](docs/commanders/warlord.md)

[Walk through the actual editor](docs/commanders/warlord.md) · [Download the worked example](downloads/JAC-Commanders-custom-v001.wz)

## Choose an opponent

Each name links to an illustrated explanation, an actual editor screenshot and a one-setting experiment. The last column shows the example variant you can make. Those variants are separate exercises.

| Guide | Focus | What to look for | Try a copy |
| --- | --- | --- | --- |
| [General](docs/commanders/general.md) | Field command | Balanced formations and recovery. | Standard · `wave` 6 → 8 |
| [Warlord](docs/commanders/warlord.md) | Field command | Attacks early, then rebuilds between waves. | Breakwater · `wave` 3 → 6 |
| [Industrialist](docs/commanders/industrialist.md) | Supply | Secures oil and builds extra factories. | Foundry · `factories` 4 → 3 |
| [Engineer](docs/commanders/engineer.md) | Protection | Protects the base and oil with towers. | Rampart · `towers` 4 → 2 |
| [Scientist](docs/commanders/scientist.md) | Technology | Invests in research before fielding a larger force. | Scholar · `labs` 3 → 2 |
| [Opportunist](docs/commanders/opportunist.md) | Reconnaissance | Uses scouts and raids exposed oil. | Jackal · `wave` 4 → 7 |
| [Strategist](docs/commanders/strategist.md) | Field command | Responds to visible threats and regroups. | Watchman · `recover` 38 → 48 |
| [Wildcard](docs/commanders/wildcard.md) | Field command | Changes the target and size of each wave. | Shuffle · `wave` 5 → 8 |
| [Spearhead](docs/commanders/spearhead.md) | Maneuver | Groups its tanks for a direct push toward a spotted factory. | Lancer · `wave` 7 → 5 |
| [Pincer](docs/commanders/pincer.md) | Maneuver | Splits the first wave between two approach routes before converging. | Caliper · `wave` 6 → 8 |
| [Vanguard](docs/commanders/vanguard.md) | Reconnaissance | Sends three scouts out while the main force assembles. | Pathfinder · `pace` 130 → 85 |
| [Marshal](docs/commanders/marshal.md) | Maneuver | Rallies a larger force forward before crossing the map. | Convoy · `wave` 10 → 7 |
| [Sentinel](docs/commanders/sentinel.md) | Protection | Keeps a home guard and reacts early to threats near its base. | Lookout · `towers` 3 → 1 |
| [Warden](docs/commanders/warden.md) | Protection | Posts guards at distant oil wells and responds to raids there. | Custodian · `recover` 36 → 49 |
| [Ranger](docs/commanders/ranger.md) | Reconnaissance | Rotates patrols through distant sectors and pursues fresh sightings. | Seeker · `pace` 124 → 78 |
| [Saboteur](docs/commanders/saboteur.md) | Reconnaissance | Prioritizes visible power generators over factories. | Blackout · `wave` 4 → 6 |
| [Quartermaster](docs/commanders/quartermaster.md) | Supply | Protects a cash reserve and replenishes construction crews first. | Steward · `reserve` 145 → 70 |
| [Prospector](docs/commanders/prospector.md) | Supply | Sends a builder to a distant reachable oil site while others work nearby. | Surveyor · `trucks` 7 → 5 |
| [Mechanic](docs/commanders/mechanic.md) | Protection | Prioritizes a repair facility and recalls damaged units sooner. | Salvager · `recover` 59 → 34 |
| [Architect](docs/commanders/architect.md) | Supply | Builds its first defensive tower before expanding production when available. | Bastion · `towers` 5 → 2 |
| [Rocketeer](docs/commanders/rocketeer.md) | Technology | Researches rocket technology and prioritizes rocket vehicles. | Comet · `labs` 2 → 3 |
| [Gunner](docs/commanders/gunner.md) | Technology | Favors inexpensive wheeled machine guns and rapid reinforcements. | Relay · `reserve` 15 → 65 |
| [Firebrand](docs/commanders/firebrand.md) | Technology | Researches flamers first and closes on visible enemy builders. | Ember · `pace` 120 → 82 |
| [Armorer](docs/commanders/armorer.md) | Technology | Pursues vehicle armor, upgraded bodies and stronger propulsion. | Alloy · `recover` 39 → 54 |
| [Random](docs/commanders/random.md) | Selection | Draws one identity when the match starts. The selection persists in the saved state. | Breakwater · `wave` 3 → 6 |

## How the AI works

We used [Just Another Classifier (JAC)](https://neuraframestudio.com/just-another-classifier.html#games) on Windows to fit an equipment-opening model from 47 recorded results and export the JavaScript runtime. All commanders share that **554-byte opening model** and a **564-byte designer-authored tactical model**. Each player has independent state. The scripts control what is legal, when to build and research, how to scout, and where to send units. The style differences come from these policies and their settings. They are not 24 separately trained models.

The opening considers a map flag and the commander's own normalized start. Later decisions use the force's readiness, visible threats and current orders. A receipt explains a particular choice. The tactical scores are preferences. A match result alone cannot prove what caused the outcome.

- [Train on your own game logs with JAC](docs/creator.md). Reports are free. Saving and exporting trained weights requires an active trial or subscription.
- [Run the offline checks and rebuild](docs/reproduce.md).
- [Summarize standard Warzone duel logs](patches/README.md). The upstream reporting tool works without the commander pack or JAC.
- [Stock pilot results](benchmarks/stock/README.md) · [Experimental production study](benchmarks/observation/DESIGN.md) · [Notices and redistribution](THIRD_PARTY_NOTICES.md).

Built by NeuraFrame Studio with assistance from OpenAI Codex. Warzone 2100 is a separate open-source project. Nothing here implies endorsement by its maintainers.
