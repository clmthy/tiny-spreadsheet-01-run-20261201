import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const DV='#DIV/0!',VA='#VALUE!',RF='#REF!',NA='#NAME?',NB='#N/A',NM='#NUM!',CI='#CIRC!';
const z=v=>typeof v==='string'&&v[0]==='#',fn=x=>isFinite(x)?x:NM;
const TR=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NR=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const PR={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
function ps(src){const T=[];let m;TR.lastIndex=0;while(m=TR.exec(src))T.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[2,m[3]]:m[4]?[3,m[4].toUpperCase()]:m[5]);let i=0;const is=v=>T[i]===v;
const cp=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const pm=()=>{const t=T[i++];if(t[0]<2)return[0,t[1]];if(t[0]===2){const p=t[1].replace(/\$/g,'').split(':'),a=cp(p[0]);if(p.length===1)return[1,a[0],a[1]];const b=cp(p[1]);return[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}if(t[0]===3){if(is('(')){i++;const a=[];while(!is(')')){a.push(ex(1));if(!is(','))break;i++}i++;return[4,t[1],a]}return t[1]==='TRUE'?[0,true]:t[1]==='FALSE'?[0,false]:[3,t[1]]}const e=ex(1);i++;return e};
const un=()=>{let a=is('-')||is('+')?[5,T[i++],un()]:pm();while(is('%')){i++;a=[6,a]}return a};
const ex=p=>{let a=un();while(PR[T[i]]>=p){const o=T[i++];a=[7,o,a,ex(PR[o]+1)]}return a};
return ex(1)}
function N(v){if(v===+v||v===null)return v===null?0:v;if(z(v))return v;if(typeof v==='boolean')return+v;const m=NR.exec(v);return m?+m[1]/(m[2]?100:1):VA}
function S(v){return typeof v==='string'?v:v===null?'':typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15))}
function B(v){return typeof v==='boolean'?v:z(v)?v:v===null?false:typeof v==='number'?!!v:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:VA}
const rk=v=>v===+v?0:typeof v==='string'?1:2;
const df=(v,t)=>v??[0,'',false][t];
function O(a,b){a=df(a,rk(b));b=df(b,rk(a));const x=rk(a),y=rk(b);if(x!==y)return x-y;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0}
function run(t){const cs=new Map(),od=[];for(const ln of t.split('\n')){if(!ln)continue;const[q,s]=ln.split('\t'),c=q.charCodeAt(0)-64,r=+q.slice(1),f=s[0]==='=';const x={c,r,ref:q};if(f){x.a=ps(s.slice(1));od.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cs.set(r*32+c,x)}
const suc=(n,st)=>{if(n[0]===1){const g=cs.get(n[2]*32+n[1]);if(g?.a)st.push(g)}else if(n[0]===2)for(const g of od)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])st.push(g);for(const c of n)Array.isArray(c)&&suc(c,st)};
for(const x of od){const sn=new Set([x]),st=[];suc(x.a,st);while(st.length){const y=st.pop();if(y===x){x.ci=1;break}if(!sn.has(y))suc(y.a,st),sn.add(y)}}
const vl=(c,r)=>{const x=cs.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.v===undefined)x.v=x.ci?CI:ev(x.a)??0;return x.v};
const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const ns=as=>{const o=[];for(const a of as){const q=rc(a);if(q){for(const v of co(q)){if(z(v))return v;if(v===+v)o.push(v)}}else{const v=N(ev(a));if(z(v))return v;o.push(v)}}return o};
const lk=(v,ls,t)=>{let f=-1;for(const[k,x]of ls.entries()){if(x==null||z(x)||rk(x)!==rk(v))continue;const o=O(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const wi=a=>{const v=N(ev(a));return z(v)?v:v|0};
const kk=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const nz=(x,f)=>z(x)?x:f(x);
const sd=(a,l)=>{if(!kk(a,1,2))return VA;const t=S(ev(a[0]));if(z(t))return t;const n=a[1]?wi(a[1]):1;if(z(n))return n;if(n<0)return VA;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(!kk(a,1,1))return VA;let n=N(ev(a[0]));if(z(n))return n;if((n=n|0)<61||n>2958465)return NM;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const G={
SUM:a=>nz(ns(a),x=>fn(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>nz(ns(a),x=>x.length?fn(x.reduce((s,y)=>s+y,0)/x.length):DV),
MIN:a=>nz(ns(a),x=>x.length?Math.min(...x):0),
MAX:a=>nz(ns(a),x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(v===+v)n++}else{const v=ev(x);if(v===+v||v===true||v===false||typeof v==='string'&&!z(N(v)))n++}}return n},
IF:a=>{if(!kk(a,2,3))return VA;const c=B(ev(a[0]));if(z(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false},
VLOOKUP:a=>{if(!kk(a,3,4))return VA;const v=ev(a[0]);if(z(v))return v;if(v===null)return NB;const q=rc(a[1]);if(!q)return VA;const c=wi(a[2]);if(z(c))return c;const p=a[3]?B(ev(a[3])):true;if(z(p))return p;if(c<1)return VA;if(c>q[3]-q[1]+1)return RF;const k=lk(v,co([2,q[1],q[2],q[1],q[4]]),+p);if(k<0)return NB;return vl(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!kk(a,2,3))return VA;const q=rc(a[0]);if(!q)return VA;let r=wi(a[1]);if(z(r))return r;let c=1;if(a[2]){c=wi(a[2]);if(z(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VA;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RF;return vl(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!kk(a,2,3))return VA;const v=ev(a[0]);if(z(v))return v;if(v===null)return NB;const q=rc(a[1]);if(!q)return VA;let t=1;if(a[2]){t=wi(a[2]);if(z(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return NB;const k=lk(v,co(q),t);return k<0?NB:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q):[ev(x)]){const t=S(v);if(z(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!kk(a,1,1))return VA;const t=S(ev(a[0]));return z(t)?t:t.length},
DATE:a=>{if(!kk(a,3,3))return VA;const y=wi(a[0]),m=wi(a[1]),d=wi(a[2]);if(z(y)||z(m)||z(d))return z(y)?y:z(m)?m:d;if(y<1900||y>9999)return NM;const mo=y*12+m-1,yy=mo/12|0,s=(Date.UTC(yy,mo%12,1)/864e5)+25569+d-1;return s<61||s>2958465?NM:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){const k=n[0];if(k<4)return k<2?(k?vl(n[1],n[2]):n[1]):k===2?VA:NA;if(k===5){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return z(x)?x:-x||0}if(k===6){const x=N(ev(n[1]));return z(x)?x:x/100}if(k===4){const f=G[n[1]];return f?f(n[2]):NA}return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){if(op==='&'){const s=S(a);if(z(s))return s;const t=S(b);return z(t)?t:s+t}if('=<>'.includes(op[0])){if(z(a)||z(b))return z(a)?a:b;const o=O(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=N(a),y=N(b);if(z(x)||z(y))return z(x)?x:y;if(op==='/')return y===0?DV:fn(x/y);if(op==='^'){if(x===0&&y===0)return NM;if(x===0&&y<0)return DV;const p=Math.pow(x,y);return isFinite(p)?p:NM}return fn({'+':x+y,'-':x-y,'*':x*y}[op])}
return od.map(x=>{const v=vl(x.c,x.r);return x.ref+'\t'+(z(v)?v:typeof v==='string'?JSON.stringify(v):v===true?'TRUE':v===false?'FALSE':''+(v||0))+'\n'}).join('')}
for(const d of fs.readdirSync(I).sort()){const p='/'+d;fs.mkdirSync(U+p,{recursive:true});fs.writeFileSync(U+p+'/values.txt',run(fs.readFileSync(I+p+'/workbook.txt','utf8')))}
