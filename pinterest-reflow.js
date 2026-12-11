/// pinterest-reflow.js
(()=>{
if(window.top!==window||window.__pinNoAds)return;
const st={v:8,removed:0,store:false,storeRemoved:0,remount:false};
window.__pinNoAds=st;
const mjp=JSON.parse,js=JSON.stringify;
const bad=o=>o.is_promoted===true||o.isPromoted===true;
const clean=(o,d)=>{
if(!o||typeof o!=='object'||d>16)return 0;
let n=0;
if(Array.isArray(o)){for(let i=o.length-1;i>=0;i--){const x=o[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&bad(x)){o.splice(i,1);n++}else n+=clean(x,d+1)}return n}
for(const k in o)n+=clean(o[k],d+1);
return n;
};
const fixText=t=>{if(typeof t!=='string'||t.length<50)return t;try{const v=mjp(t);const n=clean(v,0);if(!n)return t;st.removed+=n;return js(v)}catch(e){return t}};
const fix=(x,t)=>{if(typeof t!=='string'||x.readyState!==4||!/\/resource\//.test(x.__pnU||''))return t;if(x.__pnIn===t||x.__pnOut===t)return x.__pnOut;const o=fixText(t);x.__pnIn=t;x.__pnOut=o;return o};
const filt=s0=>{if(!s0||!s0.resources)return s0;let ch=false;const res={};for(const rn in s0.resources){const g=s0.resources[rn];if(!g||typeof g!=='object'){res[rn]=g;continue}let cg=false;const ng={};for(const k in g){const e=g[k],d=e&&e.data;if(d&&Array.isArray(d.results)&&d.results.some(x=>x&&typeof x==='object'&&bad(x))){const r=d.results.filter(x=>!(x&&typeof x==='object'&&bad(x)));st.storeRemoved+=d.results.length-r.length;ng[k]=Object.assign({},e,{data:Object.assign({},d,{results:r})});cg=true}else ng[k]=e}res[rn]=cg?ng:g;if(cg)ch=true}return ch?Object.assign({},s0,{resources:res}):s0};
const hook=store=>{if(store.__pnWrapped)return;store.__pnWrapped=1;st.store=true;const orig=store.getState.bind(store);let li=null,lo=null;store.getState=function(){const a=orig();if(a===li)return lo;li=a;lo=filt(a);return lo};const before=st.storeRemoved;store.getState();if(st.storeRemoved>before&&/^\/search\//.test(location.pathname)&&!st.remount){st.remount=true;const u=new URL(location.href);u.searchParams.set('rs','pn');history.pushState(history.state,'',u.pathname+u.search);window.dispatchEvent(new PopStateEvent('popstate',{state:history.state}))}};
const findStore=()=>{const els=document.body?document.body.querySelectorAll('*'):[];const lim=Math.min(els.length,600);for(let i=0;i<lim;i++){const el=els[i];let fk=null;for(const k in el){if(k.startsWith('__reactFiber')){fk=k;break}}if(!fk)continue;let f=el[fk];for(let j=0;f&&j<80;j++,f=f.return){const pr=f.memoizedProps;if(pr&&pr.store&&typeof pr.store.getState==='function')return pr.store}}return null};
let tries=0;const poll=()=>{tries++;let s1=null;try{s1=findStore()}catch(e){}if(s1){try{hook(s1)}catch(e){st.err=String(e)}return}if(tries<150)setTimeout(poll,200)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(poll,0));else setTimeout(poll,0);
const Base=window.XMLHttpRequest;
class XMLHttpRequest extends Base{
open(m,u,...a){try{this.__pnU=String(u)}catch(e){}return super.open(m,u,...a)}
get responseText(){return fix(this,super.responseText)}
get response(){const v=super.response;if(typeof v==='string')return fix(this,v);if(v&&typeof v==='object'&&this.responseType==='json'&&this.readyState===4&&!this.__pnJ){this.__pnJ=1;st.removed+=clean(v,0)}return v}
}
window.XMLHttpRequest=XMLHttpRequest;
const R=Response.prototype,rj=R.json,rt=R.text;
R.json=function(){return rj.call(this).then(v=>{try{st.removed+=clean(v,0)}catch(e){}return v})};
R.text=function(){const u=this.url||'';return rt.call(this).then(t=>/\/resource\//.test(u)?fixText(t):t)};
})();
