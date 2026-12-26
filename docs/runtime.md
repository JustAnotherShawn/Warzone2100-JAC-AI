# Game Brain for Warzone 2100

[All JAC Game Brain runtimes and updates](https://github.com/JustAnotherShawn/game-brain-runtime) · [Current JavaScript source](https://github.com/JustAnotherShawn/game-brain-runtime/tree/main/javascript) · [Exact source used in this mod](https://github.com/JustAnotherShawn/game-brain-runtime/tree/cf47fb4aa7c311c8bb16e22f05fae5ddba845fbe/javascript)

## For players

The two [downloadable packs](../downloads/) each have one copy of **JAC Game Brain 2.0.0** in `multiplay/skirmish/jac/runtime.js`. The base game supplies the engine. There is no network update check in the commander scripts. Use one complete mod at a time and keep your old version for existing saves.

For a newer Warzone pack, check this project. For the runtime itself, other engines and tutorials, follow the [shared Game Brain repository](https://github.com/JustAnotherShawn/game-brain-runtime). It is the source for JavaScript, Godot, Roblox, Unity and Unreal Engine. A new upstream version does not change the files already installed on your machine.

## For developers

Warzone uses a classic JavaScript script. The [build tool](../tools/build_runtime.py) links three modules from the shared JavaScript distribution, preserving the math implementation and notices. Warzone does not need the entire browser or Node.js package. The bundled script exposes the brain, decision helpers, RNG and memory used by these controllers.

| Component | Role |
| --- | --- |
| [runtime.js](../pack/multiplay/skirmish/jac/runtime.js) | Offline JAC decision code |
| [controller.js](../pack/multiplay/skirmish/jac/controller.js) | Scouting, construction, research and orders |
| [roster.json](../pack/multiplay/skirmish/jac/roster.json) | Named styles and settings |
| [opening.json](../pack/multiplay/skirmish/jac/models/opening.json) | Opening weights fitted in JAC |
| [tactics.json](../pack/multiplay/skirmish/jac/models/tactics.json) | Designer-authored preferences for field orders |
| [LICENSE.txt](../pack/multiplay/skirmish/jac/LICENSE.txt) | Runtime license |

In a clean working copy with the shared repository next to it, reproduce the pinned script as follows. The model argument should be a **separate file** from the target. Make a copy before building.

~~~sh
git -c core.autocrlf=false clone https://github.com/JustAnotherShawn/game-brain-runtime.git ../game-brain-runtime
git -C ../game-brain-runtime checkout --detach cf47fb4aa7c311c8bb16e22f05fae5ddba845fbe
python -c "from shutil import copyfile; copyfile('pack/multiplay/skirmish/jac/models/opening.json', 'opening-copy.json')"
python tools/build_runtime.py ../game-brain-runtime/javascript opening-copy.json
node tests/QA.cjs pack
python tools/package.py dist/JAC-Commanders-24.wz
~~~

The tested script has SHA-256 `5a19fcd4c252ed6c9c22f1856435319cc581689489e0bc763f2fefdd596bb065`. For an update, review the module exports and supported model formats first. This builder targets 2.0.0. Test the result in Warzone, including saved-state recovery, before replacing your current mod. Rebuild the example and patches with the same runtime if distributing a new version.

[Build your own opening model](creator.md) · [Make a variant without training](workshop.md)
