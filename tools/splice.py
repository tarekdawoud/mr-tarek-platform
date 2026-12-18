import re
p='exams/2prep-u1u2-practice/index.html'
s=open(p,encoding='utf-8').read()
new=open('exams/2prep-u1u2-practice/new_blocks.json',encoding='utf-8').read().strip()
idxs=[m.start() for m in re.finditer(r'\{"unit":\d+,"type":"reading"', s)]
def end_of(start):
    d=0; i=start
    while i < len(s):
        c=s[i]
        if c=='{': d+=1
        elif c=='}':
            d-=1
            if d==0: return i+1
        elif c=='"':
            i+=1
            while i < len(s) and s[i]!='"':
                if s[i]=='\\': i+=1
                i+=1
        i+=1
    return -1
spans=[(i,end_of(i)) for i in idxs]
print('blocks', len(spans))
if len(spans)==4:
    open(p,'w',encoding='utf-8').write(s[:spans[0][0]]+new+s[spans[-1][1]:])
    print('done')
else:
    raise SystemExit('expected 4 blocks')
