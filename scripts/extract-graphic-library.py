"""Inspect this PDF-compatible Illustrator library without sampling screenshot colors.
Uses the embedded Zstandard Illustrator data and its stored RGB components.
Requires a native libzstd (available with the bundled Poppler tools on this machine).
"""
from pathlib import Path
import ctypes,ctypes.util,shutil,re,json,hashlib
root=Path(__file__).resolve().parent.parent
source=root/'assets/math/graphic-style-library/content-ux-graphic-styles.ai'
b=source.read_bytes();marker=b'%AI24_ZStandard_Data('
start=b.index(marker)+len(marker)-1;payload=b[start:]
name=ctypes.util.find_library('zstd')
if not name:
    poppler=shutil.which('pdfinfo')
    if poppler:
        for candidate in ['zstd.dll','libzstd.dll']:
            path=Path(poppler).parent/candidate
            if path.exists():name=str(path);break
if not name:raise RuntimeError('libzstd is required to inspect the Illustrator private stream')
lib=ctypes.CDLL(name)
lib.ZSTD_findFrameCompressedSize.argtypes=[ctypes.c_void_p,ctypes.c_size_t];lib.ZSTD_findFrameCompressedSize.restype=ctypes.c_size_t
lib.ZSTD_decompress.argtypes=[ctypes.c_void_p,ctypes.c_size_t,ctypes.c_void_p,ctypes.c_size_t];lib.ZSTD_decompress.restype=ctypes.c_size_t
lib.ZSTD_isError.argtypes=[ctypes.c_size_t];lib.ZSTD_isError.restype=ctypes.c_uint
length=lib.ZSTD_findFrameCompressedSize(payload,len(payload))
if lib.ZSTD_isError(length):raise ValueError('Cannot identify Illustrator compressed frame')
out=ctypes.create_string_buffer(8*1024*1024);size=lib.ZSTD_decompress(out,len(out),payload,length)
if lib.ZSTD_isError(size):raise ValueError('Cannot decode Illustrator compressed frame')
s=out.raw[:size].decode('latin1');rows=[]
for chunk in re.split(r'/KnownStyle\s*:\s*\r?\n',s)[1:]:
    match=re.match(r'\((.*?)\) /Name ,',chunk)
    if not match:continue
    body=chunk.split('/Execution',1)[0];colors=[]
    for cm in re.finditer(r'((?:[-\d.]+\s+){3,})(Xa|XA)\b',body):
        rgb=[float(v) for v in cm[1].split()][-3:]
        colors.append({'role':'fill' if cm[2]=='Xa' else 'stroke','hex':'#'+''.join(f'{round(v*255):02X}' for v in rgb),'storedRGB':rgb})
    rows.append({'name':match[1],'colors':colors,'blendOpacityValues':[float(v) for v in re.findall(r'/BlendStyle\s*:\s*0\s+([\d.]+)\s+',body)],'strokeWidthsInSource':[float(v) for v in re.findall(r'([\d.]+) w\b',body)]})
total=len(rows)
rows=[row for row in rows if row['name'].startswith(('diagram_','graph_','point'))]
excluded_colored_grids=[row['name'] for row in rows if row['name'].startswith('graph_grid_')]
rows=[row for row in rows if row['name'] not in excluded_colored_grids]
for row in rows:
    if 5.0 in row['strokeWidthsInSource']:
        row.pop('strokeWidthsInSource')
        row['currentStrokeWidthPx']=2
        row['ownerOverride']='Use the current 2 px stroke; the legacy thick-stroke appearance is superseded.'
result={'excludedColoredGridStyles':len(excluded_colored_grids),'excludedNonMathStyles':total-len(rows)-len(excluded_colored_grids),'source':source.name,'sourceSHA256':hashlib.sha256(b).hexdigest(),'sourceDate':'2020-04-22','extractedDate':'2026-12-07','method':'Named KnownStyle records from embedded Illustrator private stream; stored RGB -> nearest 8-bit hex. Embedded PDF uses sRGB IEC61966-2.1. No screenshot sampling.','limitations':'Nested blend values and width lists preserve source tokens; they are not a resolved Illustrator appearance stack. Use the reviewed shape guide for role-specific opacity and current site specs for grade rules, widths, graph palettes and AI arrows. Non-Math/UI and colored graph-grid styles are excluded. Legacy thick strokes are replaced by the explicit owner-approved current 2 px override; point diameter and other dimensions are unchanged.','styles':rows}
(root/'assets/math/graphic-style-library/styles-extracted.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
print(f'Extracted {len(rows)} named styles; source SHA-256 {result["sourceSHA256"]}')
