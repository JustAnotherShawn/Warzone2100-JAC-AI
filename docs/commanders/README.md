[Project home](../../README.md) · [Workshop instructions](../workshop.md) · [Train in JAC](../creator.md)

# Commander field guide

Choose one style, copy it and change one field. The diagrams explain a rule. The second image in each guide is a screenshot of the actual Commander Workshop. Every worked example was exported in an offline browser and checked against its base.

**First experiment** · [Turn Warlord into Breakwater](warlord.md). Both have the same tactics, but three healthy vehicles fill Warlord’s wave and only half of Breakwater’s.

![Warlord and Breakwater](images/warlord.png)

| Tutorial | Behavior | One change | New name |
| --- | --- | --- | --- |
| [General](general.md) | Build a balanced force | Wave size · 6 → 8 | Standard |
| [Warlord](warlord.md) | Send pressure sooner | Wave size · 3 → 6 | Breakwater |
| [Industrialist](industrialist.md) | Turn oil into output | Factories · 4 → 3 | Foundry |
| [Engineer](engineer.md) | Secure the perimeter | Guard towers · 4 → 2 | Rampart |
| [Scientist](scientist.md) | Research before production | Research labs · 3 → 2 | Scholar |
| [Opportunist](opportunist.md) | Raid visible oil | Wave size · 4 → 7 | Jackal |
| [Strategist](strategist.md) | Wait out a bad approach | Repair threshold · 38 → 48 | Watchman |
| [Wildcard](wildcard.md) | Change the next wave | Wave size · 5 → 8 | Shuffle |
| [Spearhead](spearhead.md) | Concentrate on factories | Wave size · 7 → 5 | Lancer |
| [Pincer](pincer.md) | Approach from two sides | Wave size · 6 → 8 | Caliper |
| [Vanguard](vanguard.md) | Open three scouting lanes | Order pace · 130 → 85 | Pathfinder |
| [Marshal](marshal.md) | Rally before crossing | Wave size · 10 → 7 | Convoy |
| [Sentinel](sentinel.md) | Keep a home guard | Guard towers · 3 → 1 | Lookout |
| [Warden](warden.md) | Defend distant wells | Repair threshold · 36 → 49 | Custodian |
| [Ranger](ranger.md) | Sweep for fresh sightings | Order pace · 124 → 78 | Seeker |
| [Saboteur](saboteur.md) | Disrupt enemy power | Wave size · 4 → 6 | Blackout |
| [Quartermaster](quartermaster.md) | Keep power in reserve | Power reserve · 145 → 70 | Steward |
| [Prospector](prospector.md) | Reach beyond nearby oil | Trucks · 7 → 5 | Surveyor |
| [Mechanic](mechanic.md) | Recover damaged units | Repair threshold · 59 → 34 | Salvager |
| [Architect](architect.md) | Fortify before expanding | Guard towers · 5 → 2 | Bastion |
| [Rocketeer](rocketeer.md) | Research rockets early | Research labs · 2 → 3 | Comet |
| [Gunner](gunner.md) | Keep vehicles light | Power reserve · 15 → 65 | Relay |
| [Firebrand](firebrand.md) | Field flame units early | Order pace · 120 → 82 | Ember |
| [Armorer](armorer.md) | Protect the front line | Repair threshold · 39 → 54 | Alloy |
| [Random](random.md) | Draw a single identity | Wave size · 3 → 6 | Breakwater |

## Reading the controls

Wave size sets full readiness. In the usual case the launch gate needs at least two healthy units and at least 65% of the target, rounded up. Passing the gate gives the field brain a choice. It does not force an attack. A base threat, a visible opportunity or a commander’s special rules can change the legal set. Losing the option to attack can force a regroup.

Order pace affects the interval between order checks. The game polls periodically, so orders land on simulation updates. Repair threshold also changes who counts as healthy. Power reserve applies to combat production after an initial force has formed. Trucks, factories, research labs and guard towers are targets subject to research, resources, space, engine limits and the chosen style.

The four equipment families are MC (machine guns and cannons), MR (machine guns and rockets), FC (flamers and cannons) and FR (flamers and rockets). The family is a preference. Tactical style and field settings change behavior. The profile label alone does not apply a full preset.

The 24 named styles use common model data. Editing an entry creates a different controller configuration without training new weights. To fit new weights to your own recorded matches, follow [the JAC creator tutorial](../creator.md).
