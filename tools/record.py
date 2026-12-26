"""Convert paired Warzone 4.7.0 opening receipts and engine reports to anonymous JAC JSONL.
Use a separate folder for each controlled two-bot game. Each must contain stderr.log
and one logs/gamelog_*.log. Never copy a player profile to make a training log.
"""
import argparse,hashlib,json,math,re
from pathlib import Path
def check(ok,note):
    if not ok:raise ValueError(note)
def parse(folder):
    files=list((folder/'logs').glob('gamelog_*.log'))
    check(len(files)==1,'expected one engine log')
    log=files[0].read_text('utf8')
    end=re.findall(r'__REPORTextended__(.*?)__ENDREPORTextended__',log)
    check(len(end)==1,'expected one complete game')
    final=json.loads(end[0])
    game=final['game']
    check(final['JSONversion']==12 and game['version']=='4.7.0' and not game['cheated'],'unsupported game')
    slots=final['playerData']
    check(len(slots)==4 and all(not slots[i]['usertype'] and not slots[i]['droidsBuilt'] and not slots[i]['structuresBuilt'] for i in (0,3)),'expected spectator and closed slots')
    check(all(slots[i]['droidsBuilt'] and slots[i]['structuresBuilt'] and slots[i]['ai']['scriptName'] for i in (1,2)),'inactive participant')
    check(slots[1]['team']!=slots[2]['team'],'expected two opposing teams')
    trace=(folder/'stderr.log').read_text('utf8',errors='replace')
    check('JACFALLBACK' not in trace and not re.search(r'^(?:error|fatal)\s*\|',trace,re.I|re.M),'script error or fallback')
    records=[json.loads(v) for v in re.findall(r'^JACAI (\{.+\})$',trace,re.M)]
    check(len(records)==1,'expected one commander decision')
    r=records[0];i=r['me']
    check(i in (1,2) and slots[i]['ai']['scriptName'].startswith('jac_'),'seat mismatch')
    check(r['version']=='2.0.0' and r['plan'] in ('MC','MR','FC','FR'),'unknown opening')
    x=r['inputs']
    check(set(x)=={'urban','x','y'} and all(type(n) in (int,float) and math.isfinite(n) and 0<=n<=1 for n in x.values()),'invalid observations')
    check(game['mapName'] in ['Sk-UrbanDuel','Sk-Urban-Chaos'] and x['urban']==int(game['mapName']=='Sk-UrbanDuel'),'unknown map')
    check(0<=r['at']<=final['gameTime'],'invalid decision time')
    if game['timeout']:return None
    check(sorted(slots[j]['usertype']for j in (1,2))==['loser','winner'],'no unambiguous result')
    # Hash only a small synthetic record, never a player, path, address or account.
    fingerprint=[game['mapName'],slots[i]['position'],r['seed'],r['plan'],final['gameTime'],
                 [slots[j]['droidsBuilt'] for j in (1,2)]]
    uid=hashlib.sha256(json.dumps(fingerprint).encode()).hexdigest()[:20]
    return {'match':'wz-'+uid,'winner':'bot' if slots[i]['usertype']=='winner'else 'opponent',
            'length':final['gameTime']/1000,'tags':{'map':game['mapName'],'start':str(slots[i]['position'])},
            'sides':[{'team':'bot','rows':[{'t':r['at']/1000,'option':r['plan'],'x':x}]},{'team':'opponent','rows':[]}]}
if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('output',type=Path)
    cli.add_argument('matches',nargs='+',type=Path)
    opt=cli.parse_args()
    data=[parse(d)for d in opt.matches]
    rows=[r for r in data if r is not None]
    check(len({r['match']for r in rows})==len(rows),'duplicate recording')
    check(rows,'no decisive matches')
    with opt.output.open('x',encoding='utf8',newline='\n')as f:
        for r in rows:f.write(json.dumps(r,separators=(',',':'))+'\n')
    print('Recorded',len(rows),'decisive games. Excluded',len(data)-len(rows),'timeouts.')
