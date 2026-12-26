// JAC skirmish commanders. All sensing and orders belong to this game script.
// The trained opening rates four equipment families, not combat orders.
include("/multiplay/skirmish/jac/runtime.js");
const JAC_ROSTER = includeJSON("jac/roster.json");
const JAC_BASE = {factory:"A0LightFactory",lab:"A0ResearchFacility",power:"A0PowerGenerator",
    hq:"A0CommandCentre",oil:"A0ResourceExtractor",tower:"GuardTower1",repair:"A0RepairCentre3"};
var jacSave = "";
var jacState = {};
// A second JAC brain applies designer-written utilities, with a separate legal set on each call.
// Its scores are preferences. Only the four opening scores come from fitted match data.
const JAC_DIRECTOR = (function(){
    let brain=null;
    function create(s) {
        const file=includeJSON("jac/models/tactics.json");
        if (!file||!file.meta||file.meta.id!=="field-director-1"||
            file.features.join(",")!=="bias,ready,baseThreat,exposure,inferior,committed"||
            Object.keys(file.options).sort().join(",")!=="attack,defend,muster")throw new Error("tactical_schema");
        return new WzJAC.Brain(file,{wildcard:0,temperature:0.0001,rethink_every:s.timer/1000,
            commit:jacStyle(s)==="strategist"?24:14,margin:.055},s.seed);
    }
    function restore(s) {
        brain=create(s);
        if(s.director){
            const state=s.director;
            if(!["attack","defend","muster"].includes(state.current) || !Number.isInteger(state.rng) ||
                !Number.isFinite(state.next_think)||!Number.isFinite(state.last_switch))throw new Error("unknown_save");
            brain.restore(state);
        }
    }
    function choose(s,inputs,allowed) {
        try {
            if(!brain) restore(s);
            const pick=WzJAC.decide(brain,inputs,gameTime/1000,allowed,true);
            if(!allowed.includes(pick.action))throw new Error("illegal_order");
            const state=brain.state();
            state.story=state.story.slice(-3);
            s.director=state;
            if(pick.receipt){
                jacTell("JACORDER",{inputs:inputs,allowed:allowed,from:s.mode,action:pick.action,
                    kind:pick.receipt.kind,reason:pick.receipt.why,score:pick.receipt.score});
            }
            return pick.action;
        } catch(e) {
            if(!s.degraded)jacTell("JACFALLBACK",{reason:String(e).slice(0,100)});
            s.degraded=true;
            return allowed.includes("defend")?"defend":allowed.includes("attack")&&inputs.ready>=1?"attack":"muster";
        }
    }
    return {restore:restore,choose:choose};
}());

// Clones have their own saved ID but inherit the source commander's special rules.
function jacStyle(s) {return JAC_ROSTER[s.id].style || s.id;}
function jacTell(tag, data) {
    debug(tag+" "+JSON.stringify(Object.assign({at:gameTime,me:me},data)));
}
function jacOnMap(p) {
    return !!p && Number.isInteger(p.x) && Number.isInteger(p.y) &&
        p.x>=0 && p.y>=0 && p.x<mapWidth && p.y<mapHeight;
}
function jacPlan(seed, id) {
    const c=JAC_ROSTER[id], legal=["FC","FR","MC","MR"];
    try {
        const home=startPositions[me];
        if(!jacOnMap(home))throw new Error("missing_start");
        const x={urban:mapName==="Sk-UrbanDuel"?1:0,x:home.x/mapWidth,y:home.y/mapHeight};
        if (["Sk-UrbanDuel","Sk-Urban-Chaos"].indexOf(mapName)<0) throw new Error("outside_training_maps");
        const file=includeJSON("jac/models/opening.json");
        const m=file.format==="jac-game-brain/2"? file.model:file;
        if (!m || m.features.join(",")!=="bias,urban,x,y" || Object.keys(m.options).sort().join(",")!==legal.join(",")) throw new Error("wrong_model");
        if (![x.x,x.y].every(y=>Number.isFinite(y)&&y>=0&&y<=1)) throw new Error("missing_start");
        const preferred={};preferred[c.plan]=1;
        const profile={format:"jac-game-profile/1",id:id,name:c.name,base:c.profile,traits:{variety:c.style==="wildcard"?1:0},
            prefer:preferred,avoid:{},timing:{}};
        const b=new WzJAC.Brain(file,difficulty===EASY?"easy":difficulty===MEDIUM?"normal":"hard",seed,null,null,profile);
        const p=WzJAC.decide(b,x,gameTime/1000,legal,true);
        if (!p.receipt || legal.indexOf(p.action)<0) throw new Error("illegal_plan");
        jacTell("JACAI",{version:WzJAC.VERSION,commander:id,style:c.style,seed:seed,inputs:x,plan:p.action,reason:p.receipt.why,score:p.receipt.score,selection:p.selection});
        return p.action;
    } catch (err) {
        jacTell("JACFALLBACK",{commander:id,reason:String(err).slice(0,100),plan:c.plan});
        return c.plan;
    }
}
function eventStartLevel() {
    if(jacState && jacState.started)return;
    const ids=Object.keys(JAC_ROSTER).sort();
    const seed=1+syncRandom(1000000);
    const id=JAC_ID==="random"?ids[seed%ids.length]:JAC_ID;
    jacState={started:true,id:id,seed:seed,plan:jacPlan(seed,id),timer:0,attackAt:0,wave:0,nextOrder:0,last:0,builds:0,trained:0,
        studies:0,force:0,contact:null,mode:"muster",waypoint:0,patrol:0,raids:0};
    jacState.timer=difficulty===EASY?4000:difficulty===MEDIUM?2500:1800;
    setTimer("jacTick",jacState.timer);
    jacTick();
}
function eventGameSaving() {jacSave=JSON.stringify(jacState);}
function eventGameLoaded() {
    let s;
    try {
        s=JSON.parse(jacSave||"{}");
        if(s && s.attackAt===undefined)s.attackAt=0;
        if (!s || !Object.keys(JAC_ROSTER).includes(s.id) || (JAC_ID!=="random" && s.id!==JAC_ID) ||
            !["MC","MR","FC","FR"].includes(s.plan)|| ![1800,2500,4000].includes(s.timer)||
            !Number.isInteger(s.seed)||s.seed<1||s.seed>1000000 || !["muster","attack","defend"].includes(s.mode) ||
            s.started!==true || ![s.attackAt,s.wave,s.nextOrder,s.last,s.builds,s.trained,s.studies,s.waypoint,s.patrol,s.raids].every(v=>Number.isSafeInteger(v)&&v>=0) ||
            (s.contact!==null && (!s.contact || !Number.isSafeInteger(s.contact.at) || s.contact.at<0 || s.contact.at>gameTime ||
            !Number.isFinite(s.contact.x) || !Number.isFinite(s.contact.y) || s.contact.x<0 || s.contact.y<0 ||
            s.contact.x>=mapWidth || s.contact.y>=mapHeight)))
            throw new Error("unknown_state");
        JAC_DIRECTOR.restore(s);
    } catch(e) {
        jacTell("JACFALLBACK",{reason:"invalid_saved_commander"});
        return;
    }
    jacState=s;
    removeTimer("jacTick");
    setTimer("jacTick",s.timer);
    jacTell("JACEVENT",{event:"restored",id:s.id,plan:s.plan});
}
function jacDist(a,b) {return Math.abs(a.x-b.x)+Math.abs(a.y-b.y);}
function jacDone(list) {return list.filter(s=>s.status===BUILT);}
function jacBuildings(trucks,c,home,buildings,base,money) {
    const s=jacState;
    const free=trucks.filter(t=>![DORDER_BUILD,DORDER_HELPBUILD,DORDER_LINEBUILD,DORDER_RTR].includes(t.order));
    if(!free.length)return;
    const left=buildings.filter(x=>x.status!==BUILT);
    const oil=enumFeature(me,"OilResource").sort((a,b)=>jacDist(a,home)-jacDist(b,home)||a.id-b.id);
    const claimed={};
    function need(kind,n) {return base[kind].length<n && isStructureAvailable(JAC_BASE[kind],me);}
    function put(t,kind,spot) {
        if (claimed[kind] || !isStructureAvailable(JAC_BASE[kind],me))return false;
        const dest=pickStructLocation(t,JAC_BASE[kind],spot.x,spot.y,2);
        if(!jacOnMap(dest) || !droidCanReach(t,dest.x,dest.y))return false;
        if(!orderDroidBuild(t,DORDER_BUILD,JAC_BASE[kind],dest.x,dest.y))return false;
        s.builds++;claimed[kind]=1;return true;
    }
    for(let k=0;k<free.length;k++) {
        const t=free[k];
        if (need("factory",1)&&put(t,"factory",home))continue;
        if (need("power",Math.max(1,Math.ceil(base.oil.length/4)))&&put(t,"power",home))continue;
        if (need("hq",1)&&put(t,"hq",home))continue;
        if (need("lab",1)&&put(t,"lab",home))continue;
        // Finish a site when its builder has been lost.
        if (left.length && k===0) {
            const near=left.slice().sort((a,b)=>jacDist(a,t)-jacDist(b,t)||a.id-b.id)[0];
            if (droidCanReach(t,near.x,near.y)&&orderDroidObj(t,DORDER_HELPBUILD,near))continue;
        }
        // Keep a recovery shop or the first guard post ahead of a second factory.
        if(money>70 && c.style==="mechanic" && need("repair",1) && put(t,"repair",home))continue;
        if(money>35 && c.style==="architect" && need("tower",1) && put(t,"tower",home))continue;
        if (oil.length && isStructureAvailable(JAC_BASE.oil,me) && (k>0||base.oil.length<5||jacStyle(s)==="industrialist"||!left.length)) {
            // Send only one crew long. The rest still secure the nearest free sites.
            const outpost=c.style==="prospector" && k===0 && base.oil.length>=2;
            const f=(outpost ? oil.slice().reverse() : oil).find(x=>!claimed[x.id]&&droidCanReach(t,x.x,x.y));
            if(f && orderDroidBuild(t,DORDER_BUILD,JAC_BASE.oil,f.x,f.y)){claimed[f.id]=1;s.builds++;continue;}
        }
        if(money<30)continue;
        if(need("lab",c.labs)&&jacStyle(s)==="scientist"&&put(t,"lab",home))continue;
        const capacity=base.oil.length>=7?c.factories:Math.min(2,c.factories);
        if(need("factory",capacity)&&put(t,"factory",home))continue;
        if(need("lab",c.labs)&&put(t,"lab",home))continue;
        if(need("tower",base.oil.length<6?Math.min(1,c.towers):c.towers)){
            const sites=base.oil.slice().sort((a,b)=>jacDist(b,home)-jacDist(a,home)||a.id-b.id);
            const by=base.tower.length===0?home:sites[base.tower.length%Math.max(1,sites.length)]||home;
            if(put(t,"tower",by))continue;
        }
        if(need("repair",1)&&money>110)put(t,"repair",home);
    }
}
function jacTech(labs,money) {
    const s=jacState, flame=s.plan[0]==="F", rocket=s.plan[1]==="R";
    const path=["R-Wpn-MG1Mk1"];
    // Every research ID is from the 4.7.0 multiplayer research table.
    const first={
        mechanic:["R-Sys-Engineering01","R-Struc-RepairFacility"],
        architect:["R-Defense-Tower01","R-Defense-Pillbox01"],
        rocketeer:["R-Wpn-Rocket05-MiniPod","R-Wpn-Rocket01-LtAT"],
        gunner:["R-Wpn-MG2Mk1","R-Wpn-MG-Damage01","R-Wpn-MG-ROF01","R-Wpn-MG3Mk1"],
        firebrand:["R-Wpn-Flamer01Mk1","R-Wpn-Flamer-Damage01","R-Wpn-Flamer-ROF01"],
        armorer:["R-Vehicle-Metals01","R-Vehicle-Body05","R-Vehicle-Prop-Halftracks","R-Vehicle-Metals02"],
        warden:["R-Defense-Tower01"], sentinel:["R-Defense-Tower01","R-Defense-Pillbox01"],
        quartermaster:["R-Sys-Engineering01","R-Struc-PowerModuleMk1"],
        prospector:["R-Sys-Engineering01","R-Vehicle-Engine01"]
    };
    if(first[jacStyle(s)])path.push(...first[jacStyle(s)]);
    path.push(flame?"R-Wpn-Flamer01Mk1":"R-Wpn-MG2Mk1","R-Sys-Engineering01");
    if(jacStyle(s)==="scientist")path.push("R-Struc-Research-Upgrade01","R-Struc-Research-Upgrade02");
    if(jacStyle(s)==="industrialist")path.push("R-Struc-PowerModuleMk1","R-Struc-Power-Upgrade01");
    if(jacStyle(s)==="engineer")path.push("R-Defense-Tower01","R-Defense-Pillbox01");
    path.push(rocket?"R-Wpn-Rocket05-MiniPod":"R-Wpn-Cannon1Mk1","R-Wpn-MG-Damage01","R-Vehicle-Metals01",
        "R-Vehicle-Prop-Halftracks","R-Wpn-MG3Mk1","R-Vehicle-Body05","R-Struc-PowerModuleMk1","R-Defense-Tower01",
        rocket?"R-Wpn-Rocket01-LtAT":"R-Wpn-Cannon2Mk1","R-Struc-RepairFacility","R-Vehicle-Metals02",
        "R-Wpn-MG-Damage03","R-Wpn-MG-ROF01","R-Struc-Factory-Module","R-Wpn-MG4","R-Vehicle-Metals03");
    for(const lab of labs) {
        if(money<0||!structureIdle(lab))continue;
        if(pursueResearch(lab,Array.from(new Set(path))))s.studies++;
        else {
            const choices=enumResearch();
            if(choices.length && pursueResearch(lab,choices[0].id))s.studies++;
        }
    }
}
function jacProduce(base,trucks,army,c,money) {
    const s=jacState;
    const primary=s.plan[0]==="F"?["Flame2","Flame1Mk1"]:["MG4ROTARYMk1","MG3Mk1","MG2Mk1"];
    const secondary=s.plan[1]==="R"?["Rocket-LtA-T","Rocket-Pod"]:["Cannon2A-TMk1","Cannon1Mk1"];
    let builders=trucks.length;
    let remaining=getDroidLimit(me)-enumDroid(me).length;
    for(const f of jacDone(base.factory)){
        const d=getDroidProduction(f);
        if(d){remaining--;if(d.droidType===DROID_CONSTRUCT)builders++;}
    }
    for(const fac of jacDone(base.factory)) {
        if(!structureIdle(fac)||money<0||remaining<=0)continue;
        const reserveCrew=c.style==="quartermaster";
        const cap=Math.min(getDroidLimit(me,DROID_CONSTRUCT),army.length>=6 || reserveCrew?c.trucks:Math.min(c.trucks,c.style==="industrialist"?5:4));
        if(builders<cap && (army.length>=2 || builders<3 || (reserveCrew && builders<4))) {
            if(buildDroid(fac,"Field crew","Body1REC","wheeled01",null,null,"Spade1Mk1")){builders++;remaining--;money-=60;continue;}
        }
        if (army.length>=(c.style==="quartermaster"?3:5) && money<c.reserve)continue;
        const weapons=(s.trained%3===2?secondary.concat(primary):primary.concat(secondary)).concat(["MG1Mk1"]);
        const specialists={
            gunner:["MG4ROTARYMk1","MG3Mk1","MG2Mk1","MG1Mk1"],
            rocketeer:["Rocket-LtA-T","Rocket-Pod"],
            firebrand:["Flame2","Flame1Mk1"],
            armorer:["Cannon2A-TMk1","Cannon1Mk1"]
        };
        // Keep every third vehicle on the opening plan for a mixed formation.
        const choices=specialists[c.style] && s.trained%3!==2 ? specialists[c.style].concat(weapons) : weapons;
        if(!choices.some(x=>componentAvailable(x)))continue;
        const chassis=c.style==="gunner"?["Body1REC"]:["Body5REC","Body1REC"];
        const wheels=c.style==="gunner"?["wheeled01"]:["HalfTrack","wheeled01"];
        if(buildDroid(fac,"Patrol",chassis,wheels,null,null,Array.from(new Set(choices)))){
            remaining--;money-=65;s.trained++;
        }
    }
}

function jacRaid(army,base,c,home) {
    const s=jacState;
    if(!army.length||s.nextOrder>gameTime)return;
    s.nextOrder=gameTime+Math.round(520000/c.pace);
    // All enemy queries explicitly require visibility. Last seen targets expire.
    const seen=enumArea(0,0,mapWidth-1,mapHeight-1,ENEMIES,true).filter(o=>o.type===DROID||o.type===STRUCTURE);
    const wells=jacDone(base.oil).sort((a,b)=>jacDist(b,home)-jacDist(a,home)||a.id-b.id);
    const radius=c.style==="sentinel"?34:c.style==="engineer"?30:19;
    const defend=seen.filter(o=>jacDist(o,home)<radius ||
        (c.style==="warden" && wells.some(w=>jacDist(o,w)<12)))
        .sort((a,b)=>jacDist(a,home)-jacDist(b,home)||a.id-b.id);
    const near=seen.filter(o=>o.type===STRUCTURE);
    const exposed=near.filter(o=>o.stattype===RESOURCE_EXTRACTOR);
    const factories=near.filter(o=>o.stattype===FACTORY);
    const builders=seen.filter(o=>o.type===DROID&&o.droidType===DROID_CONSTRUCT);
    const power=near.filter(o=>o.stattype===POWER_GEN);
    const economic=factories.length?factories:builders.length?builders:power;
    const chosen={opportunist:exposed,saboteur:power,firebrand:builders,spearhead:factories}[c.style];
    const prey=chosen&&chosen.length?chosen:economic.length?economic:near.length?near:seen;
    if(prey.length) {
        const target=prey.slice().sort((a,b)=>jacDist(army[0],a)-jacDist(army[0],b)||a.id-b.id)[0];
        s.contact={at:gameTime,x:target.x,y:target.y};
    }
    if(s.contact && gameTime-s.contact.at>(c.style==="ranger"?15000:45000))s.contact=null;
    // Start guesses are based only on our own position and map bounds.
    const x=mapWidth-1-home.x,y=mapHeight-1-home.y;
    const guesses=[{x:x,y:y},{x:home.x,y:y},{x:x,y:home.y}];
    const waypoint=guesses[s.waypoint%guesses.length];
    if(!prey.length && army.some(t=>jacDist(t,waypoint)<7))s.waypoint++;
    const patrol = [{x:0.25,y:0.25},{x:0.75,y:0.75},{x:0.25,y:0.75},{x:0.75,y:0.25},{x:0.5,y:0.5}];
    const search=patrol[Math.floor(gameTime/36000)%patrol.length];
    const flank={x:Math.floor(mapWidth*search.x),y:Math.floor(mapHeight*search.y)};
    if(s.contact && !prey.length && army.some(u=>jacDist(u,s.contact)<5))s.contact=null;
    const need=c.style==="wildcard"?Math.max(2,c.wave-2)+(s.seed+s.wave*7)%8:c.wave;
    const healthy=army.filter(t=>t.health>c.recover);
    const bold=(c.style==="opportunist" && exposed.length>0) || (c.style==="saboteur" && power.length>0) ||
        (c.style==="firebrand" && builders.length>0) || (c.style==="spearhead" && factories.length>0);
    const caution=jacStyle(s)==="strategist"&&seen.filter(o=>o.type===DROID).length>healthy.length*1.3;
    const legal=["muster"];
    if(defend.length)legal.push("defend");
    else if(!caution && (healthy.length>=Math.max(2,Math.ceil(need*.65))||bold))legal.push("attack");
    const features={ready:Math.min(1.6,healthy.length/need),baseThreat:defend.length?1:0,exposure:bold?1:0,
        inferior:caution?1:0,committed:s.mode==="attack"?1:0};
    const next=JAC_DIRECTOR.choose(s,features,legal);
    if(next==="attack"&&s.mode!=="attack"){
        s.wave++;s.raids++;s.attackAt=gameTime;
        jacTell("JACPLAN",{mode:next,wave:s.wave,force:healthy.length,goal:s.contact?"sighting":"scout"});
    }
    s.mode=next;
    let sent=0;
    for(const u of army){
        if(u.health<=c.recover && jacDone(base.repair).length){if(u.order!==DORDER_RTR)orderDroid(u,DORDER_RTR);continue;}
        let target=defend[0]||s.contact||waypoint;
        if(s.mode==="muster" && sent>=(jacStyle(s)==="opportunist"?2:1))target=home;
        if(s.mode==="muster" && sent===0 && !prey.length && !defend.length && gameTime<260000)
            target={x:Math.floor(mapWidth/2),y:Math.floor(mapHeight/2)};
        if(s.mode==="muster" && !defend.length){
            if(c.style==="vanguard" && sent<3)
                target=s.contact||guesses[sent];
            if(c.style==="marshal")
                target={x:Math.round(home.x*.75+mapWidth*.125),y:Math.round(home.y*.75+mapHeight*.125)};
        }
        if(jacStyle(s)==="wildcard" && !s.contact && s.mode==="attack"&&s.wave%2===0 && s.patrol<3) {
            target={x:Math.floor(mapWidth/2),y:Math.floor(mapHeight/2)};s.patrol++;
        }
        if(s.mode==="attack" && gameTime>480000 && sent%5===4 && !defend.length)target=flank;
        if(s.mode==="attack"&&jacStyle(s)==="engineer"&&army.length>=8&&sent>=army.length-2)target=home;
        if(!defend.length){
            // Different route and reserve rules use only our own base, terrain and sightings.
            if(c.style==="sentinel" && sent<Math.min(3,Math.floor(army.length/2)))target=home;
            if(c.style==="warden" && sent<2 && wells.length)target=wells[sent%wells.length];
            if(c.style==="ranger" && !s.contact && sent<3){
                const sector=patrol[(Math.floor(gameTime/20000)+sent)%patrol.length];
                target={x:Math.floor(mapWidth*sector.x),y:Math.floor(mapHeight*sector.y)};
            }
            if(c.style==="pincer" && s.mode==="attack" && gameTime-s.attackAt<28000){
                const goal=s.contact||waypoint;
                target=sent%2?{x:home.x,y:goal.y}:{x:goal.x,y:home.y};
            }
            if(c.style==="spearhead"&&s.mode==="attack")target=s.contact||waypoint;
        }
        let nearby=null,range=8;
        for(const o of seen) {
            if(o.type!==DROID)continue;
            const distance=jacDist(u,o);
            if(distance<range || (distance===range&&nearby&&o.id<nearby.id)){range=distance;nearby=o;}
        }
        if(nearby && u.order!==DORDER_ATTACK){
            orderDroidObj(u,DORDER_ATTACK,nearby);
            sent++;
            continue;
        }
        if(jacOnMap(target) && u.order!==DORDER_ATTACK && !(target===home && jacDist(home,u)<10) && droidCanReach(u,target.x,target.y))
            orderDroidLoc(u,DORDER_SCOUT,target.x,target.y);
        sent++;
    }
}
function jacTick(){
    const s=jacState,c=JAC_ROSTER[s.id];
    if(!c||!jacOnMap(startPositions[me]))return;
    const base={};
    for (const k of Object.keys(JAC_BASE))base[k]=enumStruct(me,JAC_BASE[k]);
    const home=startPositions[me],trucks=enumDroid(me,DROID_CONSTRUCT),army=enumDroid(me,DROID_WEAPON);
    const cash=()=>playerPower(me)-queuedPower(me);
    jacBuildings(trucks,c,home,enumStruct(me),base,cash());
    if(c.style==="scientist")jacTech(jacDone(base.lab),cash());
    jacProduce(base,trucks,army,c,cash());
    if(c.style!=="scientist")jacTech(jacDone(base.lab),cash());
    jacRaid(army,base,c,home);
    if(gameTime>=s.last+60000){
        s.last+=60000;
        jacTell("JACEVENT",{id:s.id,plan:s.plan,mode:s.mode,builders:trucks.length,combat:army.length,
            oil:jacDone(base.oil).length,factories:jacDone(base.factory).length,labs:jacDone(base.lab).length,
            towers:jacDone(base.tower).length,trained:s.trained,research:s.studies,waves:s.wave,power:cash()});
    }
}
