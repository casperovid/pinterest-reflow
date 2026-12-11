/// pinterest-reflow.js
(()=>{
if(window.top!==window||window.__pinNoAds)return;
const st={v:6,removed:0};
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
