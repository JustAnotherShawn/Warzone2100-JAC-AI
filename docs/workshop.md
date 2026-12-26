# Commander Workshop

Use **Commander Workshop.html** to make a local Warzone 2100 commander. You need the 24-commander JAC pack and a current browser such as Edge or Chrome. The editor runs offline. No account, code editor, Python, Node.js or JAC app is required.

[Project home](../README.md) · [Open the local editor](../Commander%20Workshop.html) · [All illustrated lessons](commanders/README.md)

## Make Breakwater

1. Open **Commander Workshop.html** in your browser. Select **Choose pack**, then open **JAC-Commanders-24.wz**. You can also drop the file on the page. Use only a pack you trust. Keep the original file.
2. Pick **Warlord** under **Choose a base**. It starts with a preferred attack wave of 3.
3. Type **Breakwater** in Commander name. The script ID becomes **breakwater** automatically. Leave the other text, tactical style, profile and equipment unchanged.
4. Set **Wave size** to **6**. You can type the number or use the slider.
5. Select **Add commander**. The new list contains Breakwater. The complete pack should show **25 + Random**. Choose version **1** and select **Download .wz**. Keep the exact filename **JAC-Commanders-custom-v001.wz**.

That creates an additional selectable AI named **JAC Breakwater**. Its tactics remain Warlord's, with a larger wave target. The actual attack depends on readiness and what the commander sees. Random can also draw the new commander.

![Workshop with Breakwater added to the pack](commanders/images/workshop.png)

[The one-field edit in detail](commanders/warlord.md) · [Example download](../downloads/JAC-Commanders-custom-v001.wz)

## What happened in Warzone

On both test maps Breakwater launched its first wave with five healthy vehicles. At five out of six the group had 83% readiness, so the director could choose between assembling and attacking. [Read the observed decisions](commanders/warlord.md#what-the-edited-copy-actually-did).

## Play your copy

Close Warzone before changing packs. Use a separate Warzone 2100 4.7.0 test profile. Copy the downloaded file into its `mods/4.7.0/multiplay/` folder. Activate just this pack using the same profile and the launch argument `--mod_mp=JAC-Commanders-custom-v001.wz`. If you changed the version or filename, use the actual filename. Do not enable two versions together. Each is a complete pack with the same original AI IDs.

Start a new local skirmish on Urban Duel or Urban Chaos at tech 1 with Medium AI. Pick **JAC Breakwater** in one computer slot and **JAC Warlord** in another. Compare the first group each gathers. Try swapping starting positions and repeating before judging the difference. Keep saves with the exact pack that made them. To return to your previous setup, close Warzone and use your prior launch arguments.

## Create a roster

- **Choose a base** copies a commander into the form. Search by name, style, profile or family ID. A commander loaded from a file always remains in that file's roster.
- **Add commander** saves a new variant in this tab. Select it under **New commanders** to rename it or adjust it, then choose **Update commander**. The × button removes an addition from this draft.
- **Clone this draft** starts another variant using the current form values. Give each commander a distinct lobby name and script ID. You can keep adding commanders before downloading.
- **Reset draft** returns to the selected base or last saved addition. Changing the base discards only the current unsaved edits after confirmation. Opening a different pack replaces the working roster.
- **Download .wz** includes every original commander, Random and all saved additions. Download before closing the tab. Reopen a workshop file to add more commanders. The version advances automatically when the default workshop filename is retained. To revise an already exported addition without keeping both versions, reopen the pack that preceded it and recreate the change.

## What the controls mean

A name uses 3–20 English letters, digits and spaces. Type it without the `JAC` prefix. An ID uses 3–20 lowercase English letters. **Use name** derives the ID and leaves out spaces and digits. Set an ID manually if the result is taken or too short. The lobby description is a short sentence of up to 92 plain ASCII characters.

**Tactical style** chooses the base behavior. You can borrow another style without replacing your numbers. **Profile label** records the opening personality family. In this pack it does not load a new set of preset traits by itself. The **preferred weapon family** influences the opening choice and serves as the fallback family. MC combines machine guns and cannons, MR machine guns and rockets, FC flamers and cannons, and FR flamers and rockets.

| Setting | Range | What to watch |
| --- | --- | --- |
| Wave size | 2–16 | Healthy combat units in a full wave. Wildcard varies its target. |
| Order pace | 40–150 | Higher values shorten the order interval. |
| Repair threshold | 5–85 | Units at or below this health percentage can return for repairs when possible. |
| Power reserve | 0–400 | How much power the commander tries to hold back during production. |
| Trucks | 2–10 | Builder limit after early growth. |
| Factories | 1–5 | Production building target as oil becomes available. |
| Research labs | 1–5 | Laboratory construction target. |
| Guard towers | 0–8 | Defensive construction target. Style-specific behavior may build defenses earlier. |

Game rules, available power and build limits still apply. This editor changes the roster and creates a script entry point and lobby description for each addition. It leaves the controller, runtime, models, license and original entry points unchanged. A custom file can be larger because the editor writes an uncompressed ZIP with the .wz extension.

If the original pack will not open, try an up-to-date browser and a fresh copy of the 24-commander release. Older eight-commander packs and unrelated mods have different structures. The editor never runs scripts from the selected pack. A successful structural check does not establish who created that file.
