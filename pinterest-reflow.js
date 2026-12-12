/// pinterest-reflow.js
(()=>{
if(window.top!==window||window.__pinNoAds)return;
const st={v:9,store:false,removed:0,remount:false,foundMs:null};
window.__pinNoAds=st;
const bad=o=>o&&typeof o==='object'&&(o.is_promoted===true||o.isPromoted===true);
const filt=s0=>{if(!s0||!s0.resources)return s0;let ch=false;const res={};for(const rn in s0.resources){const g=s0.resources[rn];if(!g||typeof g!=='object'){res[rn]=g;continue}let cg=false;const ng={};for(const k in g){const e=g[k],d=e&&e.data;if(d&&Array.isArray(d.results)&&d.results.some(bad)){const r=d.results.filter(x=>!bad(x));st.removed+=d.results.length-r.length;ng[k]=Object.assign({},e,{data:Object.assign({},d,{results:r})});cg=true}else ng[k]=e}res[rn]=cg?ng:g;if(cg)ch=true}return ch?Object.assign({},s0,{resources:res}):s0};
const hook=store=>{if(store.__pnWrapped)return;store.__pnWrapped=1;st.store=true;st.foundMs=Math.round(performance.now());const orig=store.getState.bind(store);let li=null,lo=null;store.getState=function(){const a=orig();if(a===li)return lo;li=a;lo=filt(a);return lo};const before=st.removed;store.getState();if(st.removed>before&&/^\/search\//.test(location.pathname)&&!st.remount){st.remount=true;const u=new URL(location.href);u.searchParams.set('rs','pn');history.pushState(history.state,'',u.pathname+u.search);window.dispatchEvent(new PopStateEvent('popstate',{state:history.state}))}};
const findStore=()=>{const root=document.getElementById('__PWS_ROOT__')||document.body;if(!root)return null;const els=root.querySelectorAll('*');const lim=Math.min(els.length,40);for(let i=0;i<lim;i++){const el=els[i];let fk=null;for(const k in el){if(k.startsWith('__reactFiber')){fk=k;break}}if(!fk)continue;let f=el[fk];for(let j=0;f&&j<80;j++,f=f.return){const pr=f.memoizedProps;if(pr&&pr.store&&typeof pr.store.getState==='function')return pr.store}}return null};
const t0=performance.now();
const poll=()=>{let s1=null;try{s1=findStore()}catch(e){}if(s1){try{hook(s1)}catch(e){st.err=String(e)}return}if(performance.now()-t0<30000)requestAnimationFrame(poll)};
requestAnimationFrame(poll);
})();
