"""Build the illustrated Markdown manual from the roster, mixed-match evidence and example edits."""
import csv,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
DOC=ROOT/'docs/commanders'
def load(n):return json.loads(n.read_bytes())
ROSTER=load(ROOT/'pack/multiplay/skirmish/jac/roster.json')
LESSONS=load(DOC/'lessons.json')
LABELS=dict(wave='Wave size',trucks='Trucks',factories='Factories',labs='Research labs',towers='Guard towers',
            reserve='Power reserve',recover='Repair threshold',pace='Order pace')
def clock(v):
    if not v:return 'No attack order'
    t=int(float(v))
    return f'{t//60}:{t%60:02d}'
def overview():
    return '\n'.join(f'| [{ROSTER[k]["name"] if k!="random" else "Random"}]({k}.md) | {title} | {LABELS[field]} · {ROSTER[k if k!="random" else "warlord"][field]} → {value} | {clone} |'
                     for k,_,title,field,value,_,_,_,clone,*_ in LESSONS)
def make():
    with (ROOT/'benchmarks/mixed/paired-seats.csv').open(encoding='utf8') as rows:
        pairs=list(csv.DictReader(rows))
    with (ROOT/'benchmarks/duels.csv').open(encoding='utf8') as rows:
        duels=list(csv.DictReader(rows))
    assert len(pairs)==96 and len(duels)==50
    output=[]
    for i,row in enumerate(LESSONS):
        key,group,title,field,value,why,change,watch,clone,art,_,_=row
        israndom=key=='random'
        base='warlord' if israndom else key
        c=ROSTER[base]
        name='Random' if israndom else c['name']
        fa=LABELS[field]; num=f'{i+1:02d}'
        stats=[]
        for r in pairs:
            if r['name']!=key:continue
            stats.append([r['pair'],r['map'],r['opponents'],r['result'],r['opening'],r['at5_combat'],r['at5_oil_rigs'],clock(r['first_attack_seconds'])])
        assert len(stats)==(0 if israndom else 4)
        single=[r for r in duels if r['entry']==key]
        assert len(single)==2
        duel=' · '.join(r['map']+' '+r['result']+' in '+clock(int(r['duration_ms'])/1000)+(' as '+r['identity'].title() if israndom else '') for r in single)
        lesson=f"""[Field guide](README.md) · {group} · {num} / 25

# {name} · {title}

![{name} strategy diagram. Copy {c['name']} as {clone} and change {fa} from {c[field]} to {value}.](images/{key}.png)

## Why it plays this way

{why}

"""
        if israndom:
            lesson+='Random is the selector. Create a named variant from Warlord first, then either pick your new name directly or let Random choose from the expanded roster.\n\n'
        else:
            general=ROSTER['general']
            differences=[f'{label.lower()} {general[f]} → {c[f]}' for f,label in LABELS.items() if c[f]!=general[f]]
            if differences:lesson+='**Compared with General** · '+' · '.join(differences)+'.\n\n'
            else:lesson+='General is the comparison build for this guide. Its full-wave target is six and its normal power reserve is 65.\n\n'
            lesson+=f"Preferred family **{c['plan']}** · Tactical style **{c['style']}**. The preference changes the opening score. The actual choice can differ.\n\n"
        lesson+=f"""## Make {clone}

1. Download and extract the playtest ZIP. Open **Commander Workshop.html** locally in a current browser. Select **Choose pack** and open **JAC-Commanders-24.wz**.
2. Under **Choose a base**, select **{c['name']}**. Enter **{clone}** as the commander name. Check that the script ID reads `{clone.lower()}`.
3. Change **{fa}** from **{c[field]}** to **{value}**. Keep the other settings unchanged. The screenshot shows the complete form before you add the copy.

![Actual workshop showing {clone}, with {fa} set to {value}.](images/{key}-edit.png)

4. Choose **Add commander**. With just this addition you should see **25 + Random**. Select **Download .wz**. The download includes all the originals.
5. Enable only the new file in [your separate test profile](../../README.md#play-on-windows). Select **JAC {clone}** in a new skirmish.

## What should change

{change}

**Try it** · {watch} Keep the map, starting position, difficulty and opponent fixed. Repeat from both starts. The engine can vary even when the commander settings are unchanged.

For a source edit, the field is `{field}` in [roster.json](../../pack/multiplay/skirmish/jac/roster.json). Keep the new script ID distinct and retain `style: "{base}"`. The editor writes the lobby descriptor and entry script for you. See [the behavior code](../../pack/multiplay/skirmish/jac/controller.js).

"""
        if key=='warlord':
            lesson+="""## What the edited copy actually did

Breakwater reached its first attack at 3:55 on Urban Duel and 4:17 on Urban Chaos. The same choice was legal in both games. It could muster or attack. Five healthy units divided by its wave target of six gave 0.8333 readiness. It chose attack with a utility score of 0.5987. That is a score for the choice, not a 59.87% chance of winning.

| Map | Healthy | Target | Ready | Choice | Result vs Nexus |
| --- | ---: | ---: | ---: | --- | --- |
| Urban Duel | 5 | 6 | 83% | Attack | Loss at 13:57 |
| Urban Chaos | 5 | 6 | 83% | Attack | Win at 13:00 |

[Inspect the receipts](../../benchmarks/breakwater.json) · [Play this exact example](../../downloads/JAC-Commanders-custom-v001.wz)

"""
        lesson+='## Map check · Windows 4.7.0\n\n**Against Nexus** · '+duel+'. One game from start 0 on each map.\n\n'
        if stats:
            lesson+="""Each pair repeats the same three named commanders in the same seats on both maps. Combat and oil are five-minute counts. The timer records the first attack order. A blank attack history means the bot never launched a wave. A timeout means the game reached the limit without a winner. These are observations, not a map rating.

| Pair | Map | Opponents | Result | Plan | Combat | Oil | First attack |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
""" + ''.join('| '+' | '.join(str(v)for v in line)+' |\n'for line in stats)
        lesson+='\n[Map comparison](../../benchmarks/maps.md) · [How to read the results](../../benchmarks/RESULTS.md)\n'
        lesson+=f"\n[Previous]({LESSONS[i-1][0]}.md) · [All guides](README.md) · [Next]({LESSONS[(i+1)%len(LESSONS)][0]}.md)\n"
        (DOC/(key+'.md')).write_text(lesson,encoding='utf8',newline='\n')
        output.append(dict(key=key,name=name,category=group,title=title,setting=fa,field=field,value=value,base=c['name'],old=c[field],
                           why=why,change=change,watch=watch,clone=clone,stats=stats,duel=duel))
    text="""[Project home](../../README.md) · [Workshop instructions](../workshop.md) · [Train in JAC](../creator.md)

# Commander field guide

Choose one style, copy it and change one field. The diagrams explain a rule. The second image in each guide is a screenshot of the actual Commander Workshop. Every worked example was exported in an offline browser and checked against its base.

**First experiment** · [Turn Warlord into Breakwater](warlord.md). Both have the same tactics, but three healthy vehicles fill Warlord’s wave and only half of Breakwater’s.

![Warlord and Breakwater](images/warlord.png)

| Tutorial | Behavior | One change | New name |
| --- | --- | --- | --- |
"""+overview()+"""

## Reading the controls

Wave size sets full readiness. In the usual case the launch gate needs at least two healthy units and at least 65% of the target, rounded up. Passing the gate gives the field brain a choice. It does not force an attack. A base threat, a visible opportunity or a commander’s special rules can change the legal set. Losing the option to attack can force a regroup.

Order pace affects the interval between order checks. The game polls periodically, so orders land on simulation updates. Repair threshold also changes who counts as healthy. Power reserve applies to combat production after an initial force has formed. Trucks, factories, research labs and guard towers are targets subject to research, resources, space, engine limits and the chosen style.

The four equipment families are MC (machine guns and cannons), MR (machine guns and rockets), FC (flamers and cannons) and FR (flamers and rockets). The family is a preference. Tactical style and field settings change behavior. The profile label alone does not apply a full preset.

The 24 named styles use common model data. Editing an entry creates a different controller configuration without training new weights. To fit new weights to your own recorded matches, follow [the JAC creator tutorial](../creator.md).
"""
    (DOC/'README.md').write_text(text,encoding='utf8',newline='\n')
    return output
if __name__=='__main__':print('Created',len(make()),'guides')
