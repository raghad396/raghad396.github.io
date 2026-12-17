{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const chips=a=>`<div class="chips">${a.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`;

/* ---------- i18n ---------- */
const I18N=window.I18N||{},HT=window.HT||{};
const lang=['ar','tr'].includes(document.documentElement.lang)?document.documentElement.lang:'en';
const T=s=>{if(lang=='en'||typeof s!='string')return s;const k=s.trim();if(!k)return s;const v=I18N[k];if(v)return s.replace(k,v[lang=='ar'?0:1]);const m=k.match(/^Next: (.+) →$/);if(m)return s.replace(k,(lang=='ar'?'التالي: ':'Sonraki: ')+T(m[1])+(lang=='ar'?' ←':' →'));return s};
const SKIP='script,style,.imp,.ascii,textarea';
const tNode=n=>{const p=n.parentElement;if(!p||p.closest(SKIP))return;const v=T(n.nodeValue);if(n.nodeValue!==v)n.nodeValue=v};
const walk=r=>{if(r.nodeType==3)return tNode(r);if(r.nodeType!=1||r.closest(SKIP))return;const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())tNode(n)};
if(lang!='en')new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)walk(n)}).observe(document.body,{childList:true,subtree:true});

/* ---------- illustrations ---------- */
const R='#ff4fa3',D='#0a0709',W='#fbe9f2',G='#b98aa3';
const wrapSvg=(inner,bg)=>`<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="250" fill="${bg||'var(--panel)'}"/>${inner}</svg>`;
const P='#1f1320',L='#3d2735';
const VT=(x,y,s,c,a)=>`<text x="${x}" y="${y}" fill="${c||R}" font-size="${s||14}" font-family="VT323,monospace"${a?` text-anchor="${a}"`:''}>`;
const hkBg=()=>[0,1,2,3,4,5,6,7,8,9].map(i=>`<line x1="${i*44}" x2="${i*44}" y1="0" y2="250" stroke="${R}" stroke-opacity=".06"/><line x1="0" x2="400" y1="${i*30}" y2="${i*30}" stroke="${R}" stroke-opacity=".06"/>`).join('')+[[8,'1 0 1 1 0'],[140,'0 1 0 0 1'],[262,'1 1 0 1 0'],[388,'0 0 1 0 1']].map(c=>c[1].split(' ').map((b,j)=>`<text x="${c[0]}" y="${22+j*36}" fill="${R}" opacity=".14" font-size="16" font-family="VT323,monospace">${b}</text>`).join('')).join('');
const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${P}" stroke="${L}"/>`;
const fl=(a,b,c,d,col)=>`<line class="flow" x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="${col||R}" stroke-width="2" stroke-dasharray="6 8"/>`;
const term=(l,r)=>`<rect x="16" y="200" width="368" height="36" rx="8" fill="${P}" stroke="${L}"/>${VT(30,223,16)}${l}</text>${VT(370,223,16,W,'end')}${r}</text>`;
const node=(x,y,a,b)=>`<circle class="ring" cx="${x}" cy="${y}" r="38" fill="none" stroke="${R}" stroke-opacity=".6" stroke-dasharray="3 7"/><circle cx="${x}" cy="${y}" r="26" fill="${P}" stroke="${R}" stroke-width="2"/>${VT(x,y-2,17,R,'middle')}${a}</text>${VT(x,y+12,12,G,'middle')}${b}</text>`;
const art={
shield:()=>wrapSvg(`<g class="hk">${hkBg()}
<g transform="translate(58,112)"><path d="M-36 56C-36 12-28-30 0-40C28-30 36 12 36 56Z" fill="#1f1320" stroke="#3d2735" stroke-width="1.5"/><path d="M-17 4C-17-20 17-20 17 4C17 20-17 20-17 4Z" fill="#000"/><rect class="blink" x="-11" y="-3" width="7" height="3" fill="${R}"/><rect class="blink" x="4" y="-3" width="7" height="3" fill="${R}"/><rect x="-26" y="22" width="52" height="26" rx="2" fill="${D}" stroke="${R}"/><text x="-20" y="39" fill="${R}" font-size="12" font-family="VT323,monospace">&gt;_ hack</text><path d="M-32 48h64l8 12h-80z" fill="#3d2735"/></g>
${[[64,"' OR 1=1--"],[112,'&lt;script&gt;'],[160,'../passwd']].map(r=>`<text x="100" y="${r[0]-7}" fill="${R}" font-size="14" font-family="VT323,monospace">${r[1]}</text><line class="flow" x1="100" x2="176" y1="${r[0]}" y2="${r[0]}" stroke="${R}" stroke-width="2" stroke-dasharray="6 8"/><g transform="translate(178,${r[0]})" stroke="${R}" stroke-width="2" stroke-linecap="round"><path d="M-5-5l10 10M5-5l-10 10"/><path d="M-10 0h-3M0-10v-3M0 10v3" opacity=".6"/></g>`).join('')}
<circle class="ring" cx="226" cy="112" r="64" fill="none" stroke="${R}" stroke-opacity=".45" stroke-dasharray="3 9"/><circle cx="226" cy="112" r="80" fill="none" stroke="${R}" stroke-opacity=".15"/>
<path d="M226 50l46 17v40c0 32-21 52-46 65c-25-13-46-33-46-65V67z" fill="${R}" fill-opacity=".12" stroke="${R}" stroke-width="8" stroke-opacity=".25"/>
<path d="M226 50l46 17v40c0 32-21 52-46 65c-25-13-46-33-46-65V67z" fill="#1f1320" stroke="${R}" stroke-width="2.5"/>
<path d="M216 106v-8a10 10 0 0 1 20 0v8" stroke="${R}" stroke-width="4" fill="none"/><rect x="210" y="106" width="32" height="26" rx="4" fill="${R}"/><circle cx="226" cy="116" r="3.5" fill="${D}"/><rect x="224.5" y="117" width="3" height="8" fill="${D}"/>
<text x="280" y="98" fill="${W}" font-size="14" font-family="VT323,monospace">GET /home ✓</text><line class="flow" x1="272" x2="316" y1="106" y2="106" stroke="${W}" stroke-width="2" stroke-dasharray="6 8"/>
${[0,1,2].map(i=>`<rect x="318" y="${70+i*30}" width="62" height="24" rx="4" fill="#1f1320" stroke="#3d2735"/><circle class="${i==1?'blink':''}" cx="330" cy="${82+i*30}" r="3" fill="${R}"/><rect x="340" y="${80+i*30}" width="32" height="4" rx="2" fill="#3d2735"/>`).join('')}
<text x="349" y="174" fill="${G}" font-size="13" font-family="VT323,monospace" text-anchor="middle">your site</text>
<rect x="16" y="200" width="368" height="36" rx="8" fill="#1f1320" stroke="#3d2735"/><text x="30" y="223" fill="${R}" font-size="16" font-family="VT323,monospace">&gt; 3 requests · 2 attacks blocked · 1 allowed</text><text x="370" y="223" fill="${W}" font-size="16" font-family="VT323,monospace" text-anchor="end">88.76%</text></g>`),
rickchat:()=>wrapSvg(`<g class="hk">${hkBg()}</g>
<rect x="40" y="14" width="320" height="222" rx="16" fill="${D}" stroke="#3d2735"/>
<path d="M56 14h288a16 16 0 0 1 16 16v28H40V30a16 16 0 0 1 16-16z" fill="#1f1320"/><line x1="40" x2="360" y1="58" y2="58" stroke="#3d2735"/>
<circle cx="68" cy="36" r="14" fill="${D}" stroke="${R}" stroke-width="1.6"/><circle cx="68" cy="36" r="7" fill="${R}"/><circle cx="68" cy="36" r="3" fill="${W}"/>
<text x="92" y="34" fill="${W}" font-size="13" font-family="Inter" font-weight="700">Rick Sanchez</text>
<circle cx="95" cy="45" r="3" fill="${R}"/><text x="102" y="49" fill="${R}" font-size="14" font-family="VT323,monospace">online · AI chatbot</text>
<rect x="196" y="70" width="148" height="30" rx="12" fill="#3d2735"/><text x="208" y="89" fill="${W}" font-size="11" font-family="Inter">Hey Rick, what’s up?</text>
<rect x="56" y="110" width="214" height="42" rx="12" fill="${R}"/><text x="70" y="137" fill="${D}" font-size="15" font-family="Inter" font-weight="700">Answers in his own style!</text>
<rect x="56" y="160" width="156" height="30" rx="15" fill="${W}"/><path d="M68 168l9 7-9 7z" fill="${R}"/>
${[8,16,10,20,12,18,8,14,20,10,16,8].map((h,i)=>`<rect x="${86+i*7}" y="${175-h/2}" width="3" height="${h}" rx="1.5" fill="${D}"/>`).join('')}<text x="200" y="179" fill="#4a5258" font-size="9" font-family="Inter" text-anchor="end">0:04</text>
<rect x="56" y="200" width="252" height="26" rx="13" fill="#1f1320" stroke="#3d2735"/><text x="70" y="217" fill="${G}" font-size="10" font-family="Inter">Type it or say it…</text>
<circle cx="328" cy="213" r="13" fill="${R}"/><rect x="325" y="205" width="6" height="10" rx="3" fill="${D}"/><path d="M322 213a6 6 0 0 0 12 0M328 219v3" stroke="${D}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`),
checkin:()=>{const ph=(h)=>`<rect x="140" y="12" width="120" height="196" rx="18" fill="${D}"/><rect x="147" y="20" width="106" height="180" rx="12" fill="${W}"/><rect x="147" y="20" width="106" height="26" rx="12" fill="${R}"/><rect x="147" y="34" width="106" height="12" fill="${R}"/><text x="200" y="37" fill="#fff" font-size="10" font-family="Inter" font-weight="600" text-anchor="middle">${h}</text>`;
const cap=t=>`<text x="20" y="237" fill="#fff" font-size="13" font-family="Inter" font-weight="600">${t}</text>`;
const card=(x,y,w,a,b)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="10" fill="${W}" opacity=".95"/><text x="${x+10}" y="${y+20}" fill="${D}" font-size="11" font-family="Inter" font-weight="700">${a}</text><text x="${x+10}" y="${y+35}" fill="#4a5258" font-size="9" font-family="Inter">${b}</text>`;
const t=(x,y,s,c,w,a)=>`<text x="${x}" y="${y}" fill="${c||D}" font-size="${s||10}" font-family="Inter" font-weight="${w||500}"${a?` text-anchor="${a}"`:''}>`;
const rows=[['01','08:02','17:30','8:00','1:30'],['02','07:55','16:10','8:00','0:15'],['03','08:10','16:05','7:55','0:00'],['04','08:00','19:00','8:00','3:00'],['05','08:04','17:00','8:00','0:56']];
return `<svg class="vid" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="15-second animation: a worker arrives at a site, takes a selfie, GPS confirms the site, checks in and logs work, and the monthly timesheet fills itself. Click to pause."><rect width="400" height="250" fill="var(--panel)"/>
<g class="sc" style="animation-delay:0s"><rect y="176" width="400" height="38" fill="#7c868d" opacity=".35"/>
<rect x="250" y="96" width="100" height="80" fill="${D}"/>${[0,1,2].map(c=>[0,1].map(r=>`<rect x="${262+c*30}" y="${108+r*26}" width="18" height="14" fill="#262b30"/>`).join('')).join('')}
<line x1="300" y1="88" x2="300" y2="96" stroke="${D}" stroke-width="3"/><rect x="264" y="70" width="72" height="20" rx="6" fill="${R}"/>${t(300,84,10,'#fff',700,'middle')}Site 07</text>
<path d="M288 40a12 12 0 0 1 24 0c0 9-12 20-12 20s-12-11-12-20z" fill="${R}" class="pop" style="animation-delay:1.6s"/>
<g class="walk"><g transform="translate(200,176)"><path d="M-6 0 L-3 -22 M6 0 L3 -22" stroke="${D}" stroke-width="5" stroke-linecap="round"/><rect x="-10" y="-50" width="20" height="30" rx="7" fill="${R}"/><circle cy="-60" r="9" fill="#c9a27e"/><path d="M-10 -62a10 10 0 0 1 20 0z" fill="#f2c94c"/><rect x="10" y="-44" width="7" height="12" rx="2" fill="${D}"/></g></g>
<rect y="214" width="400" height="36" fill="${D}"/>${cap('1 · Arrives at the site')}</g>
<g class="sc" style="animation-delay:3s">${ph('Selfie check-in')}<rect x="153" y="52" width="94" height="100" rx="8" fill="#262b30"/><path d="M176 150a24 18 0 0 1 48 0z" fill="${R}"/><circle cx="200" cy="104" r="14" fill="#c9a27e"/><path d="M186 100a14 14 0 0 1 28 0z" fill="#f2c94c"/><ellipse cx="200" cy="104" rx="26" ry="32" stroke="#fff" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
<circle cx="200" cy="176" r="12" fill="#fff" stroke="${D}" stroke-width="3"/><g class="pop" style="animation-delay:4.8s"><rect x="156" y="164" width="88" height="24" rx="12" fill="#1d6f42"/>${t(200,180,10,'#fff',600,'middle')}Photo saved ✓</text></g>
<rect class="flash" x="147" y="20" width="106" height="180" rx="12" fill="#fff"/>${card(24,80,100,'08:02','Mon 14 Dec')}${card(280,110,100,'Face + time','saved with the record')}
<rect y="214" width="400" height="36" fill="${D}"/>${cap('2 · Opens the app and takes a selfie')}</g>
<g class="sc" style="animation-delay:6s">${ph('Your location')}<rect x="147" y="46" width="106" height="120" fill="#e9edf0"/><path d="M147 80H253M147 130H253M175 46V166M228 46V166" stroke="#fff" stroke-width="6"/><circle cx="200" cy="106" r="32" fill="${R}" fill-opacity=".12" stroke="${R}" stroke-width="2" stroke-dasharray="5 4"/><rect x="195" y="101" width="10" height="10" rx="2" fill="${D}"/>
<circle class="gps" cx="210" cy="116" r="6" fill="#2f80ed" stroke="#fff" stroke-width="2"/><rect x="153" y="172" width="94" height="22" rx="11" fill="#7c868d"/>${t(200,187,10,'#fff',600,'middle')}Locating…</text><g class="pop" style="animation-delay:7.8s"><rect x="153" y="172" width="94" height="22" rx="11" fill="#1d6f42"/>${t(200,187,10,'#fff',600,'middle')}Site 07 · 34 m ✓</text></g>${card(24,90,100,'Auto site match','from the site list')}<g class="pop" style="animation-delay:8s">${card(280,90,100,'Within 100 m','check-in allowed')}</g>
<rect y="214" width="400" height="36" fill="${D}"/>${cap('3 · GPS confirms the site')}</g>
<g class="sc" style="animation-delay:9s">${ph('Today · Site 07')}<rect x="158" y="54" width="84" height="26" rx="13" fill="${D}"/>${t(200,71,10,'#fff',600,'middle')}Check in</text><g class="pop" style="animation-delay:9.6s"><rect x="158" y="54" width="84" height="26" rx="13" fill="#1d6f42"/>${t(200,71,10,'#fff',600,'middle')}In at 08:02 ✓</text></g>
${['Cable install','Job order 1142','Photo attached'].map((x,i)=>`<g class="pop" style="animation-delay:${10.1+i*.5}s"><rect x="156" y="${92+i*30}" width="88" height="24" rx="6" fill="#eef1f3"/><circle cx="166" cy="${104+i*30}" r="4" fill="${R}"/>${t(175,108+i*30,9)}${x}</text></g>`).join('')}
<g class="pop" style="animation-delay:10.4s">${card(24,80,100,'Break','12:00 – 12:30')}</g><g class="pop" style="animation-delay:11s">${card(280,110,100,'Out at 17:30','overtime 1:30')}</g>
<rect y="214" width="400" height="36" fill="${D}"/>${cap('4 · Checks in and logs the work')}</g>
<g class="sc s5" style="animation-delay:12s"><rect x="30" y="20" width="236" height="184" rx="10" fill="${W}" stroke="#c3cad0"/><rect x="30" y="20" width="236" height="26" rx="10" fill="#1d6f42"/><rect x="30" y="36" width="236" height="10" fill="#1d6f42"/>${t(42,37,10,'#fff',600)}Ahmed · December 2026</text>
${['Day','In','Out','Hours','OT'].map((h,i)=>`${t(44+i*46,64,9,'#4a5258',700)}${h}</text>`).join('')}<line x1="30" x2="266" y1="72" y2="72" stroke="#dfe4e8"/>
${rows.map((r,j)=>`<g class="pop" style="animation-delay:${12.3+j*.4}s">${r.map((c,i)=>`${t(44+i*46,92+j*22,10,i==4&&c!='0:00'?R:D,i>2?700:500)}${c}</text>`).join('')}<line x1="30" x2="266" y1="${99+j*22}" y2="${99+j*22}" stroke="#eef1f3"/></g>`).join('')}
<path d="M292 70h28l8 8h42a6 6 0 0 1 6 6v54a6 6 0 0 1-6 6h-78a6 6 0 0 1-6-6v-62a6 6 0 0 1 6-6z" fill="#f2c94c"/>${t(336,112,10,D,700,'middle')}2026 / December</text>${t(336,128,9,'#4a5258',500,'middle')}Updated every day</text>
<rect y="214" width="400" height="36" fill="${D}"/>${cap('5 · The monthly timesheet fills itself')}</g>
<rect class="bar" y="246" width="400" height="4" fill="${R}"/></svg>`},
sheetflow:()=>{const t=(x,y,s,c,w,a)=>`<text x="${x}" y="${y}" fill="${c||D}" font-size="${s||10}" font-family="Inter" font-weight="${w||500}"${a?` text-anchor="${a}"`:''}>`;
const cap=x=>`<rect y="214" width="400" height="36" fill="${D}"/><text x="20" y="237" fill="#fff" font-size="13" font-family="Inter" font-weight="600">${x}</text>`;
const file=(x,y)=>`<g transform="translate(${x},${y})"><rect width="70" height="54" rx="6" fill="${W}" stroke="#c3cad0"/><rect width="70" height="12" rx="6" fill="#1d6f42"/><rect y="6" width="70" height="6" fill="#1d6f42"/>${[0,1,2].map(r=>`<rect x="8" y="${20+r*10}" width="${30+r*8}" height="5" rx="2.5" fill="#dfe4e8"/>`).join('')}</g>`;
const folder=(x,y,a,b)=>`<g transform="translate(${x},${y})"><path d="M6 0h28l8 8h52a6 6 0 0 1 6 6v62a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6z" fill="#f2c94c"/>${t(50,44,10,D,700,'middle')}${a}</text>${t(50,60,9,'#4a5258',500,'middle')}${b}</text></g>`;
const pill=(x,y,w,txt,c)=>`<rect x="${x}" y="${y}" width="${w}" height="24" rx="12" fill="${c||'#1d6f42'}"/>${t(x+w/2,y+16,10,'#fff',600,'middle')}${txt}</text>`;
const ex=[['File 1','14 Dec','Unit A','120'],['File 2','14 Dec','Unit B','86'],['File 3','14 Dec','Unit C','143'],['File 1','15 Dec','Unit A','118'],['File 2','15 Dec','Unit B','91'],['File 3','15 Dec','Unit C','139']];
return `<svg class="vid" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="15-second animation: spreadsheet files land in Google Drive, an automatic workflow picks them up, pulls the data out of each file, combines it into one table and calculates a ready report. Click to pause."><rect width="400" height="250" fill="var(--panel)"/>
<g class="sc" style="animation-delay:0s">${folder(270,60,'Google Drive','Daily files')}<g class="walk">${file(60,50)}${file(90,80)}${file(120,110)}</g><path d="M210 110h40" stroke="${R}" stroke-width="3" stroke-linecap="round"/><path d="M244 102l10 8-10 8" stroke="${R}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><g class="pop" style="animation-delay:1.4s">${pill(275,160,90,'3 new files')}</g>${cap('1 · New spreadsheets land in Drive')}</g>
<g class="sc" style="animation-delay:3s"><line x1="60" x2="340" y1="105" y2="105" stroke="${R}" stroke-width="3" stroke-dasharray="6 5"/>${['New file','Read data','Combine','Calculate'].map((n,i)=>`<rect x="${20+i*95}" y="80" width="80" height="50" rx="10" fill="${i==0?D:W}"/>${t(60+i*95,109,10,i==0?'#fff':D,700,'middle')}${n}</text><g class="pop" style="animation-delay:${3.4+i*.6}s"><circle cx="${96+i*95}" cy="82" r="9" fill="#1d6f42" stroke="#fff" stroke-width="2"/><path d="M${92+i*95} 82l3 3 5-6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`).join('')}<g class="pop" style="animation-delay:5.2s">${pill(110,155,180,'Runs on its own, every time',D)}</g>${cap('2 · The workflow starts automatically')}</g>
<g class="sc" style="animation-delay:6s">${[24,84,144].map((y,i)=>`${file(24,y)}<rect class="pop" style="animation-delay:${6.3+i*.4}s" x="28" y="${y+28}" width="62" height="9" rx="3" fill="${R}" fill-opacity=".35" stroke="${R}"/><path class="pop" style="animation-delay:${6.4+i*.4}s" d="M100 ${y+32}C140 ${y+32} 140 ${80+i*28} 175 ${80+i*28}" stroke="${R}" stroke-width="2" fill="none" stroke-dasharray="4 3"/>`).join('')}<rect x="180" y="40" width="196" height="140" rx="10" fill="${W}"/>${t(192,60,10,D,700)}Pulled out</text>${ex.slice(0,3).map((r,j)=>`<g class="pop" style="animation-delay:${6.5+j*.4}s"><rect x="190" y="${70+j*28}" width="176" height="22" rx="6" fill="#eef1f3"/>${t(198,85+j*28,9,D,500)}${r[1]}</text>${t(250,85+j*28,9,D,500)}${r[2]}</text>${t(356,85+j*28,9,D,700,'end')}${r[3]}</text></g>`).join('')}${cap('3 · Data is pulled out of each file')}</g>
<g class="sc" style="animation-delay:9s"><rect x="40" y="20" width="320" height="184" rx="10" fill="${W}" stroke="#c3cad0"/><rect x="40" y="20" width="320" height="26" rx="10" fill="${D}"/><rect x="40" y="36" width="320" height="10" fill="${D}"/>${t(52,37,10,'#fff',600)}Combined data · December</text>${['Source','Date','Item','Qty'].map((h,i)=>`${t([56,130,200,340][i],64,9,'#4a5258',700,i==3?'end':'')}${h}</text>`).join('')}<line x1="40" x2="360" y1="72" y2="72" stroke="#dfe4e8"/>${ex.map((r,j)=>`<g class="pop" style="animation-delay:${9.3+j*.35}s"><circle cx="60" cy="${86+j*21}" r="4" fill="${['#1d6f42',R,'#2f80ed'][j%3]}"/>${t(70,90+j*21,9,D,500)}${r[0]}</text>${t(130,90+j*21,9,D,500)}${r[1]}</text>${t(200,90+j*21,9,D,500)}${r[2]}</text>${t(340,90+j*21,9,D,700,'end')}${r[3]}</text></g>`).join('')}${cap('4 · Everything goes into one table')}</g>
<g class="sc s5" style="animation-delay:12s"><rect x="30" y="20" width="230" height="184" rx="10" fill="${W}" stroke="#c3cad0"/><rect x="30" y="20" width="230" height="26" rx="10" fill="#1d6f42"/><rect x="30" y="36" width="230" height="10" fill="#1d6f42"/>${t(42,37,10,'#fff',600)}Daily report · 14 Dec</text>${[['Unit A','120'],['Unit B','86'],['Unit C','143']].map((r,j)=>`<g class="pop" style="animation-delay:${12.2+j*.3}s">${t(44,72+j*26,10,D,500)}${r[0]}</text>${t(246,72+j*26,10,D,700,'end')}${r[1]}</text><line x1="30" x2="260" y1="${80+j*26}" y2="${80+j*26}" stroke="#eef1f3"/></g>`).join('')}<g class="pop" style="animation-delay:13.2s"><rect x="38" y="152" width="214" height="30" rx="8" fill="${R}" fill-opacity=".12"/>${t(48,172,11,D,700)}Total</text>${t(244,172,12,R,700,'end')}349</text></g>${folder(285,60,'Reports','Saved by date')}<g class="pop" style="animation-delay:13.6s">${pill(280,160,104,'Report ready ✓')}</g>${cap('5 · Calculations run, the report is ready')}</g>
<rect class="bar" y="246" width="400" height="4" fill="${R}"/></svg>`},
scholarflow:()=>{const t=(x,y,s,c,w,a)=>`<text x="${x}" y="${y}" fill="${c||D}" font-size="${s||10}" font-family="Inter" font-weight="${w||500}"${a?` text-anchor="${a}"`:''}>`;
const cap=x=>`<rect y="214" width="400" height="36" fill="${D}"/><text x="20" y="237" fill="#fff" font-size="13" font-family="Inter" font-weight="600">${x}</text>`;
const ph=(h,c,bg)=>`<rect x="140" y="12" width="120" height="196" rx="18" fill="${D}"/><rect x="147" y="20" width="106" height="180" rx="12" fill="${bg||W}"/><rect x="147" y="20" width="106" height="26" rx="12" fill="${c||R}"/><rect x="147" y="34" width="106" height="12" fill="${c||R}"/>${t(200,37,10,'#fff',600,'middle')}${h}</text>`;
const card=(x,y,w,a,b)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="10" fill="${W}" opacity=".95"/>${t(x+10,y+20,11,D,700)}${a}</text>${t(x+10,y+35,9,'#4a5258',500)}${b}</text>`;
const bub=(x,y,w,ls,me)=>`<rect x="${x}" y="${y}" width="${w}" height="${8+ls.length*12}" rx="6" fill="${me?'#dcf8c6':W}"/>${ls.map((l,i)=>`${t(x+6,y+15+i*12,7.5,D)}${l}</text>`).join('')}`;
const WA='#075e54',WB='#e6ddd4';
return `<svg class="vid" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="15-second animation: a person sees scholarships on Instagram, fills in the sign-up form, the system picks the scholarships that fit their answers, sends them on WhatsApp, and the AI chatbot answers their follow-up questions. Click to pause."><rect width="400" height="250" fill="var(--panel)"/>
<g class="sc" style="animation-delay:0s">${ph('Instagram',D)}<g class="walk"><circle cx="160" cy="58" r="6" fill="${R}"/><rect x="170" y="55" width="50" height="6" rx="3" fill="#dfe4e8"/><rect x="153" y="70" width="94" height="80" rx="6" fill="${R}"/>${t(200,104,11,'#fff',700,'middle')}Fully funded</text>${t(200,120,11,'#fff',700,'middle')}scholarships</text>${t(155,166,8,D,600)}Apply now · link in bio</text></g><path class="pop" style="animation-delay:1.4s" d="M162 190c-4-4-8-6-8-10a4 4 0 0 1 8-1a4 4 0 0 1 8 1c0 4-4 6-8 10z" fill="${R}"/>${card(24,80,100,'Sees the post','new scholarships')}<g class="pop" style="animation-delay:1.8s">${card(280,110,100,'Taps the link','opens the form')}</g>${cap('1 · Sees the scholarships on Instagram')}</g>
<g class="sc" style="animation-delay:3s">${ph('Sign-up form')}${[['Name','Ahmed'],['Degree',"Master's"],['Field','Engineering'],['Country','Türkiye']].map((f,i)=>`${t(155,58+i*30,8,'#4a5258',600)}${f[0]}</text><rect x="153" y="${62+i*30}" width="94" height="16" rx="4" fill="#eef1f3"/><g class="pop" style="animation-delay:${3.3+i*.4}s">${t(158,74+i*30,8.5,D,600)}${f[1]}</text></g>`).join('')}<rect x="158" y="176" width="84" height="20" rx="10" fill="${D}"/>${t(200,190,9,'#fff',600,'middle')}Submit</text><g class="pop" style="animation-delay:5s"><rect x="158" y="176" width="84" height="20" rx="10" fill="#1d6f42"/>${t(200,190,9,'#fff',600,'middle')}Sent ✓</text></g>${card(24,80,100,'A short form','about their goals')}<g class="pop" style="animation-delay:5.2s">${card(280,110,100,'Form received','the system starts')}</g>${cap('2 · Fills in the sign-up form')}</g>
<g class="sc" style="animation-delay:6s"><rect x="20" y="40" width="116" height="120" rx="10" fill="${W}"/>${t(30,60,10,D,700)}Ahmed's answers</text>${["Master's",'Engineering','GPA 3.4','English B2'].map((x,i)=>`<circle cx="34" cy="${80+i*20}" r="3" fill="${R}"/>${t(42,84+i*20,9,D)}${x}</text>`).join('')}<path d="M136 100h34M230 100h22" stroke="${R}" stroke-width="2.5" stroke-dasharray="5 4"/><circle cx="200" cy="100" r="28" fill="${D}"/>${t(200,98,9,'#fff',700,'middle')}Matching</text>${t(200,110,8,'#c3cad0',500,'middle')}by answers</text><rect x="252" y="30" width="130" height="150" rx="10" fill="${W}"/>${t(262,50,10,D,700)}Best matches</text>${[['Scholarship A',1],['Scholarship B',1],['Scholarship C',1],['Scholarship D',0]].map((r,j)=>`<g class="pop" style="animation-delay:${6.6+j*.5}s"${r[1]?'':' opacity=".5"'}><rect x="260" y="${60+j*28}" width="114" height="22" rx="6" fill="#eef1f3"/>${t(268,75+j*28,9,D,500)}${r[0]}</text><circle cx="362" cy="${71+j*28}" r="7" fill="${r[1]?'#1d6f42':R}"/>${t(362,74+j*28,9,'#fff',700,'middle')}${r[1]?'✓':'✕'}</text></g>`).join('')}<g class="pop" style="animation-delay:8.4s"><rect x="40" y="176" width="200" height="24" rx="12" fill="#1d6f42"/>${t(140,192,10,'#fff',600,'middle')}3 scholarships fit Ahmed</text></g>${cap('3 · The system picks the scholarships that fit')}</g>
<g class="sc" style="animation-delay:9s">${ph('WhatsApp',WA,WB)}<g class="pop" style="animation-delay:9.5s">${bub(151,54,98,['Hi Ahmed! These','scholarships fit you:'])}</g><g class="pop" style="animation-delay:10.2s">${bub(151,92,98,['1. Scholarship A','2. Scholarship B','3. Scholarship C'])}</g><g class="pop" style="animation-delay:10.9s">${bub(151,142,98,['Deadlines and links','for each one ↓'])}</g>${card(24,80,100,'Sent on its own','right after the form')}<g class="pop" style="animation-delay:11.2s">${card(280,110,100,'WhatsApp API','a personal message')}</g>${cap('4 · Sends the matching scholarships on WhatsApp')}</g>
<g class="sc s5" style="animation-delay:12s">${ph('WhatsApp',WA,WB)}<g class="pop" style="animation-delay:12.2s">${bub(177,54,72,['What documents','do I need?'],1)}</g><g class="pop" style="animation-delay:12.8s">${bub(151,92,98,['For Scholarship A:','passport, diploma,','transcript and CV.'])}</g><g class="pop" style="animation-delay:13.4s">${bub(177,142,72,['Can I talk to','someone?'],1)}</g><g class="pop" style="animation-delay:14s"><rect x="151" y="178" width="98" height="18" rx="9" fill="${W}"/>${t(200,190,8,R,600,'middle')}Passing you to a person</text></g><g class="pop" style="animation-delay:12.4s">${card(24,80,100,'AI chatbot','answers instantly')}</g><g class="pop" style="animation-delay:13.6s">${card(280,110,100,'Tricky question?','a person takes over')}</g>${cap('5 · Follow-up questions go to the AI chatbot')}</g>
<rect class="bar" y="246" width="400" height="4" fill="${R}"/></svg>`},
hkPhone:()=>wrapSvg(`<g class="hk">${hkBg()}
<circle class="ring" cx="70" cy="100" r="40" fill="${R}" fill-opacity=".06" stroke="${R}" stroke-dasharray="3 7"/>
<path d="M56 92a14 14 0 0 1 28 0c0 12-14 26-14 26s-14-14-14-26z" fill="${R}"/><circle cx="70" cy="92" r="5" fill="${D}"/>
${VT(70,160,16,W,'middle')}site_07</text>
${fl(112,100,146,100)}${fl(254,100,288,100)}
<rect x="146" y="20" width="108" height="168" rx="16" fill="${D}" stroke="${R}" stroke-width="1.5"/><rect x="153" y="30" width="94" height="148" rx="10" fill="${P}"/>
${VT(200,50,16,R,'middle')}check_in</text>
<circle cx="200" cy="84" r="14" fill="${G}"/><path d="M178 124a22 16 0 0 1 44 0z" fill="${G}"/>
<rect x="163" y="138" width="74" height="26" rx="4" fill="${R}"/>${VT(200,157,18,D,'middle')}08:02 ✓</text>
${box(288,40,96,120)}${VT(300,62,15)}timesheet</text>
${[0,1,2].map(i=>`<rect x="300" y="${78+i*22}" width="40" height="8" fill="${L}"/>${VT(374,87+i*22,15,W,'end')}8:00</text>`).join('')}
${term('&gt; selfie ✓ · gps ✓ · in at 08:02','auto')}</g>`),
hkSheet:()=>wrapSvg(`<g class="hk">${hkBg()}
${[0,1,2].map(i=>`<g transform="translate(${30+i*14},${52+i*18})"><path d="M0 4a4 4 0 0 1 4-4h44l14 14v52a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4z" fill="${P}" stroke="${i==2?R:L}"/>${[0,1,2].map(r=>`<rect x="10" y="${24+r*12}" width="${26+r*8}" height="4" fill="${L}"/>`).join('')}</g>`).join('')}
${VT(76,180,15,G,'middle')}3 files</text>
${fl(130,105,172,105)}${node(210,105,'auto','merge')}${fl(248,105,286,105)}
${box(286,44,98,124)}${VT(298,66,15)}report</text>
${[40,56,30].map((w,i)=>`<rect x="298" y="${80+i*18}" width="${w}" height="8" fill="${L}"/>`).join('')}
<line x1="298" x2="372" y1="140" y2="140" stroke="${L}"/>${VT(298,160,16,W)}total</text>${VT(372,160,17,R,'end')}558</text>
${term('&gt; files in · one report out','auto')}</g>`),
hkMatch:()=>wrapSvg(`<g class="hk">${hkBg()}
${box(20,40,96,124)}${VT(32,62,15)}sign_up</text>${[0,1,2].map(i=>`<rect x="32" y="${76+i*16}" width="${64-i*12}" height="8" fill="${L}"/>`).join('')}<rect x="32" y="128" width="52" height="20" rx="4" fill="${R}"/>${VT(58,143,15,D,'middle')}send</text>
${fl(116,102,154,102)}${node(192,102,'match','3 fit')}${fl(230,102,262,102)}
<rect x="262" y="20" width="122" height="168" rx="14" fill="${D}" stroke="${R}" stroke-width="1.5"/><rect x="268" y="28" width="110" height="152" rx="9" fill="${P}"/>${VT(278,48,15)}whatsapp</text>
<rect x="276" y="60" width="94" height="40" rx="6" fill="${W}"/>${VT(284,76,14,D)}3 scholarships</text>${VT(284,92,14,D)}fit you ✓</text>
<rect x="300" y="110" width="70" height="22" rx="6" fill="${L}"/>${VT(308,126,15,W)}papers?</text>
<rect x="276" y="142" width="94" height="22" rx="6" fill="${W}"/>${VT(284,158,14,D)}AI answers ✓</text>
${term('&gt; form in · matches sent','AI 24/7')}</g>`),
hkGrid:()=>{let c='';for(let y=0;y<5;y++)for(let x=0;x<8;x++){const cl=(y==0&&x<4)||(x==3&&y<3)||(y==2&&x>=3&&x<7),dirty=!cl&&(x*3+y*5)%7==0;c+=`<rect x="${40+x*40}" y="${20+y*36}" width="32" height="32" rx="4" fill="${cl?R:P}" fill-opacity="${cl?.12:1}" stroke="${cl?R:L}" stroke-opacity="${cl?.45:1}"/>`+(dirty?`<circle cx="${50+x*40}" cy="${32+y*36}" r="3" fill="${G}"/><circle cx="${61+x*40}" cy="${42+y*36}" r="2" fill="${G}"/>`:'')}
return wrapSvg(`<g class="hk">${hkBg()}${c}<path class="flow" d="M56 36H176V108H296" stroke="${R}" stroke-width="2.5" fill="none" stroke-dasharray="6 8"/>
<circle class="ring" cx="296" cy="108" r="24" fill="none" stroke="${R}" stroke-dasharray="3 6"/><circle cx="296" cy="108" r="14" fill="${D}" stroke="${R}" stroke-width="2"/><circle class="blink" cx="302" cy="102" r="3" fill="${R}"/>
<g class="blink">${VT(318,84,18,W)}+1</text></g>${term('&gt; episode++ · reward ↑ · learning','RL agent')}</g>`)},
hkRoute:()=>{const p=[[50,60],[130,40],[220,80],[330,50],[360,140],[280,180],[170,170],[80,170],[120,110]];const d='M'+p.map(q=>q.join(' ')).join(' L')+' Z';
return wrapSvg(`<g class="hk">${hkBg()}${p.map((q,i)=>{const r=p[(i+4)%9];return `<line x1="${q[0]}" y1="${q[1]}" x2="${r[0]}" y2="${r[1]}" stroke="${L}" stroke-dasharray="2 5"/>`}).join('')}<path d="${d}" stroke="${R}" stroke-opacity=".25" stroke-width="8" fill="none" stroke-linejoin="round"/><path class="flow" d="${d}" stroke="${R}" stroke-width="2.5" fill="none" stroke-dasharray="6 8" stroke-linejoin="round"/>${p.map((q,i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="${i?6:9}" fill="${i?P:R}" stroke="${R}" stroke-width="2"${i==4?' class="blink"':''}/>`).join('')}${VT(50,40,15,W,'middle')}start</text>${term('&gt; generation++ · route getting shorter','GA · Java')}</g>`)}
};

/* ---------- icons ---------- */
const ic={
web:`<svg viewBox="0 0 48 48" fill="none" stroke="${R}" stroke-width="3"><rect x="4" y="8" width="40" height="30" rx="5"/><path d="M4 16h40M16 44h16M24 38v6"/></svg>`,
auto:`<svg viewBox="0 0 48 48" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round"><path d="M10 20a14 14 0 0 1 26-6M38 28a14 14 0 0 1-26 6"/><path d="M36 6v8h-8M12 42v-8h8"/></svg>`,
ai:`<svg viewBox="0 0 48 48" fill="none" stroke="${R}" stroke-width="3"><path d="M8 10h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4H20l-9 7v-7H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z"/><circle cx="17" cy="23" r="2" fill="${R}"/><circle cx="24" cy="23" r="2" fill="${R}"/><circle cx="31" cy="23" r="2" fill="${R}"/></svg>`,
data:`<svg viewBox="0 0 48 48" fill="none" stroke="${R}" stroke-width="3"><rect x="6" y="6" width="36" height="36" rx="5"/><path d="M6 18h36M6 30h36M18 6v36"/></svg>`
};

/* ---------- content ---------- */
const services=[
{id:'web',i:'web',t:'Websites & apps',s:'From a simple everyday app or website to a custom system for your team.',ex:['attendance','chatbot']},
{id:'auto',i:'auto',t:'Business automation',s:'Let repetitive tasks run themselves.',ex:['sheets','whatsapp']},
{id:'ai',i:'ai',t:'AI chatbots & assistants',s:'Answer customers instantly, day and night.',ex:['whatsapp','chatbot']},
{id:'data',i:'data',t:'Excel & data automation',s:'Turn messy spreadsheets into clean, automatic reports.',ex:['sheets','attendance']}
];

const projects=[
{id:'attendance',art:'hkPhone',kind:'Web app · Client project · Live',cat:'Web apps',
 t:'Attendance & timesheet system for field teams',
 s:'Engineers and technicians check in and out from their phones with a selfie and GPS. The system knows which site they’re at, and each employee’s monthly Excel timesheet fills itself in.',
 problem:'A company with engineers and technicians spread across many sites needed to know who worked where, and for how long. Timesheets were filled in by hand, and work hours, overtime and allowances were worked out manually every month.',
 built:['Check in and out from the phone with a selfie, the time and GPS location','The app knows which site the worker is at and warns them if they’re too far away','Tasks, breaks and work photos logged during the day','Hours, overtime and allowances worked out automatically','A monthly Excel timesheet for every employee, saved in Google Drive'],
 tech:['Full-stack web app','GPS & geofencing','Google Drive API','Excel automation','DigitalOcean'],gh:null,vid:'checkin'},
{id:'sheets',art:'hkSheet',kind:'Automation · Client project',cat:'Automation',
 t:'Spreadsheet automation for an operations team',
 s:'Many operational files go in, one organized, calculated report comes out, automatically.',
 problem:'A company handled many operational spreadsheets by hand: collecting them, pulling out data, combining it and repeating the same calculations.',
 built:['Automatic intake of spreadsheets from Google Drive','Data extraction from each file','Consolidation into one organized dataset','Recurring calculations that run on their own'],
 tech:['n8n','Google Drive','Google Sheets','Excel'],gh:null,vid:'sheetflow'},
{id:'whatsapp',art:'hkMatch',kind:'Automation + AI chatbot',cat:'AI',
 t:'Scholarship matching system with a WhatsApp AI assistant',
 s:'People see scholarships on Instagram and fill in a sign-up form. The system picks the scholarships that fit each person, sends them on WhatsApp, and an AI chatbot answers their follow-up questions.',
 problem:'A scholarship service gets lots of sign-ups from its Instagram posts. Reading every form, working out which scholarships suit each person, messaging them one by one and answering the same questions again and again took hours of manual work.',
 built:['A sign-up form people reach from the Instagram posts','Each form is picked up automatically the moment it’s sent','The system reads the answers and picks the scholarships that fit that person','It messages them on WhatsApp with their matching scholarships','When they reply with a question, an AI chatbot answers from real scholarship information','Tricky questions are passed to a person'],
 tech:['n8n','Docker','WhatsApp API','Gemini','RAG','Notion','Google Sheets'],gh:'https://github.com/raghad396/AI-WhatsApp-Assistant',vid:'scholarflow'},
{id:'security',art:'shield',kind:'AI · Security',cat:'AI',
 t:'Web attack detector',
 s:'A machine-learning model that spots malicious requests to a website, like SQL injection and XSS.',
 problem:'Websites receive attack attempts hidden inside normal-looking requests. Catching them early protects the site and its data.',
 built:['A model trained on web-attack datasets to label HTTP requests as malicious or normal','Comparison of several ensemble methods','A desktop app (Tkinter) to test requests by hand'],
 tech:['Python','Scikit-learn','Tkinter'],gh:'https://github.com/raghad396/machine-learning--based-web-vulnerability-detection'},
{id:'chatbot',art:'rickchat',kind:'Fun project · AI chatbot app',cat:'AI',
 t:'Talk to Rick Sanchez: an AI chatbot app',
 s:'A fun side project: a chatbot app where you can talk with Rick Sanchez by text or by voice, and he answers in his own style.',
 problem:'Most chatbots sound the same. I wanted to see if an AI could really feel like talking to a favourite character, not to a generic assistant.',
 built:['A chatbot app for talking with Rick','Chat and voice: type to him or talk to him','An AI model trained on 1,853 example conversations so he stays in character','Built on a small model (TinyLlama) that runs on modest hardware'],
 tech:['Python','Hugging Face','TinyLlama','QLoRA'],gh:'https://github.com/raghad396/rick-sanchez-llm-voice-clone',demo:'https://huggingface.co/spaces/raghadabusnayma/rick-chatbot'},
{id:'vacuum',art:'hkGrid',kind:'AI · Experiment',cat:'AI',
 t:'Self-learning cleaning robot',
 s:'A simulated vacuum robot that learns how to clean through reinforcement learning.',
 problem:'Instead of programming every move, can an agent learn a good cleaning strategy by trial and error?',
 built:['A simulated environment for the cleaning agent','A reinforcement-learning agent that improves from rewards'],
 tech:['Python','Reinforcement learning','Jupyter'],gh:'https://github.com/raghad396/Autonomous-Vacuum-Agent-Reinforcement-Learning'},
{id:'tsp',art:'hkRoute',kind:'Algorithms · Experiment',cat:'Algorithms',
 t:'Route optimizer',
 s:'Finds a short route through many stops using a genetic algorithm.',
 problem:'Visiting many locations in the best order is a classic hard problem, the same one behind delivery and service routes.',
 built:['A genetic algorithm that evolves better routes over generations','Written in Java'],
 tech:['Java','Genetic algorithms'],gh:'https://github.com/raghad396/Genetic-Algorithm-TSP-Solver'}
];

/* ---------- render ---------- */
const pcard=p=>`<a class="pc" href="#p-${p.id}"><div class="art">${art[p.art]()}</div><div class="body"><div class="kind">${esc(p.kind)}</div><h3>${esc(p.t)}</h3><p>${esc(p.s)}</p>${p.demo?`<span class="live">● Live demo</span>`:''}<span class="more">See how it works →</span></div></a>`;

$('svcHome').innerHTML=services.map(s=>`<a href="#services">${ic[s.i]}<h3>${esc(s.t)}</h3><p>${esc(s.s)}</p></a>`).join('')+`<a href="#contact"><svg viewBox="0 0 48 48" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round"><path d="M24 6v36M6 24h36"/></svg><h3>Anything else you need</h3><p style="color:#c3cad0">Not on this list? If it can be built with code, I can build it. Tell me your idea.</p></a>`;

const cats=['All',...new Set(projects.map(p=>p.cat))];
let cat='All';
const drawGal=()=>{
 $('filters').innerHTML=cats.map(c=>`<button type="button" data-c="${esc(c)}" class="${c==cat?'on':''}">${esc(c)}</button>`).join('');
 $('gal').innerHTML=projects.filter(p=>cat=='All'||p.cat==cat).map(pcard).join('');
};
$('filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;drawGal()});
drawGal();

const short={web:'Simple websites, everyday apps or custom systems for your team, built from start to finish.',auto:'Forms, messages and reports that run on their own, connected to the tools you already use.',ai:'WhatsApp and website chatbots that answer your customers by chat or voice, day and night.',data:'Messy spreadsheets turned into clean, automatic reports and monthly files that fill themselves in.'};
$('svcList').innerHTML=services.map(s=>{const ex=s.ex.map(id=>projects.find(p=>p.id==id)).filter(Boolean);return `<div class="srow">${ic[s.i]}<h3>${esc(s.t)}</h3><p class="for">${esc(short[s.id]||s.s)}</p><div class="ex"><span>Example${ex.length>1?'s':''}:</span> ${ex.map(p=>`<a href="#p-${p.id}">${esc(p.t)}</a>`).join(' · ')}</div></div>`}).join('')+`<a class="srow other" href="#contact"><svg viewBox="0 0 48 48" fill="none" stroke="${R}" stroke-width="3" stroke-linecap="round"><path d="M24 6v36M6 24h36"/></svg><h3>Didn't find what you need?</h3><p class="for">Tell me about your idea. If it can be built with code, I can build it for you.</p></a>`;

const drawDetail=id=>{
 const i=projects.findIndex(p=>p.id==id);if(i<0)return false;
 const p=projects[i],n=projects[(i+1)%projects.length];
 const link=(p.demo?`<a class="btn demo" href="${esc(p.demo)}" target="_blank" rel="noopener">Try the live demo ↗</a>`:'')+(p.gh?`<a class="btn" href="${esc(p.gh)}">View code on GitHub</a>`:`<span class="note">Private client project · demo available on request</span>`);
 $('detail').innerHTML=`<a class="back" href="#projects">← All projects</a>
 <div class="dhero"><div class="art">${art[p.vid||p.art]()}</div><div><div class="kind">${esc(p.kind)}</div><h1>${esc(p.t)}</h1><p>${esc(p.s)}</p>${chips(p.tech)}</div></div>
 <div class="dgrid"><section><h3>The problem</h3><p>${esc(p.problem)}</p></section><section><h3>What I built</h3><ul>${p.built.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section></div>
 <div class="dfoot"><a class="btn main" href="#contact" data-need="${esc(p.cat)}">I want something like this</a>${link}</div>
 <div class="next"><a href="#projects">Back to all projects</a><a href="#p-${n.id}">Next: ${esc(n.t)} →</a></div>`;
 const v=$('detail').querySelector('.vid');if(v)v.addEventListener('click',()=>v.classList.toggle('paused'));
 return true;
};

/* ---------- contact ---------- */
const needs=['Website or web app','Automation','AI chatbot','Excel & data','Not sure yet'];
const picked=new Set();
$('pick').innerHTML=needs.map(n=>`<button type="button" data-n="${esc(n)}">${esc(n)}</button>`).join('');
const msg=()=>{
 const nm=$('nm').value.trim(),idea=$('idea').value.trim(),nd=[...picked].map(T).join(lang=='ar'?'، ':', ');
 const M={en:[`Hi Raghad, `,`I'm ${nm}. `,`I found your website.`,`I need: `],ar:[`مرحباً رغد، `,`أنا ${nm}. `,`وجدت موقعك.`,`أحتاج: `],tr:[`Merhaba Raghad, `,`ben ${nm}. `,`web siteni gördüm.`,`İhtiyacım: `]}[lang];
 return `${M[0]}${nm?M[1]:''}${M[2]}${nd?`\n${M[3]}${nd}.`:''}${idea?`\n\n${idea}`:''}`;
};
const upd=()=>{
 const m=msg();
 $('sendWa').href='https://wa.me/905523788466?text='+encodeURIComponent(m);
 $('sendMail').href='mailto:automationforeverything@gmail.com?subject='+encodeURIComponent(T('New project idea'))+'&body='+encodeURIComponent(m);
 for(const b of $('pick').children)b.classList.toggle('on',picked.has(b.dataset.n));
};
$('pick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=b.dataset.n;picked.has(n)?picked.delete(n):picked.add(n);upd()});
$('f').addEventListener('input',upd);
$('f').addEventListener('submit',e=>e.preventDefault());
const catNeed={'Web apps':'Website or web app','Automation':'Automation','AI':'AI chatbot','Algorithms':'Not sure yet'};
document.addEventListener('click',e=>{const a=e.target.closest('[data-need]');if(a){picked.add(catNeed[a.dataset.need]||'Not sure yet');upd()}});

/* ---------- ascii backdrop ---------- */
{const a=$('ascii');if(a){const ch='01?<>/{}[]=+*#%&$;:._-~^';let s='';for(let r=0;r<60;r++){let l='';for(let c=0;c<200;c++)l+=Math.random()<.5?ch[Math.random()*ch.length|0]:' ';s+=l+'\n'}a.textContent=s}}

/* ---------- imp moods ---------- */
{const imp=document.querySelector('.imp');if(imp){const b=imp.querySelector('b'),say=imp.querySelector('.bub');
const moods=[['happy','hi there!'],['cute',':3'],['angry','hello world!'],['evil','mwahaha'],['happy','got an idea?'],['cute','hire me?'],['angry','no bugs!'],['evil','>:) coding']];
let k=0;const talk=()=>{const [m,t]=moods[k++%moods.length];imp.dataset.m=m;say.textContent=t;imp.classList.add('talk');setTimeout(()=>imp.classList.remove('talk'),2300)};setTimeout(talk,800);setInterval(talk,3400);
const ch='01<>/{}[]#$%&*+=;:';const g=n=>Array.from({length:n},()=>ch[Math.random()*ch.length|0]).join('');
const tr=document.createElement('i');tr.className='trail';imp.prepend(tr);let cw=0,r1=[],r2=[],px=null,dir=1;
const meas=()=>{const s=document.createElement('span');s.textContent='0000000000';tr.textContent='';tr.append(s);cw=s.getBoundingClientRect().width/10||9;s.remove();const n=Math.ceil(imp.clientWidth/cw)+1;r1=Array(n).fill(' ');r2=Array(n).fill(' ')};
if(document.fonts)document.fonts.ready.then(meas);addEventListener('resize',meas);
setInterval(()=>{if(!cw)meas();if(!imp.clientWidth)return;const x=b.getBoundingClientRect().left-imp.getBoundingClientRect().left+15,i=Math.floor(x/cw);if(px!==null&&Math.abs(x-px)>.5)dir=x>px?1:-1;px=x;for(let j=0;j<r1.length;j++)if(dir>0?j>i:j<i){r1[j]=' ';r2[j]=' '}if(i>=0&&i<r1.length){r1[i]=g(1);if(Math.random()<.6)r2[i]=g(1)}for(let k=0;k<4;k++){const j=Math.random()*r1.length|0;if(r1[j]!=' ')r1[j]=g(1);if(r2[j]!=' ')r2[j]=g(1)}tr.textContent=r1.join('')+'\n'+r2.join('')},160)}}

/* ---------- language ---------- */
document.querySelectorAll('[data-h]').forEach(e=>{const v=HT[e.dataset.h];if(v)e.innerHTML=v[lang=='en'?0:lang=='ar'?1:2]});
if(lang!='en'){walk(document.body);document.querySelectorAll('[placeholder]').forEach(e=>e.placeholder=T(e.placeholder))}
document.querySelectorAll('#lang a').forEach(a=>{a.classList.toggle('on',a.dataset.l==lang);a.addEventListener('click',e=>{e.preventDefault();location.href=a.getAttribute('href')+location.hash})});
upd();

/* ---------- router ---------- */
const views=[...document.querySelectorAll('[data-view]')];
const route=()=>{
 let h=location.hash.slice(1)||'home',v=h;
 if(h.startsWith('p-')){v=drawDetail(h.slice(2))?'project':'projects'}
 if(!views.some(x=>x.dataset.view==v))v='home';
 views.forEach(x=>x.classList.toggle('on',x.dataset.view==v));
 document.querySelectorAll('nav [data-n]').forEach(a=>a.classList.toggle('on',a.dataset.n==(v=='project'?'projects':v)));
 window.scrollTo(0,0);
};
window.addEventListener('hashchange',route);
route();
}
