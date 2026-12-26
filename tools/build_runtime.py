"""Make a single offline classic script from the verified JAC JavaScript 2.0.0 engine package.
Run with the jac-game-brain folder and approved opening model file as arguments.
No code is downloaded or evaluated during packaging.
"""
from pathlib import Path
import hashlib,json,re,sys,shutil
project=Path(__file__).resolve().parents[1]
target=project/'pack/multiplay/skirmish/jac'
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def bundle(src):
    names={'exp':['exp'],'personality':['preset','check_profile','traits_of','apply_profile','adjustments'],
           'brain':['VERSION','Brain','decide','check_model','selection_of','Memory','Rng']}
    bindings={'exp':'','personality':'','brain':'const {exp} = exponent;\nconst {preset, check_profile, traits_of, apply_profile, adjustments} = traits;\n'}
    files={}
    parts=['// JAC Game Brain 2.0.0. MIT. See jac/LICENSE.txt. Classic-script bridge for Warzone 2100.\nvar WzJAC=(function(){\n"use strict";\n']
    for mod,name in [('exp','exponent'),('personality','traits'),('brain','controller')]:
        path=src/'src'/(mod+'.mjs')
        files[mod+'.mjs']=digest(path)
        body=path.read_text(encoding='utf-8')
        if mod=='brain':
            body,n=re.subn(r'^(?:import |export \{)[^\n]* from "\./(?:personality|exp)\.mjs";\n','',body,flags=re.M)
            assert n==3
        body=re.sub('^export (?=const |class |function )','',body,flags=re.M)
        assert not re.search(r'^(import|export)\b',body,re.M)
        parts.append('const '+name+'=(function(){\n'+bindings[mod]+body+'\nreturn {'+', '.join(names[mod])+'};\n})();\n')
    parts.append('return controller;\n})();\n')
    return ''.join(parts),files
def build(src,path):
    model=json.loads(path.read_bytes())
    if model['format']=='jac-game-brain/2':model=model['model']
    assert model['format']=='jac-game-brain/1'
    assert model['features']==['bias','urban','x','y'] and sorted(model['options'])==['FC','FR','MC','MR']
    script,files=bundle(src)
    assert 'const VERSION = "2.0.0"' in script and 'Copyright (C) 2004 by Sun Microsystems' in script
    (target/'models').mkdir(parents=True,exist_ok=True)
    dst=target/'runtime.js';dst.write_text(script,encoding='utf8',newline='\n')
    (target/'LICENSE.txt').write_text((src/'LICENSE').read_text(encoding='utf8'),encoding='utf8',newline='\n')
    shutil.copyfile(path,target/'models/opening.json')
    report={'runtime':'2.0.0','module_sha256':files,'classic_sha256':digest(dst),'model_sha256':digest(path)}
    print(json.dumps(report,indent=2))
if __name__=='__main__':build(*map(Path,sys.argv[1:]))