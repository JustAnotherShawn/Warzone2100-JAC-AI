"""Check one-field Commander Workshop exports without launching any game scripts."""
from pathlib import Path
import zipfile, argparse, json, hashlib
from tempfile import TemporaryDirectory
from package import ROOT, validate, require

def unpack(z):
    names=z.namelist()
    require(len(set(names))==len(names) and z.testzip() is None, "archive integrity")
    return {k:z.read(k)for k in names}

def run(original,directory):
    with zipfile.ZipFile(original) as source:
        baseline=unpack(source)
    sub="multiplay/skirmish/"
    rp=sub+"jac/roster.json"
    roster=json.loads(baseline[rp])
    lessons=json.loads((ROOT.parent/"docs/commanders/lessons.json").read_bytes())
    require({row[0] for row in lessons}==set(roster)|{"random"},"lesson coverage")
    for row in lessons:
        key,field,value,label=row[0],row[3],row[4],row[8]
        base="warlord" if key=="random" else key
        clone=label.lower()
        path=directory/(key+".wz")
        with zipfile.ZipFile(path) as exported:
            files=unpack(exported)
        require(set(files)==set(baseline)|{sub+"jac_"+clone+ext for ext in (".js",".json")},key)
        require(all(files[f]==v for f,v in baseline.items() if f!=rp),key+" changed original files")
        expected={**roster,clone:{**roster[base],"name":label,field:value}}
        require(json.loads(files[rp])==expected,key+" changed other settings")
        with TemporaryDirectory() as tmp:
            for f,content in files.items():
                t=Path(tmp)/f
                require(t.resolve().is_relative_to(Path(tmp).resolve()),"non-local path")
                t.parent.mkdir(parents=True,exist_ok=True)
                t.write_bytes(content)
            require(len(validate(Path(tmp)))==len(files),key)
        print(key,clone,field,value,hashlib.sha256(path.read_bytes()).hexdigest())
if __name__=="__main__":
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("archive",type=Path)
    ap.add_argument("folder",type=Path)
    args=ap.parse_args()
    run(args.archive,args.folder)
