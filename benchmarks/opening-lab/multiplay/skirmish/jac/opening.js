// Offline opening adapter. The base game supplies NullBot, including its own later tactical decisions.
// A failed or unsupported opening leaves NullBot in its own valid initial state.
include("/multiplay/skirmish/nb_generic.js");
include("/multiplay/skirmish/jac/runtime.js");
(function () {
    "use strict";
    const originalStart = eventStartLevel;
    eventStartLevel = function () {
        originalStart();
        const original = personality.chatalias.toUpperCase();
        const options = ["MR", "MC", "FR", "FC"];
        try {
            const model = includeJSON("jac/models/opening.json");
            const inner = model.format === "jac-game-brain/2" ? model.model : model;
            if (WzJAC.check_model(model).length || inner.features.join(",") !== "bias,urban,x,y" ||
                Object.keys(inner.options).sort().join(",") !== "FC,FR,MC,MR") throw new Error("model_schema");
            if (["Sk-UrbanDuel","Sk-Urban-Chaos"].indexOf(mapName) < 0) throw new Error("unfamiliar_map");
            const home = startPositions[me];
            const x = {urban:mapName === "Sk-UrbanDuel" ? 1 : 0, x:home.x/mapWidth, y:home.y/mapHeight};
            if (![x.x,x.y].every(v => Number.isFinite(v) && v>=0 && v<=1)) throw new Error("missing_start");
            const legal = options.filter(key => subpersonalities[key]);
            const b = new WzJAC.Brain(model, {wildcard:0,temperature:0.0001}, WZ_SEED);
            const choice = WzJAC.decide(b,x,gameTime/1000,legal,true);
            if (!choice.receipt || legal.indexOf(choice.action)<0) throw new Error("no_legal_choice");
            personality = subpersonalities[choice.action];
            debug("JACTRIAL "+JSON.stringify({me,initial:original,id:choice.action,x,mapName,receipt:choice.receipt,
                selection:choice.selection,version:WzJAC.VERSION,policySeed:WZ_SEED}));
        } catch(e) {
            debug("JACFALLBACK "+JSON.stringify({me,initial:original,reason:String(e).slice(0,120)}));
        }
    };
})();