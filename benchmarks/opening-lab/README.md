# Historical opening adapter

Keep this separate from the 24 original commanders. This optional comparison uses the existing game installation's NullBot. An unmodified stock trial is the control. To reproduce the adapter, build a disposable copy of the pack tree and add this folder's multiplay directory to it. Package the combined directory as a new .wz with multiplay at the root. Use jac_opening.js on the two original maps. The normal 56-file player pack intentionally excludes these additional files.

NullBot starts normally. The wrapper calls JAC with normalized own start coordinates, the map flag and four legal equipment families. It then changes the opening once and leaves the rest to the installed stock scripts. This experiment makes no claim about fairness of inherited enemy queries. The separate player controller restricts enemy sensing to visible objects.

In the historical evaluation, the unmodified baseline won 12 of 32 and the assisted version 13 of 32. Each timed out once. Both won nine paired scenarios. Only assistance won four and only stock won three. Neither won sixteen. The trained opening was always MC. No improvement has been established.
