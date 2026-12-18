p='admin/index.html'
s=open(p,encoding='utf-8').read()
if '/admin/rewards/' in s:
    print('already'); raise SystemExit(0)
old='<a href="/reports/" class="rpt">'
i=s.find(old)
if i<0:
    print('anchor missing'); raise SystemExit(1)
j=s.find('</a>', i)+4
ins='\n  <a href="/admin/rewards/" class="rpt"><span class="i">🎁</span><span data-en="Rewards">المكافآت</span></a>'
s=s[:j]+ins+s[j:]
open(p,'w',encoding='utf-8').write(s)
print('patched')
