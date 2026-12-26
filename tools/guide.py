"""Build a single offline HTML field guide from the same data and images used by GitHub."""
from lessons import DOC, ROOT, make
import json, base64, argparse
from pathlib import Path

def image(f):return "data:image/png;base64,"+base64.b64encode(f.read_bytes()).decode("ascii")

def build(dest):
    stories=make()
    for d in stories:
        d['art']=image(DOC/'images'/(d['key']+'.png'))
        d['edit']=image(DOC/'images'/(d['key']+'-edit.png'))
    html=(ROOT/'tools/field-guide.html').read_text(encoding='utf8')
    html=html.replace('url(__COVER__)','none').replace('__ART__',image(ROOT/'docs/art/field-guide.png'))
    data=json.dumps(stories,separators=(',',':'),ensure_ascii=False).replace('<','\\u003c')
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_text(html.replace('__DATA__',data),encoding='utf8',newline='\n')
    print(dest.name,dest.stat().st_size,len(stories))
if __name__=='__main__':
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument('output',type=Path)
    build(cli.parse_args().output)
