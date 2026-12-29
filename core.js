(function(G){
const iso=v=>typeof v==='number'?new Date(Math.round((v-25569)*864e5)).toISOString().slice(0,10):String(v).replace(/^(\d+)\/(\d+)\/(\d+)$/,(_,d,m,y)=>y+'-'+m.padStart(2,0)+'-'+d.padStart(2,0)).slice(0,10);
const geo=(v,lon)=>{let s=String(v??'').trim();if(!s)return null;if(/[.,]/.test(s))return +s.replace(',','.');let k=s[0]==='1'?(lon?3:2):1;return +(s.slice(0,k)+'.'+s.slice(k))};
function parse(X,wb){
 const rows=(n,key)=>{if(!wb.Sheets[n])throw Error('Thiếu sheet '+n);const a=X.utils.sheet_to_json(wb.Sheets[n],{header:1,defval:''});const h=a.findIndex(r=>r.includes(key));if(h<0)throw Error(n+': thiếu cột '+key);return a.slice(h+1).filter(r=>r[a[h].indexOf(key)]!=='').map(r=>Object.fromEntries(a[h].map((k,i)=>[String(k).trim(),r[i]])))};
 const P={},S={},F=[];
 const col=(r,re)=>{const k=Object.keys(r).find(k=>re.test(k.normalize('NFC').trim()));return k?String(r[k]).trim():''};
 rows('Dim_Product','Mã Sản Phẩm').forEach(r=>P[String(r['Mã Sản Phẩm']).trim()]={ct:col(r,/^(chương\s*trình|chuong\s*trinh)$/i),n:r['Mô Tả Sản Phẩm'],bst:String(r['Tên Bộ Sưu Tập']).trim(),dv:r['Đơn Vị Phát Triển'],cl:r['Chủng Loại'],dh:r['Dòng Hàng'],mb:(()=>{const k=Object.keys(r).find(k=>/ngày.*(ra\s*hàng|mở\s*bán)/i.test(k.normalize('NFC')));return k&&r[k]!==''?iso(r[k]):''})(),g:+r['Giá Bán Dự Kiến']||0,img:(String(r['Hình Ảnh']).match(/\/d\/([\w-]+)/)||[])[1]||''});
 rows('Dim_Store','Plant').forEach(r=>S[String(r.Plant).trim()]={tinh:col(r,/^(tỉnh|tinh|province)/i),vung:col(r,/^(vùng|vung|miền|khu vực|region)/i),tier:col(r,/tier|phân hạng|hạng cửa hàng/i),kenh:col(r,/^(kênh|kenh|channel)/i),n:r['TÊN CH'],asm:r['ASM PHỤ TRÁCH'],la:geo(r.Latitude),lo:geo(r.Longitude,1)});
 const fact=(sh,t,d,q,v)=>rows(sh,'Plant').forEach(r=>{if(r['Mã Sản Phẩm'])F.push([t,d?iso(r[d]):'',String(r['Mã Sản Phẩm']).trim(),String(r.Plant).trim(),+r[q]||0,v?+r[v]||0:0])});
 fact('Fact_Order','o','Date','Total');fact('Fact_Inventory','i','','Số Lượng Tồn Kho','Vốn Tồn Kho');fact('Fact_Sale','s','Date Bán','Số Lượng Bán','Doanh Thu');
 return {p:P,s:S,f:F,up:new Date().toISOString()}}
const C=G.crypto, b=u=>{let s='';new Uint8Array(u).forEach(c=>s+=String.fromCharCode(c));return btoa(s)}, ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const key=async(pw,salt)=>C.subtle.deriveKey({name:'PBKDF2',salt,iterations:150000,hash:'SHA-256'},await C.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const zip=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new T('gzip'))).arrayBuffer());
async function enc(o,pw){const s=C.getRandomValues(new Uint8Array(16)),iv=C.getRandomValues(new Uint8Array(12));return{z:1,s:b(s),i:b(iv),d:b(await C.subtle.encrypt({name:'AES-GCM',iv},await key(pw,s),await zip(new TextEncoder().encode(JSON.stringify(o)),CompressionStream)))}}
async function dec(e,pw){let u=new Uint8Array(await C.subtle.decrypt({name:'AES-GCM',iv:ub(e.i)},await key(pw,ub(e.s)),ub(e.d)));if(e.z)u=await zip(u,DecompressionStream);return JSON.parse(new TextDecoder().decode(u))}
async function pack(D,a,u){const U={...D,f:D.f.map(r=>r[0]==='i'?[...r.slice(0,5),0]:r)};return 'window.ENC='+JSON.stringify({a:await enc(D,a),u:await enc(U,u)})+';'}
const core={parse,dec,enc,pack};if(typeof module!=='undefined')module.exports=core;else G.Core=core;
})(globalThis);
