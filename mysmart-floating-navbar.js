/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,e$2=t$1.ShadowRoot&&(void 0===t$1.ShadyCSS||t$1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$3=new WeakMap;let n$2 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$2&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$3.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$3.set(s,t));}return t}toString(){return this.cssText}};const r$2=t=>new n$2("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1],t[0]);return new n$2(o,t,s$2)},S$1=(s,o)=>{if(e$2)s.adoptedStyleSheets=o.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of o){const o=document.createElement("style"),n=t$1.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$2?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$2(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$1,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$1,getOwnPropertySymbols:o$2,getPrototypeOf:n$1}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$1(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$1(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$1(t),...o$2(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach(t=>t.hostConnected?.());}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.());}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i,e=false,h){if(void 0!==t){const r=this.constructor;if(false===e&&(h=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.2");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i$1=t=>t,s$1=t.trustedTypes,e=s$1?s$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,h="$lit$",o$1=`lit$${Math.random().toFixed(9).slice(2)}$`,n="?"+o$1,r=`<${n}>`,l=document,c=()=>l.createComment(""),a=t=>null===t||"object"!=typeof t&&"function"!=typeof t,u=Array.isArray,d=t=>u(t)||"function"==typeof t?.[Symbol.iterator],f="[ \t\n\f\r]",v=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_=/-->/g,m=/>/g,p=RegExp(`>|${f}(?:([^\\s"'>=/]+)(${f}*=${f}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),g=/'/g,$=/"/g,y=/^(?:script|style|textarea|title)$/i,x=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),b=x(1),E=Symbol.for("lit-noChange"),A=Symbol.for("lit-nothing"),C=new WeakMap,P=l.createTreeWalker(l,129);function V(t,i){if(!u(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==e?e.createHTML(i):i}const N=(t,i)=>{const s=t.length-1,e=[];let n,l=2===i?"<svg>":3===i?"<math>":"",c=v;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,f=0;for(;f<s.length&&(c.lastIndex=f,u=c.exec(s),null!==u);)f=c.lastIndex,c===v?"!--"===u[1]?c=_:void 0!==u[1]?c=m:void 0!==u[2]?(y.test(u[2])&&(n=RegExp("</"+u[2],"g")),c=p):void 0!==u[3]&&(c=p):c===p?">"===u[0]?(c=n??v,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?p:'"'===u[3]?$:g):c===$||c===g?c=p:c===_||c===m?c=v:(c=p,n=void 0);const x=c===p&&t[i+1].startsWith("/>")?" ":"";l+=c===v?s+r:d>=0?(e.push(a),s.slice(0,d)+h+s.slice(d)+o$1+x):s+o$1+(-2===d?i:x);}return [V(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),e]};class S{constructor({strings:t,_$litType$:i},e){let r;this.parts=[];let l=0,a=0;const u=t.length-1,d=this.parts,[f,v]=N(t,i);if(this.el=S.createElement(f,e),P.currentNode=this.el.content,2===i||3===i){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=P.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(h)){const i=v[a++],s=r.getAttribute(t).split(o$1),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:l,name:e[2],strings:s,ctor:"."===e[1]?I:"?"===e[1]?L:"@"===e[1]?z:H}),r.removeAttribute(t);}else t.startsWith(o$1)&&(d.push({type:6,index:l}),r.removeAttribute(t));if(y.test(r.tagName)){const t=r.textContent.split(o$1),i=t.length-1;if(i>0){r.textContent=s$1?s$1.emptyScript:"";for(let s=0;s<i;s++)r.append(t[s],c()),P.nextNode(),d.push({type:2,index:++l});r.append(t[i],c());}}}else if(8===r.nodeType)if(r.data===n)d.push({type:2,index:l});else {let t=-1;for(;-1!==(t=r.data.indexOf(o$1,t+1));)d.push({type:7,index:l}),t+=o$1.length-1;}l++;}}static createElement(t,i){const s=l.createElement("template");return s.innerHTML=t,s}}function M(t,i,s=t,e){if(i===E)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=a(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=M(t,h._$AS(t,i.values),h,e)),i}class R{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??l).importNode(i,true);P.currentNode=e;let h=P.nextNode(),o=0,n=0,r=s[0];for(;void 0!==r;){if(o===r.index){let i;2===r.type?i=new k(h,h.nextSibling,this,t):1===r.type?i=new r.ctor(h,r.name,r.strings,this,t):6===r.type&&(i=new Z(h,this,t)),this._$AV.push(i),r=s[++n];}o!==r?.index&&(h=P.nextNode(),o++);}return P.currentNode=l,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class k{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=A,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=M(this,t,i),a(t)?t===A||null==t||""===t?(this._$AH!==A&&this._$AR(),this._$AH=A):t!==this._$AH&&t!==E&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):d(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==A&&a(this._$AH)?this._$AA.nextSibling.data=t:this.T(l.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=S.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new R(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=C.get(t.strings);return void 0===i&&C.set(t.strings,i=new S(t)),i}k(t){u(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new k(this.O(c()),this.O(c()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,s){for(this._$AP?.(false,true,s);t!==this._$AB;){const s=i$1(t).nextSibling;i$1(t).remove(),t=s;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class H{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=A,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=A;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=M(this,t,i,0),o=!a(t)||t!==this._$AH&&t!==E,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=M(this,e[s+n],i,n),r===E&&(r=this._$AH[n]),o||=!a(r)||r!==this._$AH[n],r===A?t=A:t!==A&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===A?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class I extends H{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===A?void 0:t;}}class L extends H{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==A);}}class z extends H{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=M(this,t,i,0)??A)===E)return;const s=this._$AH,e=t===A&&s!==A||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==A&&(s===A||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class Z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){M(this,t);}}const B=t.litHtmlPolyfillSupport;B?.(S,k),(t.litHtmlVersions??=[]).push("3.3.3");const D=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new k(i.insertBefore(c(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=D(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return E}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o=s.litElementPolyfillSupport;o?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.2");

/**
 * MySmart design tokens.
 *
 * Every token resolves to a Home Assistant theme variable first and only
 * falls back to a fixed value when the theme doesn't define one. That way a
 * custom theme (font, radius, colours) flows into every card automatically.
 *
 * Cards should consume these tokens (directly or as fallbacks for their own
 * card-specific variables) instead of hard-coding px sizes, radii or hex colours.
 *
 * Notes:
 * - Font: follows the HA theme. A theme that sets --primary-font-family or
 *   --ha-font-family-body (e.g. 'Space Grotesk') applies to every card.
 * - --mysmart-text-display-l is for full-card hero numbers (timer, big clock).
 * - --mysmart-text-display is for hero numbers (temperature, timer, energy
 *   totals). It scales with card width when the card sets
 *   container-type: inline-size (cardShell does).
 * - --mysmart-radius-inner is the concentric radius for surfaces sitting
 *   inside the card padding (card radius minus padding, min 8px).
 * - --mysmart-on-primary is text/icons on a primary-filled surface. It uses
 *   the solid card colour, not --text-primary-color, which many themes set
 *   to a light grey.
 * - Named colours map to HA's built-in colour variables, which themes such
 *   as My SmartHome override.
 * - --mysmart-elevation-overlay is only for floating UI (popups, navbar,
 *   menus). Cards follow the theme's --ha-card-box-shadow.
 *
 * Keep comments out of the CSS template: Lit ships css`` text as-is, so
 * comments inside it end up in every card bundle.
 */
const tokens = i$3`
  :host {
    --mysmart-font-family: var(--ha-font-family-body, var(--primary-font-family, inherit));
    --mysmart-font-family-heading: var(--ha-font-family-heading, var(--mysmart-font-family));

    --mysmart-text-label-s: 11px;
    --mysmart-text-label: var(--ha-font-size-s, 12px);
    --mysmart-text-body: var(--ha-font-size-m, 14px);
    --mysmart-text-title: var(--ha-font-size-l, 16px);
    --mysmart-text-title-l: var(--ha-font-size-xl, 20px);
    --mysmart-text-headline: var(--ha-font-size-2xl, 24px);
    --mysmart-text-headline-l: var(--ha-font-size-4xl, 32px);
    --mysmart-text-display: clamp(36px, 14cqi, 64px);
    --mysmart-text-display-l: clamp(64px, 24cqi, 120px);

    --mysmart-weight-display: 300;
    --mysmart-weight-regular: var(--ha-font-weight-normal, 400);
    --mysmart-weight-medium: var(--ha-font-weight-medium, 500);
    --mysmart-weight-bold: var(--ha-font-weight-bold, 600);

    --mysmart-line-height-tight: 1.2;
    --mysmart-line-height-normal: 1.45;

    --mysmart-card-padding: 16px;
    --mysmart-radius-card: var(--ha-card-border-radius, 32px);
    --mysmart-radius-inner: max(8px, calc(var(--mysmart-radius-card) - var(--mysmart-card-padding)));
    --mysmart-radius-xl: 28px;
    --mysmart-radius-l: 20px;
    --mysmart-radius-m: 12px;
    --mysmart-radius-s: 8px;
    --mysmart-radius-pill: 999px;

    --mysmart-space-1: 4px;
    --mysmart-space-2: 8px;
    --mysmart-space-3: 12px;
    --mysmart-space-4: 16px;
    --mysmart-space-5: 24px;
    --mysmart-space-6: 32px;

    --mysmart-on-surface: var(--primary-text-color, #e1e1e1);
    --mysmart-on-surface-variant: var(--secondary-text-color, #9e9e9e);
    --mysmart-on-surface-disabled: var(--disabled-text-color, #6f6f6f);
    --mysmart-primary: var(--primary-color, #03a9f4);
    --mysmart-on-primary: var(--card-background-color, #1c1c1c);
    --mysmart-surface: var(--ha-card-background, var(--card-background-color, #1c1c1c));
    --mysmart-surface-container: color-mix(in srgb, var(--mysmart-on-surface) 6%, transparent);
    --mysmart-surface-container-high: color-mix(in srgb, var(--mysmart-on-surface) 12%, transparent);
    --mysmart-surface-container-highest: color-mix(in srgb, var(--mysmart-on-surface) 18%, transparent);
    --mysmart-outline: var(--divider-color, rgba(127, 127, 127, 0.2));
    --mysmart-error: var(--error-color, #db4437);
    --mysmart-warning: var(--warning-color, #ffa600);
    --mysmart-success: var(--success-color, #43a047);

    --mysmart-color-red: var(--red-color, #f44336);
    --mysmart-color-orange: var(--orange-color, #ff9800);
    --mysmart-color-yellow: var(--yellow-color, #ffeb3b);
    --mysmart-color-green: var(--green-color, #4caf50);
    --mysmart-color-blue: var(--blue-color, #2196f3);
    --mysmart-color-purple: var(--purple-color, #926bc7);
    --mysmart-color-grey: var(--grey-color, #9e9e9e);

    --mysmart-elevation-overlay: 0 8px 24px rgba(0, 0, 0, 0.2);

    --mysmart-duration-short: 150ms;
    --mysmart-duration-medium: 250ms;
    --mysmart-duration-long: 400ms;
    --mysmart-easing-standard: cubic-bezier(0.2, 0, 0, 1);
    --mysmart-easing-emphasized: cubic-bezier(0.3, 0, 0, 1);
  }
`;

/**
 * Makes form controls and SVG text use the card font.
 *
 * Browsers don't let <button>, <input>, <select> and <textarea> inherit the
 * font by default, so without this a theme font such as Space Grotesk shows
 * up in the card text but not in its buttons or inputs. SVG <text> also needs
 * it set explicitly in some browsers.
 *
 * Safe to add to any card: it only changes elements that would otherwise fall
 * back to the browser's system font.
 */
const fontInherit = i$3`
  :host {
    font-family: var(--mysmart-font-family);
  }
  button,
  input,
  select,
  textarea,
  optgroup {
    font: inherit;
    letter-spacing: inherit;
  }
  svg text {
    font-family: var(--mysmart-font-family);
  }
`;

/**
 * Editor helpers for the MySmart cards.
 *
 * Standard: every card editor is an ha-form schema made of collapsible
 * sections (ha-form `type: 'expandable'`) with a leading icon, in this order:
 *
 *   1. Entity / source   (expanded by default)
 *   2. Content           show_* toggles, titles, limits
 *   3. card-specific sections
 *   4. Interactions      tap / hold / double-tap
 *   5. Colors
 *   6. Appearance        radius, padding, size, background
 *   7. Advanced
 *
 * Sections use `flatten: true`, so the YAML stays flat and grouping fields
 * never changes the stored config.
 */

/** Standard icons, so the same section looks the same in every card. */
const SECTION_ICONS = Object.freeze({
  entity: 'mdi:database',
  content: 'mdi:text-short',
  layout: 'mdi:view-dashboard-outline',
  interactions: 'mdi:gesture-tap',
  colors: 'mdi:palette-outline',
  appearance: 'mdi:card-outline',
  animation: 'mdi:animation-outline',
  notification: 'mdi:bell-outline',
  advanced: 'mdi:cog-outline',
});

/**
 * One collapsible editor section.
 * @param {string} key      unique section key; the header label is looked up as `section_<key>`
 * @param {Array}  schema   ha-form schema entries inside the section
 * @param {object} [opts]
 * @param {string} [opts.title]    fixed header text (skips the label lookup)
 * @param {string} [opts.icon]     mdi icon (defaults to SECTION_ICONS[key])
 * @param {boolean} [opts.expanded]
 */
function section(key, schema, { title, icon, expanded = false } = {}) {
  const fields = schema.filter(Boolean);
  // A section with nothing in it (e.g. all fields hidden for the current mode)
  // is dropped; editors filter out the resulting null.
  if (!fields.length) return null;
  return {
    type: 'expandable',
    name: `section_${key}`,
    flatten: true,
    // Without a title, HA asks computeLabel for `section_<key>`, so
    // createLabels() can name the section (falling back to a humanised key).
    ...(title ? { title } : {}),
    icon: icon ?? SECTION_ICONS[key] ?? 'mdi:tune-variant',
    expanded,
    schema: fields,
  };
}

/** Lays fields out side by side (ha-form grid, two columns on wide editors). */
function grid(schema) {
  return { type: 'grid', name: '', schema: schema.filter(Boolean) };
}

/* ---------------- Field builders ---------------- */

const field = {
  entity: (name = 'entity', { domain, required = false, multiple = false } = {}) => ({
    name,
    required,
    selector: { entity: { ...(domain ? { domain } : {}), ...(multiple ? { multiple } : {}) } },
  }),
  text: (name, { required = false, multiline = false } = {}) => ({
    name,
    required,
    selector: { text: multiline ? { multiline: true } : {} },
  }),
  icon: (name = 'icon') => ({ name, selector: { icon: {} } }),
  boolean: (name) => ({ name, selector: { boolean: {} } }),
  number: (name, { min, max, step = 1, unit, mode = 'box' } = {}) => ({
    name,
    selector: {
      number: {
        mode,
        step,
        ...(min !== undefined ? { min } : {}),
        ...(max !== undefined ? { max } : {}),
        ...(unit ? { unit_of_measurement: unit } : {}),
      },
    },
  }),
  /** options: array of strings or { value, label } */
  select: (name, options, { mode = 'dropdown' } = {}) => ({
    name,
    selector: {
      select: {
        mode,
        options: options.map((o) => (typeof o === 'string' ? { value: o, label: humanize(o) } : o)),
      },
    },
  }),
  /**
   * Colour field. Stored as a free CSS colour string so existing values like
   * "#ff8b5e", "rgb(…)" or "var(--primary-color)" keep working.
   */
  color: (name) => ({ name, selector: { text: {} } }),
  action: (name, defaultAction = 'more-info') => ({
    name,
    selector: { ui_action: { default_action: defaultAction } },
  }),
};

/* ---------------- Labels and helpers ---------------- */

/** Labels shared by every card, so common fields read the same everywhere. */
const COMMON_LABELS = Object.freeze({
  entity: 'Entity',
  entities: 'Entities',
  name: 'Name',
  title: 'Title',
  icon: 'Icon',
  show_title: 'Show title',
  show_name: 'Show name',
  show_icon: 'Show icon',
  show_state: 'Show state',
  tap_action: 'Tap action',
  hold_action: 'Hold action',
  double_tap_action: 'Double tap action',
  card_background: 'Card background',
  text_color: 'Text color',
  accent_color: 'Accent color',
  icon_color: 'Icon color',
  icon_background: 'Icon background',
  border_radius: 'Corner radius',
  card_padding: 'Card padding',
  section_entity: 'Entity',
  section_content: 'Content',
  section_layout: 'Layout',
  section_interactions: 'Interactions',
  section_colors: 'Colors',
  section_appearance: 'Appearance',
  section_animation: 'Animation',
  section_notification: 'Notification',
  section_advanced: 'Advanced',
});

const COMMON_HELPERS = Object.freeze({
  card_background: 'Any CSS color, e.g. #2f2f2f or var(--ha-card-background). Leave empty to follow the theme.',
  text_color: 'Any CSS color. Leave empty to follow the theme.',
  accent_color: 'Any CSS color. Leave empty to use the theme primary color.',
  icon_color: 'Any CSS color. Leave empty to follow the theme.',
  border_radius: 'Leave empty to follow the theme (ha-card-border-radius).',
});

/**
 * Builds computeLabel / computeHelper for ha-form from the card's own labels,
 * falling back to the common labels and finally to a humanised key.
 */
function createLabels(labels = {}, helpers = {}) {
  const allLabels = { ...COMMON_LABELS, ...labels };
  const allHelpers = { ...COMMON_HELPERS, ...helpers };
  return {
    computeLabel: (schema) => schema.title ?? allLabels[schema.name] ?? humanize(schema.name),
    computeHelper: (schema) => allHelpers[schema.name],
  };
}

/** "show_album_title" → "Show album title" */
function humanize(key = '') {
  const text = String(key).replace(/^section_/, '').replace(/_/g, ' ').trim();
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : '';
}

/* ---------------- Config plumbing ---------------- */

/** Tells the HA editor the config changed. */
function fireConfigChanged(element, config) {
  element.dispatchEvent(
    new CustomEvent('config-changed', { detail: { config }, bubbles: true, composed: true }),
  );
}

/**
 * A collapsible editor panel for content ha-form can't express, such as lists
 * of presets. It looks the same as an ha-form `type: 'expandable'` section:
 * outlined ha-expansion-panel, leading icon in the secondary text colour,
 * 12px content padding, and 24px between sections.
 *
 * Use it between ha-forms inside a `.mysmart-editor` container, which spaces
 * everything the way ha-form spaces its own sections.
 */
function editorPanel({ title, icon, expanded = false, content }) {
  return b`
    <ha-expansion-panel outlined .expanded=${expanded}>
      ${icon ? b`<ha-icon slot="leading-icon" .icon=${icon}></ha-icon>` : A}
      <div slot="header" role="heading" aria-level="3">${title}</div>
      <div class="mysmart-panel-content">${content}</div>
    </ha-expansion-panel>
  `;
}

/** Styles for custom editors. Add to the editor element's static styles. */
const editorStyles = i$3`
  .mysmart-editor {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }
  .mysmart-editor ha-expansion-panel {
    display: block;
    --expansion-panel-content-padding: 0;
    border-radius: var(--ha-border-radius-md, 12px);
    --ha-card-border-radius: var(--ha-border-radius-md, 12px);
  }
  .mysmart-editor ha-expansion-panel ha-icon[slot='leading-icon'] {
    color: var(--secondary-text-color);
  }
  .mysmart-panel-content {
    padding: 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .mysmart-panel-hint {
    margin: 0;
    color: var(--secondary-text-color);
    font-size: var(--ha-font-size-s, 12px);
  }
  .mysmart-list-row {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 8px;
    align-items: center;
  }
  .mysmart-list-row.no-lead {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .mysmart-swatch {
    width: 40px;
    height: 40px;
    padding: 0;
    border: 1px solid var(--divider-color);
    border-radius: var(--ha-border-radius-sm, 8px);
    background: transparent;
    cursor: pointer;
  }
  .mysmart-swatch::-webkit-color-swatch-wrapper {
    padding: 4px;
  }
  .mysmart-swatch::-webkit-color-swatch {
    border: none;
    border-radius: 4px;
  }
  .mysmart-icon-action {
    display: inline-grid;
    place-items: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: var(--secondary-text-color);
    cursor: pointer;
    --mdc-icon-size: 20px;
  }
  .mysmart-icon-action:hover {
    background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    color: var(--primary-text-color);
  }
  .mysmart-add-action {
    align-self: flex-start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 36px;
    padding: 0 16px 0 12px;
    border: 1px solid var(--divider-color);
    border-radius: 999px;
    background: transparent;
    color: var(--primary-color);
    font: inherit;
    font-weight: 500;
    cursor: pointer;
    --mdc-icon-size: 18px;
  }
  .mysmart-add-action:hover {
    background: color-mix(in srgb, var(--primary-color) 8%, transparent);
  }
`;

/**
 * A list section: an editable list of objects (navbar items, presets, ...).
 * Each item gets its own small form, with move up/down, delete and add.
 * Put it in a createFormEditor schema like any other section.
 *
 *   listSection('presets', {
 *     title: 'Presets',
 *     icon: 'mdi:timer-cog-outline',
 *     itemSchema: (item) => [field.text('name'), field.icon('icon')],
 *     itemTitle: (item, i) => item.name || `Preset ${i + 1}`,
 *     itemIcon: (item) => item.icon,
 *     newItem: (items) => ({ name: 'New preset', duration: '05:00' }),
 *     hint: 'Shown as quick-start buttons.',
 *     addLabel: 'Add preset',
 *   })
 */
function listSection(key, opts) {
  return { type: 'mysmart-list', name: key, ...opts };
}

/**
 * Builds a card editor element from a schema function.
 *
 * Compared to a bare getConfigForm() it adds:
 * - the form shows the card's defaults, so dropdowns and switches never look
 *   empty when an option isn't set;
 * - only values that differ from those defaults are written to the YAML;
 * - list sections (see listSection) for arrays of objects.
 *
 *   const Editor = createFormEditor({
 *     defaults: { time_format: '24', show_title: false },
 *     schema: (data) => [section('entity', [...]), ...],
 *     labels: { time_format: 'Time format' },
 *     helpers: { time_format: '...' },
 *   });
 *
 * @param {object}   opts
 * @param {object}   opts.defaults  the card's default config values
 * @param {Function} opts.schema    (data) => schema; data = defaults + config
 * @param {object}   [opts.labels]
 * @param {object}   [opts.helpers]
 * @param {Function} [opts.prepare]   (config) => config, applied before showing
 *                                    (e.g. map old option names to new ones)
 * @param {Function} [opts.normalize] (config) => config, applied before saving
 */
function createFormEditor({ defaults = {}, schema, labels = {}, helpers = {}, prepare, normalize }) {
  const { computeLabel, computeHelper } = createLabels(labels, helpers);
  const listLabel = (name) => labels[name] ?? humanize(name);

  return class MySmartFormEditor extends i {
    static properties = { hass: {}, _config: { state: true } };

    static styles = [editorStyles, i$3`
      .mysmart-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .mysmart-list-header {
        display: flex;
        align-items: center;
        gap: 2px;
        width: 100%;
        min-width: 0;
      }
      .mysmart-list-header .title {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .mysmart-list-header ha-icon.action {
        color: var(--secondary-text-color);
        cursor: pointer;
        --mdc-icon-size: 20px;
        padding: 6px;
        border-radius: 50%;
      }
      .mysmart-list-header ha-icon.action:hover {
        background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
        color: var(--primary-text-color);
      }
      .mysmart-list-header ha-icon.action[disabled] {
        opacity: 0.3;
        pointer-events: none;
      }
    `];

    setConfig(config) {
      this._config = config || {};
    }

    get _data() {
      return { ...defaults, ...(prepare ? prepare(this._config) : this._config) };
    }

    _emit(data) {
      let config = {};
      for (const [key, value] of Object.entries(data)) {
        if (value === undefined || value === '') continue;
        const isDefault = key in defaults && JSON.stringify(defaults[key]) === JSON.stringify(value);
        if (!isDefault) config[key] = value;
      }
      if (normalize) config = normalize(config);
      this._config = config;
      fireConfigChanged(this, config);
    }

    _formChanged(event) {
      event.stopPropagation();
      const data = event.detail?.value;
      if (data) this._emit(data);
    }

    _renderForm(entries, data) {
      return b`
        <ha-form
          .hass=${this.hass}
          .data=${data}
          .schema=${entries}
          .computeLabel=${computeLabel}
          .computeHelper=${computeHelper}
          @value-changed=${this._formChanged}
        ></ha-form>
      `;
    }

    _renderList(spec, data) {
      const key = spec.name;
      const items = Array.isArray(data[key]) ? data[key] : [];
      const setList = (next) => this._emit({ ...this._data, [key]: next });
      const stop = (event) => event.stopPropagation();
      const update = (index, value) => {
        const next = [...items];
        next[index] = value;
        setList(next);
      };
      const move = (index, delta) => {
        const next = [...items];
        const [item] = next.splice(index, 1);
        next.splice(index + delta, 0, item);
        setList(next);
      };

      return editorPanel({
        title: spec.title ?? listLabel(`section_${key}`),
        icon: spec.icon ?? SECTION_ICONS[key] ?? 'mdi:format-list-bulleted',
        expanded: spec.expanded,
        content: b`
          ${spec.hint ? b`<p class="mysmart-panel-hint">${spec.hint}</p>` : A}
          <div class="mysmart-list">
            ${items.map((item, index) => b`
              <ha-expansion-panel outlined>
                <ha-icon slot="leading-icon" .icon=${(spec.itemIcon && spec.itemIcon(item)) || 'mdi:circle-small'}></ha-icon>
                <div slot="header" class="mysmart-list-header">
                  <span class="title">${spec.itemTitle ? spec.itemTitle(item, index) : `Item ${index + 1}`}</span>
                  <ha-icon class="action" icon="mdi:arrow-up" title="Move up" ?disabled=${index === 0}
                    @click=${(e) => { stop(e); move(index, -1); }}></ha-icon>
                  <ha-icon class="action" icon="mdi:arrow-down" title="Move down" ?disabled=${index === items.length - 1}
                    @click=${(e) => { stop(e); move(index, 1); }}></ha-icon>
                  <ha-icon class="action" icon="mdi:delete-outline" title="Remove"
                    @click=${(e) => { stop(e); setList(items.filter((_, i) => i !== index)); }}></ha-icon>
                </div>
                <div class="mysmart-panel-content">
                  <ha-form
                    .hass=${this.hass}
                    .data=${item}
                    .schema=${spec.itemSchema(item).filter(Boolean)}
                    .computeLabel=${computeLabel}
                    .computeHelper=${computeHelper}
                    @value-changed=${(e) => { stop(e); update(index, e.detail.value); }}
                  ></ha-form>
                </div>
              </ha-expansion-panel>
            `)}
          </div>
          <button class="mysmart-add-action" type="button"
            @click=${() => setList([...items, spec.newItem ? spec.newItem(items) : {}])}>
            <ha-icon icon="mdi:plus"></ha-icon>
            ${spec.addLabel ?? 'Add'}
          </button>
        `,
      });
    }

    render() {
      if (!this.hass || !this._config) return b``;
      const data = this._data;
      const entries = schema(data).filter(Boolean);

      // Plain ha-form entries are grouped into one ha-form; list sections
      // render between them with the same 24px spacing ha-form uses.
      const blocks = [];
      let run = [];
      for (const entry of entries) {
        if (entry.type === 'mysmart-list') {
          if (run.length) blocks.push(this._renderForm(run, data));
          run = [];
          blocks.push(this._renderList(entry, data));
        } else {
          run.push(entry);
        }
      }
      if (run.length) blocks.push(this._renderForm(run, data));

      return b`<div class="mysmart-editor">${blocks}</div>`;
    }
  };
}

const LABELS = {
  name: 'Name',
  icon: 'Icon',
  hide_name: 'Hide name',
  tap_action: 'Tap action',
  users: 'Only show for users',
  active_template: 'Active when (JavaScript)',
  badge_display: 'Badge style',
  badge_templates: 'Badge rules (Jinja)',
  badge_entity: 'Badge entity',
  sub_items: 'Sub-items (YAML)',
  background: 'Background',
  color: 'Icon and text color',
  active_color: 'Active color',
  blur: 'Background blur',
  width: 'Width',
  icon_size: 'Icon size',
  button_padding: 'Button padding',
  spacer_height: 'Space reserved below content',
  z_index: 'Stacking order (z-index)',
  margin_left: 'Left margin',
  section_items: 'Items',
};

const HELPERS = {
  users: 'Leave empty to show the item to everyone.',
  active_template: 'Optional. E.g. path.startsWith("/lovelace/kitchen"). Leave empty to match the tap action path.',
  badge_templates: 'The badge shows when any rule is true.',
  badge_entity: 'Shows a dot while this entity is on.',
  sub_items: 'Optional list of items that open in a small menu, same fields as an item.',
  background: 'Leave empty for the default.',
  blur: 'e.g. 10px.',
  width: 'e.g. 100% or 480px.',
  spacer_height: 'Keeps the last cards from hiding behind the bar, e.g. 80px.',
};

const itemSchema = () => [
  grid([field.text('name'), field.icon('icon')]),
  field.action('tap_action', 'navigate'),
  grid([field.boolean('hide_name'), field.select('badge_display', [
    { value: 'dot', label: 'Dot' },
    { value: 'count', label: 'Count true rules' },
    { value: 'exclamation', label: 'Exclamation mark' },
  ])]),
  { name: 'badge_templates', selector: { text: { multiple: true } } },
  field.entity('badge_entity'),
  { name: 'users', selector: { text: { multiple: true } } },
  field.text('active_template'),
  { name: 'sub_items', selector: { object: {} } },
];

const schema = () => [
  listSection('items', {
    icon: 'mdi:dock-bottom',
    expanded: true,
    hint: 'Buttons in the bar, left to right.',
    itemSchema,
    itemTitle: (item, i) => item.name || item.tap_action?.navigation_path || `Item ${i + 1}`,
    itemIcon: (item) => item.icon,
    newItem: () => ({ name: 'New item', icon: 'mdi:home', tap_action: { action: 'navigate', navigation_path: '/' } }),
    addLabel: 'Add item',
  }),

  section('colors', [
    {
      type: 'grid',
      name: 'styles',
      schema: [field.color('background'), field.color('color'), field.color('active_color')],
    },
  ]),

  section('appearance', [
    {
      type: 'grid',
      name: 'styles',
      schema: [
        field.text('width'),
        field.text('blur'),
        field.text('icon_size'),
        field.text('button_padding'),
        field.text('spacer_height'),
        field.text('margin_left'),
        field.text('z_index'),
      ],
    },
  ]),
];

const MySmartFloatingNavbarEditor = createFormEditor({
  defaults: { items: [], styles: {} },
  schema,
  labels: LABELS,
  helpers: HELPERS,
  normalize: (config) => {
    const out = { ...config };
    if (out.styles) {
      const styles = Object.fromEntries(Object.entries(out.styles).filter(([, v]) => v !== '' && v != null));
      if (Object.keys(styles).length) out.styles = styles;
      else delete out.styles;
    }
    return out;
  },
});

class FloatingNavbar extends i {
  static get properties() {
    return {
      hass: {},
      _config: {},
      _navItems: { state: true },
      _openMenu: { state: true },
      _currentHash: { state: true },
      _currentPath: { state: true },
      _badgeStates: { state: true },
    };
  }

  constructor() {
    super();
    this._openMenu = null;
    this._currentHash = window.location.hash;
    this._currentPath = window.location.pathname;
    this._badgeStates = {};
    this._badgeRuleResults = {};
    this._badgeTemplateUnsubscribers = [];
    this._badgeSubscriptionKey = '';
    this._badgeSubscriptionToken = 0;
    this._boundEventHandlers = this._handleBrowserEvents.bind(this);
    this._boundClickOutside = this._handleClickOutside.bind(this);
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('hashchange', this._boundEventHandlers);
    window.addEventListener('location-changed', this._boundEventHandlers);
    window.addEventListener('popstate', this._boundEventHandlers);
    document.addEventListener('click', this._boundClickOutside);
    this.updateComplete.then(() => this._observeSpace());
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('hashchange', this._boundEventHandlers);
    window.removeEventListener('location-changed', this._boundEventHandlers);
    window.removeEventListener('popstate', this._boundEventHandlers);
    document.removeEventListener('click', this._boundClickOutside);
    this._unsubscribeBadgeTemplates();
    this._spaceObserver?.disconnect();
    this._spaceObserver = null;
    document.documentElement.style.removeProperty('--mysmart-navbar-space');
  }

  // Publish how much of the bottom of the screen the bar covers, so scroll
  // areas (mysmart-wrapper-card `scroll`) can end above it instead of under it.
  _observeSpace() {
    const layer = this.shadowRoot?.querySelector('.floating-layer');
    if (!layer || layer.classList.contains('preview-mode') || this._spaceObserver?.target === layer) return;
    this._spaceObserver?.disconnect();
    const publish = () => {
      const height = layer.getBoundingClientRect().height;
      const bottom = parseFloat(getComputedStyle(layer).bottom) || 0;
      const gap = parseFloat(this._config?.styles?.space_gap ?? 12) || 0;
      const root = document.documentElement.style;
      if (height > 0) root.setProperty('--mysmart-navbar-space', `${Math.ceil(height + bottom + gap)}px`);
      else root.removeProperty('--mysmart-navbar-space');
    };
    this._spaceObserver = new ResizeObserver(publish);
    this._spaceObserver.target = layer;
    this._spaceObserver.observe(layer);
    publish();
  }

  willUpdate(changedProperties) {
    if (this._currentPath !== window.location.pathname) {
      this._currentPath = window.location.pathname;
    }

    if (this._currentHash !== window.location.hash) {
      this._currentHash = window.location.hash;
    }

    if (changedProperties.has('_config')) {
      const styles = this._config.styles || {};
      if (styles.z_index) this.style.setProperty('--z-index', styles.z_index);
      if (styles.margin_left) this.style.setProperty('--margin-left', styles.margin_left);
      this.style.setProperty('--spacer-height', styles.spacer_height || '80px');
      this._initializeBadgeStateCache();
    }
  }

  updated(changedProperties) {
    this._observeSpace();
    if (!this._navItems || !this.hass?.connection) return;

    const nextSubscriptionKey = this._getBadgeSubscriptionKey();
    if (!nextSubscriptionKey) {
      if (this._badgeSubscriptionKey) {
        this._unsubscribeBadgeTemplates();
      }
      return;
    }

    if (this._badgeSubscriptionKey !== nextSubscriptionKey) {
      this._subscribeToBadgeTemplates(nextSubscriptionKey);
    }
  }

  _handleBrowserEvents() {
    this._openMenu = null;

    setTimeout(() => {
      this._currentPath = window.location.pathname;
      this._currentHash = window.location.hash;
      this.requestUpdate();
    }, 50);
  }

  _handleClickOutside(e) {
    if (!this._openMenu) return;
    const path = e.composedPath();
    if (!path.includes(this)) {
      this._openMenu = null;
    }
  }

  _consumeEvent(e) {
    e.stopPropagation();
  }

  static getConfigElement() {
    return document.createElement('mysmart-floating-navbar-editor');
  }

  static getStubConfig() {
    return { items: [{ name: 'Home', icon: 'mdi:home', tap_action: { action: 'navigate', navigation_path: '/' } }] };
  }

  setConfig(config) {
    if (!config.items) throw new Error('You need to define a list of items');
    this._config = config;
    this._navItems = this._normalizeItems(config.items);
  }

  _normalizeItems(items, parentId = 'item') {
    return items.map((item, index) => {
      const normalizedId = item.id || `${parentId}-${index}`;
      return {
        ...item,
        id: normalizedId,
        sub_items: Array.isArray(item.sub_items)
          ? this._normalizeItems(item.sub_items, `${normalizedId}-sub`)
          : undefined,
      };
    });
  }

  _getAllItems(items = this._navItems || []) {
    return items.flatMap((item) => [
      item,
      ...(Array.isArray(item.sub_items) ? this._getAllItems(item.sub_items) : []),
    ]);
  }

  _isTemplate(value) {
    return typeof value === 'string' && (value.includes('{{') || value.includes('{%'));
  }

  _getBadgeTemplates(item) {
    if (Array.isArray(item.badge_templates) && item.badge_templates.length > 0) {
      return item.badge_templates.filter((template) => typeof template === 'string');
    }

    if (typeof item.badge === 'string' && item.badge) {
      return [item.badge];
    }

    return [];
  }

  _getBadgeDisplay(item) {
    return item.badge_display || 'dot';
  }

  _isTruthyTemplateResult(result) {
    if (result === true) return true;
    if (typeof result === 'number') return result > 0;
    if (typeof result === 'string') {
      const normalized = result.trim().toLowerCase();
      return normalized === 'true' || normalized === 'on' || (normalized !== '' && normalized !== 'false' && normalized !== 'off' && normalized !== '0');
    }
    return false;
  }

  _getBadgeContent(item, trueCount) {
    switch (this._getBadgeDisplay(item)) {
      case 'count':
        return String(trueCount);
      case 'exclamation':
        return '!';
      case 'dot':
      default:
        return '';
    }
  }

  _getDefaultBadgeState() {
    return { visible: false, content: '' };
  }

  _getBadgeState(item) {
    const templateBadges = this._getBadgeTemplates(item);
    if (templateBadges.length > 0) {
      return this._badgeStates[item.id] || this._getDefaultBadgeState();
    }

    const legacyVisible = this._evaluateLegacyBadge(item);
    if (!legacyVisible) {
      return this._getDefaultBadgeState();
    }

    return {
      visible: true,
      content: this._getBadgeContent(item, 1),
    };
  }

  _evaluateLegacyBadge(item) {
    if (!this.hass) return false;

    if (item.badge_template) {
      try {
        const func = new Function('states', 'user', 'hass', `return ${item.badge_template}`);
        return this._isTruthyTemplateResult(func(this.hass.states, this.hass.user, this.hass));
      } catch (e) {
        return false;
      }
    }

    if (item.badge_entity) {
      const stateObj = this.hass.states[item.badge_entity];
      if (!stateObj) return false;
      return stateObj.state === 'on' || Number(stateObj.state) > 0;
    }

    return false;
  }

  _initializeBadgeStateCache() {
    const nextStates = {};
    this._badgeRuleResults = {};

    this._getAllItems().forEach((item) => {
      if (this._getBadgeTemplates(item).length > 0) {
        nextStates[item.id] = this._badgeStates[item.id] || this._getDefaultBadgeState();
        this._badgeRuleResults[item.id] = new Array(this._getBadgeTemplates(item).length).fill(false);
      }
    });

    this._badgeStates = nextStates;
    this._badgeSubscriptionKey = '';
  }

  _getBadgeSubscriptionKey() {
    const templateItems = this._getAllItems()
      .map((item) => ({ id: item.id, templates: this._getBadgeTemplates(item) }))
      .filter((item) => item.templates.length > 0);

    return templateItems.length ? JSON.stringify(templateItems) : '';
  }

  _unsubscribeBadgeTemplates() {
    this._badgeTemplateUnsubscribers.forEach((unsubscribe) => unsubscribe());
    this._badgeTemplateUnsubscribers = [];
    this._badgeSubscriptionToken += 1;
    this._badgeSubscriptionKey = '';
  }

  async _subscribeToBadgeTemplates(subscriptionKey) {
    this._unsubscribeBadgeTemplates();
    if (!this.hass?.connection) return;

    this._badgeSubscriptionKey = subscriptionKey;
    const token = this._badgeSubscriptionToken;
    const templateItems = this._getAllItems().filter((item) => this._getBadgeTemplates(item).length > 0);
    const subscriptions = [];

    templateItems.forEach((item) => {
      const badgeTemplates = this._getBadgeTemplates(item);
      this._badgeRuleResults[item.id] = new Array(badgeTemplates.length).fill(false);
      this._updateBadgeState(item.id, item);

      badgeTemplates.forEach((badgeTemplate, badgeIndex) => {
        if (this._isTemplate(badgeTemplate)) {
          subscriptions.push(
            this.hass.connection.subscribeMessage(
              (message) => {
                if (token !== this._badgeSubscriptionToken) return;
                this._setBadgeRuleResult(item.id, badgeIndex, this._isTruthyTemplateResult(message.result), item);
              },
              { type: 'render_template', template: badgeTemplate }
            ).then((unsubscribe) => {
              if (token !== this._badgeSubscriptionToken) {
                unsubscribe();
                return;
              }
              this._badgeTemplateUnsubscribers.push(unsubscribe);
            }).catch((error) => {
              console.error('[MySmart Floating Navbar] Badge template error:', error);
            })
          );
        } else {
          this._setBadgeRuleResult(item.id, badgeIndex, this._isTruthyTemplateResult(badgeTemplate), item);
        }
      });
    });

    await Promise.all(subscriptions);
  }

  _setBadgeRuleResult(itemId, ruleIndex, value, item) {
    const currentResults = this._badgeRuleResults[itemId] || [];
    if (currentResults[ruleIndex] === value) return;

    const nextResults = [...currentResults];
    nextResults[ruleIndex] = value;
    this._badgeRuleResults[itemId] = nextResults;
    this._updateBadgeState(itemId, item);
  }

  _updateBadgeState(itemId, item) {
    const trueCount = (this._badgeRuleResults[itemId] || []).filter(Boolean).length;
    const isVisible = trueCount > 0;
    const content = isVisible ? this._getBadgeContent(item, trueCount) : '';
    const currentState = this._badgeStates[itemId] || this._getDefaultBadgeState();

    if (currentState.visible === isVisible && currentState.content === content) {
      return;
    }

    this._badgeStates = {
      ...this._badgeStates,
      [itemId]: { visible: isVisible, content },
    };
  }

  _checkUserVisibility(item) {
    if (!item.users) return true;
    if (!this.hass || !this.hass.user) return true;
    return item.users.some((u) => u.toLowerCase() === this.hass.user.name.toLowerCase());
  }

  _handleAction(item) {
    if (item.sub_items) {
      this._openMenu = this._openMenu === item.id ? null : item.id;
      return;
    }

    this._openMenu = null;

    if (!item.tap_action) return;
    const action = item.tap_action;

    if (action.action === 'navigate') {
      const path = action.navigation_path;
      if (path) {
        if (path.includes('#')) {
          const targetHash = path.substring(path.indexOf('#'));
          if (this._currentHash === targetHash) {
            window.history.pushState(null, '', window.location.pathname);
            this._currentHash = '';
          } else {
            window.history.pushState(null, '', path);
            this._currentHash = targetHash;
          }
          window.dispatchEvent(new Event('hashchange'));
        } else {
          window.history.pushState(null, '', path);
        }
        window.dispatchEvent(new Event('location-changed', { bubbles: true, composed: true }));
      }
    } else if (action.action === 'call-service') {
      const [domain, service] = action.service.split('.');
      this.hass.callService(domain, service, action.service_data || action.data);
    } else if (action.action === 'fire-dom-event') {
      const event = new Event('ll-custom', { bubbles: true, composed: true });
      event.detail = action;
      this.dispatchEvent(event);
    } else if (action.action === 'toggle-menu') {
      this.dispatchEvent(new Event('hass-toggle-menu', { bubbles: true, composed: true }));
    } else if (action.action === 'url') {
      window.open(action.url_path);
    }
  }

  _isActive(item) {
    if (this._openMenu) {
      if (item.id === this._openMenu) return true;
      if (item.sub_items && item.sub_items.some((sub) => this._isActive(sub))) return true;
      return false;
    }

    if (item.active === true) return true;
    if (item.active_template) {
      try {
        const func = new Function('states', 'user', 'hass', 'path', 'hash', `return ${item.active_template}`);
        return func(this.hass.states, this.hass.user, this.hass, this._currentPath, this._currentHash);
      } catch (e) {
        return false;
      }
    }

    if (item.sub_items) {
      return item.sub_items.some((sub) => this._isActive(sub));
    }

    if (item.tap_action && item.tap_action.navigation_path) {
      const path = item.tap_action.navigation_path;
      if (path.includes('#')) {
        return path.endsWith(this._currentHash) && this._currentHash !== '';
      }

      const current = this._currentPath.replace(/\/$/, '');
      const target = path.replace(/\/$/, '');
      return current === target;
    }

    return false;
  }

  _renderBadge(item, badgeState, extraClass = '') {
    if (!badgeState.visible) return b``;

    const classes = [
      'badge',
      badgeState.content ? 'badge--with-content' : 'badge--dot',
      extraClass,
    ].filter(Boolean).join(' ');

    return b`<span class="${classes}">${badgeState.content}</span>`;
  }

  render() {
    if (!this._navItems) return b``;
    const styles = this._config.styles || {};
    const isPreview = this.closest('hui-card-preview') !== null;

    return b`
      <div class="floating-layer ${isPreview ? 'preview-mode' : ''}" style="
        --navbar-bg: ${styles.background || 'color-mix(in srgb, var(--mysmart-surface) 88%, transparent)'};
        --navbar-blur: ${styles.blur || '10px'};
        --navbar-color: ${styles.color || 'var(--mysmart-on-surface-variant)'};
        --navbar-active-color: ${styles.active_color || 'var(--mysmart-on-surface)'};
        --navbar-width: ${styles.width || '100%'};
        --icon-size: ${styles.icon_size || '24px'};
        --button-padding: ${styles.button_padding || '6px'};
      ">
        <div class="navbar-container">
          ${this._navItems.map((item) => {
      if (!this._checkUserVisibility(item)) return b``;

      const isActive = this._isActive(item);
      const badgeState = this._getBadgeState(item);
      const isMenuOpen = this._openMenu === item.id;

      return b`
              <div class="nav-item-wrapper">
                ${item.sub_items && isMenuOpen ? b`
                  <div class="sub-menu">
                    ${item.sub_items.map((sub) => {
        if (!this._checkUserVisibility(sub)) return b``;

        let isSubActive = false;
        if (sub.tap_action && sub.tap_action.navigation_path) {
          const current = this._currentPath.replace(/\/$/, '');
          const target = sub.tap_action.navigation_path.replace(/\/$/, '');
          isSubActive = current === target;
        }

        const subBadgeState = this._getBadgeState(sub);

        return b`
                            <div class="sub-menu-item ${!sub.name ? 'icon-only' : ''} ${isSubActive ? 'active' : ''}"
                                 @pointerdown=${this._consumeEvent}
                                 @click=${(e) => { e.stopPropagation(); this._handleAction(sub); }}>
                              <div class="sub-menu-item-main">
                                <ha-icon icon="${sub.icon}"></ha-icon>
                                ${sub.name ? b`<span>${sub.name}</span>` : ''}
                              </div>
                              ${this._renderBadge(sub, subBadgeState, 'badge--submenu')}
                            </div>
                        `;
      })}
                  </div>
                ` : ''}

                <div
                  class="nav-item ${isActive ? 'active' : ''}"
                  @pointerdown=${this._consumeEvent}
                  @click=${() => this._handleAction(item)}
                >
                  <div class="icon-container">
                    <ha-icon icon="${item.icon}"></ha-icon>
                    ${this._renderBadge(item, badgeState)}
                  </div>
                  ${item.name && !item.hide_name ? b`<span class="title">${item.name}</span>` : ''}
                </div>
              </div>
            `;
    })}
        </div>
      </div>
    `;
  }

  static get styles() {
    return [tokens, fontInherit, i$3`
      :host {
        display: block;
        width: 100%;
        height: var(--spacer-height, 80px);
        background: transparent;
        margin-left: var(--margin-left, 0px);
        transition: margin-left 0.3s ease;
      }
      @media (max-width: 870px) {
        :host { margin-left: 0px !important; }
      }
      .floating-layer {
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        width: auto;
        max-width: 600px;
        z-index: var(--z-index, 9999);
      }
      .navbar-container {
        display: flex;
        align-items: center;
        background: var(--navbar-bg);
        backdrop-filter: blur(var(--navbar-blur));
        -webkit-backdrop-filter: blur(var(--navbar-blur));
        border-radius: var(--mysmart-radius-card);
        padding: 10px 16px;
        width: var(--navbar-width);
        box-shadow: var(--mysmart-elevation-overlay);
        border: 1px solid color-mix(in srgb, var(--mysmart-on-surface) 10%, transparent);
        box-sizing: border-box;
      }
      .floating-layer.preview-mode {
        position: absolute;
        bottom: 0;
        left: 0;
        transform: none;
        width: 100%;
        max-width: 100%;
      }
      :host-context(hui-card-preview) {
        z-index: 1 !important;
        margin-left: 0 !important;
        height: auto;
        display: block;
        position: relative;
      }
      .nav-item-wrapper {
        position: relative;
        display: flex;
        justify-content: center;
        flex: 1;
      }
      .nav-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: var(--navbar-color);
        transition: all 0.2s ease;
        padding: var(--button-padding);
        border-radius: var(--mysmart-radius-m);
      }
      .nav-item:hover { opacity: 1; background-color: var(--mysmart-surface-container-high); }
      .nav-item.active {
        color: var(--navbar-active-color);
        opacity: 1;
        transform: scale(1.05);
      }
      .nav-item.active::after {
        content: '';
        position: absolute;
        bottom: 2px;
        width: 4px;
        height: 4px;
        background: var(--navbar-active-color);
        border-radius: 50%;
      }
      ha-icon { --mdc-icon-size: var(--icon-size); }
      .title { font-size: var(--mysmart-text-label-s); margin-top: 4px; font-weight: var(--mysmart-weight-medium); }
      .icon-container {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .badge {
        position: absolute;
        top: -3px;
        right: -5px;
        min-width: 18px;
        height: 18px;
        padding: 0;
        border-radius: var(--mysmart-radius-pill);
        background-color: var(--mysmart-error);
        color: var(--mysmart-on-primary);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: var(--mysmart-text-label-s);
        font-weight: var(--mysmart-weight-bold);
        line-height: 1;
        pointer-events: none;
        box-sizing: border-box;
      }
      .badge--with-content {
        padding: 0 5px;
      }
      .badge--dot {
        min-width: 12px;
        height: 12px;
        padding: 0;
      }
      .badge--submenu {
        position: static;
        margin-left: 10px;
        flex-shrink: 0;
        border-color: transparent;
      }
      .sub-menu {
        position: absolute;
        bottom: 75px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--navbar-bg);
        border-radius: var(--mysmart-radius-l);
        padding: 8px;
        box-shadow: var(--mysmart-elevation-overlay);
        display: flex;
        flex-direction: column;
        gap: 6px;
        animation: fadeUp 0.2s ease-out;
        z-index: calc(var(--z-index, 9999) + 1);
        border: 1px solid color-mix(in srgb, var(--mysmart-on-surface) 10%, transparent);
        backdrop-filter: blur(var(--navbar-blur));
        -webkit-backdrop-filter: blur(var(--navbar-blur));
      }
      .sub-menu-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 12px;
        border-radius: var(--mysmart-radius-s);
        cursor: pointer;
        white-space: nowrap;
        color: var(--navbar-color);
      }
      .sub-menu-item-main {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .sub-menu-item.icon-only {
        justify-content: center;
      }
      .sub-menu-item:hover { background: var(--mysmart-surface-container); color: var(--navbar-active-color); }
      .sub-menu-item span { font-size: var(--mysmart-text-body); font-weight: var(--mysmart-weight-medium); }
      .sub-menu-item.active {
        color: var(--navbar-active-color);
        background: var(--mysmart-surface-container);
        font-weight: var(--mysmart-weight-bold);
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translate(-50%, 10px); }
        to { opacity: 1; transform: translate(-50%, 0); }
      }
    `];
  }
}
customElements.define('mysmart-floating-navbar', FloatingNavbar);
if (!customElements.get('mysmart-floating-navbar-editor')) {
  customElements.define('mysmart-floating-navbar-editor', MySmartFloatingNavbarEditor);
}
window.customCards = window.customCards || [];
window.customCards.push({ type: 'mysmart-floating-navbar', name: 'MySmart Floating Navbar', description: 'A floating bottom navigation bar.' });
//# sourceMappingURL=mysmart-floating-navbar.js.map
