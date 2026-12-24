"""Build deterministic source packs after build-ai-packs.cjs writes the manifest."""
from pathlib import Path
import json, zipfile
root=Path(__file__).resolve().parent.parent
out=root/'assets/ai-instructions'
manifest=json.loads((out/'manifest.json').read_text(encoding='utf-8'))
for subject in manifest['subjects']:
    items=[(out/name,name) for name in ['general-art-style.md',subject['file'],'START-HERE.md','FINAL-EXPORT.md','SVG-FOR-ILLUSTRATOR.md']]
    items += [(root/ref['source'],ref['target']) for ref in subject['references']]
    with zipfile.ZipFile(out/subject['zip'],'w',zipfile.ZIP_DEFLATED) as package:
        for source,target in sorted(items,key=lambda item:item[1]):
            resolved=source.resolve()
            if not resolved.is_relative_to(root):
                raise ValueError('Reference outside repository')
            info=zipfile.ZipInfo(target,date_time=(2026,12,10,0,0,0))
            info.compress_type=zipfile.ZIP_DEFLATED
            info.external_attr=0o644 << 16
            package.writestr(info,resolved.read_bytes())
