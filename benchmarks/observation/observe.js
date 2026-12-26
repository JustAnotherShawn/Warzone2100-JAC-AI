// Warzone 2100 4.7.0 / NullBot. Append once after opening.js. Observation only.
// Piggyback the stock 100 ms checkAttack hook. No new timers, RNG draws or commands.
;(function () {
    "use strict";
    var AT = 300000, END = 360000, RESERVE = 100;
    var original = checkAttack, built = eventDroidBuilt;
    var next = 0, off = false, anchor = null, previous = null, losses = 0;
    var recent = [], start = null, firstReady = null, firstCombat = null;
    var samples = 0, ready = 0, idle = 0, slots = 0, made = 0, fighters = 0;

    function emit(kind, fields) {
        fields.v = 1; fields.kind = kind; fields.me = me; fields.ms = gameTime;
        debug("JACOBS " + JSON.stringify(fields));
    }
    function stop() {
        off = true;
        try { emit("invalid", {reason: "observation_failed"}); } catch (ignored) {}
    }
    function armed(d) {
        return d.droidType === DROID_WEAPON || d.droidType === DROID_CYBORG;
    }
    function census() {
        var units = enumDroid(me), seen = {}, combat = 0, builders = 0, hp = 0, i;
        for (i = 0; i < units.length; i++) {
            var d = units[i];
            seen["d" + d.id] = 1;
            if (d.droidType === DROID_CONSTRUCT) builders++;
            if (armed(d)) { combat++; hp += d.health; }
        }
        if (previous) for (var k in previous) {
            if (Object.prototype.hasOwnProperty.call(previous, k) && !seen[k]) losses++;
        }
        previous = seen;
        return {droids: units.length, builders: builders, armed: combat, hpPctSum: Math.round(hp)};
    }
    function eligibility(s) {
        if (!s.hq) return "no_hq";
        if (s.factories === 0) return "no_factory";
        if (s.builders < 3) return "builders";
        if (s.droids + s.subjects >= s.limit) return "unit_cap";
        if (s.queued > 0) return "pending_power";
        if (s.cost === null) return "no_design";
        if (s.power - s.queued < s.cost + RESERVE) return "reserve";
        if (!s.idle) return "busy";
        return "candidate";
    }
    function inspect(now, s) {
        var structs = enumStruct(me), pos = startPositions[me];
        s.hq = 0; s.factories = 0; s.idle = 0; s.subjects = 0; s.trucksBuilding = 0;
        s.labsBusy = 0; s.oil = 0; s.generators = 0;
        for (var i = 0; i < structs.length; i++) {
            var b = structs[i], t = b.stattype;
            if (b.status !== BUILT) continue;
            if (t === HQ) s.hq++;
            if (t === RESOURCE_EXTRACTOR) s.oil++;
            if (t === POWER_GEN) s.generators++;
            if (t === RESEARCH_LAB && !structureIdle(b)) s.labsBusy++;
            if (t === FACTORY || t === CYBORG_FACTORY || t === VTOL_FACTORY) {
                var subject = getDroidProduction(b);
                if (subject) {
                    s.subjects++;
                    if (subject.droidType === DROID_CONSTRUCT) s.trucksBuilding++;
                }
                if (t === FACTORY) {
                    s.factories++;
                    if (!subject && structureIdle(b)) s.idle++;
                }
            }
        }
        s.limit = getDroidLimit(me);
        s.power = playerPower(me); s.queued = queuedPower(me);
        var contacts = enumRange(pos.x, pos.y, 20, ENEMIES, true);
        var threats = 0;
        for (var j = 0; j < contacts.length; j++) {
            if (contacts[j].type === DROID && armed(contacts[j])) threats++;
        }
        recent.push([now, s.power, s.queued, threats, losses]);
        while (recent.length && recent[0][0] < now - 30000) recent.shift();
        if (now < AT) return;
        s.cost = null;
        if (s.factories && s.hq && componentAvailable("Body1REC") &&
            componentAvailable("wheeled01") && componentAvailable("MG1Mk1")) {
            var design = makeTemplate(me, "JAC observation", "Body1REC", "wheeled01", "", "MG1Mk1");
            if (design && Number.isFinite(design.cost) && design.cost > 0) s.cost = design.cost;
        }
        s.gate = eligibility(s);
        if (!start) {
            start = now;
            s.reserve = RESERVE;
            s.lossProxy = losses;
            s.queueDepth = null;
            s.grossIncome = null;
            var oldest = recent[0], peak = 0, last = null;
            for (var r = 0; r < recent.length; r++) {
                if (recent[r][3]) last = recent[r][0];
                peak = Math.max(peak, recent[r][3]);
            }
            emit("decision", s);
            emit("history", {fromMs: oldest[0], netPower: s.power - oldest[1],
                netAfterQueue: s.power - s.queued - oldest[1] + oldest[2],
                ownDisappearances: losses - oldest[4], visibleArmed: threats,
                peakVisibleArmed: peak, lastContactMs: last, samples: recent.length});
        }
        samples++; idle += s.idle; slots += s.factories;
        if (s.gate === "candidate") {
            ready++;
            if (firstReady === null) firstReady = now;
        }
    }
    function observe() {
        var now = gameTime;
        if (off || now < next) return;
        next = (Math.floor(now / 1000) + 1) * 1000;
        if (!anchor) {
            anchor = true;
            emit("armed", {observer: "production", targetMs: AT, endMs: END});
        }
        if (now >= END) {
            off = true;
            emit("window", {decisionMs: start, samples: samples, readySamples: ready,
                idleFactorySamples: idle, factorySamples: slots, firstReadyMs: firstReady,
                completions: made, combatCompletions: fighters, firstCombatMs: firstCombat,
                issued: 0, changed: null});
            return;
        }
        var own = census();
        if (now >= AT - 30000) inspect(now, own);
    }
    checkAttack = function () {
        if (!off) { try { observe(); } catch (ignored) { stop(); } }
        return original.apply(this, arguments);
    };
    eventDroidBuilt = function (unit, factory) {
        if (!off && gameTime >= AT && gameTime < END) {
            try {
                if (factory && unit.player === me) {
                    made++;
                    if (armed(unit)) {
                        fighters++;
                        if (firstCombat === null) firstCombat = gameTime;
                    }
                }
            } catch (ignored) { stop(); }
        }
        return built.apply(this, arguments);
    };
}());
