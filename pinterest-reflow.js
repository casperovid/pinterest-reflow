/// pinterest-reflow.js
(()=>{
if(window.top!==window||window.__pinNoAds)return;
const st={v:4,removed:0};
window.__pinNoAds=st;
const jp=JSON.parse,js=JSON.stringify;
const bad=o=>o.is_promoted===true||o.isPromoted===true;
const clean=(o,d)=>{
if(!o||typeof o!=='object'||d>16)return 0;
let n=0;
if(Array.isArray(o)){for(let i=o.length-1;i>=0;i--){const x=o[i];if(x&&typeof x==='object'&&!Array.isArray(x)&&bad(x)){o.splice(i,1);n++}else n+=clean(x,d+1)}return n}
for(const k in o)n+=clean(o[k],d+1);
return n;
};
const fixText=t=>{if(typeof t!=='string'||t.length<50)return t;try{const v=jp(t);const n=clean(v,0);if(!n)return t;st.removed+=n;return js(v)}catch(e){return t}};
const P=XMLHttpRequest.prototype;
const oo=P.open;
P.open=function(m,u){try{this.__pnU=String(u)}catch(e){}return oo.apply(this,arguments)};
const dt=Object.getOwnPropertyDescriptor(P,'responseText'),dr=Object.getOwnPropertyDescriptor(P,'response');
const fixXhr=x=>{const t=dt.get.call(x);if(x.readyState!==4||!/\/resource\//.test(x.__pnU||''))return t;if(x.__pnT===undefined)x.__pnT=fixText(t);return x.__pnT};
Object.defineProperty(P,'responseText',{configurable:true,enumerable:dt.enumerable,get(){return fixXhr(this)}});
Object.defineProperty(P,'response',{configurable:true,enumerable:dr.enumerable,get(){const rt=this.responseType;if(rt===''||rt==='text')return fixXhr(this);const v=dr.get.call(this);if(rt==='json'&&this.readyState===4&&v&&typeof v==='object'&&!this.__pnJ){this.__pnJ=1;st.removed+=clean(v,0)}return v}});
const R=Response.prototype,rj=R.json,rt=R.text;
R.json=function(){return rj.call(this).then(v=>{try{st.removed+=clean(v,0)}catch(e){}return v})};
R.text=function(){const u=this.url||'';return rt.call(this).then(t=>/\/resource\//.test(u)?fixText(t):t)};
JSON.parse=function(t,r){const v=jp.call(this,t,r);try{if(v&&typeof v==='object'&&typeof t==='string'&&t.length>500)st.removed+=clean(v,0)}catch(e){}return v};
})();
