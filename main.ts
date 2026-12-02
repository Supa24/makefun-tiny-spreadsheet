import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const E=e=>({e}),X=v=>v!==null&&typeof v=='object'&&v.e!==undefined,fl=Math.floor;
const DV=E('#DIV/0!'),VL=E('#VALUE!'),RF=E('#REF!'),NM=E('#NAME?'),NA=E('#N/A'),NU=E('#NUM!'),CI=E('#CIRC!');
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let refs;
function parse(src){const ts=[];let m,i=0;TK.lastIndex=0;refs=[];
while(TK.lastIndex<src.length&&(m=TK.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const bin=(nx,os)=>()=>{let a=nx();while(ts[i]&&os.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{const t=ts[i++];
if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at),g={c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])};refs.push(g);return['g',g,p===q]}
if(t[4]){const w=t[4].toUpperCase();if(!op('('))return w==='TRUE'?['l',true]:w==='FALSE'?['l',false]:['l',NM];
const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}
const e=cmp();i++;return e};
const un=()=>op('+')?(i++,un()):op('-')?(i++,['u',un()]):prim();
const pct=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
const cmp=bin(bin(bin(bin(bin(pct,'^'),['*','/']),['+','-']),'&'),['=','<>','<','>','<=','>=']);
return cmp()}
const dfc=(y,m,d)=>Date.UTC(y,m-1,d)/864e5;
const cfd=z=>{const t=new Date(z*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const EP=dfc(1899,12,30);
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
function wb(text){const M=new Map(),forms=[];
for(const line of text.split('\n')){if(!line)continue;
const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1),[c,r]=at(ref);
const x={c,r,ref};
if(s[0]==='='){x.ast=parse(s.slice(1));x.refs=refs;forms.push(x)}
else x.v=s[0]=="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x)}
for(const f of forms)f.dp=forms.filter(g=>f.refs.some(q=>g.c>=q.c1&&g.c<=q.c2&&g.r>=q.r1&&g.r<=q.r2));
for(const f of forms){const seen=new Set(),st=[...f.dp];
while(st.length){const w=st.pop();if(w===f){f.ci=1;break}if(!seen.has(w)){seen.add(w);st.push(...w.dp)}}}
const val=(c,r)=>{const x=M.get(r*32+c);return!x?null:!x.ast?x.v:x.ci?CI:x.v===undefined?(x.v=ev(x.ast)??0):x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:X(v)?v:typeof v=='boolean'?v?1:0:(m=>m===null?VL:m[2]=='%'?+m[1]/100:+m[1])(NR.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:VL)(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a===null)a=b===null?0:typeof b=='number'?0:typeof b=='string'?'':false;
if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;
if(ra===1){const la=a.toLowerCase(),lb=b.toLowerCase();return la<lb?-1:la>lb?1:0}
return a<b?-1:a>b?1:0};
const R=n=>n[0]=='g'?n[1]:null;
const C=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(val(c,r));return o};
const U=A=>{const o=[];for(const a of A){const q=R(a);
if(q)for(const v of C(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}
else{const v=N(ev(a));if(X(v))return v;o.push(v)}}return o};
const L=(v,list,t)=>{let f=-1;for(let k=0;k<list.length;k++){const x=list[k];
if(x===null||X(x)||rk(x)!==rk(v))continue;const o=ord(x,v);
if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const W=v=>X(v)?v:Math.trunc(v),F=x=>Number.isFinite(x)?x:NU;
const ag=(A,f)=>{const s=U(A);return X(s)?s:f(s)};
const part=(A,k)=>A.length!==1?VL:(n=>X(n)?n:(n=fl(n))<61||n>2958465?NU:cfd(n+EP)[k])(N(ev(A[0])));
const side=(A,l)=>!A.length||A.length>2?VL:(t=>X(t)?t:(n=>X(n)?n:n<0?VL:l?t.slice(0,n):n===0?'':t.slice(-n))(A.length===2?W(N(ev(A[1]))):1))(S(ev(A[0])));
const FN={
SUM:A=>ag(A,s=>F(s.reduce((t,x)=>t+x,0))),
AVERAGE:A=>ag(A,s=>!s.length?DV:F(s.reduce((t,x)=>t+x,0)/s.length)),
MIN:A=>ag(A,s=>s.reduce((m,x)=>x<m?x:m,s.length?s[0]:0)),
MAX:A=>ag(A,s=>s.reduce((m,x)=>x>m?x:m,s.length?s[0]:0)),
COUNT:A=>{let n=0;for(const a of A){const q=R(a);
if(q){for(const v of C(q))if(typeof v=='number')n++}
else{const v=ev(a);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!X(N(v))))n++}}return n},
IF:A=>A.length<2||A.length>3?VL:(c=>X(c)?c:c?ev(A[1]):A.length===3?ev(A[2]):false)(B(ev(A[0]))),
VLOOKUP:A=>{if(A.length<3||A.length>4)return VL;const v=ev(A[0]);if(X(v))return v;if(v===null)return NA;
const q=R(A[1]);if(q===null)return VL;const col=W(N(ev(A[2])));if(X(col))return col;
const ap=A.length===4?B(ev(A[3])):true;if(X(ap))return ap;if(col<1)return VL;if(col>q.c2-q.c1+1)return RF;
const k=L(v,C({...q,c2:q.c1}),ap?1:0);return k<0?NA:val(q.c1+col-1,q.r1+k)},
INDEX:A=>{if(A.length<2||A.length>3)return VL;const q=R(A[0]);if(q===null)return VL;
let row=W(N(ev(A[1])));if(X(row))return row;let col=1;
if(A.length===3){col=W(N(ev(A[2])));if(X(col))return col}else if(q.r1===q.r2&&q.c2>q.c1){col=row;row=1}
if(row<1||col<1)return VL;if(row>q.r2-q.r1+1||col>q.c2-q.c1+1)return RF;return val(q.c1+col-1,q.r1+row-1)},
MATCH:A=>{if(A.length<2||A.length>3)return VL;const v=ev(A[0]);if(X(v))return v;if(v===null)return NA;
const q=R(A[1]);if(q===null)return VL;let t=1;
if(A.length===3){t=W(N(ev(A[2])));if(X(t))return t;t=Math.sign(t)}
if(q.r1!==q.r2&&q.c1!==q.c2)return NA;const k=L(v,C(q),t);return k<0?NA:k+1},
CONCAT:A=>{let s='';for(const a of A){const q=R(a);
for(const v of q!==null?C(q):[ev(a)]){const t=S(v);if(X(t))return t;s+=t}}return s},
LEFT:A=>side(A,1),RIGHT:A=>side(A,0),
LEN:A=>A.length!==1?VL:(t=>X(t)?t:t.length)(S(ev(A[0]))),
DATE:A=>{if(A.length!==3)return VL;const p=[];
for(const a of A){const x=W(N(ev(a)));if(X(x))return x;p.push(x)}
if(p[0]<1900||p[0]>9999)return NU;const ms=p[0]*12+(p[1]-1),yy=fl(ms/12);
const s=dfc(yy,ms-yy*12+1,1)+(p[2]-1)-EP;return s<61||s>2958465?NU:s},
YEAR:A=>part(A,0),MONTH:A=>part(A,1),DAY:A=>part(A,2)};
function ev(n){const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?val(n[1].c1,n[1].r1):VL;
if(k=='u'||k=='p'){const x=N(ev(n[1]));return X(x)?x:k=='u'?(x===0?0:-x):x/100}
if(k=='f'){const f=FN[n[1]];return f?f(n[2]):NM}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){
if(op=='&'){const s=S(a);if(X(s))return s;const t=S(b);return X(t)?t:s+t}
if(!'+-*/^'.includes(op)){if(X(a))return a;if(X(b))return b;
const o=ord(a,b);return op=='='?o===0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(op=='/')return y===0?DV:F(x/y);
if(op=='^'){if(x===0&&y===0)return NU;if(x===0&&y<0)return DV;const p=Math.pow(x,y);return Number.isNaN(p)?NU:F(p)}
return F(op=='+'?x+y:op=='-'?x-y:x*y)}
const fmt=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v);
return forms.map(x=>`${x.ref}\t${fmt(val(x.c,x.r))}\n`).join('')}
for(const id of b(I)){a(O+'/'+id,{recursive:true});
d(O+'/'+id+'/values.txt',wb(c(I+'/'+id+'/workbook.txt','utf8')))}
