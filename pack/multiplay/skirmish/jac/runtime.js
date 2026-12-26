// JAC Game Brain 2.0.0. MIT. See jac/LICENSE.txt. Classic-script bridge for Warzone 2100.
var WzJAC=(function(){
"use strict";
const exponent=(function(){
// The algorithm and its constants come from fdlibm's e_exp.c, which carries this notice:
//
//   ====================================================
//   Copyright (C) 2004 by Sun Microsystems, Inc. All rights reserved.
//
//   Permission to use, copy, modify, and distribute this
//   software is freely granted, provided that this notice
//   is preserved.
//   ====================================================
//
// Portable exp: the fdlibm algorithm (e_exp.c) in plain double arithmetic. JavaScript engines do not agree on
// Math.exp (Node 26 is within 1 ulp, Chrome 159 rounds correctly), so a choice near a threshold could differ between
// a browser and Node. Every engine computes this function bit for bit the same.
const f = new Float64Array(1), u = new Uint32Array(f.buffer);
const LE = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
const HI = LE ? 1 : 0, LO = LE ? 0 : 1;
const ln2HI = [6.93147180369123816490e-01, -6.93147180369123816490e-01];
const ln2LO = [1.90821492927058770002e-10, -1.90821492927058770002e-10];
const halF = [0.5, -0.5];
const P1 = 1.66666666666666019037e-01, P2 = -2.77777777770155933842e-03, P3 = 6.61375632143793436117e-05,
  P4 = -1.65339022054652515390e-06, P5 = 4.13813679705723846039e-08;
const invln2 = 1.44269504088896338700e+00, two1023 = 8.988465674311579539e307, twom1000 = 9.33263618503218878990e-302;
function pow2(hi) { u[HI] = hi >>> 0; u[LO] = 0; return f[0]; }
function exp(x) {
  f[0] = x;
  let hx = u[HI];
  const xsb = hx >>> 31;
  hx &= 0x7fffffff;
  let k = 0, hi = 0, lo = 0;
  if (hx >= 0x40862E42) {
    if (hx >= 0x7ff00000) {
      if (((hx & 0xfffff) | u[LO]) !== 0) return x + x;
      return xsb === 0 ? x : 0;
    }
    if (x > 7.09782712893383973096e+02) return Infinity;
    if (x < -7.45133219101941108420e+02) return 0;
  }
  if (hx > 0x3fd62e42) {
    if (hx < 0x3FF0A2B2) {
      if (x === 1) return Math.E;
      hi = x - ln2HI[xsb]; lo = ln2LO[xsb]; k = 1 - xsb - xsb;
    } else {
      k = Math.trunc(invln2 * x + halF[xsb]);
      hi = x - k * ln2HI[0];
      lo = k * ln2LO[0];
    }
    x = hi - lo;
  } else if (hx < 0x3e300000) {
    if (1.0e300 + x > 1) return 1 + x;
  }
  const t = x * x;
  const twopk = k >= -1021 ? pow2(0x3ff00000 + (k << 20)) : pow2(0x3ff00000 + ((k + 1000) << 20));
  const c = x - t * (P1 + t * (P2 + t * (P3 + t * (P4 + t * P5))));
  if (k === 0) return 1 - ((x * c) / (c - 2) - x);
  const y = 1 - ((lo - (x * c) / (2 - c)) - hi);
  if (k === 1024) return y * 2 * two1023;
  return k >= -1021 ? y * twopk : y * twopk * twom1000;
}

return {exp};
})();
const traits=(function(){
// Personality changes how a bot uses estimates. Difficulty supplies the base clocks.
const PROFILE_FORMAT = "jac-game-profile/1";
const NEUTRAL = Object.freeze({
  aggression: .5, risk: .5, patience: .5, adaptability: .5,
  switching: .5, variety: .5, memory: 0, counter_strength: .5,
});
const TRAITS = Object.freeze(Object.keys(NEUTRAL));
const LEAN = Object.freeze({aggression: .2, risk: .15});
const PREFER_MAX = .15;

const traits = (aggression, risk, patience, adaptability, switching, variety, memory, counter_strength) =>
  Object.freeze({aggression, risk, patience, adaptability, switching, variety, memory, counter_strength});

const PRESETS = Object.freeze({
  aggressor: Object.freeze({name: "Aggressor",
    summary: "Commits early to attacking plans and presses its advantage.",
    traits: traits(.9, .65, .3, .5, .6, .4, 0, .5)}),
  strategist: Object.freeze({name: "Strategist",
    summary: "Weighs the long game, holds a plan and changes only for a clear gain.",
    traits: traits(.5, .35, .8, .7, .3, .3, .3, .5)}),
  survivor: Object.freeze({name: "Survivor",
    summary: "Plays safe, protects what it has and avoids risky plans.",
    traits: traits(.15, .1, .65, .55, .5, .3, 0, .5)}),
  gambler: Object.freeze({name: "Gambler",
    summary: "Takes long shots, varies its openings and switches on a hunch.",
    traits: traits(.6, .95, .25, .4, .75, .95, 0, .5)}),
  rival: Object.freeze({name: "Rival",
    summary: "Learns the player's habits (memory the game keeps) and opens with counters.",
    traits: traits(.55, .5, .5, .85, .6, .5, 1, .85)}),
  general: Object.freeze({name: "General", coordinates: true,
    summary: "Balanced commander that sets directives for specialist roles.",
    traits: traits(.5, .45, .6, .6, .45, .35, .2, .5)}),
});
const PRESET_IDS = Object.freeze(Object.keys(PRESETS));

const own = (map, id) => Object.prototype.hasOwnProperty.call(map, id);
const object = value => value !== null && typeof value === "object" && !Array.isArray(value);
const unit = n => Number.isFinite(n) && n >= 0 && n <= 1;

function preset(pid) {
  if (!PRESET_IDS.includes(pid)) throw new RangeError("unknown personality " + pid + ": use " + PRESET_IDS.join(", "));
  const p = PRESETS[pid];
  const out = {format: PROFILE_FORMAT, id: pid, name: p.name, base: pid,
    traits: {...p.traits}, prefer: {}, avoid: {}, timing: {}};
  if (p.coordinates) out.coordinates = true;
  return out;
}

function check_profile(profile, option_ids = null) {
  if (!object(profile)) return ["the profile is not an object"];
  const problems = [];
  if (profile.format !== PROFILE_FORMAT) problems.push("format is not " + PROFILE_FORMAT);
  const {traits = {}, prefer = {}, avoid = {}, timing = {}, memory_mode = "auto"} = profile;
  if (!object(traits)) return [...problems, "traits must be an object"];
  for (const [k, value] of Object.entries(traits)) {
    if (!TRAITS.includes(k)) problems.push("unknown trait " + k);
    else if (!unit(value)) problems.push("trait " + k + " must be a number from 0 to 1");
  }
  const ids = option_ids === null ? null : new Set(
    object(option_ids) && !option_ids[Symbol.iterator] ? Object.keys(option_ids) : option_ids);
  for (const [name, map] of [["prefer", prefer], ["avoid", avoid]]) {
    if (!object(map)) {
      problems.push(name + " must map options to strengths from 0 to 1");
      continue;
    }
    for (const [id, v] of Object.entries(map)) {
      if (!unit(v)) problems.push(name + " strength for " + id + " must be a number from 0 to 1");
      else if (ids && !ids.has(id)) problems.push(name + " names " + id + ", which the model does not have");
    }
  }
  if (object(prefer) && object(avoid)) {
    for (const id of Object.keys(prefer).sort()) {
      if (own(avoid, id)) problems.push(id + " is both preferred and avoided: keep it in one list");
    }
  }
  if (!["auto", "on", "off"].includes(memory_mode)) problems.push("memory_mode must be auto, on or off");
  if (!object(timing)) problems.push("timing must be an object");
  else for (const [k, v] of Object.entries(timing)) {
    if (!["rethink_every", "commit"].includes(k)) problems.push("unknown timing " + k + ": use rethink_every or commit");
    else if (v !== null && (!Number.isFinite(v) || v < 0)) problems.push("timing " + k + " must be a number of seconds, 0 or more");
  }
  return problems;
}

function traits_of(profile) {
  const out = {...NEUTRAL};
  for (const [k, v] of Object.entries(profile.traits ?? {})) {
    if (TRAITS.includes(k)) out[k] = v;
  }
  return out;
}

// Base times have already been pace-scaled. Explicit overrides are absolute seconds.
function apply_profile(base_style, profile, difficulty_memory) {
  const t = traits_of(profile);
  const st = {...base_style};
  st.rethink_every *= 1.5 - t.adaptability;
  st.commit *= .25 + 1.5 * t.patience;
  st.margin *= .2 + 1.6 * (1 - t.switching);
  st.wildcard = Math.min(.9, st.wildcard * 2 * t.variety);
  st.temperature *= .5 + t.variety;
  st.memory = profile.memory_mode === "off" ? false :
    profile.memory_mode === "on" || Boolean(difficulty_memory) || t.memory > 0;
  for (const k of ["rethink_every", "commit"]) {
    st[k] = Math.max(0, profile.timing?.[k] ?? st[k]);
  }
  st.margin = Math.max(0, st.margin);
  st.temperature = Math.max(.0001, st.temperature);
  return st;
}

function adjustments(profile, tags, ids) {
  const t = traits_of(profile);
  const {prefer = {}, avoid = {}} = profile;
  return Object.fromEntries(Array.from(ids, id => {
    const tag = tags && own(tags, id) ? tags[id] : {};
    const parts = {};
    for (const k of ["aggression", "risk"]) {
      const lean = tag[k] ?? 0;
      const delta = LEAN[k] * (t[k] - .5) * 2 * lean;
      if (delta !== 0) parts[k] = delta;
    }
    if (own(prefer, id)) parts.prefer = PREFER_MAX * prefer[id];
    if (own(avoid, id)) parts.avoid = -PREFER_MAX * avoid[id];
    return [id, {total: Object.values(parts).reduce((a, b) => a + b, 0), parts}];
  }));
}


return {preset, check_profile, traits_of, apply_profile, adjustments};
})();
const controller=(function(){
const {exp} = exponent;
const {preset, check_profile, traits_of, apply_profile, adjustments} = traits;
// Just Another Classifier Game Brain. Time values are in seconds.

const VERSION = "2.0.0";
const FORMAT = "jac-game-brain/1";
const RNG_M = 2147483647;
const TIME_EPS = 1e-9;
const PACE_BASE = 1200;
const STORY_MAX = 64;

const STYLES = Object.freeze({
  easy: Object.freeze({rethink_every: 0, commit: 0, margin: .05, opening: "variety",
    fair_floor: .3, wildcard: .5, reach: .45, temperature: .10, memory: false}),
  normal: Object.freeze({rethink_every: 40, commit: 150, margin: .05, opening: "best",
    fair_floor: .3, wildcard: .3, reach: .3, temperature: .06, memory: false}),
  hard: Object.freeze({rethink_every: 20, commit: 90, margin: .03, opening: "best",
    fair_floor: .3, wildcard: .15, reach: .25, temperature: .04, memory: true}),
});

function seed_state(seed) {
  if (!Number.isSafeInteger(seed)) throw new TypeError("seed must be a safe integer");
  let x = (Math.abs(seed) >>> 0) || 0x9e3779b9;
  for (let i = 0; i < 4; ++i) {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
  }
  return (x >>> 0) % (RNG_M - 1) + 1;
}

class Rng {
  constructor(seed = 1) { this.s = seed_state(seed); }
  next() {
    // The product fits exactly in a double. Math.imul would discard high bits.
    this.s = (this.s * 48271) % RNG_M;
    return this.s;
  }
  randf() { return this.next() / RNG_M; }
  randi(n) {
    if (!Number.isSafeInteger(n) || n <= 0) throw new RangeError("randi needs a positive integer");
    return this.next() % n;
  }
}


const own = (o, key) => Object.prototype.hasOwnProperty.call(o, key);
const get = (o, key, fallback) => o != null && own(o, key) ? o[key] : fallback;
const record = x => x !== null && typeof x === "object" && !Array.isArray(x);
const finite = Number.isFinite;
const unit = n => finite(n) && n >= 0 && n <= 1;
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
const pct = n => Math.trunc(n * 100);
const has = (list, id) => list instanceof Set ? list.has(id) : list.includes(id);
const mapIds = (ids, value) => Object.fromEntries(ids.map(id => [id, value(id)]));
const validList = (xs, test) => Array.isArray(xs) && Array.from(xs).every(test);
const named = s => typeof s === "string" && s.length > 0;

// Sort by Unicode code point, like Python. Keep this order even for integer-like option IDs.
function compareIds(a, b) {
  for (let i = 0; i < a.length && i < b.length;) {
    const x = a.codePointAt(i), y = b.codePointAt(i);
    if (x !== y) return x - y;
    i += x > 0xffff ? 2 : 1;
  }
  return a.length - b.length;
}

function copy(value) {
  if (Array.isArray(value)) return value.map(copy);
  if (record(value)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, copy(v)]));
  return value;
}

function sigmoid(z) {
  if (z >= 0) return 1 / (1 + exp(-z));
  const e = exp(z);
  return e / (1 + e);
}

function dot(w, x) {
  let result = 0;
  for (let i = 0; i < x.length; i++) result += w[i] * x[i];
  if (Number.isNaN(result)) throw new RangeError("feature products overflowed");
  return result;
}

function highest(ids, scores, initial = null) {
  let best = initial;
  for (const id of ids) {
    if (best === null || scores[id] > scores[best]) best = id;
  }
  return best;
}

function validCounters(rules) {
  return validList(rules, r => record(r) && named(r.trait) &&
    (!own(r, "above") || unit(r.above)) && validList(r.options, named) &&
    (!own(r, "note") || typeof r.note === "string"));
}

function validTags(tags) {
  return record(tags) && Object.values(tags).every(t => record(t) &&
    ["aggression", "risk"].every(k => !own(t, k) || (finite(t[k]) && Math.abs(t[k]) <= 1)));
}

function check_model(input) {
  const errors = [];
  if (!record(input)) return ["the model is not an object"];
  const wrapped = input.format === "jac-game-brain/2";
  if (wrapped && own(input, "provenance") && !record(input.provenance))
    errors.push("provenance must be an object");
  if (wrapped && input.provenance?.tags !== undefined && !validTags(input.provenance.tags))
    errors.push("invalid provenance tags");
  const m = wrapped ? input.model : input;
  if (!record(m)) return [...errors, "the model is not an object"];
  if (m.format !== FORMAT) errors.push("format is not " + FORMAT);
  const {kind = "win", features, options} = m;
  if (!["win", "advantage"].includes(kind)) errors.push("kind must be win or advantage");
  if (!validList(features, named) || !features.length) return [...errors, "features must be a list of names"];
  if (!record(options) || !Object.keys(options).length) return [...errors, "options must hold at least one option"];
  const n = features.length;
  const vector = xs => Array.isArray(xs) && xs.length === n && validList(xs, finite);
  for (const [name, weights] of Object.entries(options)) {
    if (!named(name)) errors.push("an option needs a name");
    if (!vector(weights)) errors.push("option " + name + " needs " + n + " finite weights");
  }
  if (kind === "advantage" && !vector(m.value))
    errors.push("an advantage model needs " + n + " finite value weights");
  for (const key of ["prior", "offset"]) {
    if (own(m, key) && (!record(m[key]) || !Object.values(m[key]).every(finite)))
      errors.push(key + " must map options to numbers");
  }
  if (own(m, "pace") && (!finite(m.pace) || m.pace <= 0)) errors.push("pace must be a positive number of seconds");
  if (own(m, "labels") && (!record(m.labels) || !Object.values(m.labels).every(s => typeof s === "string")))
    errors.push("labels must map options to text");
  if (own(m, "counters") && !validCounters(m.counters)) errors.push("invalid counter rules");
  if (own(m, "tags") && !validTags(m.tags)) errors.push("invalid option tags");
  return errors;
}

class Memory {
  constructor(data = null) {
    if (data === null) data = {};
    if (!record(data)) throw new TypeError("memory must be an object");
    const {matches = 0, traits = {}} = data;
    if (!Number.isSafeInteger(matches) || matches < 0) throw new RangeError("matches must be a nonnegative integer");
    if (!record(traits) || !Object.values(traits).every(unit)) throw new RangeError("memory traits must be between 0 and 1");
    this.matches = matches;
    this.traits = {...traits};
  }
  remember(traits, weight = .35) {
    if (!record(traits) || !Object.values(traits).every(unit) || !unit(weight))
      throw new RangeError("observations and memory weight must be between 0 and 1");
    if (this.matches >= Number.MAX_SAFE_INTEGER) throw new RangeError("match count overflow");
    const updated = mapIds(Object.keys(traits).sort(compareIds), key => {
      const old = get(this.traits, key, 0);
      return old + (traits[key] - old) * weight;
    });
    this.traits = {...this.traits, ...updated};
    this.matches++;
  }
  to_dict() { return {matches: this.matches, traits: {...this.traits}}; }
}

// Selection describes the method where the receipt names one. A wildcard can also be best.
function selection_of(receipt) {
  if (!receipt || !record(receipt.utility) || !named(receipt.option)) return null;
  const {utility, option, why} = receipt;
  if (["wildcard", "variety", "counter"].includes(why)) return why;
  const chosen = get(utility, option, null);
  const top = finite(chosen) && Object.values(utility).every(v => chosen >= v);
  if (top) return "top";
  return why === "best_utility" ? "weighted_draw" : why ?? null;
}

function styleFor(model, style, profile) {
  if (typeof style === "string") {
    if (!own(STYLES, style)) throw new RangeError("unknown style " + style + ": use easy, normal, hard or a style object");
    const base = {...STYLES[style]};
    const pace = clamp((model.pace ?? PACE_BASE) / PACE_BASE, .02, 4);
    base.rethink_every *= pace;
    base.commit *= pace;
    return profile ? apply_profile(base, profile, STYLES[style].memory) : base;
  }
  if (profile) throw new TypeError("with a profile, style is the difficulty: easy, normal or hard");
  if (!record(style)) throw new TypeError("style must be a preset name or an object");
  const custom = {...STYLES.normal, ...style};
  for (const key of ["rethink_every", "commit", "margin", "reach", "temperature"]) {
    if (!finite(custom[key]) || custom[key] < 0) throw new RangeError("invalid custom style " + key);
  }
  if (!unit(custom.wildcard) || !unit(custom.fair_floor) || typeof custom.memory !== "boolean" ||
    !["variety", "best"].includes(custom.opening)) throw new RangeError("invalid custom opening, sampling or memory setting");
  return custom;
}

function legalList(allowed) {
  if (allowed !== null && !(allowed instanceof Set) && !Array.isArray(allowed))
    throw new TypeError("allowed must be an array, set or null");
  if (allowed !== null) for (const id of allowed) {
    if (!named(id)) throw new TypeError("allowed needs option names");
  }
}

class Brain {
  static get VERSION() { return VERSION; }

  constructor(model, style = "normal", seed = 1, memory = null, counters = null,
              profile = null, tags = null, fallback = null, trace = false) {
    const problems = check_model(model);
    if (problems.length) throw new TypeError("unusable model: " + problems.join("; "));
    if (model.format === "jac-game-brain/2") {
      tags ??= model.provenance?.tags;
      model = model.model;
    }
    this.model = model;
    this.features = model.features.slice();
    this.ids = Object.keys(model.options).sort(compareIds);
    this.labels = model.labels ?? {};
    if (typeof profile === "string") profile = preset(profile);
    if (profile !== null) {
      const issues = check_profile(profile, this.ids);
      if (issues.length) throw new TypeError("unusable profile: " + issues.join("; "));
    }
    this.profile = profile;
    this.difficulty = typeof style === "string" ? style : "custom";
    this.style = styleFor(model, style, profile);
    this.tags = tags ?? model.tags ?? {};
    if (!validTags(this.tags)) throw new TypeError("invalid option tags");
    this.adjust = profile ? adjustments(profile, this.tags, this.ids) : null;
    if (fallback !== null && !named(fallback)) throw new TypeError("fallback must be an action name or null");
    this.fallback = fallback;
    this.trace = trace ? [] : null;
    this.last_check = null;
    this.extra = null;
    this.extra_parts = null;
    this.rng = new Rng(seed);
    this.memory = memory === null || memory instanceof Memory ? memory : new Memory(memory);
    this.counters = counters ?? model.counters ?? [];
    if (!validCounters(this.counters)) throw new TypeError("invalid counter rules");
    this.current = null;
    this.last_switch = -1e9;
    this.next_think = 0;
    this.story = [];
  }

  label(oid) { return get(this.labels, oid, oid); }

  vector(features) {
    const seq = Array.isArray(features) || (ArrayBuffer.isView(features) && typeof features.length === "number");
    if (!seq && !record(features)) throw new TypeError("features must be a map or a vector");
    if (seq && features.length !== this.features.length)
      throw new RangeError("features: " + features.length + " values for " + this.features.length + " names");
    return this.features.map((name, i) => {
      const v = seq ? features[i] : get(features, name, name === "bias" ? 1 : 0);
      if (!finite(v)) throw new TypeError("feature " + name + " is not a finite number (check for a division by zero)");
      return v;
    });
  }

  score(features, allowed = null) {
    legalList(allowed);
    const x = this.vector(features);
    const m = this.model;
    const advantage = m.kind === "advantage";
    const base = advantage ? sigmoid(dot(m.value, x)) : 0;
    const ids = allowed === null ? this.ids : this.ids.filter(id => has(allowed, id));
    return mapIds(ids, id => {
      const z = dot(m.options[id], x);
      let score = advantage ? clamp(base + z, .01, .99) : sigmoid(z);
      if (m.prior && own(m.prior, id))
        score = clamp(score - get(m.offset, id, 0) + m.prior[id], .01, .99);
      return score;
    });
  }

  utility(scores) {
    return mapIds(Object.keys(scores), id => scores[id] + (this.adjust ? this.adjust[id].total : 0) + get(this.extra, id, 0));
  }

  set_extra(extra, parts = null) {
    if (extra !== null && (!record(extra) || !Object.values(extra).every(finite)))
      throw new TypeError("extra must map options to finite adjustments");
    if (parts !== null && (!record(parts) || !Object.values(parts).every(p => record(p) && Object.values(p).every(finite))))
      throw new TypeError("parts must map options to named adjustments");
    this.extra = extra;
    this.extra_parts = parts;
  }

  _sample(ids, scores, temp) {
    const best = scores[highest(ids, scores)];
    const weights = ids.map(id => exp((scores[id] - best) / Math.max(temp, .0001)));
    let r = this.rng.randf() * weights.reduce((a, b) => a + b, 0);
    for (let i = 0; i < ids.length; i++) {
      r -= weights[i];
      if (r <= 0) return ids[i];
    }
    return ids[ids.length - 1];
  }

  _pick(scores, util, ids) {
    const st = this.style;
    if (st.opening === "variety") {
      const fair = ids.filter(id => scores[id] >= st.fair_floor);
      if (fair.length) return [this.profile ? this._sample(fair, util, .08) : fair[this.rng.randi(fair.length)], "variety"];
    }
    if (this.rng.randf() < st.wildcard) {
      const floor = util[highest(ids, util)] - st.reach;
      const pool = ids.filter(id => util[id] >= floor);
      return [pool[this.rng.randi(pool.length)], "wildcard"];
    }
    return [this._sample(ids, util, st.temperature), "best_utility"];
  }

  _counter(ids) {
    if (!this.style.memory || !this.memory || this.memory.matches < 2 || !this.counters.length) return null;
    const strength = this.profile ? traits_of(this.profile).counter_strength : .5;
    if (this.rng.randf() < .35 * (1.5 - strength)) return null;
    for (const rule of this.counters) {
      if (get(this.memory.traits, rule.trait, 0) <= (rule.above ?? .5)) continue;
      const legal = rule.options.filter(o => ids.includes(o));
      if (legal.length) return [legal[this.rng.randi(legal.length)], rule.note ?? "played this way before", .08 * (.5 + strength)];
    }
    return null;
  }

  _keep(rec, scores, util, why) {
    if (this.profile) {
      const ids = this.ids.filter(id => own(scores, id));
      const adjust = [];
      for (const id of ids) {
        const parts = {...this.adjust[id].parts, ...get(this.extra_parts, id, {})};
        if (Object.keys(parts).length) adjust.push([id, parts]);
      }
      const ranked = ids.filter(id => id !== rec.option)
        .sort((a, b) => util[b] - util[a] || compareIds(a, b));
      Object.assign(rec, {why, raw: scores, utility: util, adjust: Object.fromEntries(adjust),
        best_raw: highest(ids, scores),
        alternatives: ranked.slice(0, 3).map(option => ({option, raw: scores[option], utility: util[option]})),
        profile: this.profile.id ?? null, difficulty: this.difficulty});
      this.last_check = {t: rec.t, kind: rec.kind, why};
    }
    this.trace?.push(rec);
    this.story.push(rec);
    if (this.story.length > STORY_MAX) this.story.shift();
    return rec;
  }

  _no_option(now) {
    let text = this.fallback === null ? "nothing is allowed: waits for the game" :
      "nothing is allowed: the game uses its safe action " + this.label(this.fallback);
    // The optional game-loop wrapper also reports empty checks for plain brains.
    if (!this.profile) {
      const why = "no_legal_option";
      this.last_check = {t: now, kind: "no_option", why};
      return this._keep({t: now, kind: "no_option", option: null, fallback: this.fallback,
        retained: this.current, why, text});
    }
    if (this.current !== null) text += "; keeps " + this.label(this.current) + " for when options return";
    return this._keep({t: now, kind: "no_option", option: null, fallback: this.fallback,
      retained: this.current, score: null, text}, {}, {}, "no_legal_option");
  }

  open(features, now = 0, allowed = null) {
    if (!finite(now)) throw new TypeError("time must be finite");
    const scores = this.score(features, allowed);
    const ids = this.ids.filter(id => own(scores, id));
    if (!this.profile) this.last_check = null;
    if (!ids.length) {
      if (this.profile) return this._no_option(now);
      throw new RangeError("no options allowed");
    }
    const util = this.profile ? this.utility(scores) : scores;
    let [pick, why] = this._pick(scores, util, ids);
    const counter = this._counter(ids);
    let kind = "open", note;
    if (counter && util[counter[0]] >= util[pick] - counter[2]) {
      [pick, note] = counter;
      kind = why = "counter";
    }
    const score = scores[pick];
    const rec = {t: now, kind, option: pick, score};
    if (kind === "counter") {
      rec.note = note;
      rec.text = "opens with " + this.label(pick) + ": you " + note;
    } else rec.text = "opens with " + this.label(pick) + " (rates its chances at " + pct(score) + "%)";
    this.current = pick;
    this.last_switch = now;
    this.next_think = now + this.style.rethink_every;
    return this._keep(rec, scores, util, why);
  }

  think(features, now, allowed = null, can_switch = true) {
    if (!finite(now)) throw new TypeError("time must be finite");
    if (typeof can_switch !== "boolean") throw new TypeError("can_switch must be boolean");
    legalList(allowed);
    if (this.current === null) return this.open(features, now, allowed);
    if (!this.profile) this.last_check = null;
    const st = this.style;
    const from = this.current;
    // A legal replacement must take precedence over the voluntary switching clock.
    if (allowed !== null && !has(allowed, from)) {
      const scores = this.score(features, allowed);
      const ids = this.ids.filter(id => own(scores, id));
      if (!ids.length) return this.profile ? this._no_option(now) : null;
      const util = this.profile ? this.utility(scores) : scores;
      const option = highest(ids, util), score = scores[option];
      const text = "changes to " + this.label(option) + ": " + this.label(from) +
        " is not available now (rates " + this.label(option) + " at " + pct(score) + "%)";
      this.current = option;
      this.last_switch = now;
      this.next_think = now + st.rethink_every;
      return this._keep({t: now, kind: "forced", option, score, from, text}, scores, util, "forced");
    }
    if (st.rethink_every <= 0 || now + TIME_EPS < this.next_think) {
      if (this.profile) this.last_check = st.rethink_every <= 0 ?
        {t: now, kind: "hold", why: "never_rethinks"} :
        {t: now, kind: "hold", why: "waiting", next_think: this.next_think};
      return null;
    }
    const scores = this.score(features, allowed);
    const util = this.profile ? this.utility(scores) : scores;
    this.next_think = now + st.rethink_every;
    const option = highest(this.ids.filter(id => own(scores, id)), util, from);
    const gap = util[option] - util[from];
    const commit_until = this.last_switch + st.commit;
    let why = null;
    if (option === from) why = "current_is_best";
    else if (gap < st.margin) why = "margin_not_met";
    else if (!can_switch) why = "game_blocked_switch";
    else if (now - this.last_switch + TIME_EPS < st.commit) why = "commitment_lock";
    if (why !== null) {
      if (why === "commitment_lock") this.next_think = Math.min(this.next_think, commit_until);
      if (this.profile) this.last_check = {t: now, kind: "hold", why, best: option, gap, commit_until};
      return null;
    }
    const score = scores[option], from_score = scores[from];
    const text = "changes to " + this.label(option) + " (rates it " + pct(score) + "% against " +
      pct(from_score) + "% for " + this.label(from) + ")";
    this.current = option;
    this.last_switch = now;
    return this._keep({t: now, kind: "switch", option, score, from, from_score, text}, scores, util, "better_utility");
  }

  state() {
    return {current: this.current, last_switch: this.last_switch, next_think: this.next_think,
      rng: this.rng.s, story: copy(this.story)};
  }

  restore(data) {
    if (!record(data)) throw new TypeError("brain state must be an object");
    const {current = null, last_switch = -1e9, next_think = 0, rng = this.rng.s, story = []} = data;
    if (current !== null && typeof current !== "string") throw new TypeError("invalid current option");
    if (!finite(last_switch) || !finite(next_think)) throw new TypeError("saved times must be finite");
    if (!Number.isInteger(rng) || rng < 1 || rng >= RNG_M) throw new RangeError("invalid saved rng");
    if (!validList(story, record)) throw new TypeError("story must be an array of receipts");
    const history = copy(story.slice(-STORY_MAX));
    this.current = this.ids.includes(current) ? current : null;
    this.last_switch = last_switch;
    this.next_think = next_think;
    this.rng.s = rng;
    this.story = history;
    this.last_check = null;
  }
}

// Optional game-loop wrapper. A plain brain cannot open on an empty legal set.
// Never execute a retained plan just because the game kept it in memory.
function decide(brain, features, now, allowed = null, can_switch = true) {
  legalList(allowed);
  const unavailable = allowed !== null && !brain.ids.some(id => has(allowed, id));
  let receipt;
  if (!brain.profile && unavailable) {
    if (!finite(now)) throw new TypeError("time must be finite");
    if (typeof can_switch !== "boolean") throw new TypeError("can_switch must be boolean");
    brain.vector(features);
    receipt = brain._no_option(now);
  } else {
    receipt = brain.think(features, now, allowed, can_switch);
  }
  const action = unavailable ? brain.fallback : brain.current;
  return {action, current: brain.current, receipt, check: brain.last_check, selection: selection_of(receipt)};
}


return {VERSION, Brain, decide, check_model, selection_of, Memory, Rng};
})();
return controller;
})();
