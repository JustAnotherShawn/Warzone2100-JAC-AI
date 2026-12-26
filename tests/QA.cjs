#!/usr/bin/env node
// Local script contract checks. Run: node tests/QA.cjs <pack>
// The controller, runtime, roster, model and descriptors come from the supplied pack.
// The callbacks below are a small deterministic JS substitute for Warzone, not an engine.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const test = require('node:test');
const { createHash } = require('node:crypto');

const pack = path.resolve(process.argv[2] || path.join(__dirname, '..', 'pack'));
const base = path.join(pack, 'multiplay', 'skirmish');
const classics = ['engineer', 'general', 'industrialist', 'opportunist', 'scientist', 'strategist', 'warlord', 'wildcard'];
const newcomers = ['spearhead','pincer','vanguard','marshal','sentinel','warden','ranger','saboteur',
    'quartermaster','prospector','mechanic','architect','rocketeer','gunner','firebrand','armorer'];
const required = [...classics,...newcomers];
const options = ['FC', 'FR', 'MC', 'MR'];
const bytes = new Map();
function read(name) {
    const file = path.resolve(base, name);
    assert.ok(file.startsWith(base + path.sep), 'include outside the skirmish folder: ' + name);
    if (!bytes.has(file)) bytes.set(file, fs.readFileSync(file, 'utf8'));
    return bytes.get(file);
}
const json = file => JSON.parse(read(file));
const clone = v => JSON.parse(JSON.stringify(v));
const roster = json('jac/roster.json');
const ids = Object.keys(roster).sort();
const entries = [...ids, 'random'];
const inputLog=store=>value=>{store.push({value,before:JSON.stringify(value)});return value;};
const modelDoc = json('jac/models/opening.json');
const raw = modelDoc.model || modelDoc;
const tag = (f, key) => f.log.filter(m => m.tag === key).map(m => m.data);
const actor = (id,x=12,y=12,extra={}) => ({ id, x, y, player:1, type:1, droidType:4, health:100, order:0, ...extra });
const enemy = (id,x,y,extra={}) => actor(id,x,y,{player:2,...extra});
const units = n => Array.from({length:n},(_,i)=>actor(100+i,11+i,12));
const resource = (id,x,y) => enemy(id,x,y,{type:2,stattype:6});
const scripts = new Map();
function fixture(id, setup={}) {
    const f = { log:[], commands:[], timers:[], random:[], reads:[], blocked:[], callbacks:0,
        units:[], visible:[], structures:[], resources:[], cash:400, queued:0, accessible:true,
        powerRejected:false, seed:17, ...setup };
    const docs=[];
    const track=inputLog(docs);
    const starts = [ {x:8,y:118}, {x:12,y:12}, {x:116,y:116}, {x:117,y:11} ];
    if ('home' in setup) starts[1] = setup.home;
    const startsRead = new Set();
    const forbid = name => { f.blocked.push(name); throw new Error('unexpected API: '+name); };
    const own = p => { if (p !== 1) forbid('other player ' + p); };
    const push = (kind,...args) => {
        if (setup.strictOrders) {
            const [id,verb,target] = args;
            if (kind==='build'||kind==='location') {
                const [x,y]=args.slice(-2);
                assert.ok(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&y>=0&&x<S.mapWidth&&y<S.mapHeight,'order outside the map');
                assert.ok(S.droidCanReach(null,x,y),'order to an unreachable location');
            }
            if (kind==='object'&&verb===S.DORDER_ATTACK)
                assert.ok(f.visible.some(d=>d.id===target),'attack on a hidden id');
            const pool=kind==='produce'||kind==='research'?f.structures:f.units;
            assert.ok(pool.some(d=>d.id===id&&d.player===S.me),'order for an object outside this player');
        }
        f.commands.push({kind,args:clone(args)});
        return !f.powerRejected;
    };
    const S = {
        me:1, maxPlayers:4, mapWidth:128, mapHeight:128, mapName:'Sk-UrbanDuel', gameTime:2,
        EASY:1, MEDIUM:2, HARD:3, INSANE:4, difficulty:setup.difficulty || 2,
        BUILT:1, BEING_BUILT:0, DROID:1, STRUCTURE:2, DROID_CONSTRUCT:3, DROID_WEAPON:4, DROID_ANY:-1, DROID_CYBORG:12, DROID_SENSOR:13,
        FACTORY:5, RESOURCE_EXTRACTOR:6, POWER_GEN:7, ENEMIES:-2, RESEARCH_LAB:8, HQ:9,
        DORDER_BUILD:31,DORDER_HELPBUILD:32,DORDER_LINEBUILD:33,DORDER_RTR:34,DORDER_ATTACK:35,DORDER_SCOUT:36,
        startPositions:new Proxy(starts,{get:(o,k)=>{if (typeof k==='string' && /^\d+$/.test(k)) startsRead.add(Number(k)); return o[k];}}),
        playerData:new Proxy([{isHuman:true},{isAI:true},{isAI:true},{}],{get:(o,k)=>{
            if (typeof k==='string' && /^\d+$/.test(k) && k!=='1') forbid('other player metadata');
            return o[k];
        }}),
        isSpectator:i=>i===0, allianceExistsBetween:(a,b)=>a===b,
        debug(line) {
            const match=String(line).match(/^(JAC[A-Z]*) (\{.*\})$/);
            if (match) f.log.push({tag:match[1],data:JSON.parse(match[2])});
        },
        syncRandom(n) {
            assert.ok(Number.isInteger(n)&&n>0); f.random.push(n);
            return f.seed % n;
        },
        setTimer(name,ms) { f.timers.push({name,ms}); },
        removeTimer(name) { f.timers=f.timers.filter(t=>t.name!==name); },
        playerPower(p) { own(p);return f.cash; },
        queuedPower(p) { own(p);return f.queued; },
        getDroidLimit(p,type) { own(p);return type===3 ? (f.builderCap??15) : (f.unitCap??150); },
        getDroidProduction(factory) { own(factory.player); return factory.subject ? clone(factory.subject) : null; },
        countDroid(type,p) { if (p!==undefined) own(p); return f.units.filter(u=>type===undefined||type===-1||u.droidType===type).length; },
        enumRange(x,y,r,filter,seen) {
            if (seen!==true||filter!==-2) forbid('unfiltered range');
            f.reads.push([x,y,r,filter,seen]);
            return f.visible.filter(d=>(d.x-x)**2+(d.y-y)**2<=r*r);
        },
        enumDroid(p,t) { own(p);return f.units.filter(d=>t===undefined||t===-1||d.droidType===t); },
        enumStruct(p,t) { own(p);return f.structures.filter(b=>t===undefined||b.name===t||b.stattype===t); },
        enumFeature(p) { own(p);return f.resources.slice(); },
        enumArea(x,y,x2,y2,filter,seen) {
            if (seen!==true || filter!==-2) forbid('unfiltered area');
            f.reads.push([x,y,x2,y2,filter,seen]);
            return f.visible.filter(d => d.x>=x&&d.y>=y&&d.x<=x2&&d.y<=y2);
        },
        enumResearch:()=>[], structureIdle:b=>b.idle!==false,
        isStructureAvailable:(name,p)=>{own(p);return true;}, componentAvailable:()=>true,
        pickStructLocation:(u,t,x,y)=>({x,y}), droidCanReach:(unit,x,y)=>f.accessible && !(f.unreachable||[]).some(p=>p.x===x&&p.y===y),
        orderDroidBuild:(u,o,n,x,y)=>push('build',u.id,o,n,x,y),
        orderDroidObj:(u,o,t)=>push('object',u.id,o,t.id),
        orderDroidLoc:(u,o,x,y)=>push('location',u.id,o,x,y),
        orderDroid:(u,o)=>push('order',u.id,o),
        buildDroid:(b,name,...design)=>push('produce',b.id,name,...design),
        pursueResearch:(l,q)=>push('research',l.id,q),
        includeJSON(name) {
            if (name==='jac/roster.json' && setup.roster) return track(clone(setup.roster));
            if (name==='jac/models/tactics.json' && 'tactics' in setup) {
                if (!setup.tactics) throw Error('tactics unavailable');
                return track(clone(setup.tactics));
            }
            if (name==='jac/models/opening.json' && 'model' in setup) {
                if (!setup.model) throw Error('model unavailable');
                return track(clone(setup.model));
            }
            return track(json(name));
        },
        include(name) {
            if (name.endsWith('nb_generic.js')) forbid('stock AI dependency');
            assert.ok(name.startsWith('/multiplay/skirmish/'),name);
            evaluate(name.slice('/multiplay/skirmish/'.length));return true;
        },
    };
    for (const name of ['enumBlips','setPower','enableResearch','setDroidLimit','completeResearch','extraPowerTime','addDroid','setRevealStatus','setPowerModifier','receiveAllEvents','getObject','donatePower','hackGetObj','setAlliance','addStructure','setExperienceModifier','removeObject','setDroidExperience']) {
        S[name]=()=>forbid(name);
    }
    const context=vm.createContext(S,{codeGeneration:{strings:false,wasm:false}});
    const evaluate=file=>{
        if(!scripts.has(file))scripts.set(file,new vm.Script(read(file),{filename:file}));
        scripts.get(file).runInContext(context,{timeout:1000});
    };
    S.rejectRandom=()=>forbid('Math.random');
    vm.runInContext('Math.random = rejectRandom',context);
    if (setup.syntheticEntry) {
        // The creator case uses the regular controller in a fresh VM. No game files are written.
        const source = 'const JAC_ID = '+JSON.stringify(id)+'; include("/multiplay/skirmish/jac/controller.js");';
        vm.runInContext(source,context,{timeout:1000});
    } else {
        const descriptor=json('jac_'+id+'.json').AI;
        evaluate(descriptor.js);
    }
    f.S=S; f.start=()=>S.eventStartLevel(); f.starts=startsRead;
    f.poll=ms=>{S.gameTime=ms;S.jacTick();};
    f.onlyOwn=()=>{
        assert.deepEqual(f.blocked,[]);
        assert.deepEqual([...f.starts],[f.S.me],id+' consulted a different player start');
        for(const {value,before} of docs)assert.equal(JSON.stringify(value),before,'mutated an input document');
    };
    return f;
}

test('Every roster identity and the Random selector resolve to their own packaged files',()=>{
    for(const id of required) assert.ok(ids.includes(id),'missing expected style '+id);
    assert.ok(!ids.includes('random'),'Random cannot draw itself');
    assert.equal(new Set(ids.map(x=>x.toLowerCase())).size,ids.length);
    assert.deepEqual(fs.readdirSync(base).filter(n=>/^jac_.*\.json$/.test(n)).sort(),entries.map(id=>'jac_'+id+'.json').sort());
    const names=new Set();
    for(const id of entries){
        const d=json('jac_'+id+'.json').AI;
        assert.equal(d.js,'jac_'+id+'.js');
        assert.ok(d.name?.trim() && d.tip?.trim() && !names.has(d.name));
        names.add(d.name);
        if(roster[id]){
            assert.equal(d.name,'JAC '+roster[id].name);
            assert.ok(options.includes(roster[id].plan));
            const sig=['wave','pace','trucks','factories','labs','towers','reserve','recover'].map(k=>roster[id][k]);
            assert.ok(sig.every(Number.isFinite));
            assert.ok(roster[id].wave>0&&roster[id].pace>0&&roster[id].recover>=0&&roster[id].recover<=100);
            assert.ok(required.includes(roster[id].style || id),'unknown behavior for '+id);
        }
    }
    assert.deepEqual(raw.features,['bias','urban','x','y']);
    assert.deepEqual(Object.keys(raw.options).sort(),options);
});
test('All standalone scripts make a legal setup-only decision under both training maps and all difficulties',()=>{
    for(const id of ids)for(const difficulty of [1,2,3,4])for(const map of ['Sk-UrbanDuel','Sk-Urban-Chaos']){
        const f=fixture(id,{difficulty});f.S.mapName=map;f.start();
        const rec=tag(f,'JACAI');
        assert.equal(rec.length,1,'missing decision for '+id+': '+JSON.stringify(f.log));
        const r=rec[0];
        assert.equal(r.commander,id);assert.equal(r.style,roster[id].style);assert.equal(f.S.jacState.id,id);
        assert.equal(r.plan,f.S.jacState.plan);
        assert.ok(options.includes(r.plan));
        assert.deepEqual(r.inputs,{urban:map==='Sk-UrbanDuel'?1:0,x:12/128,y:12/128});
        const values=[1,r.inputs.urban,r.inputs.x,r.inputs.y];
        const score=1/(1+Math.exp(-raw.options[r.plan].reduce((sum,v,i)=>sum+v*values[i],0)));
        assert.ok(Math.abs(r.score-score)<1e-12,'selected score disagrees with weights');
        assert.ok(r.reason&&r.selection);assert.deepEqual([...f.starts],[1]);
        assert.equal(f.timers.length,1);
        assert.equal(f.timers[0].ms,f.S.jacState.timer);
        f.onlyOwn();
    }
});
test('Random draws one identity per game, all roster identities reachable and identical seeds agree',()=>{
    const selected=new Set();
    for(let seed=0;seed<ids.length*2;seed++){
        const f=fixture('random',{seed}); f.start(); const g=fixture('random',{seed});g.start();
        assert.equal(f.random.length,1);assert.ok(ids.includes(f.S.jacState.id));
        assert.equal(f.S.jacState.id,g.S.jacState.id);assert.equal(f.S.jacState.plan,g.S.jacState.plan);
        selected.add(f.S.jacState.id);
    }
    assert.deepEqual([...selected].sort(),ids);
});
test('Save and restore work in a fresh script scope, replacing an engine-restored timer without reroll',()=>{
    for(const id of entries){
        const f=fixture(id,{seed:42});f.start();
        f.S.jacState.wave=2; f.S.eventGameSaving();
        const g=fixture(id,{seed:77});g.S.jacSave=f.S.jacSave;
        g.timers=clone(f.timers);
        g.S.eventGameLoaded();g.S.eventGameLoaded();
        assert.equal(g.random.length,0,'load rerolled '+id);assert.equal(g.timers.length,1,'duplicate tick '+id);
        assert.deepEqual(clone(g.S.jacState),clone(f.S.jacState));
        assert.equal(g.timers[0].ms,f.timers[0].ms);
        assert.equal(tag(g,'JACAI').length,0);
    }
});
test('Duplicate initialization cannot reroll Random or register a second tick',()=>{
    const f=fixture('random');f.start();const initial=clone(f.S.jacState);f.seed++;
    f.start();assert.equal(f.random.length,1);assert.equal(f.timers.length,1);
    assert.deepEqual(clone(f.S.jacState),initial);
});
test('Malformed saved JSON produces a bounded refusal, without a new RNG draw',()=>{
    const f=fixture('random'); f.S.jacSave='{';
    f.S.eventGameLoaded();
    assert.equal(f.random.length,0);
    assert.equal(tag(f,'JACFALLBACK').length,1);
});
test('An absent own spawn cannot raise an uncaught exception or issue a map order',()=>{
    const f=fixture('general',{home:undefined}); f.start();
    assert.equal(tag(f,'JACAI').length,0);
    assert.equal(tag(f,'JACFALLBACK').length,1);
    assert.equal(f.commands.length,0);
});
test('Out-of-domain and invalid model inputs fall back safely for every commander',()=>{
    for(const id of ids) for(const setup of [{model:null},{model:{...raw,features:['bias','x']}},{home:{x:-2,y:4}},{home:{x:NaN,y:4}},{unfamiliar:true}]){
        const f=fixture(id,setup);if(setup.unfamiliar)f.S.mapName='Unknown'; f.start();
        assert.equal(tag(f,'JACAI').length,0,id);
        assert.equal(tag(f,'JACFALLBACK').length,1,id);assert.equal(f.S.jacState.plan,roster[id].plan);
        assert.deepEqual(f.commands,[]); f.onlyOwn();
    }
});

test('Runtime ties, forced changes and empty legal options are deterministic',()=>{
    const runtime=fixture('general').S.WzJAC;
    const tie = keys=>({...raw,options:Object.fromEntries(keys.map(k=>[k,[0,0,0,0]]))});
    const x={urban:1,x:.3,y:.7};
    for(const seed of [1,42,999999]){
        const a=new runtime.Brain(tie(options),'hard',seed);
        const b=new runtime.Brain(tie(options.slice().reverse()),'hard',seed);
        const opening=runtime.decide(a,x,0,options,true);
        const again=runtime.decide(b,x,0,options.slice().reverse(),true);
        assert.ok(options.includes(opening.action));
        assert.equal(opening.action,again.action);
        assert.equal(opening.receipt.score,.5);
        assert.ok(Object.values(a.score(x, options)).every(p=>p===.5));
        const other=options.find(k=>k!==opening.action);
        const forced=runtime.decide(a,x,1,[other],false);
        assert.equal(forced.action,other);assert.equal(forced.receipt.kind,'forced');
        const unavailable=runtime.decide(a,x,2,[],false);
        assert.equal(unavailable.action,null);
    }
});
test('Distinct styles affect observable attack timing under the same observations',()=>{
    const modes={};
    for(const id of ids){
        const f=fixture(id,{units:units(4),seed:23});f.start();
        modes[id]=[f.S.jacState.mode,f.S.jacState.nextOrder];
        f.onlyOwn();
    }
    assert.ok(new Set(Object.values(modes).map(x=>x[1])).size>=4,'commander cadence collapsed');
    assert.notEqual(modes.warlord[0],modes.industrialist[0],'early aggressor and economy commander are behaving identically');
});
test('No unseen player state, precise opposing spawn, or privileged query is used to choose a scout order',()=>{
    const f=fixture('warlord',{units:units(8)});f.start();
    assert.deepEqual([...f.starts],[1],'enemy or other slot start position was read');
    assert.ok(f.reads.length,'no visibility-filtered scan observed');
    assert.equal(f.S.jacState.contact,null);
    assert.ok(f.commands.every(c=>c.kind!=='object'),'no hidden target may be selected');
    f.onlyOwn();
});
test('A visible contact expires after 45 simulation seconds, even with no new sightings',()=>{
    const f=fixture('general',{units:units(9),visible:[resource(31,63,58)]});f.start();
    assert.ok(f.S.jacState.contact);assert.equal(f.S.jacState.contact.x,63);
    f.visible=[];f.poll(49002);
    assert.equal(f.S.jacState.contact,null);
    f.onlyOwn();
});
test('Visible close threats can be defended against, unseen object ids cannot be targeted',()=>{
    const f=fixture('general',{units:units(5),visible:[enemy(52,13,13)]});f.start();
    const targets=f.commands.filter(c=>c.kind==='object').map(c=>c.args[2]);
    assert.ok(targets.length>0);assert.deepEqual([...new Set(targets)],[52]);
    f.visible=[];f.commands=[];f.poll(25002);
    assert.ok(f.commands.every(c=>c.kind!=='object'));
    f.onlyOwn();
});
test('Reversing an equal-distance defence tie cannot change the tactical order',()=>{
    const run=visible=>{
        const f=fixture('general',{units:[actor(10,12,12)],visible});f.start();
        return f.commands.filter(c=>c.kind==='location'||c.kind==='object');
    };
    const threats=[enemy(71,13,15),enemy(56,15,13)];
    const actions=run(threats);assert.ok(actions.length);
    assert.deepEqual(actions,run(threats.slice().reverse()),'equal-distance threat selection depends on enumeration order');
});
test('No inaccessible construction or scouting orders; rejected orders are not counted as accepted',()=>{
    const a=fixture('general',{accessible:false,units:[actor(1,11,12,{droidType:3}),...units(7)]});
    a.start();assert.equal(a.commands.length,0);a.onlyOwn();
    const b=fixture('general',{powerRejected:true,units:[actor(2,11,12,{droidType:3})]});
    b.start();assert.ok(b.commands.some(c=>c.kind==='build'));assert.equal(b.S.jacState.builds,0);
    b.onlyOwn();
});
function ownBuilding(id,name,stattype,extra={}) {
    return {id,name,stattype,player:1,type:2,x:12,y:10,status:1,health:100,idle:true,...extra};
}
const trucks=n=>Array.from({length:n},(_,i)=>actor(i+10,10,13+i,{droidType:3,order:31}));
test('The queue counts constructor jobs toward the builder target without cancelling one',()=>{
    const f=fixture('general',{units:[...trucks(roster.general.trucks-1),...units(6)],
        structures:[ownBuilding(1,'A0LightFactory',5,{idle:false,subject:{droidType:3}}),ownBuilding(2,'A0LightFactory',5),ownBuilding(3,'A0CommandCentre',9)]});
    f.start();
    const orders=f.commands.filter(o=>o.kind==='produce');
    assert.ok(!orders.some(o=>o.args.includes('Spade1Mk1')),'a constructor already in production was ignored');
    assert.ok(!orders.some(o=>o.args[0]===1),'an occupied factory was given an order');f.onlyOwn();
});
test('A commander with no spendable power does not start factory production or research',()=>{
    const f=fixture('scientist',{cash:75,queued:120,structures:[ownBuilding(1,'A0LightFactory',5),ownBuilding(2,'A0ResearchFacility',8)]});
    f.start();assert.ok(!f.commands.some(c=>c.kind==='produce'||c.kind==='research'));
});

test('Tactical brain chooses only allowed actions, forces an illegal attack to change, and uses no hidden features',()=>{
    const tactical=json('jac/models/tactics.json');
    assert.deepEqual(tactical.features,['bias','ready','baseThreat','exposure','inferior','committed']);
    assert.deepEqual(Object.keys(tactical.options).sort(),['attack','defend','muster']);
    const f=fixture('warlord',{units:units(8)});
    f.start(); assert.equal(f.S.jacState.mode,'attack');
    f.visible=[enemy(44,14,15)]; f.poll(6102);
    assert.equal(f.S.jacState.mode,'defend');
    const orders=tag(f,'JACORDER');
    assert.equal(orders.length,2);
    assert.equal(orders[1].kind,'forced');
    assert.ok(!orders[1].allowed.includes('attack'));
    for(const item of orders){
        assert.deepEqual(Object.keys(item.inputs).sort(),tactical.features.slice(1).sort());
        assert.ok(item.allowed.includes(item.action));
        assert.ok(Object.values(item.inputs).every(Number.isFinite));
        assert.ok(Number.isFinite(item.score) && item.score>=0 && item.score<=1);
    }
    assert.deepEqual([...f.starts],[1]);f.onlyOwn();
});
test('Visible oil and local danger elicit different responses with the same unit count',()=>{
    const f=fixture('opportunist',{units:units(2),visible:[resource(51,94,97)]});
    f.start();
    const seen=tag(f,'JACORDER').at(-1);
    assert.equal(seen.inputs.exposure,1);assert.ok(seen.allowed.includes('attack'));
    const g=fixture('general',{units:units(2),visible:[resource(51,94,97)]});
    g.start();
    const other=tag(g,'JACORDER').at(-1);
    assert.equal(other.inputs.exposure,0);assert.deepEqual(other.allowed,['muster']);
});
test('A tactical continuation restored in a fresh VM gives the same commands, modes and bounded history',()=>{
    const setup={units:units(8),seed:26};
    const first=fixture('warlord',setup);first.start(); first.visible=[resource(57,80,91)];first.poll(7002);
    first.S.eventGameSaving();
    const second=fixture('warlord',setup);second.S.gameTime=7002;
    second.S.jacSave=first.S.jacSave;second.timers=clone(first.timers);second.S.eventGameLoaded();
    assert.equal(second.timers.length,1);assert.deepEqual(second.random,[]);
    assert.deepEqual(clone(first.S.jacState),clone(second.S.jacState));
    first.commands=[]; first.log=[]; second.log=[];
    for(let turn=2;turn<=17;turn++){
        const visible=turn%2 ? [enemy(50,14,10)] : [];
        first.visible=visible;second.visible=visible;
        first.poll(7000*turn+2);second.poll(7000*turn+2);
        assert.deepEqual(clone(first.S.jacState),clone(second.S.jacState));
        assert.ok(first.S.jacState.director.story.length<=3);
    }
    assert.deepEqual(first.commands,second.commands);
    assert.deepEqual(tag(first,'JACORDER'),tag(second,'JACORDER'));first.onlyOwn();second.onlyOwn();
});
test('A missing tactical file is logged once and a safe defence remains available',()=>{
    const f=fixture('general',{units:units(6),visible:[enemy(18,15,12)],tactics:null});
    f.start();f.poll(10500);f.poll(20500);
    assert.equal(tag(f,'JACFALLBACK').length,1);assert.equal(f.S.jacState.mode,'defend');f.onlyOwn();
});
test('Invalid save slots and fractional array indexes are rejected before a tactical update',()=>{
    const f=fixture('general',{units:units(7)});f.start();f.S.eventGameSaving();
    for(const edit of [{id:'bogus'},{id:'constructor'},{seed:0},{mode:'intrude'},{waypoint:.5},{timer:14}]){
        const g=fixture('general',{units:units(7)});
        g.S.jacSave=JSON.stringify({...JSON.parse(f.S.jacSave),...edit});
        g.S.eventGameLoaded();
        assert.equal(tag(g,'JACFALLBACK').length,1,'accepted '+JSON.stringify(edit));
        assert.deepEqual(g.random,[]);
    }
});
test('One remaining unit slot cannot start two factory orders on the same tick',()=>{
    const g=fixture('general',{units:[...trucks(5),...units(6)],unitCap:12,structures:[
        ownBuilding(1,'A0LightFactory',5),ownBuilding(2,'A0LightFactory',5),ownBuilding(3,'A0CommandCentre',9)]});
    g.start();assert.ok(g.commands.filter(c=>c.kind==='produce').length<=1);
});

test('A malformed saved contact cannot direct units beyond the playable map',()=>{
    const f=fixture('warlord',{units:units(8)}); f.start();f.S.eventGameSaving();
    const g=fixture('warlord',{units:units(8)});
    g.S.jacSave=JSON.stringify({...JSON.parse(f.S.jacSave),contact:{at:2,x:201,y:17}});
    g.S.eventGameLoaded();g.poll(14002);
    for(const c of g.commands.filter(c=>c.kind==='location')){
        const [, ,x,y]=c.args;
        assert.ok(Number.isInteger(x)&&Number.isInteger(y)&&x>=0&&x<g.S.mapWidth&&y>=0&&y<g.S.mapHeight,'outside the map: '+x+','+y);
    }
});
test('Identical openings with equal model weights never depend on JSON key order',()=>{
    const tied=keys=>({...raw,options:Object.fromEntries(keys.map(id=>[id,[0,0,0,0]]))});
    for(const id of ids) {
        const p=fixture(id,{model:tied(options),seed:104});p.start();
        const q=fixture(id,{model:tied([...options].reverse()),seed:104});q.start();
        assert.equal(tag(p,'JACAI').length,1);
        assert.deepEqual(tag(p,'JACAI'),tag(q,'JACAI'));
        assert.equal(tag(p,'JACAI')[0].score,.5);
    }
});
test('An available recovery site diverts damaged units from the attack',()=>{
    const f=fixture('general',{units:[actor(11,17,14,{health:5}),...units(6)],structures:[ownBuilding(33,'A0RepairCentre3',77)]});
    f.start();
    const actions=f.commands.filter(c=>c.args[0]===11);
    assert.ok(actions.some(c=>c.kind==='order' && c.args[1]===f.S.DORDER_RTR));
    assert.ok(!actions.some(c=>c.kind==='location'||c.kind==='object'));
});
test('An already queued unit reserves the last available unit slot',()=>{
    const f=fixture('general',{units:[...trucks(5),...units(6)],unitCap:12,structures:[
        ownBuilding(1,'A0LightFactory',5,{idle:false,subject:{droidType:4}}),
        ownBuilding(2,'A0LightFactory',5),ownBuilding(3,'A0CommandCentre',9)]});
    f.start();
    assert.equal(f.commands.filter(c=>c.kind==='produce').length,0,'busy production ignored at the global unit limit');
});

// Simulate an editor adding one more personality by copying a style. No test result is
// derived from the roster's size except the number of Random draws required to cover it.
test('Creator-added Warlord clone stays independently selectable, restorable and eligible for Random',()=>{
    const id = 'qaextra';
    assert.ok(!Object.hasOwn(roster,id),'test id already used by the pack');
    const extra = {...roster,[id]:{...roster.warlord,style:'warlord',name:'Test captain'}};
    const before = JSON.stringify(extra);
    const sample = {seed:45,units:units(5),visible:[resource(511,92,75)]};
    const original = fixture('warlord',sample);
    const added = fixture(id,{...sample,syntheticEntry:true,roster:extra});
    original.start(); added.start();
    assert.equal(added.S.jacState.id,id);
    assert.equal(tag(added,'JACAI')[0]?.commander,id);
    assert.equal(tag(added,'JACAI')[0]?.style,'warlord');
    assert.equal(added.S.jacState.mode,original.S.jacState.mode);
    assert.deepEqual(added.commands,original.commands);
    assert.deepEqual(tag(added,'JACORDER'),tag(original,'JACORDER'));
    added.S.eventGameSaving();
    const back = fixture(id,{syntheticEntry:true,roster:extra});
    back.S.jacSave=added.S.jacSave; back.S.eventGameLoaded();
    assert.deepEqual(clone(back.S.jacState),clone(added.S.jacState));
    assert.equal(back.timers.length,1); assert.deepEqual(back.random,[]);
    const discovered=new Set();
    for(let seed=0;seed<Object.keys(extra).length;seed++){
        const f=fixture('random',{roster:extra,seed}); f.start();
        discovered.add(f.S.jacState.id);
    }
    assert.deepEqual([...discovered].sort(),Object.keys(extra).sort());
    assert.equal(JSON.stringify(extra),before);
    added.onlyOwn();
});

function frozen(value) {
    if(value && typeof value==='object'){
        for (const x of Object.values(value)) frozen(x);
        Object.freeze(value);
    }
    return value;
}
function run(id,params={}) {
    const f=fixture(id,{seed:241,strictOrders:true,...params});
    f.start();f.onlyOwn();return f;
}
const productionBase = () => [
    ownBuilding(701,'A0LightFactory',5),
    ownBuilding(702,'A0PowerGenerator',7),
    ownBuilding(703,'A0CommandCentre',9),
    ownBuilding(704,'A0ResearchFacility',8),
];
const newTruck=(id=53)=>actor(id,12,11,{droidType:3});
const items=(f,kind)=>f.commands.filter(c=>c.kind===kind).map(c=>c.args);
const destinations=f=>items(f,'location').map(a=>a.slice(-2));
const hot=(id,x,y,kind)=>enemy(id,x,y,{type:2,stattype:kind});
const at=(a,b)=>a.x===b.x&&a.y===b.y;
const includesPoint=(targets,p)=>targets.some(a=>a[0]===p.x && a[1]===p.y);
const readyArmy=(id,count=12)=>run(id,{units:units(count)});
const director=f=>tag(f,'JACORDER').at(-1);

test('Every commander handles blocked paths, unseen enemies, legal plans and caller-owned inputs without mutation',()=>{
    for(const id of ids) {
        const world=frozen({
            units:[newTruck(),...trucks(2),...units(12)],
            structures:productionBase(), resources:[{id:61,x:20,y:15},{id:62,x:63,y:109}],
            visible:[enemy(611,20,15),hot(612,94,84,5),hot(613,60,87,7)],
        });
        const first=JSON.stringify(world);
        const f=run(id,world);
        assert.equal(JSON.stringify(world),first,id+' altered a caller-owned object');
        assert.ok(f.reads.length>0,id+' did not sense');
        assert.ok(director(f).allowed.includes(f.S.jacState.mode),id+' chose an illegal mode');
        assert.ok(director(f).allowed.includes('defend') && !director(f).allowed.includes('attack'),id+' ignored a close threat');
        f.visible=[]; f.commands=[];f.accessible=false;f.poll(55002);
        assert.equal(f.S.jacState.contact,null,id+' kept an expired contact');
        assert.equal(items(f,'location').length+items(f,'build').length+items(f,'object').length,0,id+' gave a movement or attack order without a route or current sighting');
        f.onlyOwn();
    }
});

test('Saved tactical continuations preserve each identity and retain a bounded decision history',()=>{
    for(const id of entries) {
        const original=run(id,{units:units(9)});
        original.visible=[enemy(880,16,17)];original.poll(12502);
        original.S.eventGameSaving();
        const resumed=fixture(id,{units:units(9),seed:198,strictOrders:true});
        resumed.S.gameTime=12502;
        resumed.S.jacSave=original.S.jacSave;
        resumed.timers=clone(original.timers);
        resumed.S.eventGameLoaded();
        assert.deepEqual(clone(resumed.S.jacState),clone(original.S.jacState),id+' restored a different state');
        assert.deepEqual(resumed.random,[]);assert.equal(resumed.timers.length,1);
        original.log=[];resumed.log=[];original.commands=[];
        for (let n=2;n<=7;n++) {
            const current=n%2?[enemy(881,16,17)]:[];
            for(const f of [original,resumed]){
                f.visible=current;f.poll(n*12500+2);
                assert.ok(f.S.jacState.director.story.length<=3,id+' unbounded history');
            }
        }
        assert.deepEqual(clone(resumed.S.jacState),clone(original.S.jacState),id+' tactical continuation changed');
        assert.deepEqual(resumed.commands,original.commands,id+' different orders after load');
        assert.deepEqual(tag(resumed,'JACORDER'),tag(original,'JACORDER'));
        original.onlyOwn();resumed.onlyOwn();
    }
});

test('General waits for strength, Warlord commits with a smaller group, Industrialist adds builders',()=>{
    const general=readyArmy('general',4),warlord=readyArmy('warlord',4);
    assert.equal(general.S.jacState.mode,'muster');assert.equal(warlord.S.jacState.mode,'attack');
    assert.equal(readyArmy('general',9).S.jacState.mode,'attack');
    const open=id=>run(id,{units:[...trucks(4),...units(3)],structures:productionBase()});
    assert.ok(items(open('industrialist'),'produce').some(x=>x.includes('Spade1Mk1')));
    assert.ok(!items(open('general'),'produce').some(x=>x.includes('Spade1Mk1')));
});
test('Engineer responds farther from home and Scientist researches before ordering an army unit',()=>{
    const alarm=id=>director(run(id,{units:units(8),visible:[enemy(43,35,12)]}));
    assert.ok(alarm('engineer').allowed.includes('defend'));
    assert.ok(!alarm('general').allowed.includes('defend'));
    const priorities=id=>run(id,{units:[...trucks(9),...units(9)],structures:productionBase()}).commands
        .filter(c=>['produce','research'].includes(c.kind)).map(c=>c.kind);
    assert.deepEqual(priorities('scientist'),['research','produce']);
    assert.deepEqual(priorities('general'),['produce','research']);
});
test('Strategist withholds a numerically inferior attack and Wildcard varies readiness by seed',()=>{
    const crowd=Array.from({length:12},(_,i)=>enemy(200+i,60+i,69));
    const forward=id=>director(run(id,{units:units(8),visible:crowd}));
    assert.equal(forward('strategist').inputs.inferior,1);
    assert.ok(!forward('strategist').allowed.includes('attack'));
    assert.ok(forward('general').allowed.includes('attack'));
    const readiness=new Set(Array.from({length:8},(_,seed)=>director(run('wildcard',{units:units(5),seed})).inputs.ready));
    assert.ok(readiness.size>=3,'no material seed variation in Wildcard');
});

// Behavior probes use accepted actions in a shared synthetic situation, never just a roster label.
const factoryTarget=hot(802,91,79,5);
const powerTarget=hot(803,68,88,7);
const oilTarget=resource(804,80,66);
const truckTarget=enemy(805,73,58,{droidType:3});
const objectives=[powerTarget,oilTarget,truckTarget,factoryTarget];
const well=(id,x,y)=>ownBuilding(id,'A0ResourceExtractor',6,{x,y});
const farUnits=n=>units(n).map(d=>({...d,x:d.x+30,y:d.y+18}));
const towards=(f,p)=>destinations(f).filter(a=>a[0]===p.x&&a[1]===p.y).length;
const wave=(id,visible=objectives)=>run(id,{units:farUnits(12),visible});

test('Spearhead pushes the whole wave at a visible factory while General keeps a late flank',()=>{
    const spear=wave('spearhead'), control=wave('general');
    for (const f of [spear,control]) {
        f.commands=[];f.poll(510002);
        assert.equal(f.S.jacState.mode,'attack');
        assert.equal(destinations(f).length,12);
    }
    assert.equal(towards(spear,factoryTarget),12);
    assert.ok(towards(control,factoryTarget)<12);
});
test('Pincer attacks from both sides, then converges on the visible target',()=>{
    const f=wave('pincer',[factoryTarget]);
    assert.equal(f.S.jacState.mode,'attack');
    assert.equal(towards(f,{x:factoryTarget.x,y:12}),6);
    assert.equal(towards(f,{x:12,y:factoryTarget.y}),6);
    f.commands=[];f.poll(30002);
    assert.equal(towards(f,factoryTarget),12);
});
test('Vanguard sends three scouts to different sectors while assembling',()=>{
    const f=readyArmy('vanguard',3);
    assert.equal(f.S.jacState.mode,'muster');
    assert.equal(new Set(destinations(f).map(x=>x.join(','))).size,3);
    assert.equal(destinations(readyArmy('general',3)).length,1);
});
test('Marshal groups at a forward rally point before crossing the map',()=>{
    const f=readyArmy('marshal',5);
    assert.equal(f.S.jacState.mode,'muster');
    assert.equal(towards(f,{x:25,y:25}),5);
    assert.equal(towards(readyArmy('general',5),{x:25,y:25}),0);
});
test('Sentinel retains a home guard and reacts at longer range than Engineer',()=>{
    const f=wave('sentinel');
    assert.equal(towards(f,{x:12,y:12}),3);
    assert.equal(towards(wave('general'),{x:12,y:12}),0);
    const border=[enemy(56,44,12)];
    assert.equal(wave('sentinel',border).S.jacState.mode,'defend');
    assert.notEqual(wave('engineer',border).S.jacState.mode,'defend');
});
test('Warden protects the two most distant wells and answers visible raids',()=>{
    const wells=[well(71,38,23),well(72,82,57),well(73,44,51)];
    const f=run('warden',{units:farUnits(10),structures:wells});
    assert.equal(towards(f,wells[0]),0);
    assert.equal(towards(f,wells[1]),1);
    assert.equal(towards(f,wells[2]),1);
    f.visible=[enemy(844,82,59)];f.commands=[];f.poll(12002);
    assert.equal(f.S.jacState.mode,'defend');
    assert.equal(towards(f,f.visible[0]),10);
});
test('Ranger rotates three patrols and expires a stale report earlier than General',()=>{
    const f=wave('ranger',[]);
    const initial=destinations(f).slice(0,3);
    assert.equal(new Set(initial.map(x=>x.join(','))).size,3);
    f.commands=[]; f.poll(21002);assert.notDeepEqual(destinations(f).slice(0,3),initial);
    const g=wave('general',[oilTarget]);
    f.visible=[oilTarget];f.poll(31002);g.poll(31002);
    assert.ok(at(f.S.jacState.contact,oilTarget));
    for(const bot of [f,g]){bot.visible=[];bot.poll(51002);}
    assert.equal(f.S.jacState.contact,null);
    assert.ok(at(g.S.jacState.contact,oilTarget));
});
test('Saboteur targets power, Opportunist oil, Firebrand builders and General factories',()=>{
    for(const [id,target] of [['saboteur',powerTarget],['opportunist',oilTarget],['firebrand',truckTarget],['general',factoryTarget]]){
        const f=wave(id);
        assert.ok(at(f.S.jacState.contact,target),id);
        assert.equal(towards(f,target),12,id);
    }
});
test('Quartermaster replaces a fourth builder early and protects the reserve from combat production',()=>{
    const factory=(id,n,army,cash)=>items(run(id,{units:[...trucks(n),...units(army)],structures:productionBase(),cash}),'produce');
    assert.ok(factory('quartermaster',3,1,400)[0].includes('Spade1Mk1'));
    assert.ok(!factory('general',3,1,400)[0].includes('Spade1Mk1'));
    const below=roster.quartermaster.reserve-1;
    assert.equal(factory('quartermaster',7,4,below).length,0);
    assert.equal(factory('general',7,4,below).length,1);
    assert.equal(factory('quartermaster',7,4,roster.quartermaster.reserve).length,1);
});
test('Prospector claims one remote reachable well, then the nearest one, leaving unreachable oil alone',()=>{
    const blocked={id:88,x:112,y:113},remote={id:87,x:91,y:87},near={id:86,x:21,y:19};
    const setup={units:[newTruck(),newTruck(55)],structures:[...productionBase(),well(71,17,18),well(72,23,26)],
        unreachable:[blocked],resources:[near,blocked,remote]};
    const order=id=>items(run(id,setup),'build').map(a=>a.slice(-2));
    assert.deepEqual(order('prospector'),[[91,87],[21,19]]);
    assert.deepEqual(order('general'),[[21,19],[91,87]]);
});
test('Mechanic prioritizes a repair shop and recalls damaged units earlier',()=>{
    const first=id=>items(run(id,{units:[newTruck()],structures:productionBase()}),'build')[0][2];
    assert.equal(first('mechanic'),'A0RepairCentre3');
    assert.equal(first('general'),'A0LightFactory');
    const squad={units:[actor(702,65,59,{health:50})],structures:[ownBuilding(303,'A0RepairCentre3',66)]};
    assert.deepEqual(items(run('mechanic',squad),'order'),[[702,34]]);
    assert.equal(items(run('general',squad),'order').length,0);
});
test('Architect puts the first guard tower ahead of the next factory',()=>{
    const next=defended=>items(run('architect',{units:[newTruck()],structures:[...productionBase(),
        ...(defended?[ownBuilding(710,'GuardTower1',52)]:[])]}),'build')[0][2];
    assert.equal(next(false),'GuardTower1');
    assert.equal(next(true),'A0LightFactory');
});
const weapons = [
    ['rocketeer','R-Wpn-Rocket05-MiniPod','Rocket-LtA-T'],
    ['gunner','R-Wpn-MG2Mk1','MG4ROTARYMk1'],
    ['firebrand','R-Wpn-Flamer01Mk1','Flame2'],
    ['armorer','R-Vehicle-Metals01','Cannon2A-TMk1'],
];
for(const [id,tech,firstWeapon] of weapons) test(id+' gives its specialized research and equipment priority',()=>{
    const f=run(id,{units:[...trucks(8),...units(10)],structures:productionBase()});
    const research=items(f,'research')[0][1], production=items(f,'produce')[0];
    assert.equal(research[0],'R-Wpn-MG1Mk1');
    assert.equal(research[1],tech);
    assert.equal(new Set(research).size,research.length);
    assert.equal(production.at(-1)[0],firstWeapon);
    if(id==='gunner'){
        assert.deepEqual(production[2],['Body1REC']);assert.deepEqual(production[3],['wheeled01']);
    }
    if(id==='armorer'){
        assert.equal(production[2][0],'Body5REC');assert.equal(production[3][0],'HalfTrack');
        assert.ok(research.includes('R-Vehicle-Body05')&&research.includes('R-Vehicle-Prop-Halftracks'));
    }
});


test('Every named identity keeps symmetric corner starts and their scout destinations inside a non-square map',()=>{
    const width=151,height=94;
    for(const id of ids)for(const home of [{x:0,y:height-1},{x:width-1,y:0}]){
        const f=fixture(id,{home,units:farUnits(11),strictOrders:true});
        f.S.mapWidth=width; f.S.mapHeight=height;
        f.start(); f.poll(510002);
        const d=tag(f,'JACAI')[0];
        assert.deepEqual(d.inputs,{urban:1,x:home.x/width,y:home.y/height},id);
        assert.ok(destinations(f).length>0,id+' no bounded scout orders');
        f.onlyOwn();
    }
});
test('No commander can start a unit when issued orders and waiting jobs fill the cap',()=>{
    const settings={units:[...trucks(7),...units(8)],unitCap:17,structures:[
        ownBuilding(10,'A0LightFactory',5,{idle:false,subject:{droidType:4}}),
        ownBuilding(11,'A0LightFactory',5),ownBuilding(12,'A0LightFactory',5),
        ownBuilding(13,'A0LightFactory',5),ownBuilding(14,'A0CommandCentre',9)]};
    for(const id of ids){
        const f=run(id,settings);
        const produced=items(f,'produce');
        assert.equal(produced.length,1,id+' should have one free slot');
        assert.ok(produced[0][0]!==10,id+' used an occupied factory');
    }
});
test('All shipped styles generate distinct sequences of game orders on a fixed scenario panel',()=>{
    // No labels, receipt strings, timers, seed, style metadata or state are used as differentiators.
    const examples = [
        {units:units(3)}, {units:units(4)}, {units:units(7)},
        {units:farUnits(12),visible:objectives},
        {units:units(10),visible:Array.from({length:15},(_,i)=>enemy(40+i,73+i,65))},
        {units:[...trucks(8),...units(10)],structures:productionBase()},
        {units:[newTruck()],structures:productionBase()},
        {units:[...trucks(3),...units(1)],structures:productionBase()},
        {units:[newTruck(),newTruck(54)],structures:[...productionBase(),well(66,22,24),well(77,19,16)],resources:[{id:70,x:40,y:41},{id:71,x:79,y:86}]},
        {units:farUnits(10),structures:[well(789,77,46),well(766,22,66)]},
        {units:units(9),visible:[enemy(61,39,12)]},
        {units:farUnits(11).map((u,i)=>({...u,health:16+i*5})),structures:[ownBuilding(905,'A0RepairCentre3',76)]},
    ];
    const traces=new Map();
    for(const id of required){
        const panel=examples.map(s=>{
            const f=run(id,s);
            const first=f.commands.slice();
            f.commands=[];f.poll(510002);
            f.onlyOwn();
            return [first,f.commands];
        });
        const trace=createHash('sha256').update(JSON.stringify(panel)).digest('hex');
        assert.ok(!traces.has(trace),id+' and '+traces.get(trace)+' produced identical commands');
        traces.set(trace,id);
    }
});

test('A malformed start never reaches the opening model, builder or tactical orders',()=>{
    const invalid = [
        undefined, null, {}, {x:-1,y:42}, {x:42,y:-1}, {x:128,y:100}, {x:100,y:128},
        {x:NaN,y:42}, {x:42,y:Infinity}, {x:1.5,y:12}, {x:87,y:32.5}, {x:'12',y:43},
    ];
    for(const home of invalid) {
        const f=fixture('pincer',{home,units:[newTruck(),...units(9)],strictOrders:true});
        f.start();
        assert.equal(tag(f,'JACAI').length,0,'malformed own spawn used for an opening');
        assert.equal(tag(f,'JACFALLBACK').length,1,'missing fallback');
        f.poll(29002);
        assert.equal(f.commands.length,0,'game order attempted despite an invalid start');
        assert.equal(tag(f,'JACORDER').length,0);
        f.onlyOwn();
    }
});
test('The files read from the pack stay unchanged during the suite',()=>{
    for(const [file,body] of bytes)assert.equal(createHash('sha256').update(fs.readFileSync(file)).digest('hex'),createHash('sha256').update(body).digest('hex'),path.basename(file));
});
