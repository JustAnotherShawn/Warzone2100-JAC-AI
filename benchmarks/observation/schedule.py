"""Generate a frozen evaluation order, never start a game."""
import csv,hashlib,itertools,random,json,collections
from pathlib import Path
root=Path(__file__).resolve().parent
assert root.name=='observation' and __debug__
maps=['Sk-Pyramidal','Sk-cockpit']
opponents=['Cobra','SemperFi','Hover','Turtle']
r=random.Random(4726300)
blocks=list(itertools.product(maps,opponents,[0,2],[1,2]));r.shuffle(blocks)
rows=[]
for ix,(level,op,side,rep) in enumerate(blocks):
    tag=f'{level}-{op}-s{side}'
    arms=list("ABCD");r.shuffle(arms)
    for arm in arms:
        rows.append(dict(order=len(rows)+1,match=f'eval-{tag}-r{rep}-{arm}',cluster=tag,rep=rep,arm=arm,map=level,opponent=op,subject_slot=1 if side==0 else 2,subject_position=side,foe_position=2-side,spectator_slot=0,spectator_position=1,closed_slot=3,closed_position=3,policy_seed=470300+ix,engine_seed='uncontrolled'))
assert len(rows)==len(set(d['match']for d in rows))==128

with (root/'evaluation-128.csv').open(encoding='utf-8-sig',newline='') as f:
    actual=list(csv.DictReader(f))
assert actual==[{k:str(v)for k,v in row.items()}for row in rows]
print('Verified the 128 proposed runs. No matches were launched.')
