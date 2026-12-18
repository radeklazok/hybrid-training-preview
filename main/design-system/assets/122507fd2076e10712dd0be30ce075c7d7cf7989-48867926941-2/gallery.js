var ll=Object.create;var qr=Object.defineProperty;var cl=Object.getOwnPropertyDescriptor;var dl=Object.getOwnPropertyNames;var pl=Object.getPrototypeOf,ul=Object.prototype.hasOwnProperty;var hl=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var ml=(e,t,o,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of dl(t))!ul.call(e,n)&&n!==o&&qr(e,n,{get:()=>t[n],enumerable:!(a=cl(t,n))||a.enumerable});return e};var fl=(e,t,o)=>(o=e!=null?ll(pl(e)):{},ml(t||!e||!e.__esModule?qr(o,"default",{value:e,enumerable:!0}):o,e));var vi=hl((ar,rr)=>{(function(e,t){typeof ar=="object"&&typeof rr<"u"?rr.exports=t():typeof define=="function"&&define.amd?define(t):(e=typeof globalThis<"u"?globalThis:e||self).i18next=t()})(ar,(function(){"use strict";let e=u=>typeof u=="string",t=()=>{let u,r,s=new Promise(((l,p)=>{u=l,r=p}));return s.resolve=u,s.reject=r,s},o=u=>u==null?"":""+u,a=/###/g,n=u=>u&&u.indexOf("###")>-1?u.replace(a,"."):u,i=u=>!u||e(u),d=(u,r,s)=>{let l=e(r)?r.split("."):r,p=0;for(;p<l.length-1;){if(i(u))return{};let h=n(l[p]);!u[h]&&s&&(u[h]=new s),u=Object.prototype.hasOwnProperty.call(u,h)?u[h]:{},++p}return i(u)?{}:{obj:u,k:n(l[p])}},f=(u,r,s)=>{let{obj:l,k:p}=d(u,r,Object);if(l!==void 0||r.length===1)return void(l[p]=s);let h=r[r.length-1],g=r.slice(0,r.length-1),b=d(u,g,Object);for(;b.obj===void 0&&g.length;)h=`${g[g.length-1]}.${h}`,g=g.slice(0,g.length-1),b=d(u,g,Object),b?.obj&&b.obj[`${b.k}.${h}`]!==void 0&&(b.obj=void 0);b.obj[`${b.k}.${h}`]=s},v=(u,r)=>{let{obj:s,k:l}=d(u,r);if(s&&Object.prototype.hasOwnProperty.call(s,l))return s[l]},y=(u,r,s)=>{for(let l in r)l!=="__proto__"&&l!=="constructor"&&(l in u?e(u[l])||u[l]instanceof String||e(r[l])||r[l]instanceof String?s&&(u[l]=r[l]):y(u[l],r[l],s):u[l]=r[l]);return u},w=u=>u.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&");var k={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","/":"&#x2F;"};let S=u=>e(u)?u.replace(/[&<>"'\/]/g,(r=>k[r])):u,L=[" ",",","?","!",";"],R=new class{constructor(u){this.capacity=u,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(u){let r=this.regExpMap.get(u);if(r!==void 0)return r;let s=new RegExp(u);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(u,s),this.regExpQueue.push(u),s}}(20),D=(u,r,s=".")=>{if(!u)return;if(u[r])return Object.prototype.hasOwnProperty.call(u,r)?u[r]:void 0;let l=r.split(s),p=u;for(let h=0;h<l.length;){if(!p||typeof p!="object")return;let g,b="";for(let C=h;C<l.length;++C)if(C!==h&&(b+=s),b+=l[C],g=p[b],g!==void 0){if(["string","number","boolean"].indexOf(typeof g)>-1&&C<l.length-1)continue;h+=C-h+1;break}p=g}return p},A=u=>u?.replace("_","-"),F={type:"logger",log(u){this.output("log",u)},warn(u){this.output("warn",u)},error(u){this.output("error",u)},output(u,r){console?.[u]?.apply?.(console,r)}};class M{constructor(r,s={}){this.init(r,s)}init(r,s={}){this.prefix=s.prefix||"i18next:",this.logger=r||F,this.options=s,this.debug=s.debug}log(...r){return this.forward(r,"log","",!0)}warn(...r){return this.forward(r,"warn","",!0)}error(...r){return this.forward(r,"error","")}deprecate(...r){return this.forward(r,"warn","WARNING DEPRECATED: ",!0)}forward(r,s,l,p){return p&&!this.debug?null:(e(r[0])&&(r[0]=`${l}${this.prefix} ${r[0]}`),this.logger[s](r))}create(r){return new M(this.logger,{prefix:`${this.prefix}:${r}:`,...this.options})}clone(r){return(r=r||this.options).prefix=r.prefix||this.prefix,new M(this.logger,r)}}var B=new M;class U{constructor(){this.observers={}}on(r,s){return r.split(" ").forEach((l=>{this.observers[l]||(this.observers[l]=new Map);let p=this.observers[l].get(s)||0;this.observers[l].set(s,p+1)})),this}off(r,s){this.observers[r]&&(s?this.observers[r].delete(s):delete this.observers[r])}emit(r,...s){this.observers[r]&&Array.from(this.observers[r].entries()).forEach((([l,p])=>{for(let h=0;h<p;h++)l(...s)})),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach((([l,p])=>{for(let h=0;h<p;h++)l.apply(l,[r,...s])}))}}class se extends U{constructor(r,s={ns:["translation"],defaultNS:"translation"}){super(),this.data=r||{},this.options=s,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(r){this.options.ns.indexOf(r)<0&&this.options.ns.push(r)}removeNamespaces(r){let s=this.options.ns.indexOf(r);s>-1&&this.options.ns.splice(s,1)}getResource(r,s,l,p={}){let h=p.keySeparator!==void 0?p.keySeparator:this.options.keySeparator,g=p.ignoreJSONStructure!==void 0?p.ignoreJSONStructure:this.options.ignoreJSONStructure,b;r.indexOf(".")>-1?b=r.split("."):(b=[r,s],l&&(Array.isArray(l)?b.push(...l):e(l)&&h?b.push(...l.split(h)):b.push(l)));let C=v(this.data,b);return!C&&!s&&!l&&r.indexOf(".")>-1&&(r=b[0],s=b[1],l=b.slice(2).join(".")),!C&&g&&e(l)?D(this.data?.[r]?.[s],l,h):C}addResource(r,s,l,p,h={silent:!1}){let g=h.keySeparator!==void 0?h.keySeparator:this.options.keySeparator,b=[r,s];l&&(b=b.concat(g?l.split(g):l)),r.indexOf(".")>-1&&(b=r.split("."),p=s,s=b[1]),this.addNamespaces(s),f(this.data,b,p),h.silent||this.emit("added",r,s,l,p)}addResources(r,s,l,p={silent:!1}){for(let h in l)(e(l[h])||Array.isArray(l[h]))&&this.addResource(r,s,h,l[h],{silent:!0});p.silent||this.emit("added",r,s,l)}addResourceBundle(r,s,l,p,h,g={silent:!1,skipCopy:!1}){let b=[r,s];r.indexOf(".")>-1&&(b=r.split("."),p=l,l=s,s=b[1]),this.addNamespaces(s);let C=v(this.data,b)||{};g.skipCopy||(l=JSON.parse(JSON.stringify(l))),p?y(C,l,h):C={...C,...l},f(this.data,b,C),g.silent||this.emit("added",r,s,l)}removeResourceBundle(r,s){this.hasResourceBundle(r,s)&&delete this.data[r][s],this.removeNamespaces(s),this.emit("removed",r,s)}hasResourceBundle(r,s){return this.getResource(r,s)!==void 0}getResourceBundle(r,s){return s||(s=this.options.defaultNS),this.getResource(r,s)}getDataByLanguage(r){return this.data[r]}hasLanguageSomeTranslations(r){let s=this.getDataByLanguage(r);return!!(s&&Object.keys(s)||[]).find((l=>s[l]&&Object.keys(s[l]).length>0))}toJSON(){return this.data}}var W={processors:{},addPostProcessor(u){this.processors[u.name]=u},handle(u,r,s,l,p){return u.forEach((h=>{r=this.processors[h]?.process(r,s,l,p)??r})),r}};let oe=Symbol("i18next/PATH_KEY");function le(u,r){let{[oe]:s}=u((function(){let l=[],p=Object.create(null),h;return p.get=(g,b)=>(h?.revoke?.(),b===oe?l:(l.push(b),h=Proxy.revocable(g,p),h.proxy)),Proxy.revocable(Object.create(null),p).proxy})());return s.join(r?.keySeparator??".")}let ge={},xe=u=>!e(u)&&typeof u!="boolean"&&typeof u!="number";class De extends U{constructor(r,s={}){var l,p;super(),l=r,p=this,["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils"].forEach((h=>{l[h]&&(p[h]=l[h])})),this.options=s,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=B.create("translator")}changeLanguage(r){r&&(this.language=r)}exists(r,s={interpolation:{}}){let l={...s};if(r==null)return!1;let p=this.resolve(r,l);if(p?.res===void 0)return!1;let h=xe(p.res);return l.returnObjects!==!1||!h}extractFromKey(r,s){let l=s.nsSeparator!==void 0?s.nsSeparator:this.options.nsSeparator;l===void 0&&(l=":");let p=s.keySeparator!==void 0?s.keySeparator:this.options.keySeparator,h=s.ns||this.options.defaultNS||[],g=l&&r.indexOf(l)>-1,b=!(this.options.userDefinedKeySeparator||s.keySeparator||this.options.userDefinedNsSeparator||s.nsSeparator||((C,$,P)=>{$=$||"",P=P||"";let _=L.filter((H=>$.indexOf(H)<0&&P.indexOf(H)<0));if(_.length===0)return!0;let j=R.getRegExp(`(${_.map((H=>H==="?"?"\\?":H)).join("|")})`),te=!j.test(C);if(!te){let H=C.indexOf(P);H>0&&!j.test(C.substring(0,H))&&(te=!0)}return te})(r,l,p));if(g&&!b){let C=r.match(this.interpolator.nestingRegexp);if(C&&C.length>0)return{key:r,namespaces:e(h)?[h]:h};let $=r.split(l);(l!==p||l===p&&this.options.ns.indexOf($[0])>-1)&&(h=$.shift()),r=$.join(p)}return{key:r,namespaces:e(h)?[h]:h}}translate(r,s,l){let p=typeof s=="object"?{...s}:s;if(typeof p!="object"&&this.options.overloadTranslationOptionHandler&&(p=this.options.overloadTranslationOptionHandler(arguments)),typeof p=="object"&&(p={...p}),p||(p={}),r==null)return"";typeof r=="function"&&(r=le(r,{...this.options,...p})),Array.isArray(r)||(r=[String(r)]);let h=p.returnDetails!==void 0?p.returnDetails:this.options.returnDetails,g=p.keySeparator!==void 0?p.keySeparator:this.options.keySeparator,{key:b,namespaces:C}=this.extractFromKey(r[r.length-1],p),$=C[C.length-1],P=p.nsSeparator!==void 0?p.nsSeparator:this.options.nsSeparator;P===void 0&&(P=":");let _=p.lng||this.language,j=p.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if(_?.toLowerCase()==="cimode")return j?h?{res:`${$}${P}${b}`,usedKey:b,exactUsedKey:b,usedLng:_,usedNS:$,usedParams:this.getUsedParamsDetails(p)}:`${$}${P}${b}`:h?{res:b,usedKey:b,exactUsedKey:b,usedLng:_,usedNS:$,usedParams:this.getUsedParamsDetails(p)}:b;let te=this.resolve(r,p),H=te?.res,Le=te?.usedKey||b,Be=te?.exactUsedKey||b,Ge=p.joinArrays!==void 0?p.joinArrays:this.options.joinArrays,z=!this.i18nFormat||this.i18nFormat.handleAsObject,O=p.count!==void 0&&!e(p.count),V=De.hasDefaultValue(p),Y=O?this.pluralResolver.getSuffix(_,p.count,p):"",Fe=p.ordinal&&O?this.pluralResolver.getSuffix(_,p.count,{ordinal:!1}):"",K=O&&!p.ordinal&&p.count===0,ne=K&&p[`defaultValue${this.options.pluralSeparator}zero`]||p[`defaultValue${Y}`]||p[`defaultValue${Fe}`]||p.defaultValue,ue=H;z&&!H&&V&&(ue=ne);let sa=xe(ue),sl=Object.prototype.toString.apply(ue);if(!(z&&ue&&sa&&["[object Number]","[object Function]","[object RegExp]"].indexOf(sl)<0)||e(Ge)&&Array.isArray(ue))if(z&&e(Ge)&&Array.isArray(H))H=H.join(Ge),H&&(H=this.extendTranslation(H,r,p,l));else{let yt=!1,wt=!1;!this.isValidLookup(H)&&V&&(yt=!0,H=ne),this.isValidLookup(H)||(wt=!0,H=b);let Xa=(p.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&wt?void 0:H,at=V&&ne!==H&&this.options.updateMissing;if(wt||yt||at){if(this.logger.log(at?"updateKey":"missingKey",_,$,b,at?ne:H),g){let rt=this.resolve(b,{...p,keySeparator:!1});rt&&rt.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let Dt=[],la=this.languageUtils.getFallbackCodes(this.options.fallbackLng,p.lng||this.language);if(this.options.saveMissingTo==="fallback"&&la&&la[0])for(let rt=0;rt<la.length;rt++)Dt.push(la[rt]);else this.options.saveMissingTo==="all"?Dt=this.languageUtils.toResolveHierarchy(p.lng||this.language):Dt.push(p.lng||this.language);let Vr=(rt,ro,No)=>{let Hr=V&&No!==H?No:Xa;this.options.missingKeyHandler?this.options.missingKeyHandler(rt,$,ro,Hr,at,p):this.backendConnector?.saveMissing&&this.backendConnector.saveMissing(rt,$,ro,Hr,at,p),this.emit("missingKey",rt,$,ro,H)};this.options.saveMissing&&(this.options.saveMissingPlurals&&O?Dt.forEach((rt=>{let ro=this.pluralResolver.getSuffixes(rt,p);K&&p[`defaultValue${this.options.pluralSeparator}zero`]&&ro.indexOf(`${this.options.pluralSeparator}zero`)<0&&ro.push(`${this.options.pluralSeparator}zero`),ro.forEach((No=>{Vr([rt],b+No,p[`defaultValue${No}`]||ne)}))})):Vr(Dt,b,ne))}H=this.extendTranslation(H,r,p,te,l),wt&&H===b&&this.options.appendNamespaceToMissingKey&&(H=`${$}${P}${b}`),(wt||yt)&&this.options.parseMissingKeyHandler&&(H=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${$}${P}${b}`:b,yt?H:void 0,p))}else{if(!p.returnObjects&&!this.options.returnObjects){this.options.returnedObjectHandler||this.logger.warn("accessing an object - but returnObjects options is not enabled!");let yt=this.options.returnedObjectHandler?this.options.returnedObjectHandler(Le,ue,{...p,ns:C}):`key '${b} (${this.language})' returned an object instead of string.`;return h?(te.res=yt,te.usedParams=this.getUsedParamsDetails(p),te):yt}if(g){let yt=Array.isArray(ue),wt=yt?[]:{},Xa=yt?Be:Le;for(let at in ue)if(Object.prototype.hasOwnProperty.call(ue,at)){let Dt=`${Xa}${g}${at}`;wt[at]=V&&!H?this.translate(Dt,{...p,defaultValue:xe(ne)?ne[at]:void 0,joinArrays:!1,ns:C}):this.translate(Dt,{...p,joinArrays:!1,ns:C}),wt[at]===Dt&&(wt[at]=ue[at])}H=wt}}return h?(te.res=H,te.usedParams=this.getUsedParamsDetails(p),te):H}extendTranslation(r,s,l,p,h){if(this.i18nFormat?.parse)r=this.i18nFormat.parse(r,{...this.options.interpolation.defaultVariables,...l},l.lng||this.language||p.usedLng,p.usedNS,p.usedKey,{resolved:p});else if(!l.skipInterpolation){l.interpolation&&this.interpolator.init({...l,interpolation:{...this.options.interpolation,...l.interpolation}});let C=e(r)&&(l?.interpolation?.skipOnVariables!==void 0?l.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables),$;if(C){let _=r.match(this.interpolator.nestingRegexp);$=_&&_.length}let P=l.replace&&!e(l.replace)?l.replace:l;if(this.options.interpolation.defaultVariables&&(P={...this.options.interpolation.defaultVariables,...P}),r=this.interpolator.interpolate(r,P,l.lng||this.language||p.usedLng,l),C){let _=r.match(this.interpolator.nestingRegexp);$<(_&&_.length)&&(l.nest=!1)}!l.lng&&p&&p.res&&(l.lng=this.language||p.usedLng),l.nest!==!1&&(r=this.interpolator.nest(r,((..._)=>h?.[0]!==_[0]||l.context?this.translate(..._,s):(this.logger.warn(`It seems you are nesting recursively key: ${_[0]} in key: ${s[0]}`),null)),l)),l.interpolation&&this.interpolator.reset()}let g=l.postProcess||this.options.postProcess,b=e(g)?[g]:g;return r!=null&&b?.length&&l.applyPostProcessor!==!1&&(r=W.handle(b,r,s,this.options&&this.options.postProcessPassResolved?{i18nResolved:{...p,usedParams:this.getUsedParamsDetails(l)},...l}:l,this)),r}resolve(r,s={}){let l,p,h,g,b;return e(r)&&(r=[r]),r.forEach((C=>{if(this.isValidLookup(l))return;let $=this.extractFromKey(C,s),P=$.key;p=P;let _=$.namespaces;this.options.fallbackNS&&(_=_.concat(this.options.fallbackNS));let j=s.count!==void 0&&!e(s.count),te=j&&!s.ordinal&&s.count===0,H=s.context!==void 0&&(e(s.context)||typeof s.context=="number")&&s.context!=="",Le=s.lngs?s.lngs:this.languageUtils.toResolveHierarchy(s.lng||this.language,s.fallbackLng);_.forEach((Be=>{this.isValidLookup(l)||(b=Be,ge[`${Le[0]}-${Be}`]||!this.utils?.hasLoadedNamespace||this.utils?.hasLoadedNamespace(b)||(ge[`${Le[0]}-${Be}`]=!0,this.logger.warn(`key "${p}" for languages "${Le.join(", ")}" won't get resolved as namespace "${b}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),Le.forEach((Ge=>{if(this.isValidLookup(l))return;g=Ge;let z=[P];if(this.i18nFormat?.addLookupKeys)this.i18nFormat.addLookupKeys(z,P,Ge,Be,s);else{let V;j&&(V=this.pluralResolver.getSuffix(Ge,s.count,s));let Y=`${this.options.pluralSeparator}zero`,Fe=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(j&&(s.ordinal&&V.indexOf(Fe)===0&&z.push(P+V.replace(Fe,this.options.pluralSeparator)),z.push(P+V),te&&z.push(P+Y)),H){let K=`${P}${this.options.contextSeparator||"_"}${s.context}`;z.push(K),j&&(s.ordinal&&V.indexOf(Fe)===0&&z.push(K+V.replace(Fe,this.options.pluralSeparator)),z.push(K+V),te&&z.push(K+Y))}}let O;for(;O=z.pop();)this.isValidLookup(l)||(h=O,l=this.getResource(Ge,Be,O,s))})))}))})),{res:l,usedKey:p,exactUsedKey:h,usedLng:g,usedNS:b}}isValidLookup(r){return!(r===void 0||!this.options.returnNull&&r===null||!this.options.returnEmptyString&&r==="")}getResource(r,s,l,p={}){return this.i18nFormat?.getResource?this.i18nFormat.getResource(r,s,l,p):this.resourceStore.getResource(r,s,l,p)}getUsedParamsDetails(r={}){let s=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],l=r.replace&&!e(r.replace),p=l?r.replace:r;if(l&&r.count!==void 0&&(p.count=r.count),this.options.interpolation.defaultVariables&&(p={...this.options.interpolation.defaultVariables,...p}),!l){p={...p};for(let h of s)delete p[h]}return p}static hasDefaultValue(r){let s="defaultValue";for(let l in r)if(Object.prototype.hasOwnProperty.call(r,l)&&s===l.substring(0,12)&&r[l]!==void 0)return!0;return!1}}class Ne{constructor(r){this.options=r,this.supportedLngs=this.options.supportedLngs||!1,this.logger=B.create("languageUtils")}getScriptPartFromCode(r){if(!(r=A(r))||r.indexOf("-")<0)return null;let s=r.split("-");return s.length===2?null:(s.pop(),s[s.length-1].toLowerCase()==="x"?null:this.formatLanguageCode(s.join("-")))}getLanguagePartFromCode(r){if(!(r=A(r))||r.indexOf("-")<0)return r;let s=r.split("-");return this.formatLanguageCode(s[0])}formatLanguageCode(r){if(e(r)&&r.indexOf("-")>-1){let s;try{s=Intl.getCanonicalLocales(r)[0]}catch{}return s&&this.options.lowerCaseLng&&(s=s.toLowerCase()),s||(this.options.lowerCaseLng?r.toLowerCase():r)}return this.options.cleanCode||this.options.lowerCaseLng?r.toLowerCase():r}isSupportedCode(r){return(this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(r=this.getLanguagePartFromCode(r)),!this.supportedLngs||!this.supportedLngs.length||this.supportedLngs.indexOf(r)>-1}getBestMatchFromCodes(r){if(!r)return null;let s;return r.forEach((l=>{if(s)return;let p=this.formatLanguageCode(l);this.options.supportedLngs&&!this.isSupportedCode(p)||(s=p)})),!s&&this.options.supportedLngs&&r.forEach((l=>{if(s)return;let p=this.getScriptPartFromCode(l);if(this.isSupportedCode(p))return s=p;let h=this.getLanguagePartFromCode(l);if(this.isSupportedCode(h))return s=h;s=this.options.supportedLngs.find((g=>g===h?g:g.indexOf("-")<0&&h.indexOf("-")<0?void 0:g.indexOf("-")>0&&h.indexOf("-")<0&&g.substring(0,g.indexOf("-"))===h||g.indexOf(h)===0&&h.length>1?g:void 0))})),s||(s=this.getFallbackCodes(this.options.fallbackLng)[0]),s}getFallbackCodes(r,s){if(!r)return[];if(typeof r=="function"&&(r=r(s)),e(r)&&(r=[r]),Array.isArray(r))return r;if(!s)return r.default||[];let l=r[s];return l||(l=r[this.getScriptPartFromCode(s)]),l||(l=r[this.formatLanguageCode(s)]),l||(l=r[this.getLanguagePartFromCode(s)]),l||(l=r.default),l||[]}toResolveHierarchy(r,s){let l=this.getFallbackCodes((s===!1?[]:s)||this.options.fallbackLng||[],r),p=[],h=g=>{g&&(this.isSupportedCode(g)?p.push(g):this.logger.warn(`rejecting language code not found in supportedLngs: ${g}`))};return e(r)&&(r.indexOf("-")>-1||r.indexOf("_")>-1)?(this.options.load!=="languageOnly"&&h(this.formatLanguageCode(r)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&h(this.getScriptPartFromCode(r)),this.options.load!=="currentOnly"&&h(this.getLanguagePartFromCode(r))):e(r)&&h(this.formatLanguageCode(r)),l.forEach((g=>{p.indexOf(g)<0&&h(this.formatLanguageCode(g))})),p}}let ve={zero:0,one:1,two:2,few:3,many:4,other:5},be={select:u=>u===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class Re{constructor(r,s={}){this.languageUtils=r,this.options=s,this.logger=B.create("pluralResolver"),this.pluralRulesCache={}}addRule(r,s){this.rules[r]=s}clearCache(){this.pluralRulesCache={}}getRule(r,s={}){let l=A(r==="dev"?"en":r),p=s.ordinal?"ordinal":"cardinal",h=JSON.stringify({cleanedCode:l,type:p});if(h in this.pluralRulesCache)return this.pluralRulesCache[h];let g;try{g=new Intl.PluralRules(l,{type:p})}catch{if(!Intl)return this.logger.error("No Intl support, please use an Intl polyfill!"),be;if(!r.match(/-|_/))return be;let C=this.languageUtils.getLanguagePartFromCode(r);g=this.getRule(C,s)}return this.pluralRulesCache[h]=g,g}needsPlural(r,s={}){let l=this.getRule(r,s);return l||(l=this.getRule("dev",s)),l?.resolvedOptions().pluralCategories.length>1}getPluralFormsOfKey(r,s,l={}){return this.getSuffixes(r,l).map((p=>`${s}${p}`))}getSuffixes(r,s={}){let l=this.getRule(r,s);return l||(l=this.getRule("dev",s)),l?l.resolvedOptions().pluralCategories.sort(((p,h)=>ve[p]-ve[h])).map((p=>`${this.options.prepend}${s.ordinal?`ordinal${this.options.prepend}`:""}${p}`)):[]}getSuffix(r,s,l={}){let p=this.getRule(r,l);return p?`${this.options.prepend}${l.ordinal?`ordinal${this.options.prepend}`:""}${p.select(s)}`:(this.logger.warn(`no plural rule found for: ${r}`),this.getSuffix("dev",s,l))}}let Ce=(u,r,s,l=".",p=!0)=>{let h=((g,b,C)=>{let $=v(g,C);return $!==void 0?$:v(b,C)})(u,r,s);return!h&&p&&e(s)&&(h=D(u,s,l),h===void 0&&(h=D(r,s,l))),h},ye=u=>u.replace(/\$/g,"$$$$");class Se{constructor(r={}){this.logger=B.create("interpolator"),this.options=r,this.format=r?.interpolation?.format||(s=>s),this.init(r)}init(r={}){r.interpolation||(r.interpolation={escapeValue:!0});let{escape:s,escapeValue:l,useRawValueToEscape:p,prefix:h,prefixEscaped:g,suffix:b,suffixEscaped:C,formatSeparator:$,unescapeSuffix:P,unescapePrefix:_,nestingPrefix:j,nestingPrefixEscaped:te,nestingSuffix:H,nestingSuffixEscaped:Le,nestingOptionsSeparator:Be,maxReplaces:Ge,alwaysFormat:z}=r.interpolation;this.escape=s!==void 0?s:S,this.escapeValue=l===void 0||l,this.useRawValueToEscape=p!==void 0&&p,this.prefix=h?w(h):g||"{{",this.suffix=b?w(b):C||"}}",this.formatSeparator=$||",",this.unescapePrefix=P?"":_||"-",this.unescapeSuffix=this.unescapePrefix?"":P||"",this.nestingPrefix=j?w(j):te||w("$t("),this.nestingSuffix=H?w(H):Le||w(")"),this.nestingOptionsSeparator=Be||",",this.maxReplaces=Ge||1e3,this.alwaysFormat=z!==void 0&&z,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){let r=(s,l)=>s?.source===l?(s.lastIndex=0,s):new RegExp(l,"g");this.regexp=r(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=r(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=r(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(r,s,l,p){let h,g,b,C=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},$=j=>{if(j.indexOf(this.formatSeparator)<0){let Be=Ce(s,C,j,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(Be,void 0,l,{...p,...s,interpolationkey:j}):Be}let te=j.split(this.formatSeparator),H=te.shift().trim(),Le=te.join(this.formatSeparator).trim();return this.format(Ce(s,C,H,this.options.keySeparator,this.options.ignoreJSONStructure),Le,l,{...p,...s,interpolationkey:H})};this.resetRegExp();let P=p?.missingInterpolationHandler||this.options.missingInterpolationHandler,_=p?.interpolation?.skipOnVariables!==void 0?p.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;return[{regex:this.regexpUnescape,safeValue:j=>ye(j)},{regex:this.regexp,safeValue:j=>this.escapeValue?ye(this.escape(j)):ye(j)}].forEach((j=>{for(b=0;h=j.regex.exec(r);){let te=h[1].trim();if(g=$(te),g===void 0)if(typeof P=="function"){let Le=P(r,h,p);g=e(Le)?Le:""}else if(p&&Object.prototype.hasOwnProperty.call(p,te))g="";else{if(_){g=h[0];continue}this.logger.warn(`missed to pass in variable ${te} for interpolating ${r}`),g=""}else e(g)||this.useRawValueToEscape||(g=o(g));let H=j.safeValue(g);if(r=r.replace(h[0],H),_?(j.regex.lastIndex+=g.length,j.regex.lastIndex-=h[0].length):j.regex.lastIndex=0,b++,b>=this.maxReplaces)break}})),r}nest(r,s,l={}){let p,h,g,b=(C,$)=>{let P=this.nestingOptionsSeparator;if(C.indexOf(P)<0)return C;let _=C.split(new RegExp(`${P}[ ]*{`)),j=`{${_[1]}`;C=_[0],j=this.interpolate(j,g);let te=j.match(/'/g),H=j.match(/"/g);((te?.length??0)%2==0&&!H||H.length%2!=0)&&(j=j.replace(/'/g,'"'));try{g=JSON.parse(j),$&&(g={...$,...g})}catch(Le){return this.logger.warn(`failed parsing options string in nesting for key ${C}`,Le),`${C}${P}${j}`}return g.defaultValue&&g.defaultValue.indexOf(this.prefix)>-1&&delete g.defaultValue,C};for(;p=this.nestingRegexp.exec(r);){let C=[];g={...l},g=g.replace&&!e(g.replace)?g.replace:g,g.applyPostProcessor=!1,delete g.defaultValue;let $=/{.*}/.test(p[1])?p[1].lastIndexOf("}")+1:p[1].indexOf(this.formatSeparator);if($!==-1&&(C=p[1].slice($).split(this.formatSeparator).map((P=>P.trim())).filter(Boolean),p[1]=p[1].slice(0,$)),h=s(b.call(this,p[1].trim(),g),g),h&&p[0]===r&&!e(h))return h;e(h)||(h=o(h)),h||(this.logger.warn(`missed to resolve ${p[1]} for nesting ${r}`),h=""),C.length&&(h=C.reduce(((P,_)=>this.format(P,_,l.lng,{...l,interpolationkey:p[1].trim()})),h.trim())),r=r.replace(p[0],h),this.regexp.lastIndex=0}return r}}let Me=u=>{let r={};return(s,l,p)=>{let h=p;p&&p.interpolationkey&&p.formatParams&&p.formatParams[p.interpolationkey]&&p[p.interpolationkey]&&(h={...h,[p.interpolationkey]:void 0});let g=l+JSON.stringify(h),b=r[g];return b||(b=u(A(l),p),r[g]=b),b(s)}},$e=u=>(r,s,l)=>u(A(s),l)(r);class ze{constructor(r={}){this.logger=B.create("formatter"),this.options=r,this.init(r)}init(r,s={interpolation:{}}){this.formatSeparator=s.interpolation.formatSeparator||",";let l=s.cacheInBuiltFormats?Me:$e;this.formats={number:l(((p,h)=>{let g=new Intl.NumberFormat(p,{...h});return b=>g.format(b)})),currency:l(((p,h)=>{let g=new Intl.NumberFormat(p,{...h,style:"currency"});return b=>g.format(b)})),datetime:l(((p,h)=>{let g=new Intl.DateTimeFormat(p,{...h});return b=>g.format(b)})),relativetime:l(((p,h)=>{let g=new Intl.RelativeTimeFormat(p,{...h});return b=>g.format(b,h.range||"day")})),list:l(((p,h)=>{let g=new Intl.ListFormat(p,{...h});return b=>g.format(b)}))}}add(r,s){this.formats[r.toLowerCase().trim()]=s}addCached(r,s){this.formats[r.toLowerCase().trim()]=Me(s)}format(r,s,l,p={}){let h=s.split(this.formatSeparator);if(h.length>1&&h[0].indexOf("(")>1&&h[0].indexOf(")")<0&&h.find((g=>g.indexOf(")")>-1))){let g=h.findIndex((b=>b.indexOf(")")>-1));h[0]=[h[0],...h.splice(1,g)].join(this.formatSeparator)}return h.reduce(((g,b)=>{let{formatName:C,formatOptions:$}=(P=>{let _=P.toLowerCase().trim(),j={};if(P.indexOf("(")>-1){let te=P.split("(");_=te[0].toLowerCase().trim();let H=te[1].substring(0,te[1].length-1);_==="currency"&&H.indexOf(":")<0?j.currency||(j.currency=H.trim()):_==="relativetime"&&H.indexOf(":")<0?j.range||(j.range=H.trim()):H.split(";").forEach((Le=>{if(Le){let[Be,...Ge]=Le.split(":"),z=Ge.join(":").trim().replace(/^'+|'+$/g,""),O=Be.trim();j[O]||(j[O]=z),z==="false"&&(j[O]=!1),z==="true"&&(j[O]=!0),isNaN(z)||(j[O]=parseInt(z,10))}}))}return{formatName:_,formatOptions:j}})(b);if(this.formats[C]){let P=g;try{let _=p?.formatParams?.[p.interpolationkey]||{},j=_.locale||_.lng||p.locale||p.lng||l;P=this.formats[C](g,j,{...$,...p,..._})}catch(_){this.logger.warn(_)}return P}return this.logger.warn(`there was no format function for ${C}`),g}),r)}}class ot extends U{constructor(r,s,l,p={}){super(),this.backend=r,this.store=s,this.services=l,this.languageUtils=l.languageUtils,this.options=p,this.logger=B.create("backendConnector"),this.waitingReads=[],this.maxParallelReads=p.maxParallelReads||10,this.readingCalls=0,this.maxRetries=p.maxRetries>=0?p.maxRetries:5,this.retryTimeout=p.retryTimeout>=1?p.retryTimeout:350,this.state={},this.queue=[],this.backend?.init?.(l,p.backend,p)}queueLoad(r,s,l,p){let h={},g={},b={},C={};return r.forEach(($=>{let P=!0;s.forEach((_=>{let j=`${$}|${_}`;!l.reload&&this.store.hasResourceBundle($,_)?this.state[j]=2:this.state[j]<0||(this.state[j]===1?g[j]===void 0&&(g[j]=!0):(this.state[j]=1,P=!1,g[j]===void 0&&(g[j]=!0),h[j]===void 0&&(h[j]=!0),C[_]===void 0&&(C[_]=!0)))})),P||(b[$]=!0)})),(Object.keys(h).length||Object.keys(g).length)&&this.queue.push({pending:g,pendingCount:Object.keys(g).length,loaded:{},errors:[],callback:p}),{toLoad:Object.keys(h),pending:Object.keys(g),toLoadLanguages:Object.keys(b),toLoadNamespaces:Object.keys(C)}}loaded(r,s,l){let p=r.split("|"),h=p[0],g=p[1];s&&this.emit("failedLoading",h,g,s),!s&&l&&this.store.addResourceBundle(h,g,l,void 0,void 0,{skipCopy:!0}),this.state[r]=s?-1:2,s&&l&&(this.state[r]=0);let b={};this.queue.forEach((C=>{(($,P,_)=>{let{obj:j,k:te}=d($,P,Object);j[te]=j[te]||[],j[te].push(_)})(C.loaded,[h],g),(($,P)=>{$.pending[P]!==void 0&&(delete $.pending[P],$.pendingCount--)})(C,r),s&&C.errors.push(s),C.pendingCount!==0||C.done||(Object.keys(C.loaded).forEach(($=>{b[$]||(b[$]={});let P=C.loaded[$];P.length&&P.forEach((_=>{b[$][_]===void 0&&(b[$][_]=!0)}))})),C.done=!0,C.errors.length?C.callback(C.errors):C.callback())})),this.emit("loaded",b),this.queue=this.queue.filter((C=>!C.done))}read(r,s,l,p=0,h=this.retryTimeout,g){if(!r.length)return g(null,{});if(this.readingCalls>=this.maxParallelReads)return void this.waitingReads.push({lng:r,ns:s,fcName:l,tried:p,wait:h,callback:g});this.readingCalls++;let b=($,P)=>{if(this.readingCalls--,this.waitingReads.length>0){let _=this.waitingReads.shift();this.read(_.lng,_.ns,_.fcName,_.tried,_.wait,_.callback)}$&&P&&p<this.maxRetries?setTimeout((()=>{this.read.call(this,r,s,l,p+1,2*h,g)}),h):g($,P)},C=this.backend[l].bind(this.backend);if(C.length!==2)return C(r,s,b);try{let $=C(r,s);$&&typeof $.then=="function"?$.then((P=>b(null,P))).catch(b):b(null,$)}catch($){b($)}}prepareLoading(r,s,l={},p){if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),p&&p();e(r)&&(r=this.languageUtils.toResolveHierarchy(r)),e(s)&&(s=[s]);let h=this.queueLoad(r,s,l,p);if(!h.toLoad.length)return h.pending.length||p(),null;h.toLoad.forEach((g=>{this.loadOne(g)}))}load(r,s,l){this.prepareLoading(r,s,{},l)}reload(r,s,l){this.prepareLoading(r,s,{reload:!0},l)}loadOne(r,s=""){let l=r.split("|"),p=l[0],h=l[1];this.read(p,h,"read",void 0,void 0,((g,b)=>{g&&this.logger.warn(`${s}loading namespace ${h} for language ${p} failed`,g),!g&&b&&this.logger.log(`${s}loaded namespace ${h} for language ${p}`,b),this.loaded(r,g,b)}))}saveMissing(r,s,l,p,h,g={},b=()=>{}){if(!this.services?.utils?.hasLoadedNamespace||this.services?.utils?.hasLoadedNamespace(s)){if(l!=null&&l!==""){if(this.backend?.create){let C={...g,isUpdate:h},$=this.backend.create.bind(this.backend);if($.length<6)try{let P;P=$.length===5?$(r,s,l,p,C):$(r,s,l,p),P&&typeof P.then=="function"?P.then((_=>b(null,_))).catch(b):b(null,P)}catch(P){b(P)}else $(r,s,l,p,b,C)}r&&r[0]&&this.store.addResource(r[0],s,l,p)}}else this.logger.warn(`did not save key "${l}" as the namespace "${s}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")}}let x=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:["dev"],fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,simplifyPluralSuffix:!0,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!0,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:u=>{let r={};if(typeof u[1]=="object"&&(r=u[1]),e(u[1])&&(r.defaultValue=u[1]),e(u[2])&&(r.tDescription=u[2]),typeof u[2]=="object"||typeof u[3]=="object"){let s=u[3]||u[2];Object.keys(s).forEach((l=>{r[l]=s[l]}))}return r},interpolation:{escapeValue:!0,format:u=>u,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),T=u=>(e(u.ns)&&(u.ns=[u.ns]),e(u.fallbackLng)&&(u.fallbackLng=[u.fallbackLng]),e(u.fallbackNS)&&(u.fallbackNS=[u.fallbackNS]),u.supportedLngs?.indexOf?.("cimode")<0&&(u.supportedLngs=u.supportedLngs.concat(["cimode"])),typeof u.initImmediate=="boolean"&&(u.initAsync=u.initImmediate),u),I=()=>{};class ee extends U{constructor(r={},s){var l;if(super(),this.options=T(r),this.services={},this.logger=B,this.modules={external:[]},l=this,Object.getOwnPropertyNames(Object.getPrototypeOf(l)).forEach((p=>{typeof l[p]=="function"&&(l[p]=l[p].bind(l))})),s&&!this.isInitialized&&!r.isClone){if(!this.options.initAsync)return this.init(r,s),this;setTimeout((()=>{this.init(r,s)}),0)}}init(r={},s){this.isInitializing=!0,typeof r=="function"&&(s=r,r={}),r.defaultNS==null&&r.ns&&(e(r.ns)?r.defaultNS=r.ns:r.ns.indexOf("translation")<0&&(r.defaultNS=r.ns[0]));let l=x();this.options={...l,...this.options,...T(r)},this.options.interpolation={...l.interpolation,...this.options.interpolation},r.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=r.keySeparator),r.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=r.nsSeparator);let p=b=>b?typeof b=="function"?new b:b:null;if(!this.options.isClone){let b;this.modules.logger?B.init(p(this.modules.logger),this.options):B.init(null,this.options),b=this.modules.formatter?this.modules.formatter:ze;let C=new Ne(this.options);this.store=new se(this.options.resources,this.options);let $=this.services;$.logger=B,$.resourceStore=this.store,$.languageUtils=C,$.pluralResolver=new Re(C,{prepend:this.options.pluralSeparator,simplifyPluralSuffix:this.options.simplifyPluralSuffix}),this.options.interpolation.format&&this.options.interpolation.format!==l.interpolation.format&&this.logger.deprecate("init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"),!b||this.options.interpolation.format&&this.options.interpolation.format!==l.interpolation.format||($.formatter=p(b),$.formatter.init&&$.formatter.init($,this.options),this.options.interpolation.format=$.formatter.format.bind($.formatter)),$.interpolator=new Se(this.options),$.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this)},$.backendConnector=new ot(p(this.modules.backend),$.resourceStore,$,this.options),$.backendConnector.on("*",((P,..._)=>{this.emit(P,..._)})),this.modules.languageDetector&&($.languageDetector=p(this.modules.languageDetector),$.languageDetector.init&&$.languageDetector.init($,this.options.detection,this.options)),this.modules.i18nFormat&&($.i18nFormat=p(this.modules.i18nFormat),$.i18nFormat.init&&$.i18nFormat.init(this)),this.translator=new De(this.services,this.options),this.translator.on("*",((P,..._)=>{this.emit(P,..._)})),this.modules.external.forEach((P=>{P.init&&P.init(this)}))}if(this.format=this.options.interpolation.format,s||(s=I),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){let b=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);b.length>0&&b[0]!=="dev"&&(this.options.lng=b[0])}this.services.languageDetector||this.options.lng||this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach((b=>{this[b]=(...C)=>this.store[b](...C)})),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach((b=>{this[b]=(...C)=>(this.store[b](...C),this)}));let h=t(),g=()=>{let b=(C,$)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),h.resolve($),s(C,$)};if(this.languages&&!this.isInitialized)return b(null,this.t.bind(this));this.changeLanguage(this.options.lng,b)};return this.options.resources||!this.options.initAsync?g():setTimeout(g,0),h}loadResources(r,s=I){let l=s,p=e(r)?r:this.language;if(typeof r=="function"&&(l=r),!this.options.resources||this.options.partialBundledLanguages){if(p?.toLowerCase()==="cimode"&&(!this.options.preload||this.options.preload.length===0))return l();let h=[],g=b=>{b&&b!=="cimode"&&this.services.languageUtils.toResolveHierarchy(b).forEach((C=>{C!=="cimode"&&h.indexOf(C)<0&&h.push(C)}))};p?g(p):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach((b=>g(b))),this.options.preload?.forEach?.((b=>g(b))),this.services.backendConnector.load(h,this.options.ns,(b=>{b||this.resolvedLanguage||!this.language||this.setResolvedLanguage(this.language),l(b)}))}else l(null)}reloadResources(r,s,l){let p=t();return typeof r=="function"&&(l=r,r=void 0),typeof s=="function"&&(l=s,s=void 0),r||(r=this.languages),s||(s=this.options.ns),l||(l=I),this.services.backendConnector.reload(r,s,(h=>{p.resolve(),l(h)})),p}use(r){if(!r)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!r.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");return r.type==="backend"&&(this.modules.backend=r),(r.type==="logger"||r.log&&r.warn&&r.error)&&(this.modules.logger=r),r.type==="languageDetector"&&(this.modules.languageDetector=r),r.type==="i18nFormat"&&(this.modules.i18nFormat=r),r.type==="postProcessor"&&W.addPostProcessor(r),r.type==="formatter"&&(this.modules.formatter=r),r.type==="3rdParty"&&this.modules.external.push(r),this}setResolvedLanguage(r){if(r&&this.languages&&!(["cimode","dev"].indexOf(r)>-1)){for(let s=0;s<this.languages.length;s++){let l=this.languages[s];if(!(["cimode","dev"].indexOf(l)>-1)&&this.store.hasLanguageSomeTranslations(l)){this.resolvedLanguage=l;break}}!this.resolvedLanguage&&this.languages.indexOf(r)<0&&this.store.hasLanguageSomeTranslations(r)&&(this.resolvedLanguage=r,this.languages.unshift(r))}}changeLanguage(r,s){this.isLanguageChangingTo=r;let l=t();this.emit("languageChanging",r);let p=b=>{this.language=b,this.languages=this.services.languageUtils.toResolveHierarchy(b),this.resolvedLanguage=void 0,this.setResolvedLanguage(b)},h=(b,C)=>{C?this.isLanguageChangingTo===r&&(p(C),this.translator.changeLanguage(C),this.isLanguageChangingTo=void 0,this.emit("languageChanged",C),this.logger.log("languageChanged",C)):this.isLanguageChangingTo=void 0,l.resolve(((...$)=>this.t(...$))),s&&s(b,((...$)=>this.t(...$)))},g=b=>{r||b||!this.services.languageDetector||(b=[]);let C=e(b)?b:b&&b[0],$=this.store.hasLanguageSomeTranslations(C)?C:this.services.languageUtils.getBestMatchFromCodes(e(b)?[b]:b);$&&(this.language||p($),this.translator.language||this.translator.changeLanguage($),this.services.languageDetector?.cacheUserLanguage?.($)),this.loadResources($,(P=>{h(P,$)}))};return r||!this.services.languageDetector||this.services.languageDetector.async?!r&&this.services.languageDetector&&this.services.languageDetector.async?this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(g):this.services.languageDetector.detect(g):g(r):g(this.services.languageDetector.detect()),l}getFixedT(r,s,l){let p=(h,g,...b)=>{let C;C=typeof g!="object"?this.options.overloadTranslationOptionHandler([h,g].concat(b)):{...g},C.lng=C.lng||p.lng,C.lngs=C.lngs||p.lngs,C.ns=C.ns||p.ns,C.keyPrefix!==""&&(C.keyPrefix=C.keyPrefix||l||p.keyPrefix);let $=this.options.keySeparator||".",P;return C.keyPrefix&&Array.isArray(h)?P=h.map((_=>(typeof _=="function"&&(_=le(_,{...this.options,...g})),`${C.keyPrefix}${$}${_}`))):(typeof h=="function"&&(h=le(h,{...this.options,...g})),P=C.keyPrefix?`${C.keyPrefix}${$}${h}`:h),this.t(P,C)};return e(r)?p.lng=r:p.lngs=r,p.ns=s,p.keyPrefix=l,p}t(...r){return this.translator?.translate(...r)}exists(...r){return this.translator?.exists(...r)}setDefaultNamespace(r){this.options.defaultNS=r}hasLoadedNamespace(r,s={}){if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;let l=s.lng||this.resolvedLanguage||this.languages[0],p=!!this.options&&this.options.fallbackLng,h=this.languages[this.languages.length-1];if(l.toLowerCase()==="cimode")return!0;let g=(b,C)=>{let $=this.services.backendConnector.state[`${b}|${C}`];return $===-1||$===0||$===2};if(s.precheck){let b=s.precheck(this,g);if(b!==void 0)return b}return!!this.hasResourceBundle(l,r)||!(this.services.backendConnector.backend&&(!this.options.resources||this.options.partialBundledLanguages))||!(!g(l,r)||p&&!g(h,r))}loadNamespaces(r,s){let l=t();return this.options.ns?(e(r)&&(r=[r]),r.forEach((p=>{this.options.ns.indexOf(p)<0&&this.options.ns.push(p)})),this.loadResources((p=>{l.resolve(),s&&s(p)})),l):(s&&s(),Promise.resolve())}loadLanguages(r,s){let l=t();e(r)&&(r=[r]);let p=this.options.preload||[],h=r.filter((g=>p.indexOf(g)<0&&this.services.languageUtils.isSupportedCode(g)));return h.length?(this.options.preload=p.concat(h),this.loadResources((g=>{l.resolve(),s&&s(g)})),l):(s&&s(),Promise.resolve())}dir(r){if(r||(r=this.resolvedLanguage||(this.languages?.length>0?this.languages[0]:this.language)),!r)return"rtl";try{let l=new Intl.Locale(r);if(l&&l.getTextInfo){let p=l.getTextInfo();if(p&&p.direction)return p.direction}}catch{}let s=this.services?.languageUtils||new Ne(x());return r.toLowerCase().indexOf("-latn")>1?"ltr":["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"].indexOf(s.getLanguagePartFromCode(r))>-1||r.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(r={},s){return new ee(r,s)}cloneInstance(r={},s=I){let l=r.forkResourceStore;l&&delete r.forkResourceStore;let p={...this.options,...r,isClone:!0},h=new ee(p);if(r.debug===void 0&&r.prefix===void 0||(h.logger=h.logger.clone(r)),["store","services","language"].forEach((g=>{h[g]=this[g]})),h.services={...this.services},h.services.utils={hasLoadedNamespace:h.hasLoadedNamespace.bind(h)},l){let g=Object.keys(this.store.data).reduce(((b,C)=>(b[C]={...this.store.data[C]},b[C]=Object.keys(b[C]).reduce((($,P)=>($[P]={...b[C][P]},$)),b[C]),b)),{});h.store=new se(g,p),h.services.resourceStore=h.store}return h.translator=new De(h.services,p),h.translator.on("*",((g,...b)=>{h.emit(g,...b)})),h.init(p,s),h.translator.options=p,h.translator.backendConnector.services.utils={hasLoadedNamespace:h.hasLoadedNamespace.bind(h)},h}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}let he=ee.createInstance();return he.createInstance=ee.createInstance,he.keyFromSelector=le,he}))});var ca=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Wr(e){return`<button class="strength-back" type="button">\u2190 ${ca(e)}</button>`}function Ja(e,t,o){return`<nav class="admin-navigation" aria-label="${ca(e)}">
    ${t.map(({href:a,label:n,icon:i})=>`<a href="${ca(a)}" ${a===o?'aria-current="page"':""}>
      ${i}<span>${ca(n)}</span></a>`).join("")}
  </nav>`}var gl={cycle:'<path d="M20 7v5h-5M4 17v-5h5M6 7a7 7 0 0 1 12-1l2 3M4 15l2 3a7 7 0 0 0 12-1"/>',"trending-down":'<path d="m3 5 7 7 4-4 7 10M15 18h6v-6"/>',activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',recovery:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15h2M14 15h2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',pause:'<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',running:'<circle cx="15" cy="4" r="2"/><path d="m12 8 4 4 4 1M5 11l5-3 3 5-4 4-1 5M13 13l3 4h5M3 19h4"/>',cycling:'<circle cx="5" cy="17" r="4"/><circle cx="19" cy="17" r="4"/><circle cx="15" cy="3" r="2"/><path d="m12 7-4 5 5 2v7M12 7l4 5h4"/>'},Qa=(e,t)=>`<svg data-icon="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${t}</svg>`,Bo=Object.fromEntries(Object.entries(gl).map(([e,t])=>[e,Qa(e,t)]));var dd={training:Bo.activity,rest:Qa("tree-palm",'<path d="M12 8c-1 5-1 9 1 13M5 21h14M12 8C8 3 3 4 2 9c4-3 7-3 10-1M12 8c4-5 9-4 10 1-4-3-7-3-10-1M12 8c-4-5-1-7 2-6 2 1 2 3-2 6M12 8c-5-1-7 3-6 6 1-3 3-5 6-6M12 8c5-1 7 3 6 6-1-3-3-5-6-6"/>'),unknown:Qa("circle-help",'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1-1.5 2M12 16h.01"/>')};var _e=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${e}</svg>`,Ue={login:_e('<path d="M14 4h6v16h-6M3 12h12m-4-4 4 4-4 4"/>'),logout:_e('<path d="M10 4H4v16h6m-1-8h12m-4-4 4 4-4 4"/>'),compare:_e('<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h8a4 4 0 0 1 4 4v2m-3-3 3 3 3-3M17 18H9a4 4 0 0 1-4-4v-2m-3 3 3-3 3 3"/>'),repeat:_e('<path d="M4 11V7a2 2 0 0 1 2-2h13m-3-3 3 3-3 3m4 5v4a2 2 0 0 1-2 2H5m3 3-3-3 3-3"/>'),layers:_e('<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>'),timer:_e('<circle cx="12" cy="14" r="7"/><path d="M9 3h6m-3 8v3l2 2"/>'),chevron:_e('<path d="m6 9 6 6 6-6"/>'),analytics:_e('<path d="M3 3v18h18M7 17V12m5 5V7m5 10V4"/>'),delete:_e('<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>'),edit:_e('<path d="m15 5 4 4M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z"/>'),add:_e('<path d="M12 5v14m-7-7h14"/>'),search:_e('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>'),import:_e('<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>'),overview:_e('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'),administration:_e('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16m-12 4h4"/>'),workouts:Bo.activity,periods:_e('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M7 15h10M7 18h6"/>'),light:_e('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>'),dark:_e('<path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/>'),system:_e('<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),strength:_e('<path d="M6 5v14M3 8v8M18 5v14M21 8v8M6 12h12"/>')},Zr=e=>Ue[e]||Bo[e]||Bo.activity;var Kr=`<span class="disclosure-indicator">${Ue.chevron}</span>`;var da=(e,t,o)=>e.map((a,n)=>Math.round(a*(1-o)+t[n]*o)),Gr=e=>e.map(t=>(t/=255,t<=.04045?t/12.92:((t+.055)/1.055)**2.4)).reduce((t,o,a)=>t+o*[.2126,.7152,.0722][a],0),pa=(e,t)=>{let o=Gr(e),a=Gr(t);return(Math.max(o,a)+.05)/(Math.min(o,a)+.05)},ua=e=>"#"+e.map(t=>t.toString(16).padStart(2,"0")).join("");function vl(e){if(!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(e))throw new TypeError("Expected RGB hex color");let t=e.length===4?e.slice(1).split("").map(y=>y+y).join(""):e.slice(1),o=[0,2,4].map(y=>parseInt(t.slice(y,y+2),16)),a=[23,39,70],n=[255,255,255],i=pa(o,a)>=pa(o,n)?a:n,d=da(o,n,.12),f=da(o,[0,0,0],.07),v=i===a?n:[0,0,0];for(let y=0;y<80&&pa(d,i)<4.6;y++)d=da(d,v,.04);for(let y=0;y<80&&pa(f,i)<4.6;y++)f=da(f,v,.04);return{base:ua(o),highlight:ua(d),shade:ua(f),ink:ua(i)}}function Yr(e){let t=vl(e);return`--record-base:${t.base};--record-highlight:${t.highlight};--record-shade:${t.shade};--record-solid-ink:${t.ink}`}function me(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(e))throw new RangeError("Invalid calendar date");let[t,o,a]=e.split("-").map(Number);if(t<1)throw new RangeError("Invalid calendar date");let n=new Date(0);if(n.setUTCFullYear(t,o-1,a),n.setUTCHours(12,0,0,0),n.getUTCFullYear()!==t||n.getUTCMonth()!==o-1||n.getUTCDate()!==a)throw new RangeError("Invalid calendar date");return n}function er(e){let t=new Intl.DateTimeFormat(e,{weekday:"short",year:"numeric",month:e==="cs-CZ"?"numeric":"short",day:"numeric",timeZone:"UTC"});return o=>t.format(me(o))}var xt=(e,t)=>er(t)(e),Xr=(e,t,o={})=>new Intl.NumberFormat(t,o).format(e);var tr=(e,t)=>Math.round((me(t)-me(e))/864e5)+1;function kt(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Ve(e,t){let o=me(e);return o.setUTCDate(o.getUTCDate()+t),o.toISOString().slice(0,10)}var io=e=>(e.getUTCDay()+6)%7;function Ao(e,{locale:t="en-US",unavailable:o="\u2014",seconds:a="s",clock:n=!1}={}){if(typeof e!="number"||!Number.isFinite(e)||e<0||e>Number.MAX_SAFE_INTEGER)return o;let i=Math.round(e),d=t.toLowerCase().startsWith("cs")?"hod":"h";if(!n&&i<60)return new Intl.NumberFormat(t,{maximumFractionDigits:0}).format(i)+" "+a;let f=String(i%60).padStart(2,"0");return i<3600?`${Math.floor(i/60)}:${f} min`:`${Math.floor(i/3600)}:${String(Math.floor(i/60)%60).padStart(2,"0")}:${f} ${d}`}function qt(e){let t=Ve(e,-io(me(e))),a=me(Ve(t,3)).getUTCFullYear(),n=bl(`${a}-01-04`);return{start:t,end:Ve(t,6),number:1+Math.round((me(t)-me(n))/6048e5),year:a}}function bl(e){return Ve(e,-io(me(e)))}var Jr=e=>e.originalWorkoutName||e.name||e.sourceFitName||e.rawName||"",no=e=>e.subSport==="strengthTraining"||e.type==="strength"?"strength":e.sport||(e.type==="run"?"running":e.type||"unknown");function ha(e,t){let o="workouts:sport."+t;return e.exists(o)?e.t(o):t.replace(/([a-z])([A-Z])/g,"$1 $2")}var so=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),yl=new Map([["strength","--sport-strength"],["running","--sport-running"],["cycling","--sport-cycling"]]),or=e=>Yr(getComputedStyle(document.documentElement).getPropertyValue(yl.get(e)||"--sport-other").trim()),Qr=(e,t,{selectedActivityId:o,w:a,sports:n,duration:i,date:d,time:f,i18n:v,action:y})=>{let w=or(no(e)),k=`<button class="workout-card ${t?"compact":""}" style="${w}" data-workout="${so(e.id)}" aria-pressed="${e.id===o}"><strong>${so(Jr(e)||a("unnamed"))}</strong><span>${so(n(no(e)))} \xB7 ${so(i(e))}</span>${t?"":`<span>${so(e.date?d(e.date):a("undated"))} ${so(f(e))}${e.type==="run"&&typeof e.distanceKm=="number"?" \xB7 "+so(new Intl.NumberFormat(v.language,{maximumFractionDigits:2,style:"unit",unit:"kilometer"}).format(e.distanceKm)):""}</span>`}</button>`;return y?`<div class="overview-comparable" style="${w}">${k}${y}</div>`:k};function ei(e,t,o){let a=e.timerDurationSec??(e.durationMin==null?null:e.durationMin*60);return a==null?t("unavailable"):new Intl.NumberFormat(o,{maximumFractionDigits:1,style:"unit",unit:"minute"}).format(a/60)}var ti=0,ma=class extends HTMLElement{configure({options:t,value:o,label:a,disabled:n=!1,placeholder:i="\u2014",compact:d=!1,id:f,name:v,triggerLabel:y,renderOption:w,menuWidth:k,align:S="start",menuClass:L="",search:R=null,onChange:D=()=>{}}){return this.options=t.map(A=>({...A,value:String(A.value),label:String(A.label)})),this.triggerLabel=y,this.menuWidth=k,this.align=S,this.onChange=D,this.placeholder=i,this._value="",this.classList.add("app-select"),this.classList.toggle("compact",d),this.button=document.createElement("button"),this.button.type="button",this.button.id=f||`select-${++ti}`,this.button.setAttribute("role","combobox"),this.button.setAttribute("aria-label",a),this.button.setAttribute("aria-haspopup","listbox"),this.button.setAttribute("aria-expanded","false"),this.text=document.createElement("span"),this.button.append(this.text),this.button.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'),this.menu=document.createElement("div"),this.menu.className="app-select-menu",L&&this.menu.classList.add(L),this.menu.id=`select-menu-${++ti}`,this.menu.setAttribute("role","listbox"),this.menu.setAttribute("aria-label",a),"showPopover"in this.menu&&this.menu.setAttribute("popover","manual"),this.button.setAttribute("aria-controls",this.menu.id),this.list=this.menu,R&&(this.menu.removeAttribute("role"),this.menu.removeAttribute("aria-label"),this.search=document.createElement("input"),this.search.type="search",this.search.className="app-select-search",this.search.placeholder=R.label,this.search.setAttribute("aria-label",R.label),this.list=document.createElement("div"),this.list.id=this.menu.id+"-options",this.list.setAttribute("role","listbox"),this.list.setAttribute("aria-label",a),this.search.setAttribute("role","combobox"),this.search.setAttribute("aria-expanded","true"),this.search.setAttribute("aria-autocomplete","list"),this.search.setAttribute("aria-controls",this.list.id),this.button.setAttribute("aria-controls",this.list.id),this.empty=document.createElement("p"),this.empty.className="app-select-empty",this.empty.textContent=R.empty,this.empty.setAttribute("role","status"),this.menu.append(this.search,this.list,this.empty),this.search.addEventListener("input",()=>this.filter(R.matches)),this.search.addEventListener("keydown",A=>{if(A.key==="Tab"){this.close(),this.button.focus();return}if(["Escape","Enter","ArrowDown","ArrowUp"].includes(A.key)){if(A.preventDefault(),A.stopPropagation(),A.key==="Escape"){this.close(),this.button.focus();return}if(A.key==="Enter"){this.choose(this.active);return}this.move(A.key)}}),this.searchMatches=R.matches),this.items=this.options.map((A,F)=>{let M=document.createElement("div");return M.id=`${this.menu.id}-${F}`,M.dataset.value=A.value,M.setAttribute("role","option"),w?M.append(w(A)):M.textContent=A.label,M.addEventListener("pointermove",()=>this.activate(F,!1)),M.addEventListener("click",()=>this.choose(F)),this.list.append(M),M}),this.menu.addEventListener("mousedown",A=>{A.target!==this.search&&A.preventDefault()}),this.append(this.button),v&&(this.input=document.createElement("input"),this.input.type="hidden",this.input.name=v,this.append(this.input)),this.value=o===void 0&&i==="\u2014"?this.options[0]?.value:o,this.disabled=n,this.button.addEventListener("click",()=>this.open?this.close():this.show()),this.button.addEventListener("keydown",A=>{if(!this.disabled){if(A.key==="Tab"){this.close();return}if(A.key==="Escape"){this.open&&(A.preventDefault(),A.stopPropagation(),this.close());return}if(this.search&&!this.open&&A.key.length===1&&A.key!==" "&&!A.ctrlKey&&!A.metaKey&&!A.altKey){A.preventDefault(),this.show(),this.search.value=A.key,this.filter(this.searchMatches);return}if(["Enter"," ","ArrowDown","ArrowUp","Home","End"].includes(A.key)){if(A.preventDefault(),this.open){if(["Enter"," "].includes(A.key)){this.choose(this.active);return}}else if(this.show(),this.search||["Enter"," "].includes(A.key))return;this.move(A.key)}}}),this.outside=A=>{!A.composedPath().includes(this)&&!A.composedPath().includes(this.menu)&&this.close()},this.position=()=>this.place(),this.dialogClose=()=>this.close(),this}connectedCallback(){this.menu&&(this.ownerDialog=this.closest("dialog"),(this.ownerDialog||document.body).append(this.menu),this.ownerDialog?.addEventListener("close",this.dialogClose),document.addEventListener("pointerdown",this.outside),window.addEventListener("resize",this.position),window.addEventListener("scroll",this.position,!0))}disconnectedCallback(){this.close(),this.menu?.remove(),this.ownerDialog?.removeEventListener("close",this.dialogClose),document.removeEventListener("pointerdown",this.outside),window.removeEventListener("resize",this.position),window.removeEventListener("scroll",this.position,!0)}get value(){return this._value}set value(t){this._value=this.options.find(o=>o.value===String(t))?.value??"",this.text.textContent=this.triggerLabel??this.options.find(o=>o.value===this._value)?.label??this.placeholder,this.button.value=this._value,this.input&&(this.input.value=this._value),this.items.forEach((o,a)=>o.setAttribute("aria-selected",String(this.options[a].value===this._value))),this.open&&this.activate(Math.max(0,this.options.findIndex(o=>o.value===this._value)))}get disabled(){return this.button.disabled}set disabled(t){this.button.disabled=!!t,this.input&&(this.input.disabled=!!t),t&&this.close()}show(){this.disabled||!this.items.length&&!this.search||this.open||(this.open=!0,this.menu.hidden=!1,this.menu.dataset.open="",this.menu.showPopover?.(),this.button.setAttribute("aria-expanded","true"),this.place(),this.search?(this.search.value="",this.filter(this.searchMatches),this.search.focus()):(this.activate(Math.max(0,this.options.findIndex(t=>t.value===this.value))),this.button.focus()))}close(){this.menu&&(this.open&&this.menu.hidePopover?.(),this.open=!1,this.menu.hidden=!0,delete this.menu.dataset.open,this.button.setAttribute("aria-expanded","false"),this.button.removeAttribute("aria-activedescendant"))}filter(t){this.items.forEach((a,n)=>{a.hidden=!t(this.options[n],this.search.value)});let o=this.items.findIndex(a=>!a.hidden);this.empty.hidden=o>=0,this.menu.scrollTop=0,this.activate(o,!1),this.place()}move(t){let o=this.items.flatMap((i,d)=>i.hidden?[]:[d]),a=o.indexOf(this.active),n=t==="Home"?0:t==="End"?o.length-1:a+(t==="ArrowDown"?1:-1);this.activate(o[Math.max(0,Math.min(o.length-1,n))])}activate(t,o=!0){if(!this.open)return;this.active=t,this.items.forEach((i,d)=>i.classList.toggle("is-active",d===t));let a=this.search||this.button,n=this.items[t];n?a.setAttribute("aria-activedescendant",n.id):a.removeAttribute("aria-activedescendant"),n&&o&&n.scrollIntoView({block:"nearest"})}choose(t){if(this.disabled||!this.open||!this.options[t]||this.items[t].hidden)return;let o=this.options[t].value,a=o!==this.value;this.value=o,this.close(),this.button.focus(),a&&this.onChange(o)}place(){if(!this.open)return;let t=this.button.getBoundingClientRect(),o=6,a=8,n=document.documentElement.clientWidth,i=window.innerHeight;if(t.bottom<0||t.top>i||t.right<0||t.left>n){this.close();return}this.menu.style.width=`${Math.min(Math.max(this.menuWidth||t.width,160),n-2*a)}px`;let d=i-t.bottom-o-a,f=t.top-o-a,v=d<Math.min(this.menu.scrollHeight+2,280)&&f>d;this.menu.style.maxHeight=`${Math.max(0,Math.min(280,v?f:d))}px`,this.menu.style.left=`${Math.max(a,Math.min(this.align==="end"?t.right-this.menu.getBoundingClientRect().width:t.left,n-this.menu.getBoundingClientRect().width-a))}px`,this.menu.style.top=`${v?Math.max(a,t.top-o-this.menu.getBoundingClientRect().height):t.bottom+o}px`,this.menu.dataset.direction=v?"up":"down"}};customElements.define("ht-select",ma);function Rt(e){return new ma().configure(e)}var Ft={none:["date","name","sport","duration","calories","hr"],week:["date"],month:["date"],workout:["recent","name","count"],sport:["count","name","recent"],cycle:["date","count"],phase:["recent","name","count"]},wl={none:30,week:8,month:6,workout:20,sport:12,cycle:12,phase:12},fa=["sport","cycle","phase","identity"],pe=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ga=e=>["name","sport"].includes(e)?"asc":"desc",xl={date:"date",name:"history.activityName",sport:"sportLabel",duration:"history.duration",calories:"calories",hr:"averageHR"},oi=e=>e.group==="none"&&!e.contextual?e.sort:e.activitySort,kl=e=>e.group==="none"&&!e.contextual?e.order:e.activityOrder,ba={range:"3m",from:"",to:"",sport:"",cycle:"",phase:"",identity:""},lo=()=>({items:[],nextOffset:null,version:"",pending:null,error:!1}),zt={};try{zt=JSON.parse(localStorage.getItem("ht.workoutHistory"))||{}}catch{}var va=Object.hasOwn(Ft,zt.group)?zt.group:"none",E={...ba,q:"",group:va,sort:Ft[va].includes(zt.sort)&&(va!=="none"||zt.contextual)?zt.sort:Ft[va][0],order:zt.order==="asc"?"asc":"desc",activitySort:Ft.none.includes(oi(zt))?oi(zt):"date",activityOrder:kl(zt)==="asc"?"asc":"desc",hasActivities:null,filterOpen:!1,scroll:0,focused:null,options:null,dirty:!0,main:lo(),expanded:new Map};function zl(){let e=kt();if(E.range==="all")return{};if(E.range==="custom")return{from:E.from,to:E.to};if(E.range==="30d")return{from:Ve(e,-29),to:e};let t=me(e),o=t.getUTCDate();t.setUTCDate(1),t.setUTCMonth(t.getUTCMonth()-parseInt(E.range,10));let a=new Date(t);return a.setUTCMonth(a.getUTCMonth()+1,0),t.setUTCDate(Math.min(o,a.getUTCDate())),{from:t.toISOString().slice(0,10),to:e}}var ai;window.addEventListener("ht:data-changed",()=>{E.dirty=!0,ai?.()});function ri(e,{w:t,i18n:o,api:a,open:n,canEdit:i,showInactiveSort:d=!1,hideVisibleFilterChips:f=!1}){let v=o.language,y=(u,r)=>t("history."+u,r),w=u=>ha(o,u),k=new Intl.DateTimeFormat(v,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),S=u=>u?k.format(me(u)):t("unavailable"),L=new Intl.DateTimeFormat(v,{month:"long",year:"numeric",timeZone:"UTC"}),R=(u,r)=>({value:r,label:y(u+r)}),D=new Map,A=u=>(D.has(u)||D.set(u,or(u)),`<span class="history-sport-icon" style="${D.get(u)}">${Zr(u)}</span>`);function F(u,r){return[u.number?y("workoutNumber",{number:u.number}):"",u.sport?w(u.sport):"",u.first?y("firstRecorded",{date:S(u.first)}):"",r&&r!==u.first?y("lastRecorded",{date:S(r)}):""].filter(Boolean)}let M,B=!1;e.innerHTML=`<div class="history-controls">
  <label class="field history-search"><span>${pe(t("search"))}</span><span class="history-input">${Ue.search}<input id="workout-search" type="search" value="${pe(E.q)}" placeholder="${pe(y("searchPlaceholder"))}"></span></label>
  <div id="history-group"></div>
  <button type="button" id="history-filters" aria-controls="history-filter-panel"><span>${pe(y("filters"))}</span><span id="history-filter-count" hidden></span></button>
 </div><div id="history-filter-panel" hidden></div><p id="history-date-error" role="alert"></p><div id="history-chips"></div>
 <div class="history-result-controls"><div id="history-group-sort" hidden></div><div id="history-mobile-sort" hidden></div></div><div id="history-results"></div><div id="history-archives"></div>`;let U=u=>e.querySelector("#"+u),se=U("workout-search"),W=U("history-results"),oe=U("history-filter-panel");function le(u,r,s,l,p,h,g=!1){let b=document.createElement("label");b.htmlFor=r,b.textContent=s,u.classList.add("history-selector"),u.replaceChildren(b,Rt({id:r,label:s,value:l,options:p,onChange:h,compact:g}))}function ge(){let{group:u,sort:r,order:s,activitySort:l,activityOrder:p}=E;try{localStorage.setItem("ht.workoutHistory",JSON.stringify({group:u,sort:r,order:s,activitySort:l,activityOrder:p,contextual:!0}))}catch{}}function xe(u){return u.flatMap(r=>[ga(r),ga(r)==="asc"?"desc":"asc"].map(s=>({value:r+"-"+s,label:y("order."+r+"."+s)})))}function De(u,r){if(E.activitySort=u,E.activityOrder=r,ge(),Ne(),E.group==="none"){ee();return}let s=[...E.expanded.keys()].sort((l,p)=>+(p===ze?.inside)-+(l===ze?.inside));for(let l of s)E.expanded.set(l,lo());for(let l of s)T(l)}function Ne(){le(U("history-mobile-sort"),"activity-sort",y("sortActivities"),E.activitySort+"-"+E.activityOrder,xe(Ft.none),u=>{De(...u.split("-")),U("activity-sort").focus()},!0)}function ve(){let u=U("history-group-sort");if(u.hidden=E.group==="none",u.hidden){u.replaceChildren();return}le(u,"sort-filter",y("sortGroups"),E.sort+"-"+E.order,xe(Ft[E.group]),r=>{[E.sort,E.order]=r.split("-"),ge(),ee(!1,!0)},!0)}function be(){le(U("history-group"),"group-filter",y("groupBy"),E.group,Object.keys(Ft).map(u=>R("group.",u)),u=>{E.group=u,u!=="none"&&!Ft[u].includes(E.sort)&&(E.sort=Ft[u][0],E.order=ga(E.sort)),ge(),ve(),ee()}),ve(),Ne()}function Re(u){let r=E.options||{};return u==="sport"?(r.sports||[]).map(s=>({value:s,label:w(s)})):u==="identity"?(r.identities||[]).map(s=>({value:s.id,label:[s.name||t("unnamed"),...F(s,s.date)].join(" \xB7 ")})):(r[u==="cycle"?"cycles":"phases"]||[]).map(s=>({value:s.id,label:[s.name||s.typeName||o.t("periods:training"),s.cycle,S(s.startDate)].filter(Boolean).join(" \xB7 ")}))}function Ce(){let u=U("history-filters");if(oe.hidden=!E.filterOpen,u.setAttribute("aria-expanded",String(E.filterOpen)),u.onclick=()=>{E.filterOpen=!E.filterOpen,Ce()},E.filterOpen){oe.innerHTML=`<div id="range-host"></div>${fa.map(r=>`<div id="${r}-host"></div>`).join("")}${E.range==="custom"?["from","to"].map(r=>`<label class="field"><span>${pe(y(r))}</span><input type="date" id="history-${r}" value="${pe(E[r])}"></label>`).join(""):""}`,le(U("range-host"),"range-filter",y("rangeLabel"),E.range,["30d","3m","6m","12m","all","custom"].map(r=>R("range.",r)),r=>{E.range=r,Ce(),U("range-filter").focus(),ee()});for(let r of fa){let s=Re(r);E[r]&&!s.some(l=>l.value===E[r])&&s.push({value:E[r],label:y("unavailableFilter")}),le(U(r+"-host"),r+"-filter",y("group."+(r==="identity"?"workout":r)),E[r],[{value:"",label:y("any")},...s],l=>{E[r]=l,ye(),ee()})}for(let r of["from","to"]){let s=U("history-"+r);s&&(s.onchange=()=>{E[r]=s.value,ee()})}}ye()}function ye(){let u=U("history-chips"),r=fa.filter(p=>E[p]);E.range!==ba.range&&r.unshift("range");let s=U("history-filter-count");s.hidden=!r.length,s.textContent=r.length,U("history-filters").setAttribute("aria-label",r.length?y("activeFilters",{count:r.length}):y("filters"));let l=f&&E.filterOpen?[]:r;u.innerHTML=l.map(p=>{let h=p==="range"?y("range."+E.range):Re(p).find(g=>g.value===E[p])?.label||y("unavailableFilter");return`<button type="button" class="history-chip" data-clear="${p}" aria-label="${pe(y("removeFilter",{value:h}))}">${pe(h)} <span aria-hidden="true">\xD7</span></button>`}).join("")+(r.length||E.q?`<button type="button" data-clear="all">${pe(y("reset"))}</button>`:"");for(let p of u.querySelectorAll("button"))p.onclick=()=>{let h=p.dataset.clear;h==="all"?(Object.assign(E,ba,{q:""}),se.value=""):E[h]=ba[h],Ce(),U("history-filters").focus(),ee()}}function Se(u){if(u.id==="~")return y("fallback."+E.group);if(E.group==="week"){let r=qt(u.id);return y("weekLabel",{number:r.number,range:k.formatRange(me(r.start),me(r.end))})}return E.group==="month"?L.format(me(u.id)):E.group==="sport"?w(u.id):u.label||(E.group==="cycle"?o.t("periods:training"):t("unnamed"))}function Me(u,r=""){let s=l=>l==null?"\u2014":Xr(l,v,{maximumFractionDigits:1});return`<table class="history-table" aria-label="${pe(y("tableLabel"))}"><thead><tr>${Object.entries(xl).map(([l,p])=>{let h=E.activitySort===l,g=E.activityOrder==="asc"?"ascending":"descending";return`<th scope="col" ${h?`aria-sort="${g}"`:""}><button type="button" class="ghost" data-column="${l}" data-inside="${pe(r)}" aria-label="${pe(t(p))}">${pe(l==="hr"?y("shortHR"):t(p))}${h?` <span aria-hidden="true">${g==="ascending"?"\u2191":"\u2193"}</span>`:d?' <span class="inactive-sort" aria-hidden="true">\u2195</span>':""}</button></th>`}).join("")}</tr></thead><tbody>${u.map(l=>`<tr class="history-row">
   <td class="history-date">${pe(S(l.date))}</td><td class="history-name"><a data-workout="${pe(l.id)}" href="#workouts/activity/${encodeURIComponent(l.id)}"><strong>${pe(l.name||t("unnamed"))}</strong></a></td>
   <td class="history-sport">${A(l.sport)}${pe(w(l.sport))}</td>
   <td class="history-duration">${pe(Ao(l.timerDurationSec,{locale:v,seconds:t("seconds")}))}</td>
   <td class="history-metric">${pe(s(l.calories))}</td><td class="history-metric">${pe(s(l.hrAvg))}</td>
   </tr>`).join("")}</tbody></table>`}function $e(u,r=""){if(u.pending===e)return`<p class="history-status" role="status">${pe(t("loading"))}</p>`;let s=l=>`<button type="button" data-load="${pe(r)}">${pe(l)}</button>`;return u.error?`<p class="history-status" role="alert">${pe(t("loadError"))} ${s(t("retry"))}</p>`:u.nextOffset!==null?`<div class="history-status">${s(y(!r&&E.group==="none"?"load30":"more"))}</div>`:""}let ze=null;function ot(){let u=document.activeElement,r=u?.dataset.toggle,s=E.main,l=E.group!=="none";U("history-mobile-sort").hidden=l?!E.expanded.size:!s.items.length&&!s.pending;let p=!s.items.length&&s.pending!==e&&!s.error;W.innerHTML=(p?`<p class="history-status">${pe(E.hasActivities?t("noMatches"):t("noImports"))}</p>`:"")+(l?s.items.map(g=>{let b=E.expanded.get(g.id),C=E.group==="workout"&&g.id!=="~",$=C?F(g,g.recordedLast):[g.context,["sport","phase"].includes(E.group)&&g.recent?y("lastPerformed",{date:S(g.recent)}):null].filter(Boolean),P=C?`<details class="history-identity"><summary>${pe(t("identity"))}</summary><code>${pe(g.id)}</code></details>`:"";return`<section class="history-group"><button type="button" class="disclosure" data-toggle="${pe(g.id)}" aria-expanded="${!!b}" aria-controls="history-group-${pe(g.id)}">
     <strong>${g.sport?A(g.sport):""}${pe(Se(g))}</strong><span class="history-group-meta">${pe([y("activities",{count:g.count}),...$].join(" \xB7 "))}</span>${Kr}</button>
     <div id="history-group-${pe(g.id)}" ${b?"":"hidden"}>${b?(b.items.length||ze?.inside===g.id?Me(b.items,g.id):"")+$e(b,g.id)+P:""}</div></section>`}).join(""):s.items.length||ze?Me(s.items):"")+$e(s),r&&W.querySelector(`[data-toggle="${CSS.escape(r)}"]`)?.focus({preventScroll:!0});let h=ze||(u?.dataset.column?{key:u.dataset.column,inside:u.dataset.inside}:null);if(h){let{key:g,inside:b}=h;W.querySelector(`[data-column="${g}"][data-inside="${CSS.escape(b)}"]`)?.focus({preventScroll:!0}),(b?E.expanded.get(b):s)?.pending||(ze=null)}}W.onclick=u=>{let r=u.target.closest("[data-column]");if(r){let g=r.dataset.column;ze={key:g,inside:r.dataset.inside},De(g,E.activitySort===g?E.activityOrder==="asc"?"desc":"asc":ga(g));return}let l=u.target.closest("[data-workout]")||u.target.closest(".history-row")?.querySelector("[data-workout]");if(l&&!u.shiftKey&&!u.ctrlKey&&!u.metaKey&&!u.altKey&&!window.getSelection()?.toString()){u.preventDefault(),E.scroll=window.scrollY,E.focused=l.dataset.workout,n(l.dataset.workout);return}let p=u.target.closest("[data-toggle]");if(p){let g=p.dataset.toggle;E.expanded.has(g)?(E.expanded.delete(g),ot()):(E.expanded.set(g,lo()),T(g))}let h=u.target.closest("[data-load]");h&&T(h.dataset.load)};function x(){U("history-archives").innerHTML=i&&B?`<p class="history-archives"><a href="#administration/imported-files">${pe(t("failedSources"))}</a></p>`:""}async function T(u="",r=!1){let s=u?E.expanded.get(u):E.main;if(!e.isConnected||!s||s.pending===e)return;let l=zl(),p=l.from&&l.to&&l.from>l.to,h=U("history-date-error");if(h&&(h.textContent=p?y("invalidDates"):""),p){W.replaceChildren();return}s.pending=e,s.error=!1,ot();let g=new URLSearchParams({...l,q:E.q,group:E.group,sort:E.group==="none"?E.activitySort:E.sort,order:E.group==="none"?E.activityOrder:E.order,activitySort:E.activitySort,activityOrder:E.activityOrder,locale:v,inside:u,offset:s.nextOffset||0,version:s.version,limit:u?10:wl[E.group]});for(let C of fa)E[C]&&g.set(C,E[C]);(r||!E.options)&&g.set("options","1");let b=()=>e.isConnected&&(u?E.expanded.get(u):E.main)===s;try{let C=await a("/api/workout-history?"+g);if(!b())return;if(E.hasActivities=C.hasActivities,C.options){let $=!E.options,{failed:P,..._}=C.options;B=i&&!!P,E.options=_,($||r)&&Ce(),x()}C.reset&&!u&&E.expanded.clear(),s.items=C.reset?C.items:[...s.items,...C.items],s.nextOffset=C.nextOffset,s.version=C.version}catch{b()&&(s.error=!0)}finally{s.pending===e&&(s.pending=null),b()&&ot()}}async function I(){try{let{options:u}=await a("/api/workout-history?options=1&limit=1");if(!e.isConnected)return;B=!!u?.failed,x()}catch{}}function ee(u=!1,r=!1){return clearTimeout(M),E.main=lo(),r||E.expanded.clear(),T("",u===!0)}se.oninput=()=>{E.q=se.value,ye(),clearTimeout(M),E.main=lo(),E.expanded.clear(),U("history-mobile-sort").hidden=!0,W.innerHTML=`<p class="history-status" role="status">${pe(t("loading"))}</p>`,M=setTimeout(()=>T(),180)},be(),Ce(),x();async function he(){if(!e.isConnected)return;E.dirty=!1,clearTimeout(M);let u=Math.max(E.main.items.length,E.main.restoreCount||0),r=[...E.expanded].map(([p,h])=>[p,Math.max(h.items.length,h.restoreCount||0)]),s=E.main={...lo(),restoreCount:u};for(let[p,h]of r)E.expanded.set(p,{...lo(),restoreCount:h});async function l(p,h,g){do await T(p,!p&&!g.version);while(e.isConnected&&(p?E.expanded.get(p):E.main)===g&&!g.error&&g.nextOffset!==null&&g.items.length<h)}await l("",u,s),!(!e.isConnected||E.main!==s)&&await Promise.all(r.map(([p,h])=>l(p,h,E.expanded.get(p))))}if(ai=he,E.dirty||!E.main.version)he();else{ot(),i&&I();for(let[u,r]of E.expanded)!r.version&&r.pending!==e&&T(u)}return E.focused&&requestAnimationFrame(()=>{e.isConnected&&(W.querySelector(`[data-workout="${CSS.escape(E.focused)}"]`)?.focus({preventScroll:!0}),window.scrollTo(0,E.scroll),E.focused=null)}),(u=!0)=>{E.dirty=!0,u&&e.isConnected&&he()}}function Uo(e,t){let o=document.createElement("button");return o.type="button",o.className="icon-action",o.dataset.archiveCalendar=t,o.setAttribute("aria-label",e),o.setAttribute("aria-haspopup","dialog"),o.innerHTML=Ue.periods,o.outerHTML}function Wt(e,t){let o=document.querySelector("#calendar"),a=t.language,n=y=>t.t(y),i=kt();try{me(e.value),i=e.value}catch{}let d=me(i);d.setUTCDate(1);let f=y=>y.toISOString().slice(0,10);function v(y){o.replaceChildren();let w=document.createElement("div");w.className="calendar-head";let k=document.createElement("strong");k.id="calendar-title",k.textContent=new Intl.DateTimeFormat(a,{month:"long",year:"numeric",timeZone:"UTC"}).format(d);let S=(D,A,F)=>{let M=document.createElement("button");return M.type="button",M.textContent=A,M.setAttribute("aria-label",n(D)),M.onclick=F,M};w.append(S("previousMonth","\u2190",()=>{d.setUTCMonth(d.getUTCMonth()-1),v()}),k,S("nextMonth","\u2192",()=>{d.setUTCMonth(d.getUTCMonth()+1),v()}),S("close","\xD7",()=>o.close()));let L=document.createElement("div");L.className="calendar-grid";for(let D=0;D<7;D++){let A=document.createElement("span");A.textContent=new Intl.DateTimeFormat(a,{weekday:"short",timeZone:"UTC"}).format(me(Ve("2026-11-09",D))),L.append(A)}for(let D=0;D<io(d);D++)L.append(document.createElement("span"));let R=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate();for(let D=1;D<=R;D++){let A=new Date(d);A.setUTCDate(D);let F=f(A),M=document.createElement("button");M.type="button",M.textContent=String(D),M.dataset.date=F,M.setAttribute("aria-label",xt(F,a)),M.setAttribute("aria-pressed",String(F===i)),M.onclick=()=>{e.value=F,e.dispatchEvent(new Event("input",{bubbles:!0})),o.close()},M.onkeydown=B=>{let se={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[B.key];B.key==="Home"&&(se=-io(A)),B.key==="End"&&(se=6-io(A)),se!==void 0&&(B.preventDefault(),i=Ve(F,se),d=me(i),d.setUTCDate(1),v(i))},L.append(M)}o.append(w,L),y&&o.querySelector(`[data-date="${y}"]`)?.focus()}v(),o.showModal(),o.querySelector(`[data-date="${i}"]`)?.focus(),o.onclose=()=>e.focus()}async function Cl(e,t,o=!1,a=!1){let n={sourceId:t.id,...t.originalId?{originalId:t.originalId}:{},...a&&t.activity_id?{expectedActivityId:t.activity_id,...o?{}:{reprocess:!0}}:{}};return e("/api/workouts/process-archived",n)}var it=null;async function ii(e,t,o=!1,a=()=>!0){if(it?.running||!t.length)return;let n=it={automatic:o,total:t.length,done:0,running:!0,errors:[]},i=()=>window.dispatchEvent(new Event("ht:fit-progress"));i();try{for(let d of t){if(!a())break;try{await Cl(e,d,o,!0)}catch(f){n.errors.push({name:d.displayName||d.name,code:f.message})}n.done++,i(),await new Promise(f=>setTimeout(f,0))}}finally{n.running=!1,i()}}var nt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ni=e=>String(e??"").normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase().replace(/(\d)\.\s+(?=\d)/g,"$1.").replace(/\s+/g," ").trim(),li="Europe/Prague",Sl=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:li}),$l=["cs-CZ","en-US","en-GB"].flatMap(e=>[!1,!0].map(t=>new Intl.DateTimeFormat(e,{year:"numeric",month:t?"2-digit":"numeric",day:t?"2-digit":"numeric",timeZone:"UTC"})));function Ll(e){let t=Object.fromEntries(Sl.formatToParts(e).map(({type:o,value:a})=>[o,a]));return`${t.year}-${t.month}-${t.day}`}function si(e){if(!e)return[];let t=me(e);return[e,...$l.map(o=>o.format(t)),...["cs-CZ","en-US"].flatMap(o=>[xt(e,o),new Intl.DateTimeFormat(o,{dateStyle:"long",timeZone:"UTC"}).format(t)])]}function ci(e,t,o,a,{directActions:n=!1}={}){let i=(z,O)=>t.t("administration:"+z,O),d=(z,O)=>nt(i(z,O)),f=["manual","garmin","both","unknown"],v={manual:"import",garmin:"repeat",both:"layers",unknown:"administration"},y=["processed","archived","partial","error","outdated","missing"],w={source:["allSources",...f],activity:["allTypes","strength","running","other"],processing:["allStatuses",...y],sort:["workoutNewest","workoutOldest","importNewest","importOldest","byName"]},k=z=>`<fieldset class="admin-range"><legend>${d(z)}</legend>
  ${[["From","from"],["To","through"]].map(([O,V])=>{let Y=z+O;return`<div class="field"><label for="archive-${Y}">${d(V)}</label>
    <div class="date-input">
     <input id="archive-${Y}" name="${Y}" maxlength="10" pattern="[0-9]{4}-[0-9]{2}-[0-9]{2}"
      placeholder="${nt(t.t("dateHint"))}" autocomplete="off" aria-describedby="archive-${Y}-message">
     ${Uo(i("chooseRangeDate",{range:i(z),boundary:i(V)}),Y)}
    </div><small id="archive-${Y}-message" role="status" hidden></small></div>`}).join("")}</fieldset>`,S=new Set,L,R,D,A=!1,F=0;e.innerHTML=`<ul class="admin-summary"></ul>
  <form class="admin-filters">
   <div class="admin-toolbar">
    <label class="field">${d("search")}<input type="search" name="search"></label>
    ${Object.keys(w).map(z=>`<div class="field" data-archive-filter="${z}"><span>${d(z)}</span></div>`).join("")}
   </div>
   <div class="admin-toolbar">
    <details class="admin-date-filters"><summary>${d("dateRanges")}</summary>
     <div class="admin-toolbar">${k("date")}${k("imported")}</div></details>
    <button type="reset">${d("resetFilters")}</button>
   </div>
  </form>
  <div class="admin-toolbar admin-bulk">
   <label title="${d("pageSelection")}"><input type="checkbox" id="admin-select-visible"> ${d("selectVisible")}</label>
   <button class="primary" id="admin-selected"></button>
   <button id="admin-all" title="${d("reprocessHelp")}">${d("reprocessAll")}</button>
   <small class="admin-selection-help" hidden>${d("pageSelection")}</small>
  </div>
  <div class="admin-progress" role="status"></div>
  <p class="admin-message" role="status"></p><p class="admin-result-count" role="status"></p>
  <div class="admin-table-wrap"><table class="admin-table admin-files">
   <thead><tr>${["selection","date","filename","activity","source","processing","actions"].map(z=>`<th scope="col">${z==="selection"?`<span>${d(z)}</span>`:d(z)}</th>`).join("")}</tr></thead>
   <tbody></tbody></table></div>
  <nav class="admin-toolbar admin-pagination" aria-label="${d("files")}" hidden>
   <button data-step="-1">${d("previous")}</button><span data-page></span><button data-step="1">${d("next")}</button>
  </nav>
  <dialog id="admin-file-dialog" aria-labelledby="admin-file-title"></dialog>
  <dialog id="admin-delete-dialog" aria-labelledby="admin-delete-title"></dialog>`;let M=z=>e.querySelector(z),B=M(".admin-filters"),{search:U,dateFrom:se,dateTo:W,importedFrom:oe,importedTo:le}=B.elements,ge=M("#admin-select-visible"),xe=(z,O)=>i(z==="activity"?"types."+O:z==="source"&&f.includes(O)?"sources."+O:O),De=Object.fromEntries(Object.entries(w).map(([z,O])=>{let V=Rt({label:i(z),id:"archive-"+z,options:O.map(Y=>({value:Y,label:xe(z,Y)})),onChange:j});return M(`[data-archive-filter="${z}"]`).append(V),[z,V]})),Ne=[se,W,oe,le],ve={};for(let z of Ne){let O=M(`[data-archive-calendar="${z.name}"]`);O.onclick=()=>Wt(z,t)}let be=M(".admin-pagination"),Re=M("#admin-file-dialog"),Ce=25,ye=1,Se=M("#admin-selected"),Me=M("#admin-all"),$e=M("tbody"),ze=M("#admin-delete-dialog"),ot=new Intl.Collator(t.language,{numeric:!0,sensitivity:"base"}),x=new Intl.DateTimeFormat(t.language,{dateStyle:"medium",timeStyle:"short",timeZone:li}),T=new Intl.NumberFormat(t.language),I=(z,O)=>`<div><dt>${d(z)}</dt><dd>${O||d("unavailable")}</dd></div>`,ee=z=>d(t.exists("administration:errors."+z)?"errors."+z:"errors.other"),he=z=>z.size==null?"missing":z.activity_id&&z.parser_version!==L.parserVersion?"outdated":z.status,u=()=>L?.files||[],r=z=>z.acquisitionSources?.length===2?"both":z.acquisitionSources?.[0]||"unknown",s=(z,O,V)=>`<span class="admin-badge" data-${z}="${O}">${V}</span>`,l=z=>s("source",r(z),Ue[v[r(z)]]+d("sources."+r(z))),p=z=>["strength","running"].includes(no(z))?no(z):"other",h=(z,O,V)=>!O&&!V||!!(z&&(!O||z>=O)&&(!V||z<=V)),g=z=>z.fit_id&&z.size!=null,b=[];function C(){let z=ni(U.value),O=(ne,ue)=>ue.imported-ne.imported||ne.id.localeCompare(ue.id),{source:V,activity:Y,processing:Fe,sort:K}=De;return u().filter(ne=>(!z||ne.terms.some(ue=>ue.includes(z)))&&(V.value==="allSources"||r(ne)===V.value)&&(Y.value==="allTypes"||p(ne)===Y.value)&&(Fe.value==="allStatuses"||he(ne)===Fe.value)&&h(ne.workout_date,ve.dateFrom,ve.dateTo)&&h(ne.importDay,ve.importedFrom,ve.importedTo)).sort((ne,ue)=>{if(K.value==="byName")return ot.compare(ne.name,ue.name)||O(ne,ue);if(K.value==="importNewest")return O(ne,ue);if(K.value==="importOldest")return ne.imported-ue.imported||ne.id.localeCompare(ue.id);if(!!ne.workout_date!=!!ue.workout_date)return ne.workout_date?-1:1;let sa=(ne.workout_date||"").localeCompare(ue.workout_date||"");return(K.value==="workoutOldest"?sa:-sa)||O(ne,ue)})}function $(){let z=b.filter(g),O=z.filter(Y=>S.has(Y.id)).length,V=A||!!it?.running;ge.checked=!!z.length&&O===z.length,ge.indeterminate=O>0&&O<z.length,ge.disabled=!z.length||V,Se.textContent=i("reprocessSelected",{count:S.size}),Se.disabled=!S.size||V,M(".admin-selection-help").hidden=!S.size,Me.disabled=!u().some(g)||V;for(let Y of $e.querySelectorAll("button,input"))Y.disabled=V;M(".admin-progress").innerHTML=it?`${d(it.automatic?"upgradeProgress":it.running?"batchProgress":"batchDone",{done:it.done,total:it.total,failed:it.errors.length})}
   ${it.errors.length?`<ul>${it.errors.map(Y=>`<li>${Y.name?nt(Y.name)+" \xB7 ":""}${ee(Y.code)}</li>`).join("")}</ul>`:""}`:""}function P(){let z=C(),O=Math.max(1,Math.ceil(z.length/Ce));ye=Math.min(ye,O),b=z.slice((ye-1)*Ce,ye*Ce);let V=new Set(b.map(K=>K.id));for(let K of S)V.has(K)||S.delete(K);let Y=Object.fromEntries(f.map(K=>[K,0])),Fe=0;for(let K of u())Y[r(K)]++,["error","outdated","missing","partial"].includes(he(K))&&Fe++;M(".admin-summary").innerHTML=L?[["total",u().length],...f.map(K=>["sources."+K,Y[K]]),["attention",Fe]].map(([K,ne])=>`<li><strong>${T.format(ne)}</strong> ${d(K)}</li>`).join(""):"",M(".admin-message").textContent=D?i(D):"",M(".admin-result-count").textContent=i(R||(L?z.length?"count":"empty":"loading"),{count:z.length}),M(".admin-table-wrap").hidden=!b.length,be.hidden=O<=1,be.querySelector("[data-page]").textContent=i("page",{page:ye,pages:O}),be.querySelector('[data-step="-1"]').disabled=ye===1,be.querySelector('[data-step="1"]').disabled=ye===O,$e.innerHTML=b.map(K=>{let ne=nt(K.name),ue=K.activity_id?`<a href="#workouts/activity/${encodeURIComponent(K.activity_id)}" data-detail>${nt(K.workout_name||K.activity_name||t.t("workouts:unnamed"))}</a>`:d(K.error?"unlinkedError":"unlinked");return`<tr class="admin-item">
    <td>${g(K)?`<label class="admin-check"><input type="checkbox" data-id="${K.id}" aria-label="${d("selectRow",{name:K.name})}" ${S.has(K.id)?"checked":""}></label>`:""}</td>
    <td>${K.workout_date?nt(xt(K.workout_date,t.language)):d("unavailable")}</td>
    <th scope="row" class="admin-filename">${K.size==null?ne:`<a href="/api/files/${K.id}" download="${ne}">${ne}</a>`}</th>
    <td>${ue}</td><td>${l(K)}</td><td>${s("status",he(K),d(he(K)))}</td>
    <td>${n?`<div class="row-actions">
     <button type="button" class="icon-action" data-file="${K.id}" aria-label="${d("technical")} \xB7 ${ne}">${Ue.administration}</button>
     <button type="button" class="icon-action danger" data-delete="${K.id}" aria-label="${d("deleteNamed",{name:K.name})}">${Ue.delete}</button>
    </div>`:`<details class="admin-actions"><summary aria-label="${d("actionsFor",{name:K.name})}" title="${d("actions")}">\u22EF</summary>
     <div><button type="button" data-file="${K.id}">${d("technical")}</button>
     <button type="button" class="danger" data-delete="${K.id}" aria-label="${d("deleteNamed",{name:K.name})}">${d("deleteFile")}</button></div>
    </details>`}</td></tr>`}).join(""),$()}async function _(){let z=++F;try{let O=await o("/api/workouts/originals");if(z!==F)return;L=O,L.files.forEach(Y=>{Y.importDay=Ll(new Date(Y.imported*1e3)),Y.terms=[Y.name,Y.workout_name,Y.activity_name,Y.activity_id&&ha(t,no(Y)),Y.sport,...si(Y.workout_date),...si(Y.importDay),x.format(Y.imported*1e3)].map(ni)});let V=new Set(u().filter(g).map(Y=>Y.id));for(let Y of S)V.has(Y)||S.delete(Y);R=null}catch{if(z!==F)return;R="loadError"}e.isConnected&&P()}function j(){ye=1,S.clear(),D=null,P()}function te(z){let O=!1;if(z.value)try{me(z.value)}catch{O=!0}ve[z.name]=O?"":z.value;let V=M("#"+z.id+"-message");V.textContent=O?t.t("validation:invalidDate"):"",V.hidden=!O,z.setCustomValidity(V.textContent),z.setAttribute("aria-invalid",String(O))}B.oninput=z=>{Ne.includes(z.target)&&te(z.target),j()},B.onsubmit=z=>z.preventDefault(),B.onreset=()=>queueMicrotask(()=>{for(let[z,O]of Object.entries(De))O.close(),O.value=w[z][0];Ne.forEach(te),j()}),be.onclick=z=>{let O=z.target.closest("[data-step]");O&&(ye+=Number(O.dataset.step),S.clear(),P(),(O.disabled?be.querySelector("button:not(:disabled)"):O)?.focus())},ge.onchange=()=>{for(let z of b.filter(g))ge.checked?S.add(z.id):S.delete(z.id);for(let z of $e.querySelectorAll("[data-id]"))z.checked=S.has(z.dataset.id);$()},$e.onchange=z=>{let O=z.target.dataset.id;O&&(z.target.checked?S.add(O):S.delete(O),$())},$e.onclick=z=>{let O=z.target.closest("[data-detail]");O&&!z.metaKey&&!z.ctrlKey&&!z.shiftKey&&!z.altKey&&(z.preventDefault(),a(O.hash));let V=z.target.closest("[data-delete]");V&&Be(V);let Y=z.target.closest("[data-file]");Y&&Le(u().find(Fe=>Fe.id===Y.dataset.file))};let H=z=>{D=null;let O=z.filter(g).map(V=>({id:V.fit_id,name:V.fit_name,displayName:V.name,originalId:V.id,activity_id:V.activity_id}));return ii(o,[...new Map(O.map(V=>[V.id,V])).values()])};Me.onclick=()=>H(u()),Se.onclick=()=>H(u().filter(z=>S.has(z.id)));function Le(z){Re.innerHTML=`<form method="dialog"><h2 id="admin-file-title">${nt(z.name)}</h2>
   <dl class="workout-metadata">
    ${I("imported",nt(x.format(z.imported*1e3)))}
    ${I("size",z.size==null?d("missing"):d("bytes",{size:T.format(z.size)}))}
    ${I("source",l(z))}${I("parser",nt(z.parser_version))}
    ${z.error?I("errorLabel",ee(z.error)):""}
    ${z.activity_id?"":I("activity",d("unlinked"))}
    ${I("checksum",nt(z.digest))}
   </dl><div class="dialog-actions"><button>${nt(t.t("close"))}</button></div></form>`,Re.showModal()}async function Be(z){let O=z.dataset.delete;if(!A){A=!0,D=null,$();try{let V=await o("/api/workouts/delete-original",{id:O,preview:!0});if(!e.isConnected)return;let Y=V.deletesActivity?d("deleteActivity",{activity:V.activity||t.t("workouts:unnamed")}):V.remainingSource?d("keepActivity",{activity:V.activity||t.t("workouts:unnamed"),source:V.remainingSource}):d("noActivity");ze.innerHTML=`<form method="dialog"><h2 id="admin-delete-title">${d("deleteFile")}</h2>
    <p>${d("confirmFile",{name:V.name})}</p><p>${Y}</p><p>${d("irreversible")}</p>
    <p class="error" role="alert"></p><div class="dialog-actions"><button value="cancel"${n?"":" autofocus"}>${nt(t.t("cancel"))}</button>
    <button type="submit" class="danger" value="confirm">${d("deleteFile")}</button></div></form>`;let Fe=ze.querySelector("form"),K=Fe.querySelector("[value=confirm]");ze.onclose=()=>{A=!1,$(),z.isConnected&&z.focus()},Fe.onsubmit=async ne=>{if(ne.submitter===K){ne.preventDefault(),K.disabled=!0,ze.oncancel=ue=>ue.preventDefault(),Fe.querySelector("[value=cancel]").disabled=!0;try{let ue=await o("/api/workouts/delete-original",{id:O,token:V.token,confirm:!0});S.delete(O),D=ue.cleanupPending?"cleanupPending":"deleted",ze.close(),await _()}catch(ue){Fe.querySelector(".error").textContent=i(ue.message==="sourceChanged"?"sourceChanged":"deleteError"),Fe.querySelector("[value=cancel]").disabled=!1,K.disabled=ue.message==="sourceChanged"}finally{ze.oncancel=null}}},ze.showModal()}catch{D="deleteError",P()}finally{ze.open||(A=!1,$())}}}function Ge(){$(),it.running||_()}return window.addEventListener("ht:fit-progress",Ge),_(),$(),()=>{F++,window.removeEventListener("ht:fit-progress",Ge),Re.close(),ze.close()}}var di=e=>typeof e=="number"&&Number.isFinite(e)?e:null,pi=(e,t)=>di(e)===null||di(t)===null?null:t-e;var To=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function ui(e){let t=(k,S)=>e.t("analytics:"+k,S),o=(k,S)=>e.t("workouts:"+k,S),a=e.language,n=o("unavailable"),i=new Intl.NumberFormat(a,{maximumFractionDigits:2}),d=new Intl.NumberFormat(a,{maximumFractionDigits:2,signDisplay:"exceptZero"}),f=new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}),v=k=>k==null?n:i.format(k);return{a:t,w:o,locale:a,esc:To,decimal:v,quantity:(k,S)=>k==null?n:v(k)+" "+S,duration:k=>Ao(k,{locale:a,unavailable:n,seconds:o("seconds")}),signed:d,percent:f}}function hi(e,t){let{a:o,signed:a}=t;return`<table class="analytics-table"><thead><tr>${["metric","current","reference","difference"].map(n=>`<th scope="col">${To(o(n))}</th>`).join("")}</tr></thead><tbody>${e.map(n=>{let[i,d,f,v,y,w=!0,k]=n,S=w?pi(d,f):null,L=S==null?"\u2014":k?k(S):y==="duration"?(S<0?"\u2212":S>0?"+":"")+v(Math.abs(S)):a.format(S)+(y?" "+y:"");return`<tr><th scope="row">${To(i)}</th><td>${To(v(f,"current"))}</td><td>${To(v(d,"reference"))}</td><td class="${S?"analytics-changed":""}">${To(L)}</td></tr>`}).join("")}</tbody></table>`}var mi=[{id:"tempo",name:"Tempo Run",sport:"running",timerDurationSec:2670,hrAvg:156},{id:"deadlift",name:"Deadlift",sport:"strength",timerDurationSec:3120},{id:"ride",name:"Easy Ride",sport:"cycling",timerDurationSec:2160,hrAvg:130},{id:"recovery",name:"Recovery Run",sport:"running",timerDurationSec:1800,hrAvg:121}].map((e,t)=>({...e,date:Ve(kt(),-t)}));function fi(e){let t=new URLSearchParams(e.split("?")[1]),{group:o,inside:a,q:n,sport:i,from:d,to:f,sort:v,order:y,activitySort:w,activityOrder:k}=Object.fromEntries(t),S=new Intl.Collator(t.get("locale"));function L(F,M,B){return[...F].sort((U,se)=>{let W={duration:"timerDurationSec",hr:"hrAvg"}[M]||M,oe=U[W],le=se[W],ge=typeof oe=="number"&&typeof le=="number"?oe-le:S.compare(oe??"",le??"");return B==="asc"?ge:-ge})}let R=mi.filter(F=>(!i||F.sport===i)&&(!d||F.date>=d)&&(!f||F.date<=f)&&F.name.toLocaleLowerCase().includes(n.toLocaleLowerCase())),D=new Map;if(o!=="none")for(let F of R){let M={sport:F.sport,workout:F.id,week:qt(F.date).start,month:F.date.slice(0,7)+"-01",cycle:"~",phase:"~"}[o],B=D.get(M)||{id:M,label:o==="sport"?F.sport:F.name,date:M,recent:F.date,count:0,rows:[]};B.count++,B.rows.push(F),D.set(M,B)}let A=o==="none"?L(R,v,y):a?L(D.get(a)?.rows||[],w,k):L(D.values(),v==="name"?"label":v,y);return Promise.resolve({items:A,nextOffset:null,version:"gallery",hasActivities:!0,options:{sports:[...new Set(mi.map(F=>F.sport))]}})}function gi(){let e=Array.from({length:26},(t,o)=>({id:"sample-"+o,name:"sample-"+String(o+1).padStart(2,"0")+".fit",size:null,status:"archived",acquisitionSources:["manual"],imported:Date.UTC(2026,10,12-o)/1e3}));return async(t,o)=>{if(t==="/api/workouts/originals")return{files:e,parserVersion:"sample"};if(t==="/api/workouts/delete-original"){if(o.preview)return{name:e.find(a=>a.id===o.id).name,token:o.id};if(o.confirm&&o.token===o.id)return e=e.filter(a=>a.id!==o.id),{}}throw new Error("Unsupported gallery fixture operation")}}var Ei=fl(vi(),1);var bi={brand:"Hybrid Training",version:"Version {{version}}",testBuild:"Test build",developmentBuild:"Development build",pullRequest:"PR #{{number}}",language:"Language",navigation:"Main navigation",periods:"Periods",cancel:"Cancel",save:"Save changes",confirm:"Confirm changes",preview:"Preview changes",loading:"Loading your timeline\u2026",retry:"Reload timeline",logout:"Sign out",password:"Application password",login:"Sign in",setup:"Set up your password",authIntro:"Your training history stays on your NAS.",passwordHint:"Use at least 10 characters for a new password.",continue:"Continue",saved:"Your timeline is saved.",calendar:"Choose date",previousMonth:"Previous month",nextMonth:"Next month",close:"Close",dateHint:"YYYY-MM-DD",languageName:"English",reloaded:"Timeline reloaded. Review your changes before saving.",appearance:"Appearance",appearanceLight:"Light",appearanceDark:"Dark",appearanceSystem:"System"};var yi={title:"Workouts",eyebrow:"COMPLETED TRAINING",intro:"Browse completed training activities.",import:"Import",importing:"Importing and preserving source files\u2026",week:"Week {{number}} \xB7 {{year}}",previous:"Previous week",next:"Next week",current:"This week",chooseWeek:"Choose any date in a week",search:"Search workout history",sportLabel:"Sport",allSports:"All sports",noImports:"No imported activities",noMatches:"No matching activities.",undated:"Activities without a recorded date",unavailable:"Not recorded",unnamed:"Unnamed activity",date:"Date",start:"Start time (Europe/Prague)",subSport:"Sub-sport",duration:"Timer duration",elapsed:"Elapsed duration",identity:"Workout identity",resolved:"FIT workout-file reference matched",unresolved:"Unresolved",source:"Original source files",processing:"Data status",partial:"Common metadata; detailed sport view deferred",recorded:"Recorded activity",parser:"Parser version",checksum:"SHA-256",success:"Imported",duplicate:"Duplicate activity \u2014 source retained",partialImport:"Imported common metadata; sport details deferred",importError:"Import failed. Any uploaded source remains archived.",failedSources:"Review failed imports in Administration",archivedError:"Processing failed; original file retained",loading:"Loading workout history\u2026",loadError:"Workout history could not be loaded.",retry:"Reload history",sport:{generic:"General",running:"Running",strength:"Strength",cycling:"Cycling",swimming:"Swimming",training:"Training",activity:"Other activity",unknown:"Unidentified sport",hiit:"HIIT",mobility:"Mobility",walking:"Walking",hiking:"Hiking",yoga:"Yoga"},deleteActivity:"Delete activity",deleteConfirm:"Delete \u201C{{name}}\u201D from workout history?",deletePreserves:"Original FIT/ZIP files, import provenance and shared workout identities will be kept. You can import the same file again.",deleted:"Activity deleted. Original files retained.",deleteMissing:"This activity no longer exists. Close this dialog and reload history.",deleteError:"The activity could not be deleted. Try again.",importBusy:"Importing\u2026",back:"Back to Workouts",completed:"COMPLETED STRENGTH",actions:"Activity actions",calories:"Calories",averageHR:"Average HR",maximumHR:"Maximum recorded HR",exercises:"Exercises",viewResponse:"View response",unidentified:"Unidentified exercise",reps:"reps",seconds:"s",missingWeight:"Weight not recorded",sets_one:"{{count}} set",sets_few:"{{count}} sets",sets_other:"{{count}} sets",noSets:"No recorded sets available.",response:"PHYSIOLOGICAL RESPONSE",chartMode:"Measurement",heartRate:"Heart rate",respiration:"Respiration",blockDuration:"Block incl. final recorded rest",averageRespiration:"Average respiration",breaths:"breaths/min",insufficient:"Insufficient data",noTiming:"Actual set timing is unavailable. A response window cannot be determined.",noPhysiology:"No recorded measurements in this exercise interval.",activeSets:"Recorded active sets",coverage:"Connected sample coverage: {{percent}}%.",method:"How these values are calculated",physiologyMethod:"The window includes the immediately following recorded rest, clipped before the next exercise. Time-weighted trapezoidal mean between valid samples no more than 20 s apart; at least 50% window coverage required. No extrapolation; longer gaps remain blank. Conflicting duplicates are omitted. Maximum HR is the highest observed sample. Blank intervals are unclassified.",chartDescription:"Relative orientation times on the horizontal axis. Consecutive or near-consecutive set/rest intervals share one transition label; longer gaps retain separate markers. Active/rest background colors and the legend identify intervals. Exact FIT boundaries and sample positions are unchanged. Absolute times remain in descriptions and sample readouts. Gaps over 20 seconds are not connected.",derived:"Calculated from recorded sets",loadVolume:"Recorded FIT volume",activeDuration:"Active-set duration",recordedRest:"Recorded rest",counts:"{{blocks}} exercise blocks \xB7 {{sets}} actual sets \xB7 {{rests}} recorded rests",volumeMethod:"Recorded weight \xD7 actual repetitions, {{eligible}} of {{total}} sets eligible. Missing weights are excluded; recorded zero is retained. No bodyweight contribution or dumbbell multiplier. Timed holds are excluded.",durationMethod:"Durations available for {{active}}/{{total}} active sets and {{rests}}/{{restTotal}} rests. Sums of recorded durations may overlap and need not equal session timer or elapsed time.",recordInfo:"Record information",activityId:"Activity ID",setLabel:"Set {{number}}",finalRest:"Final recorded rest",chartScroll:"Set/rest transitions \xB7 scroll the chart if needed",chartTimeline:"Exercise timeline with all set and rest boundaries",history:{groupBy:"Group by",sortActivities:"Sort activities",filters:"Filters",rangeLabel:"Date range",any:"Any",to:"To",unavailableFilter:"Unavailable selection",removeFilter:"Remove {{value}}",reset:"Reset filters and search",invalidDates:"The end date must be on or after the start date.",activityName:"Activity",duration:"Duration",load30:"Load 30 more",more:"Load more",lastPerformed:"Last performed {{date}}",activities_one:"{{count}} activity",activities_few:"{{count}} activities",activities_other:"{{count}} activities",weekLabel:"Week {{number}} \xB7 {{range}}",from:"From",group:{none:"No grouping",week:"Week",month:"Month",workout:"Garmin workout",sport:"Activity type",cycle:"Training cycle",phase:"Training phase"},range:{"30d":"Last 30 days","3m":"Last 3 months","6m":"Last 6 months","12m":"Last 12 months",all:"All time",custom:"Custom date range"},fallback:{week:"Date unavailable",month:"Date unavailable",workout:"Unknown workout",sport:"Unidentified sport",cycle:"Unassigned cycle",phase:"Unknown phase"},searchPlaceholder:"Activity name or sport",sortGroups:"Sort groups",tableLabel:"Completed activities",activeFilters:"Filters ({{count}} active)",firstRecorded:"First recorded {{date}}",shortHR:"Avg. HR",lastRecorded:"Last recorded {{date}}",workoutNumber:"Workout {{number}}",order:{date:{asc:"Oldest first",desc:"Newest first"},name:{asc:"Name A\u2013Z",desc:"Name Z\u2013A"},sport:{asc:"Sport A\u2013Z",desc:"Sport Z\u2013A"},duration:{asc:"Shortest first",desc:"Longest first"},calories:{asc:"Lowest calories first",desc:"Highest calories first"},hr:{asc:"Lowest average HR first",desc:"Highest average HR first"},recent:{asc:"Least recently performed",desc:"Last performed"},count:{asc:"Fewest activities first",desc:"Most activities first"}}},runCompleted:"COMPLETED RUN",entireWorkout:"Entire workout",chartAverageHR:"Average chart HR",chartMaximumHR:"Peak chart HR",chartAverageRespiration:"Average chart respiration",noSessionTiming:"Recorded session timing is unavailable.",sessionChartDescription:"Elapsed time from the recorded session start. Set and rest shading follows recorded timing. Unshaded time is unclassified.",sessionPhysiologyMethod:"The window uses recorded elapsed time. Averages use trapezoidal weighting between valid samples up to 20 s apart and require at least 50% elapsed-time coverage. Missing readings and timer pauses break the line.",runInterval:"Interval {{number}}",runLap:"Lap {{number}}",runLapCount_one:"{{count}} lap",runLapCount_few:"{{count}} laps",runLapCount_other:"{{count}} laps",runExecution:"Completed intervals and laps",runRecordedLaps:"Recorded laps",runUnassigned:"Laps without a confirmed interval",runNoExecution:"No recorded intervals or laps are available.",runResponse:"Running response",runSummaries:"Recorded summary metrics",runLapEstimate:"Interval totals come from the linked laps. Average HR is weighted by lap timer duration.",runDistance:"Distance",runAveragePace:"Average pace",runPace:"Pace",runPaceUnit:"min/km",runCadence:"Cadence",runCadenceUnit:"steps/min",runMaximumCadence:"Maximum cadence",runPower:"Running power",runStepLength:"Step length",runOscillation:"Vertical oscillation",runRatio:"Vertical ratio",runContact:"Ground contact time",runAltitude:"Altitude",runMoreMetrics:"More metrics",runAverageSpeed:"Average speed",runMaximumSpeed:"Maximum speed",runAveragePower:"Average power",runMaximumPower:"Maximum power",runAscent:"Total ascent",runDescent:"Total descent",runTrainingEffect:"Aerobic training effect",runAnaerobicEffect:"Anaerobic training effect",runLoad:"Recorded training load",runTemperature:"Average temperature",runLapTrigger:"Lap trigger",runNoTiming:"No reliable time window is available.",runNoSamples:"No recorded samples for this metric in the selected time window.",runSample:"Inspect recorded sample",runChartHelp:"Elapsed time from the selection start. Hover, tap, or use the sample slider to inspect readings. Pauses and gaps over 5 s break the line.",runKinds:{warmup:"Warm-up",cooldown:"Cool-down",rest:"Rest",recovery:"Recovery"},runSubSports:{generic:"General",treadmill:"Treadmill",trail:"Trail",track:"Track",street:"Road",indoorRunning:"Indoor running",virtualActivity:"Virtual activity"},runTriggers:{manual:"Manual",time:"Time",distance:"Distance",sessionEnd:"End of activity",positionStart:"Start position",positionLap:"Lap position",positionWaypoint:"Waypoint",positionMarked:"Marked position",fitnessEquipment:"Fitness equipment"},exerciseAttributes:{executionVariantId:{name:"Execution variant",description:"Body position or variation in how the exercise is performed."},equipment:{name:"Equipment",description:"Type of equipment used to perform the exercise."},subtype:{name:"Equipment subtype",description:"More specific classification of the selected equipment."},variant:{name:"Laterality",description:"How one or both limbs participate in the exercise."},gripOrientationId:{name:"Grip orientation",description:"Orientation of the hands when gripping the equipment."},gripWidthId:{name:"Grip width",description:"Distance or spacing between the hands."},setup:{name:"Setup",description:"Individual equipment settings or exercise setup notes."}},exerciseEditor:{noMatches:"No matches",searchFamily:"Search exercise families",title:"Standardize exercise",garminName:"Original Garmin exercise",status:"Interpretation",statuses:{unresolved:"Unresolved",inherited:"Inherited from an earlier workout",confirmed:"Confirmed"},family:"Exercise family",variant:"Default set laterality",equipment:"Equipment",equipmentTypes:{unknown:"Other / Unknown",machine:"Machine",barbell:"Barbell",dumbbell:"Dumbbell",cable:"Cable",kettlebell:"Kettlebell",bodyweight:"Bodyweight",band:"Resistance band",additionalWeight:"Additional weight"},subtype:"Machine subtype",subtypes:{selectorized:"Selectorized",plateLoaded:"Plate-loaded",smith:"Smith machine",unknown:"Other / Unknown"},unspecified:"Unspecified",setup:"Equipment setup (optional)",save:"Save interpretation",cancel:"Cancel",exerciseChanged:"This exercise was updated elsewhere. Reopen the workout and try again.",network:"Connection failed. Try again.",error:"Could not load or save the exercise. Try again.",dumbbellCount:"Usual dumbbell count",confirmCount:"Confirm the number of dumbbells used.",chooseFamily:"Select an exercise family",executionVariantId:"Execution variant",gripOrientationId:"Grip orientation",gripWidthId:"Grip width",openCatalog:"Open Exercise Catalog in a new tab",refreshDictionaries:"Refresh dictionaries",archived:"Archived",unavailable:"Unavailable",resolveUnavailable:"Replace unavailable selections or clear optional fields before saving.",dictionaryArchived:"A selected value has been archived. Refresh the dictionaries and choose an active value."},setDetail:{recorded:"Recorded sets",expand:"Show sets",collapse:"Hide sets",edit:"Edit set interpretations",cancel:"Cancel",save:"Save set interpretations",source:"FIT source",variant:"Execution interpretation",weight:"Weight (kg)",repetitions:"Repetitions",corrected:"Corrected",dumbbell:"Weight is for one dumbbell, whether the exercise uses one or two.",variants:{unspecified:"Unspecified",bilateral:"Bilateral",oneLimb:"Unilateral \xB7 one limb in this set",bothLimbs:"Unilateral \xB7 both limbs sequentially"},useDefault:"Use exercise default",dumbbellDefault:"Dumbbells for this exercise",dumbbellOverride:"Dumbbells for this set",unknownCount:"Unspecified",oneDumbbell:"One dumbbell",twoDumbbells:"Two dumbbells",dumbbells_one:"{{count}} dumbbell",dumbbells_other:"{{count}} dumbbells",dumbbells_few:"{{count}} dumbbells",restore:"Reset set to original",invalid:"Enter a weight from 0 to 2,000 kg and whole repetitions from 0 to 10,000. Timed sets use their recorded duration.",conflict:"This exercise changed after the editor opened. Close the editor and reload the activity before saving.",error:"Could not save the set interpretations. Try again.",status:{inherited:"Inherited",confirmed:"Confirmed"},bulk:"Apply to all sets",applyAll:"Apply to all sets",unchanged:"Leave unchanged",unchangedWeight:"Weight \u2014 unchanged",duration:"Recorded duration",uncertainMeasurement:"Measurement type is unspecified in the recording.",move:"Move set",remove:"Remove set",restoreSet:"Restore set",showRemoved:"Show removed sets",excluded:"Removed sets are excluded from statistics.",moveFrom:"Current exercise",inWorkout:"Exercises in this workout",otherExercises:"Other exercises",keepExercise:"Keep current exercise",chooseExercise:"Choose a target exercise before saving.",resetPending:"Original exercise, recorded values and active state will be restored on Save.",removedSet:"Removed set",cancelMove:"Cancel move",occurrence:"Occurrence {{number}}",emptyExercise:"No active sets"},runWorking:"Working intervals",runWhole:"Whole workout",runWorkingCount:"Performed active intervals: {{count}}",runWorkingContext:"Warm-up, recovery, rest and cool-down excluded.",runWorkingUnavailable:"Working intervals unavailable",runWorkingElapsed:"Sum of interval elapsed times",runGradePace:"Grade-adjusted pace",runNormalizedPower:"Normalized Power",runNativeAverageSpeed:"Recorded average speed",runMaxTemperature:"Maximum temperature",runMinTemperature:"Minimum temperature",runMaxAltitude:"Maximum elevation",runMinAltitude:"Minimum elevation",runDerivedCoverage:"Derived \xB7 {{percent}}% coverage",runMovement:"Movement",runMovementConflict:"Recorded movement totals are inconsistent.",runMovementUnavailable:"Movement distribution unavailable.",runScopeSummary:"Performance summary scope",runMovementKinds:{running:"Running",walking:"Walking",standing:"Standing",unknown:"Unclassified",paused:"Paused"},runMovementTimer:"Timer total: {{duration}}",runRespirationLowCoverage:"Working respiration unavailable ({{percent}}% coverage).",runRespirationUnavailable:"Working respiration unavailable.",runRecordedMetric:"Recorded",runScope:"Workout scope",runMetricGroups:{movement:"Movement",performance:"Performance",physiology:"Physiology",dynamics:"Running dynamics",terrain:"Terrain and environment",training:"Training context",recorded:"Recorded information"},runCurrentOnly:"Current only",runReferenceOnly:"Reference only",runLapWeighted:"Lap-timer weighted",runScopeAggregates:"Aggregate scopes",runScopeMembership:{included:"Included",excluded:"Excluded",current:"Included for Current",reference:"Included for Reference"},runWorkoutMetrics:"Workout metrics",runWorkoutMetricsComparison:"Workout metrics comparison",runWorkoutIntervals:"Workout intervals",runEntireInterval:"Entire interval",runLapParent:"Parent of selected lap",runRecordedLapIdentity:"Recorded lap",effectiveVolume:"Effective training volume"};var wi={title:"Administration",files:"Imported Files",search:"Search",sort:"Sort",byName:"Name",selectVisible:"Select this page",selectRow:"Select {{name}}",reprocessAll:"Reprocess entire archive",reprocessSelected:"Reprocess selected ({{count}})",batchProgress:"Reprocessing {{done}} of {{total}} \xB7 {{failed}} failed",upgradeProgress:"Parser upgrade {{done}} of {{total}} \xB7 {{failed}} failed",imported:"Imported",size:"File size",bytes:"{{size}} bytes",activity:"Activity",processing:"Processing status",parser:"Parser version",error:"Failed",date:"Workout date",unavailable:"\u2014",archived:"Archived",processed:"Processed",partial:"Partially processed",outdated:"Parser update pending",count_one:"{{count}} result",count_other:"{{count}} results",empty:"No matching records.",loading:"Loading records\u2026",loadError:"Could not load records. Refresh the page to retry.",deleteError:"Could not complete the deletion. Review the file before retrying.",errors:{decode:"FIT decoding failed.",sourceMissing:"The archived FIT data is unavailable.",identityConflict:"The FIT execution matches a different linked activity.",invalidRequest:"The parsed result could not be saved.",queueError:"Could not check for parser updates.",other:"Processing failed. Try again.",zipUnsupported:"The ZIP could not be extracted. Use an unencrypted ZIP containing one FIT."},errorLabel:"Processing error",workoutNewest:"Workout date \xB7 newest first",workoutOldest:"Workout date \xB7 oldest first",importNewest:"Import date \xB7 newest first",importOldest:"Import date \xB7 oldest first",reprocessHelp:"Update existing activities from archived files and create missing activities.",batchDone:"Reprocessed {{done}} of {{total}} \xB7 {{failed}} failed",unlinked:"No completed activity",unlinkedError:"No activity \xB7 processing failed",technical:"Technical details",checksum:"SHA-256",missing:"Stored file unavailable",deleteFile:"Delete file",deleteNamed:"Delete file {{name}}",confirmFile:"Permanently delete \u201C{{name}}\u201D from the archive?",deleteActivity:"The completed activity \u201C{{activity}}\u201D will also be deleted.",keepActivity:"The completed activity \u201C{{activity}}\u201D will remain linked to \u201C{{source}}\u201D.",noActivity:"This file has no completed activity.",irreversible:"To recover the file, upload it again or restore it from a backup.",deleted:"Original file deleted.",cleanupPending:"Archive entry deleted. The server will retry disk cleanup when it restarts.",sourceChanged:"The source relationships changed. Close this dialog and review the deletion again.",garmin:{title:"Garmin Connect",status:"Connection status",keyStatus:"API key",lastSuccess:"Last successful test",keyHelp:"Sign in to Garmin Connect and create a Personal API key under",keySettings:"Personal API Key settings",keyLabel:"Personal API key",verify:"Verify and Save",test:"Test Connection",replace:"Replace API Key",remove:"Remove API Key",confirmRemove:"Remove the Garmin Personal API key from this instance?",connected:"Connected",unverified:"Ready to test",disconnected:"Connection test failed",configured:"Configured",notConfigured:"Not configured",working:"Connecting\u2026",errors:{missingKey:"Enter a Garmin Personal API key.",invalidKey:"Garmin rejected the key or its format is invalid. Check the key or create a new one.",authenticationFailed:"Garmin issued a token but refused access to the connection test resource.",credentialsExpired:"Garmin rejected the saved key. It may have expired or been revoked. Replace it with a new key.",garminNetwork:"The server could not reach Garmin Connect. Check the network and try again.",network:"The browser could not reach Hybrid Training. Check the network and try again.",unavailable:"Garmin Connect is temporarily unavailable or limiting requests. Try again later.",unexpectedResponse:"Garmin Connect returned an unexpected response. Try again later.",garminStorage:"The server could not access Garmin credential storage. Check the data volume and its permissions.",auth:"Sign in again to manage the Garmin connection.",server:"Could not complete the Garmin connection request. Try again.",discoveryBusy:"A Garmin operation is already in progress. Try again shortly."},discovery:{heading:"Garmin activities",startDate:"Synchronization start date",dateHelp:"Save the first activity date to include. Garmin activity dates are used as recorded.",sports:"Activity types",save:"Save settings",saved:"Synchronization settings saved.",find:"Find Activities",statusFilter:"Preview status",table:"Garmin activity preview",counts:"Activity counts",discovered:"discovered",working:"Loading Garmin preview\u2026",empty:"No activities match this preview filter.",needsConnection:"Configure the Garmin connection to find activities.",needsDate:"Save a start date to find activities.",findHelp:"Select Find Activities to preview the saved date range.",previous:"Previous page",next:"Next page",page:"Page {{page}} of {{pages}}",unknown:"Unknown",unnamed:"Unnamed activity",outside:"Saved exclusion outside the current discovery results.",exclude:"Exclude",restore:"Restore",evidence_one:"{{count}} local workout has similar timing, type and duration.",evidence_other:"{{count}} local workouts have similar timing, type and duration.",labels:{all:"All statuses",new:"New candidate",verified:"Already imported \xB7 verified",possible:"Possible existing activity",excluded:"Excluded",unresolved:"Unresolved"},reasons:{sport:"Excluded by activity type",user:"Excluded manually",deleted:"Local workout was intentionally deleted"},columns:{date:"Date",activity:"Activity",sport:"Activity type",duration:"Duration",status:"Status",action:"Action"},sportNames:{running:"Running",strength_training:"Strength Training"},errors:{invalidRequest:"Check the date and activity-type settings.",discoveryBusy:"A Garmin operation is already in progress. Try again shortly.",discoveryLimit:"The discovery limit was reached. Save a later start date and try again.",discoveryNeedsDate:"Save a start date before finding activities.",discoveryMissingActivity:"This activity is no longer in the preview. Find activities again.",downloadMissing:"Garmin could not find an original file for this activity.",downloadRateLimited:"Garmin is limiting downloads. Wait a moment and retry.",invalidFitDownload:"Garmin returned a damaged or unsupported FIT file or ZIP archive.",downloadTooLarge:"The Garmin download exceeds the 16 MiB limit.",syncNeedsConfiguration:"Configure the Garmin connection and save a start date first.",syncNeedsDiscovery:"Find activities again before synchronizing this selection.",syncNeedsReview:"This activity needs identity review.",identityConflict:"This Garmin activity or workout is already linked to a different record."},download:"Download FIT",downloading:"Downloading from Garmin\u2026",autoSync:"Automatic synchronization",interval:"Interval (hours)",saveSchedule:"Save schedule",pause:"Pause automatic synchronization",syncNow:"Synchronize now",syncSelected:"Synchronize selected ({{count}})",review:"Review association",noCandidates:"No local workout has enough matching evidence to confirm here.",chooseWorkout:"Existing workout",confirmAssociation:"Confirm association",automaticOn:"Automatic synchronization every {{hours}} hours",automaticOff:"Automatic synchronization is paused",syncWorking:"Synchronization in progress",lastSync:"Last completed {{date}}",syncSummary:"{{checked}} checked, {{imported}} imported, {{matched}} associated, {{verified}} already verified, {{excluded}} excluded, {{review}} to review, {{failed}} failed, {{deferred}} deferred",syncError:"Synchronization could not finish. Try again.",syncFailed:"Synchronization failed",retrySync:"Retry",verifyFit:"Verify using FIT",importFit:"Import activity",selectActivity:"Select {{name}} for synchronization",confirmSelected_one:"Synchronize {{count}} selected Garmin activity now?",confirmSelected_other:"Synchronize {{count}} selected Garmin activities now?",confirmNow:"Find activities and synchronize up to 20 eligible Garmin activities now?",synchronization:"Synchronization",settings:"Synchronization settings",syncState:"Status",syncIdle:"Idle",lastCompleted:"Last completed",noSync:"No synchronization yet",scheduleLabel:"Automatic synchronization",scheduleEvery:"Every {{hours}} h",scheduleDisabled:"Disabled"},connection:"Connection",configure:"Configure API key"},exerciseCatalog:{title:"Exercise Catalog",dictionary:"Dictionary",familyId:"Exercise Families",equipment:"Equipment",subtype:"Machine Subtypes",executionVariantId:"Execution Variants",gripOrientationId:"Grip Orientation",gripWidthId:"Grip Width",variant:"Laterality",search:"Search dictionary",loading:"Loading dictionary\u2026",empty:"No matching entries.",readOnly:"Read-only reference",identifier:"Identifier",en:"English label",cs:"Czech label",archived:"Archived",edit:"Edit",archive:"Archive",restore:"Restore",save:"Save entry",create:"Add entry",editNamed:"Edit {{name}}",archiveNamed:"Archive {{name}}",restoreNamed:"Restore {{name}}",errors:{dictionaryDuplicate:"That identifier or localized label already exists in this dictionary.",dictionaryChanged:"This entry changed elsewhere. Reload the catalog and try again.",invalidDictionaryId:"Use up to 64 characters. Start with a lowercase ASCII letter and use only ASCII letters, digits, hyphens or underscores.",other:"Could not load or save the dictionary. Try again."},editable:"Editable dictionaries",reference:"Reference dictionaries",status:"Status",active:"Active",all:"All entries",name:"Name",actions:"Actions"},selection:"Select",filename:"Original file",source:"Acquisition source",actions:"Actions",actionsFor:"Actions for {{name}}",allSources:"All sources",allStatuses:"All statuses",through:"Through",chooseRangeDate:"Choose date: {{range}}, {{boundary}}",dateRanges:"Date ranges",resetFilters:"Reset filters",total:"Archived files",attention:"Require attention",previous:"Previous",next:"Next",page:"Page {{page}} of {{pages}}",pageSelection:"Selection applies to this page and clears when filters or pages change.",from:"From",sources:{manual:"Manual Import",garmin:"Garmin Sync",both:"Both Sources",unknown:"Unknown Source"},types:{allTypes:"All activity types",strength:"Strength training",running:"Running",other:"Other or unknown"}};var xi={equivalentUnilateral:"Each row represents one set per limb. The individual recordings are shown below.",internalRest:"Rest between limb sets",perLimb:"{{value}} per limb",groupPhysiology:"Group physiology",title:"Compare workout",back:"Back to Overview",summary:"Workout comparison",cycle:"Training cycle",chooseReference:"Reference workout",reference:"Reference",current:"Current",metric:"Metric",difference:"Change",set:"Set",volume:"Effective training volume",volumeSets:"Sets counted in volume",totalReps:"Total repetitions",expandAll:"Expand all",collapseAll:"Collapse all",physiology:"Physiological details",followingRest:"Following rest",exerciseWindow:"Exercise readings include recorded rest. Set readings cover active time only.",elapsedAxis:"Elapsed time from exercise start",chartLegend:"Elapsed time from each exercise start. The solid bands mark active sets and the gray bands mark recorded rest.",missingSeries:"No measurements for {{side}}.",noCycle:"This workout has no Training Period.",noIdentity:"This workout has no resolved recurring workout identity.",noReference:"No earlier execution of this workout is available in this cycle.",noSet:"No corresponding set",addedExercise:"Exercise added",removedExercise:"Exercise removed",unmatched:"Exercise identity unavailable \xB7 {{side}}",incomplete:"Some set values are unavailable",unchanged:"Weight and repetitions unchanged",repsUnchanged:"Repetitions unchanged",durationUnchanged:"Set durations unchanged",volumePercent:"Volume {{value}}",configurationChanged:"Set execution or dumbbell count changed",activityUnavailable:"This workout is unavailable.",unsupported:"This workout type cannot be compared.",exerciseConfigurationChanged:"Exercise configuration changed",ambiguousOccurrence:"Exercise occurrence could not be matched \xB7 {{side}}",performedSets:"Sets",noPerformedSets:"No performed sets.",notApplicable:"Not applicable",partialVolume:"{{value}} (partial)",coverageValue:"{{known}} of {{total}}",nonStandardized:"Non-standardized exercise",recordedValues:"Recorded values",unknownWeightBasis:"Weight basis unknown",effectiveValues:"Effective values",correctedValues:"Corrected values",currentWorkout:"Current workout",chipSets_one:"{{value}} set",chipSets_few:"{{value}} sets",chipSets_other:"{{value}} sets",chipReps_one:"{{value}} rep",chipReps_few:"{{value}} reps",chipReps_other:"{{value}} reps",recordedWeightContext:"Recorded weight",totalLoadContext:"Total load",allSetsContext:"All sets",runningChart:"Running response",runningScope:"Chart scope",runningNoIntervals:"No recorded workout intervals.",runningCurrentOnly:"Current interval \xB7 No reliable reference match",runningReferenceOnly:"Reference interval \xB7 No reliable current match",period:{title:"Period Analytics",backOverview:"Back to phase overview",backPeriods:"Back to Periods",days_one:"{{count}} day",days_other:"{{count}} days",executions_one:"{{count}} recorded workout",executions_other:"{{count}} recorded workouts",strength:"Strength",running:"Running",missing:"No recorded data",unresolved:"Unresolved identity",trends:"View trends",open:"View trends for {{name}}",first:"First recorded",latest:"Latest recorded",difference:"Difference",scope:"Scope",metric:"Metric",volumeUnit:"kg \xD7 reps",reps:"Total repetitions",count:"Performed sets",duration:"Workout duration",hr:"Average heart rate",exercise:"Exercise",unknownExercise:"Unidentified exercise",exerciseAbsent:"Exercise absent from this workout.",bodyweight:"Bodyweight",missingLoad:"Load not recorded",missingReps:"Repetitions not recorded",set:"Set {{number}}",repCount_one:"{{count}} repetition",repCount_other:"{{count}} repetitions",setsTitle:"Recorded sets",volumeHelp:"Squares below the axis show incomplete subtotals.",subtotal:"Partial volume: {{value}} ({{known}} of {{total}} eligible sets)",occurrence:"Occurrence {{number}}",ambiguous:"Uncertain match",totalLoad:"{{value}} total external load",perDumbbellLoad:"{{value}} per dumbbell \xB7 {{count}}",unresolvedLoad:"{{value}} \xB7 unresolved load basis",corrected:"Corrected value",originalLoad:"Original FIT load {{value}}",originalReps:"Original FIT reps {{value}}",loadAxis:"Load (kg)",totalLoadLegend:"Validated total external load",unresolvedLoadLegend:"FIT or corrected load, basis unresolved",repsAxis:"Repetitions",durationAxis:"Set duration",missingDuration:"Set duration not recorded",adaptiveLoadHelp:"Labels show repetitions or performed duration. Select a set for exact values and load basis.",adaptiveSetHelp:"Select a set for exact recorded values.",correctedUnresolvedLoad:"{{value}} \xB7 corrected load, basis unresolved",unresolvedBasis:"Unresolved load basis",correctedBasis:"Corrected load, basis unresolved",recordedVolumeHelp:"Training volume calculated from original recorded FIT weights and repetitions, without subsequent equipment interpretation or corrections.",effectiveVolumeHelp:"Training volume based on validated total external load and effective repetitions, including available standardization and corrections.",performance:"Performance metric",physiology:"Physiological metric",phaseUnavailable:"This phase is unavailable.",workoutUnavailable:"This workout is unavailable in the phase.",empty:"No recorded strength or running workouts in this phase.",entire:"Entire phase",weeks6:"6 weeks",weeks4:"4 weeks",window:"Move visible date window",inspect:"Inspect recorded values"}};var ki={eyebrow:"YOUR TRAINING, IN CONTEXT",title:"Your training, over time.",intro:"A clear view of your training over time. Build a history that reflects your life.",new:"New period",current:"Current period",selected:"Period on selected date",asOf:"View date",timeline:"Your timeline",timelineHint:"Every day has its place. Unrecorded time stays visible.",coverage:"Managed from {{date}}",emptyTitle:"Start with a period you know.",emptyIntro:"Choose when your timeline begins. Any time after a bounded period will be marked as unrecorded. Your existing activities stay safely stored.",initialize:"Create your first period",plannedPeriods:"Planned periods",pastPeriods:"Past periods",noCurrent:"No period on this date",outside:"This date is before the managed timeline.",ongoing:"Open-ended",present:"Current",past:"Past",future:"Planned",days_one:"{{count}} day",days_few:"{{count}} days",days_many:"{{count}} days",days_other:"{{count}} days",elapsed:"{{duration}} so far",name:"Name",type:"Category",startDate:"Start date",endDate:"End date (empty only when open-ended)",notes:"Notes (optional)",normal:"Normal training",deload:"Deload",injury:"Injury",break:"Break",unknown:"Unknown",edit:"Edit",boundary:"Adjust boundary",split:"Split period",delete:"Delete period",edge:"Boundary to move",start:"Start",end:"End",date:"New boundary date",splitDate:"First day of the new period",resolution:"What should cover these dates?",previous:"Extend previous period",following:"Extend following period",replaceUnknown:"Replace with Unknown",previewTitle:"Review timeline changes",before:"Before",after:"After",affected:"Affected periods",createHelp:"Known periods are protected. Starting after an open-ended period closes it the day before; uncovered dates become Unrecorded.",boundaryHelp:"Only this period and its direct neighbor change. Moving the first start date explicitly changes timeline coverage.",deleteHelp:"Activities are preserved. Deleting the only period leaves an Unrecorded timeline.",splitHelp:"The new period starts on the selected date and keeps the original end date.",editHelp:"Dates and neighboring periods stay as they are.",legend:"Period types",continuous:"One continuous story",continuousHelp:"Training, rest, and the unknown all belong here.",inspected:"Selected",training:"Training",rest:"Rest",period:"Period",phase:"Phase",phaseType:"Phase Type",phaseTypes:"Phase Types",noPhase:"No phase defined",pauseTraining:"Pause Training",resumeTraining:"Resume Training",startTraining:"Start Training",earlier:"Earlier months",later:"Later months",today:"Today",visibleRange:"Visible date range",months_one:"{{count}} month",months_few:"{{count}} months",months_many:"{{count}} months",months_other:"{{count}} months",details:"Selected record details",parent:"Parent period",history:"History",newPhase:"New phase",editPhase:"Edit phase",deletePhase:"Delete phase",deletePhaseHelp:"Review before deleting this phase. The parent period and activities are preserved.",transitionHelp:"The new regime starts on this date; the previous one ends the day before. Scheduled later periods remain in place.",effectiveDate:"Effective date",firstDayHelp:"This period began today. Explicitly edit its category or choose a later date.",editCategory:"Edit current category",newType:"New phase type",editType:"Edit type",typeFirst:"Create a phase type first. Examples: Training Cycle, Deload, Recovery.",chooseType:"Choose a phase type",archived:"Archived",showArchived:"Show archived types",reactivate:"Reactivate",manageType:"Archive or convert",color:"Color",icon:"Icon",typesHelp:"Reusable labels for your own organization. Colors and icons apply to every phase using the type.",phaseCount_one:"{{count}} phase",phaseCount_few:"{{count}} phases",phaseCount_many:"{{count}} phases",phaseCount_other:"{{count}} phases",deleteType:"Delete unused type",deleteTypeHelp:"Permanently remove this unused type?",archiveType:"Archive Phase Type",archiveHelp:"Keep all historical phases and hide this type when creating new phases. You can reactivate it later.",convertPhases:"Convert Phases",convertHelp:"Choose the replacement type. Every associated phase will be reassigned and this type removed. Dates, names, notes and parent periods stay the same.",destination:"Destination type",color_sage:"Sage",color_blue:"Blue",color_amber:"Amber",color_rose:"Rose",color_violet:"Violet",color_teal:"Teal",icon_cycle:"Cycle","icon_trending-down":"Reduced load",icon_activity:"Activity",icon_recovery:"Recovery",icon_heart:"Health",icon_calendar:"Calendar",icon_target:"Target",icon_pause:"Pause",icon_running:"Running",icon_cycling:"Cycling",approveShortening:"I approve shortening this phase to the day before the pause.",create:"Create",manage:"Manage",workspaceSettings:"Timeline management",addPhase:"Add Phase",moreActions:"More actions for this record",classify:"Classify period",historyHint:"Find an older period or phase",periodName:"Period name (optional)",phaseName:"Phase name (optional)",editPeriod:"Edit period",periodEditHelp:"Edit the period in one place. Changing dates also moves the shared boundaries with neighboring periods. Review all changes before saving. The final period can remain open-ended.",createPhaseAt:"Create a Phase in {{period}}",selectParentHelp:"Select a period on the timeline first, then choose Add Phase.",allowedRange:"Within this period",noPhaseRoom:"This period is already covered by phases. Edit an existing phase to make room first.",context:"In context",backToEdit:"Back to editing",visibleOverview:"Visible Period Overview",record:"Record",categoryType:"Category / Type",dates:"Dates",actions:"Actions",emptyWindow:"No records in this window. Use the timeline arrows or Today to navigate.",inspectNotes:"Notes",notesFor:"Notes for {{name}}",editRecord:"Edit {{name}}",moreActionsFor:"More actions for {{name}}",noTypeDefinition:"No type definition in this state.",examplePhase:"Representative phase",sharedTypeEffect_one:"Shared definition for {{count}} phase.",sharedTypeEffect_few:"Shared definition for {{count}} phases.",sharedTypeEffect_many:"Shared definition for {{count}} phases.",sharedTypeEffect_other:"Shared definition for {{count}} phases.",inspectAffected_one:"Inspect {{count}} affected phase",inspectAffected_few:"Inspect {{count}} affected phases",inspectAffected_many:"Inspect {{count}} affected phases",inspectAffected_other:"Inspect {{count}} affected phases"};var zi={brand:"Hybrid Training",version:"Verze {{version}}",testBuild:"Testovac\xED sestaven\xED",developmentBuild:"V\xFDvojov\xE9 sestaven\xED",pullRequest:"PR #{{number}}",language:"Jazyk",navigation:"Hlavn\xED navigace",periods:"Obdob\xED",cancel:"Zru\u0161it",save:"Ulo\u017Eit zm\u011Bny",confirm:"Potvrdit zm\u011Bny",preview:"N\xE1hled zm\u011Bn",loading:"Na\u010D\xEDt\xE1n\xED \u010Dasov\xE9 osy\u2026",retry:"Znovu na\u010D\xEDst \u010Dasovou osu",logout:"Odhl\xE1sit se",password:"Heslo aplikace",login:"P\u0159ihl\xE1sit se",setup:"Nastavit heslo",authIntro:"Tvoje tr\xE9ninkov\xE1 historie z\u016Fst\xE1v\xE1 na NAS.",passwordHint:"Pro nov\xE9 heslo pou\u017Eij alespo\u0148 10 znak\u016F.",continue:"Pokra\u010Dovat",saved:"\u010Casov\xE1 osa je ulo\u017Een\xE1.",calendar:"Vybrat datum",previousMonth:"P\u0159edchoz\xED m\u011Bs\xEDc",nextMonth:"N\xE1sleduj\xEDc\xED m\u011Bs\xEDc",close:"Zav\u0159\xEDt",dateHint:"RRRR-MM-DD",languageName:"\u010Ce\u0161tina",reloaded:"\u010Casov\xE1 osa je znovu na\u010Dten\xE1. P\u0159ed ulo\u017Een\xEDm zkontroluj zm\u011Bny.",appearance:"Vzhled",appearanceLight:"Sv\u011Btl\xFD",appearanceDark:"Tmav\xFD",appearanceSystem:"Podle syst\xE9mu"};var Ci={title:"Tr\xE9ninky",eyebrow:"DOKON\u010CEN\xC9 TR\xC9NINKY",intro:"Proch\xE1zejte dokon\u010Den\xE9 tr\xE9ninkov\xE9 aktivity.",import:"Importovat",importing:"Importuji a ukl\xE1d\xE1m p\u016Fvodn\xED soubory\u2026",week:"T\xFDden {{number}} \xB7 {{year}}",previous:"P\u0159edchoz\xED t\xFDden",next:"N\xE1sleduj\xEDc\xED t\xFDden",current:"Tento t\xFDden",chooseWeek:"Vyberte libovoln\xFD den v t\xFDdnu",search:"Hledat v historii tr\xE9nink\u016F",sportLabel:"Sport",allSports:"V\u0161echny sporty",noImports:"\u017D\xE1dn\xE9 importovan\xE9 aktivity",noMatches:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED aktivity.",undated:"Aktivity bez zaznamenan\xE9ho data",unavailable:"Nezaznamen\xE1no",unnamed:"Aktivita bez n\xE1zvu",date:"Datum",start:"Za\u010D\xE1tek (Europe/Prague)",subSport:"Dopl\u0148kov\xFD sport",duration:"Aktivn\xED doba",elapsed:"Celkov\xE1 doba",identity:"Identita tr\xE9ninku",resolved:"Shodn\xFD odkaz na FIT soubor tr\xE9ninku",unresolved:"Nevy\u0159e\u0161eno",source:"P\u016Fvodn\xED zdrojov\xE9 soubory",processing:"Stav dat",partial:"Spole\u010Dn\xE1 metadata; podrobnosti sportu budou dopln\u011Bny",recorded:"Zaznamenan\xE1 aktivita",parser:"Verze parseru",checksum:"SHA-256",success:"Importov\xE1no",duplicate:"Duplicitn\xED aktivita \u2014 zdroj uchov\xE1n",partialImport:"Spole\u010Dn\xE1 metadata importov\xE1na; podrobnosti sportu budou dopln\u011Bny",importError:"Import se nezda\u0159il. Nahran\xFD zdroj z\u016Fst\xE1v\xE1 archivov\xE1n.",failedSources:"Zkontrolovat ne\xFAsp\u011B\u0161n\xE9 importy v Administraci",archivedError:"Zpracov\xE1n\xED se nezda\u0159ilo; p\u016Fvodn\xED soubor uchov\xE1n",loading:"Na\u010D\xEDt\xE1m historii tr\xE9nink\u016F\u2026",loadError:"Historii tr\xE9nink\u016F se nepoda\u0159ilo na\u010D\xEDst.",retry:"Znovu na\u010D\xEDst historii",sport:{generic:"Obecn\xE9",running:"B\u011Bh",strength:"S\xEDla",cycling:"Cyklistika",swimming:"Plav\xE1n\xED",training:"Tr\xE9nink",activity:"Jin\xE1 aktivita",unknown:"Neidentifikovan\xFD sport",hiit:"HIIT",mobility:"Mobilita",walking:"Ch\u016Fze",hiking:"Turistika",yoga:"J\xF3ga"},deleteActivity:"Smazat aktivitu",deleteConfirm:"Smazat \u201E{{name}}\u201C z historie tr\xE9nink\u016F?",deletePreserves:"P\u016Fvodn\xED soubory FIT/ZIP, z\xE1znamy o importu a sd\xEDlen\xE9 identity tr\xE9nink\u016F z\u016Fstanou zachov\xE1ny. Stejn\xFD soubor m\u016F\u017Eete znovu importovat.",deleted:"Aktivita smaz\xE1na. P\u016Fvodn\xED soubory zachov\xE1ny.",deleteMissing:"Tato aktivita ji\u017E neexistuje. Zav\u0159ete dialog a znovu na\u010Dt\u011Bte historii.",deleteError:"Aktivitu se nepoda\u0159ilo smazat. Zkuste to znovu.",importBusy:"Importuji\u2026",back:"Zp\u011Bt na Tr\xE9ninky",completed:"DOKON\u010CEN\xDD SILOV\xDD TR\xC9NINK",actions:"Akce aktivity",calories:"Kalorie",averageHR:"Pr\u016Fm\u011Brn\xFD tep",maximumHR:"Nejvy\u0161\u0161\xED zaznamenan\xFD tep",exercises:"Cviky",viewResponse:"Zobrazit odezvu",unidentified:"Neidentifikovan\xFD cvik",reps:"opak.",seconds:"s",missingWeight:"Hmotnost nezaznamen\xE1na",sets_one:"{{count}} s\xE9rie",sets_few:"{{count}} s\xE9rie",sets_other:"{{count}} s\xE9ri\xED",noSets:"Zaznamenan\xE9 s\xE9rie nejsou k dispozici.",response:"FYZIOLOGICK\xC1 ODEZVA",chartMode:"M\u011B\u0159en\xED",heartRate:"Tepov\xE1 frekvence",respiration:"Dechov\xE1 frekvence",blockDuration:"Blok v\u010Detn\u011B z\xE1v\u011Bre\u010Dn\xE9 pauzy",averageRespiration:"Pr\u016Fm\u011Brn\xE1 dechov\xE1 frekvence",breaths:"dech\u016F/min",insufficient:"Nedostatek dat",noTiming:"\u010Casy skute\u010Dn\xFDch s\xE9ri\xED nejsou dostupn\xE9. Nelze ur\u010Dit interval odezvy.",noPhysiology:"V intervalu cviku nejsou zaznamenan\xE1 m\u011B\u0159en\xED.",activeSets:"Zaznamenan\xE9 aktivn\xED s\xE9rie",coverage:"Pokryt\xED propojen\xFDmi vzorky: {{percent}} %.",method:"Jak se hodnoty po\u010D\xEDtaj\xED",physiologyMethod:"Interval zahrnuje bezprost\u0159edn\u011B n\xE1sleduj\xEDc\xED zaznamenanou pauzu, nejv\xFD\u0161e do za\u010D\xE1tku dal\u0161\xEDho cviku. \u010Casov\u011B v\xE1\u017Een\xFD lichob\u011B\u017En\xEDkov\xFD pr\u016Fm\u011Br mezi vzorky vzd\xE1len\xFDmi nejv\xFD\u0161e 20 s vy\u017Eaduje pokryt\xED alespo\u0148 50 % intervalu. Bez extrapolace; del\u0161\xED mezery z\u016Fst\xE1vaj\xED pr\xE1zdn\xE9. Rozporn\xE9 duplicity se vynechaj\xED. Maximum je nejvy\u0161\u0161\xED nam\u011B\u0159en\xFD vzorek. Pr\xE1zdn\xE9 \xFAseky nejsou klasifikov\xE1ny.",chartDescription:"Vodorovn\xE1 osa zobrazuje relativn\xED orienta\u010Dn\xED \u010Dasy. Navazuj\xEDc\xED nebo t\u011Bsn\u011B soused\xEDc\xED s\xE9rie a pauzy sd\xEDlej\xED jeden popisek p\u0159echodu; del\u0161\xED mezery maj\xED odd\u011Blen\xE9 zna\u010Dky. Intervaly rozli\u0161uje podbarven\xED a legenda. P\u0159esn\xE9 hranice FIT a pozice vzork\u016F z\u016Fst\xE1vaj\xED zachovan\xE9. Absolutn\xED \u010Dasy jsou v popisech a u vzork\u016F. Mezery nad 20 sekund nejsou propojeny.",derived:"V\xFDpo\u010Dty ze zaznamenan\xFDch s\xE9ri\xED",loadVolume:"Zaznamenan\xE1 FIT ton\xE1\u017E",activeDuration:"Doba aktivn\xEDch s\xE9ri\xED",recordedRest:"Zaznamenan\xE9 pauzy",counts:"{{blocks}} blok\u016F cvik\u016F \xB7 {{sets}} skute\u010Dn\xFDch s\xE9ri\xED \xB7 {{rests}} zaznamenan\xFDch pauz",volumeMethod:"Zaznamenan\xE1 hmotnost \xD7 skute\u010Dn\xE1 opakov\xE1n\xED, zp\u016Fsobil\xFDch {{eligible}} z {{total}} s\xE9ri\xED. Chyb\u011Bj\xEDc\xED hmotnosti se vynechaj\xED, zaznamenan\xE1 nula z\u016Fst\xE1v\xE1. Bez t\u011Blesn\xE9 hmotnosti a n\xE1soben\xED \u010Dinek. V\xFDdr\u017Ee se nezapo\u010D\xEDt\xE1vaj\xED.",durationMethod:"D\xE9lka dostupn\xE1 pro {{active}}/{{total}} aktivn\xEDch s\xE9ri\xED a {{rests}}/{{restTotal}} pauz. Sou\u010Dty zaznamenan\xFDch d\xE9lek se mohou p\u0159ekr\xFDvat a nemus\xED odpov\xEDdat \u010Dasu \u010Dasova\u010De ani uplynul\xE9mu \u010Dasu.",recordInfo:"Informace o z\xE1znamu",activityId:"ID aktivity",setLabel:"S\xE9rie {{number}}",finalRest:"Z\xE1v\u011Bre\u010Dn\xE1 zaznamenan\xE1 pauza",chartScroll:"P\u0159echody s\xE9ri\xED a pauz \xB7 graf lze posunout do stran",chartTimeline:"\u010Casov\xE1 osa cviku se v\u0161emi hranicemi s\xE9ri\xED a pauz",history:{groupBy:"Seskupit podle",sortActivities:"\u0158adit aktivity",filters:"Filtry",rangeLabel:"Obdob\xED",any:"V\u0161e",to:"Do",unavailableFilter:"Nedostupn\xE1 volba",removeFilter:"Odebrat {{value}}",reset:"Vymazat filtry a hled\xE1n\xED",invalidDates:"Datum konce mus\xED b\xFDt stejn\xE9 nebo pozd\u011Bj\u0161\xED ne\u017E datum za\u010D\xE1tku.",activityName:"Aktivita",duration:"D\xE9lka",load30:"Na\u010D\xEDst dal\u0161\xEDch 30",more:"Na\u010D\xEDst dal\u0161\xED",lastPerformed:"Naposledy {{date}}",activities_one:"{{count}} aktivita",activities_few:"{{count}} aktivity",activities_other:"{{count}} aktivit",weekLabel:"{{number}}. t\xFDden \xB7 {{range}}",from:"Od",group:{none:"Bez seskupen\xED",week:"T\xFDden",month:"M\u011Bs\xEDc",workout:"Tr\xE9nink Garmin",sport:"Typ aktivity",cycle:"Tr\xE9ninkov\xFD cyklus",phase:"Tr\xE9ninkov\xE1 f\xE1ze"},range:{"30d":"Posledn\xEDch 30 dn\xED","3m":"Posledn\xED 3 m\u011Bs\xEDce","6m":"Posledn\xEDch 6 m\u011Bs\xEDc\u016F","12m":"Posledn\xEDch 12 m\u011Bs\xEDc\u016F",all:"Cel\xE1 historie",custom:"Vlastn\xED obdob\xED"},fallback:{week:"Datum nen\xED k dispozici",month:"Datum nen\xED k dispozici",workout:"Nezn\xE1m\xFD tr\xE9nink",sport:"Neur\u010Den\xFD sport",cycle:"Bez cyklu",phase:"Nezn\xE1m\xE1 f\xE1ze"},searchPlaceholder:"N\xE1zev aktivity nebo sport",sortGroups:"\u0158adit skupiny",tableLabel:"Dokon\u010Den\xE9 aktivity",activeFilters:"Filtry ({{count}} aktivn\xED)",firstRecorded:"Poprv\xE9 {{date}}",shortHR:"Pr\u016Fm. tep",lastRecorded:"Naposledy zaznamen\xE1no {{date}}",workoutNumber:"Tr\xE9nink {{number}}",order:{date:{asc:"Od nejstar\u0161\xEDch",desc:"Od nejnov\u011Bj\u0161\xEDch"},name:{asc:"N\xE1zev A\u2013Z",desc:"N\xE1zev Z\u2013A"},sport:{asc:"Sport A\u2013Z",desc:"Sport Z\u2013A"},duration:{asc:"Od nejkrat\u0161\xEDch",desc:"Od nejdel\u0161\xEDch"},calories:{asc:"Od nejm\xE9n\u011B kalori\xED",desc:"Od nejv\xEDce kalori\xED"},hr:{asc:"Od nejni\u017E\u0161\xEDho pr\u016Fm\u011Brn\xE9ho tepu",desc:"Od nejvy\u0161\u0161\xEDho pr\u016Fm\u011Brn\xE9ho tepu"},recent:{asc:"Nejd\u0159\xEDve nejstar\u0161\xED absolvov\xE1n\xED",desc:"Naposledy absolvovan\xE9"},count:{asc:"Nejm\xE9n\u011B aktivit",desc:"Nejv\xEDce aktivit"}}},runCompleted:"DOKON\u010CEN\xDD B\u011AH",entireWorkout:"Cel\xFD tr\xE9nink",chartAverageHR:"Pr\u016Fm\u011Brn\xFD tep z grafu",chartMaximumHR:"Nejvy\u0161\u0161\xED tep z grafu",chartAverageRespiration:"Pr\u016Fm\u011Brn\xE1 dechov\xE1 frekvence z grafu",noSessionTiming:"Zaznamenan\xFD \u010Das tr\xE9ninku nen\xED k dispozici.",sessionChartDescription:"Uplynul\xFD \u010Das od zaznamenan\xE9ho za\u010D\xE1tku tr\xE9ninku. Podbarven\xED ozna\u010Duje zaznamenan\xE9 s\xE9rie a odpo\u010Dinky. \xDAseky bez podbarven\xED nejsou klasifikov\xE1ny.",sessionPhysiologyMethod:"\u010Casov\xFD \xFAsek vych\xE1z\xED ze zaznamenan\xE9 celkov\xE9 doby. Pr\u016Fm\u011Bry pou\u017E\xEDvaj\xED lichob\u011B\u017En\xEDkov\xE9 v\xE1\u017Een\xED mezi platn\xFDmi vzorky nejv\xFD\u0161e 20 s od sebe a vy\u017Eaduj\xED pokryt\xED alespo\u0148 50 % celkov\xE9 doby. Chyb\u011Bj\xEDc\xED hodnoty a pauzy \u010Dasova\u010De p\u0159eru\u0161uj\xED \u010D\xE1ru.",runInterval:"Interval {{number}}",runLap:"Kolo {{number}}",runLapCount_one:"{{count}} kolo",runLapCount_few:"{{count}} kola",runLapCount_other:"{{count}} kol",runExecution:"Absolvovan\xE9 intervaly a kola",runRecordedLaps:"Zaznamenan\xE1 kola",runUnassigned:"Kola bez potvrzen\xE9ho intervalu",runNoExecution:"Nejsou k dispozici \u017E\xE1dn\xE9 zaznamenan\xE9 intervaly ani kola.",runResponse:"Pr\u016Fb\u011Bh b\u011Bhu",runSummaries:"Souhrnn\xE9 zaznamenan\xE9 metriky",runLapEstimate:"Celkov\xE9 hodnoty intervalu vych\xE1zej\xED z p\u0159i\u0159azen\xFDch kol. Pr\u016Fm\u011Brn\xE1 TF je v\xE1\u017Een\xE1 podle aktivn\xEDho \u010Dasu kol.",runDistance:"Vzd\xE1lenost",runAveragePace:"Pr\u016Fm\u011Brn\xE9 tempo",runPace:"Tempo",runPaceUnit:"min/km",runCadence:"Kadence",runCadenceUnit:"krok\u016F/min",runMaximumCadence:"Maxim\xE1ln\xED kadence",runPower:"B\u011B\u017Eeck\xFD v\xFDkon",runStepLength:"D\xE9lka kroku",runOscillation:"Vertik\xE1ln\xED oscilace",runRatio:"Vertik\xE1ln\xED pom\u011Br",runContact:"Doba kontaktu se zem\xED",runAltitude:"Nadmo\u0159sk\xE1 v\xFD\u0161ka",runMoreMetrics:"Dal\u0161\xED metriky",runAverageSpeed:"Pr\u016Fm\u011Brn\xE1 rychlost",runMaximumSpeed:"Maxim\xE1ln\xED rychlost",runAveragePower:"Pr\u016Fm\u011Brn\xFD v\xFDkon",runMaximumPower:"Maxim\xE1ln\xED v\xFDkon",runAscent:"Celkov\xE9 stoup\xE1n\xED",runDescent:"Celkov\xE9 kles\xE1n\xED",runTrainingEffect:"Aerobn\xED tr\xE9ninkov\xFD efekt",runAnaerobicEffect:"Anaerobn\xED tr\xE9ninkov\xFD efekt",runLoad:"Zaznamenan\xE1 tr\xE9ninkov\xE1 z\xE1t\u011B\u017E",runTemperature:"Pr\u016Fm\u011Brn\xE1 teplota",runLapTrigger:"Spou\u0161t\u011B\u010D kola",runNoTiming:"Spolehliv\xE9 \u010Dasov\xE9 hranice nejsou k dispozici.",runNoSamples:"Ve vybran\xE9m \u010Dasov\xE9m \xFAseku tato metrika nem\xE1 zaznamenan\xE9 hodnoty.",runSample:"Prohl\xE9dnout z\xE1znam m\u011B\u0159en\xED",runChartHelp:"\u010Cas od za\u010D\xE1tku v\xFDb\u011Bru. Hodnoty zobraz\xEDte najet\xEDm, klepnut\xEDm nebo posuvn\xEDkem. Pauzy a mezery del\u0161\xED ne\u017E 5 s p\u0159eru\u0161uj\xED \u010D\xE1ru.",runKinds:{warmup:"Rozklus",cooldown:"V\xFDklus",rest:"Odpo\u010Dinek",recovery:"Regenerace"},runSubSports:{generic:"Obecn\xFD",treadmill:"B\u011B\u017Eeck\xFD p\xE1s",trail:"Ter\xE9n",track:"Dr\xE1ha",street:"Silnice",indoorRunning:"B\u011Bh uvnit\u0159",virtualActivity:"Virtu\xE1ln\xED aktivita"},runTriggers:{manual:"Ru\u010Dn\u011B",time:"\u010Cas",distance:"Vzd\xE1lenost",sessionEnd:"Konec aktivity",positionStart:"M\xEDsto startu",positionLap:"M\xEDsto kola",positionWaypoint:"Bod trasy",positionMarked:"Ozna\u010Den\xE9 m\xEDsto",fitnessEquipment:"Tr\xE9ninkov\xE9 za\u0159\xEDzen\xED"},exerciseAttributes:{executionVariantId:{name:"Varianta proveden\xED",description:"Poloha t\u011Bla nebo varianta proveden\xED cviku."},equipment:{name:"Vybaven\xED",description:"Typ vybaven\xED pou\u017Eit\xE9ho p\u0159i prov\xE1d\u011Bn\xED cviku."},subtype:{name:"Podtyp vybaven\xED",description:"P\u0159esn\u011Bj\u0161\xED ozna\u010Den\xED zvolen\xE9ho vybaven\xED."},variant:{name:"Lateralita",description:"Zp\u016Fsob zapojen\xED jedn\xE9 nebo obou kon\u010Detin p\u0159i cvi\u010Den\xED."},gripOrientationId:{name:"Orientace \xFAchopu",description:"Poloha rukou p\u0159i uchopen\xED vybaven\xED."},gripWidthId:{name:"\u0160\xED\u0159ka \xFAchopu",description:"Vzd\xE1lenost mezi rukama."},setup:{name:"Nastaven\xED",description:"Individu\xE1ln\xED nastaven\xED vybaven\xED nebo pozn\xE1mky k p\u0159\xEDprav\u011B cviku."}},exerciseEditor:{noMatches:"\u017D\xE1dn\xE9 v\xFDsledky",searchFamily:"Vyhledat rodinu cvik\u016F",title:"Standardizovat cvik",garminName:"P\u016Fvodn\xED cvik Garmin",status:"Interpretace",statuses:{unresolved:"Neur\u010Deno",inherited:"P\u0159evzato z d\u0159\xEDv\u011Bj\u0161\xEDho tr\xE9ninku",confirmed:"Potvrzeno"},family:"Rodina cvik\u016F",variant:"V\xFDchoz\xED zapojen\xED kon\u010Detin",equipment:"Vybaven\xED",equipmentTypes:{unknown:"Jin\xE9 / Nezn\xE1m\xE9",machine:"Stroj",barbell:"Velk\xE1 \u010Dinka",dumbbell:"Jednoru\u010Dn\xED \u010Dinka",cable:"Kladka",kettlebell:"Kettlebell",bodyweight:"Vlastn\xED v\xE1ha",band:"Odporov\xE1 guma",additionalWeight:"P\u0159\xEDdavn\xE9 z\xE1va\u017E\xED"},subtype:"Podtyp stroje",subtypes:{selectorized:"Z\xE1va\u017E\xED s voli\u010Dem",plateLoaded:"Nakl\xE1dac\xED kotou\u010De",smith:"Smith\u016Fv stroj",unknown:"Jin\xFD / Nezn\xE1m\xFD"},unspecified:"Neur\u010Deno",setup:"Nastaven\xED vybaven\xED (nepovinn\xE9)",save:"Ulo\u017Eit interpretaci",cancel:"Zru\u0161it",exerciseChanged:"Cvik byl mezit\xEDm upraven. Otev\u0159ete tr\xE9nink znovu a opakujte akci.",network:"P\u0159ipojen\xED se nezda\u0159ilo. Zkuste to znovu.",error:"Cvik se nepoda\u0159ilo na\u010D\xEDst nebo ulo\u017Eit. Zkuste to znovu.",dumbbellCount:"Obvykl\xFD po\u010Det jednoru\u010Dek",confirmCount:"Potvr\u010Fte po\u010Det pou\u017Eit\xFDch jednoru\u010Dek.",chooseFamily:"Vyberte rodinu cvik\u016F",executionVariantId:"Varianta proveden\xED",gripOrientationId:"Orientace \xFAchopu",gripWidthId:"\u0160\xED\u0159ka \xFAchopu",openCatalog:"Otev\u0159\xEDt Katalog cvik\u016F na nov\xE9 kart\u011B",refreshDictionaries:"Obnovit \u010D\xEDseln\xEDky",archived:"Archivov\xE1no",unavailable:"Nedostupn\xE9",resolveUnavailable:"P\u0159ed ulo\u017Een\xEDm nahra\u010Fte nedostupn\xE9 volby nebo nechte voliteln\xE1 pole bez v\xFDb\u011Bru.",dictionaryArchived:"Vybran\xE1 hodnota byla archivov\xE1na. Obnovte \u010D\xEDseln\xEDky a vyberte aktivn\xED hodnotu."},setDetail:{recorded:"Zaznamenan\xE9 s\xE9rie",expand:"Zobrazit s\xE9rie",collapse:"Skr\xFDt s\xE9rie",edit:"Upravit interpretaci s\xE9ri\xED",cancel:"Zru\u0161it",save:"Ulo\u017Eit interpretaci s\xE9ri\xED",source:"Zdroj FIT",variant:"Interpretace proveden\xED",weight:"V\xE1ha (kg)",repetitions:"Opakov\xE1n\xED",corrected:"Opraveno",dumbbell:"V\xE1ha plat\xED pro jednu jednoru\u010Dku bez ohledu na to, zda p\u0159i cviku pou\u017Eijete jednu nebo dv\u011B.",variants:{unspecified:"Neur\u010Deno",bilateral:"Oboustrann\u011B",oneLimb:"Jednostrann\u011B \xB7 jedna kon\u010Detina v t\xE9to s\xE9rii",bothLimbs:"Jednostrann\u011B \xB7 ob\u011B kon\u010Detiny postupn\u011B"},useDefault:"Podle nastaven\xED cviku",dumbbellDefault:"Po\u010Det jednoru\u010Dek pro cvik",dumbbellOverride:"Po\u010Det jednoru\u010Dek pro s\xE9rii",unknownCount:"Neur\u010Deno",oneDumbbell:"Jedna jednoru\u010Dka",twoDumbbells:"Dv\u011B jednoru\u010Dky",dumbbells_one:"{{count}} jednoru\u010Dka",dumbbells_other:"{{count}} jednoru\u010Dek",dumbbells_few:"{{count}} jednoru\u010Dky",restore:"Obnovit p\u016Fvodn\xED s\xE9rii",invalid:"Zadejte v\xE1hu od 0 do 2 000 kg a cel\xFD po\u010Det opakov\xE1n\xED od 0 do 10 000. \u010Casovan\xE9 s\xE9rie pou\u017E\xEDvaj\xED zaznamenanou dobu.",conflict:"Cvik se od otev\u0159en\xED editoru zm\u011Bnil. P\u0159ed ulo\u017Een\xEDm editor zav\u0159ete a obnovte tr\xE9nink.",error:"Interpretaci s\xE9ri\xED se nepoda\u0159ilo ulo\u017Eit. Zkuste to znovu.",status:{inherited:"P\u0159evzato",confirmed:"Potvrzeno"},bulk:"Pou\u017E\xEDt pro v\u0161echny s\xE9rie",applyAll:"Pou\u017E\xEDt pro v\u0161echny s\xE9rie",unchanged:"Ponechat beze zm\u011Bny",unchangedWeight:"V\xE1ha \u2014 beze zm\u011Bny",duration:"Zaznamenan\xE1 doba",uncertainMeasurement:"Z\xE1znam neur\u010Duje typ m\u011B\u0159en\xED.",move:"P\u0159esunout s\xE9rii",remove:"Vy\u0159adit s\xE9rii",restoreSet:"Obnovit s\xE9rii",showRemoved:"Zobrazit vy\u0159azen\xE9 s\xE9rie",excluded:"Vy\u0159azen\xE9 s\xE9rie se nezapo\u010D\xEDt\xE1vaj\xED do statistik.",moveFrom:"Aktu\xE1ln\xED cvik",inWorkout:"Cviky v tomto tr\xE9ninku",otherExercises:"Dal\u0161\xED cviky",keepExercise:"Ponechat aktu\xE1ln\xED cvik",chooseExercise:"P\u0159ed ulo\u017Een\xEDm vyberte c\xEDlov\xFD cvik.",resetPending:"Ulo\u017Een\xEDm se obnov\xED p\u016Fvodn\xED cvik, zaznamenan\xE9 hodnoty a aktivn\xED stav.",removedSet:"Vy\u0159azen\xE1 s\xE9rie",cancelMove:"Zru\u0161it p\u0159esun",occurrence:"V\xFDskyt {{number}}",emptyExercise:"Bez aktivn\xEDch s\xE9ri\xED"},runWorking:"Pracovn\xED intervaly",runWhole:"Cel\xFD tr\xE9nink",runWorkingCount:"Absolvovan\xE9 aktivn\xED intervaly: {{count}}",runWorkingContext:"Bez rozcvi\u010Den\xED, regenerace, odpo\u010Dinku a zklidn\u011Bn\xED.",runWorkingUnavailable:"Pracovn\xED intervaly nejsou k dispozici",runWorkingElapsed:"Sou\u010Det uplynul\xFDch \u010Das\u016F interval\u016F",runGradePace:"Tempo upraven\xE9 podle sklonu",runNormalizedPower:"Normalizovan\xFD v\xFDkon",runNativeAverageSpeed:"Zaznamenan\xE1 pr\u016Fm\u011Brn\xE1 rychlost",runMaxTemperature:"Maxim\xE1ln\xED teplota",runMinTemperature:"Minim\xE1ln\xED teplota",runMaxAltitude:"Maxim\xE1ln\xED nadmo\u0159sk\xE1 v\xFD\u0161ka",runMinAltitude:"Minim\xE1ln\xED nadmo\u0159sk\xE1 v\xFD\u0161ka",runDerivedCoverage:"Vypo\u010Dteno \xB7 pokryt\xED {{percent}} %",runMovement:"Pohyb",runMovementConflict:"Zaznamenan\xE9 sou\u010Dty pohybu nesouhlas\xED.",runMovementUnavailable:"Rozlo\u017Een\xED pohybu nen\xED k dispozici.",runScopeSummary:"Rozsah souhrnu v\xFDkonu",runMovementKinds:{running:"B\u011Bh",walking:"Ch\u016Fze",standing:"St\xE1n\xED",unknown:"Neur\u010Deno",paused:"Pozastaveno"},runMovementTimer:"Celkov\xFD aktivn\xED \u010Das: {{duration}}",runRespirationLowCoverage:"Dechov\xE1 frekvence p\u0159i pr\xE1ci nen\xED k dispozici (pokryt\xED {{percent}} %).",runRespirationUnavailable:"Dechov\xE1 frekvence p\u0159i pr\xE1ci nen\xED k dispozici.",runRecordedMetric:"Zaznamen\xE1no",runScope:"Rozsah tr\xE9ninku",runMetricGroups:{movement:"Pohyb",performance:"V\xFDkon",physiology:"Fyziologie",dynamics:"Dynamika b\u011Bhu",terrain:"Ter\xE9n a prost\u0159ed\xED",training:"Tr\xE9ninkov\xFD kontext",recorded:"Zaznamenan\xE9 informace"},runCurrentOnly:"Pouze aktu\xE1ln\xED",runReferenceOnly:"Pouze referen\u010Dn\xED",runLapWeighted:"V\xE1\u017Eeno aktivn\xEDm \u010Dasem kol",runScopeAggregates:"Souhrnn\xE9 rozsahy",runScopeMembership:{included:"Zahrnuto",excluded:"Nezahrnuto",current:"Zahrnuto pro aktu\xE1ln\xED tr\xE9nink",reference:"Zahrnuto pro referen\u010Dn\xED tr\xE9nink"},runWorkoutMetrics:"Metriky tr\xE9ninku",runWorkoutMetricsComparison:"Porovn\xE1n\xED metrik",runWorkoutIntervals:"Tr\xE9ninkov\xE9 intervaly",runEntireInterval:"Cel\xFD interval",runLapParent:"Nad\u0159azen\xFD interval vybran\xE9ho kola",runRecordedLapIdentity:"Zaznamenan\xE9 kolo",effectiveVolume:"Efektivn\xED tr\xE9ninkov\xFD objem"};var Si={title:"Administrace",files:"Importovan\xE9 soubory",search:"Hledat",sort:"\u0158azen\xED",byName:"N\xE1zev",selectVisible:"Vybrat tuto stranu",selectRow:"Vybrat {{name}}",reprocessAll:"Znovu zpracovat cel\xFD archiv",reprocessSelected:"Zpracovat znovu vybran\xE9 ({{count}})",batchProgress:"Zpracov\xE1no {{done}} z {{total}} \xB7 chyby {{failed}}",upgradeProgress:"Aktualizace parseru {{done}} z {{total}} \xB7 chyby {{failed}}",imported:"Importov\xE1no",size:"Velikost souboru",bytes:"{{size}} B",activity:"Aktivita",processing:"Stav zpracov\xE1n\xED",parser:"Verze parseru",error:"Selhalo",date:"Datum tr\xE9ninku",unavailable:"\u2014",archived:"Archivov\xE1no",processed:"Zpracov\xE1no",partial:"\u010C\xE1ste\u010Dn\u011B zpracov\xE1no",outdated:"\u010Cek\xE1 na aktualizaci parseru",count_one:"{{count}} v\xFDsledek",count_few:"{{count}} v\xFDsledky",count_other:"{{count}} v\xFDsledk\u016F",empty:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED z\xE1znamy.",loading:"Na\u010D\xEDt\xE1n\xED z\xE1znam\u016F\u2026",loadError:"Z\xE1znamy se nepoda\u0159ilo na\u010D\xEDst. Obnovte str\xE1nku a zkuste to znovu.",deleteError:"Smaz\xE1n\xED se nepoda\u0159ilo dokon\u010Dit. Zkontrolujte soubor a zkuste to znovu.",errors:{decode:"Soubor FIT se nepoda\u0159ilo dek\xF3dovat.",sourceMissing:"Archivovan\xE1 data FIT nejsou dostupn\xE1.",identityConflict:"Z\xE1znam FIT odpov\xEDd\xE1 jin\xE9 propojen\xE9 aktivit\u011B.",invalidRequest:"V\xFDsledek zpracov\xE1n\xED se nepoda\u0159ilo ulo\u017Eit.",queueError:"Aktualizace parseru se nepoda\u0159ilo ov\u011B\u0159it.",other:"Zpracov\xE1n\xED selhalo. Zkuste to znovu.",zipUnsupported:"ZIP se nepoda\u0159ilo rozbalit. Pou\u017Eijte neza\u0161ifrovan\xFD ZIP s jedn\xEDm souborem FIT."},errorLabel:"Chyba zpracov\xE1n\xED",workoutNewest:"Datum tr\xE9ninku \xB7 nejnov\u011Bj\u0161\xED prvn\xED",workoutOldest:"Datum tr\xE9ninku \xB7 nejstar\u0161\xED prvn\xED",importNewest:"Datum importu \xB7 nejnov\u011Bj\u0161\xED prvn\xED",importOldest:"Datum importu \xB7 nejstar\u0161\xED prvn\xED",reprocessHelp:"Aktualizuje existuj\xEDc\xED aktivity z archivovan\xFDch soubor\u016F a vytvo\u0159\xED chyb\u011Bj\xEDc\xED aktivity.",batchDone:"Zpracov\xE1no {{done}} z {{total}} \xB7 chyby {{failed}}",unlinked:"Bez dokon\u010Den\xE9 aktivity",unlinkedError:"Bez aktivity \xB7 zpracov\xE1n\xED selhalo",technical:"Technick\xE9 \xFAdaje",checksum:"SHA-256",missing:"Ulo\u017Een\xFD soubor nen\xED dostupn\xFD",deleteFile:"Smazat soubor",deleteNamed:"Smazat soubor {{name}}",confirmFile:"Trvale smazat soubor \u201E{{name}}\u201C z archivu?",deleteActivity:"Dokon\u010Den\xE1 aktivita \u201E{{activity}}\u201C bude tak\xE9 smaz\xE1na.",keepActivity:"Dokon\u010Den\xE1 aktivita \u201E{{activity}}\u201C z\u016Fstane propojena se souborem \u201E{{source}}\u201C.",noActivity:"Tento soubor nem\xE1 dokon\u010Denou aktivitu.",irreversible:"Soubor lze obnovit op\u011Btovn\xFDm nahr\xE1n\xEDm nebo ze z\xE1lohy.",deleted:"P\u016Fvodn\xED soubor byl smaz\xE1n.",cleanupPending:"Z\xE1znam v archivu byl smaz\xE1n. Server zkus\xED soubor odstranit z disku po restartu.",sourceChanged:"Propojen\xED soubor\u016F se zm\u011Bnilo. Zav\u0159ete dialog a zkontrolujte smaz\xE1n\xED znovu.",garmin:{title:"Garmin Connect",status:"Stav p\u0159ipojen\xED",keyStatus:"Kl\xED\u010D API",lastSuccess:"Posledn\xED \xFAsp\u011B\u0161n\xFD test",keyHelp:"P\u0159ihlas se do Garmin Connect a vytvo\u0159 osobn\xED kl\xED\u010D API v nab\xEDdce",keySettings:"Nastaven\xED osobn\xEDho kl\xED\u010De API",keyLabel:"Osobn\xED kl\xED\u010D API",verify:"Ov\u011B\u0159it a ulo\u017Eit",test:"Otestovat p\u0159ipojen\xED",replace:"Nahradit kl\xED\u010D API",remove:"Odebrat kl\xED\u010D API",confirmRemove:"Odebrat osobn\xED kl\xED\u010D Garmin API z t\xE9to instance?",connected:"P\u0159ipojeno",unverified:"P\u0159ipraveno k testu",disconnected:"Test p\u0159ipojen\xED selhal",configured:"Nastaven\xFD",notConfigured:"Nenastaveno",working:"P\u0159ipojov\xE1n\xED\u2026",errors:{missingKey:"Zadej osobn\xED kl\xED\u010D Garmin API.",invalidKey:"Garmin kl\xED\u010D odm\xEDtl nebo m\xE1 kl\xED\u010D neplatn\xFD form\xE1t. Zkontroluj ho nebo vytvo\u0159 nov\xFD.",authenticationFailed:"Garmin vydal p\u0159\xEDstupov\xFD token, ale odm\xEDtl p\u0159\xEDstup k prost\u0159edku pro test p\u0159ipojen\xED.",credentialsExpired:"Garmin ulo\u017Een\xFD kl\xED\u010D odm\xEDtl. Platnost kl\xED\u010De mohla vypr\u0161et nebo mohl b\xFDt zru\u0161en. Nahra\u010F ho nov\xFDm kl\xED\u010Dem.",garminNetwork:"Server se nemohl p\u0159ipojit ke Garmin Connect. Zkontroluj s\xED\u0165 a zkus to znovu.",network:"Prohl\xED\u017Ee\u010D se nemohl p\u0159ipojit k Hybrid Training. Zkontroluj s\xED\u0165 a zkus to znovu.",unavailable:"Garmin Connect je do\u010Dasn\u011B nedostupn\xFD nebo omezuje po\u010Det po\u017Eadavk\u016F. Zkus to pozd\u011Bji.",unexpectedResponse:"Garmin Connect vr\xE1til neo\u010Dek\xE1vanou odpov\u011B\u010F. Zkus to pozd\u011Bji.",garminStorage:"Server nemohl p\u0159istoupit k \xFAlo\u017Ei\u0161ti kl\xED\u010De Garmin. Zkontroluj datov\xFD svazek a jeho opr\xE1vn\u011Bn\xED.",auth:"Pro spr\xE1vu p\u0159ipojen\xED ke Garminu se znovu p\u0159ihlas.",server:"Po\u017Eadavek na p\u0159ipojen\xED ke Garminu se nepoda\u0159ilo dokon\u010Dit. Zkus to znovu.",discoveryBusy:"Jin\xE1 operace Garmin pr\xE1v\u011B prob\xEDh\xE1. Zkus to za chv\xEDli."},discovery:{heading:"Aktivity Garmin",startDate:"Po\u010D\xE1te\u010Dn\xED datum synchronizace",dateHelp:"Ulo\u017E prvn\xED datum, od kter\xE9ho se maj\xED aktivity zahrnout. Pou\u017E\xEDvaj\xED se m\xEDstn\xED data uveden\xE1 v Garminu.",sports:"Typy aktivit",save:"Ulo\u017Eit nastaven\xED",saved:"Nastaven\xED synchronizace bylo ulo\u017Eeno.",find:"Vyhledat aktivity",statusFilter:"Stav v n\xE1hledu",table:"N\xE1hled aktivit Garmin",counts:"Po\u010Dty aktivit",discovered:"nalezeno",working:"Na\u010D\xEDt\xE1n\xED n\xE1hledu Garmin\u2026",empty:"Filtru n\xE1hledu neodpov\xEDdaj\xED \u017E\xE1dn\xE9 aktivity.",needsConnection:"Pro vyhled\xE1v\xE1n\xED aktivit nastav p\u0159ipojen\xED ke Garminu.",needsDate:"P\u0159ed vyhled\xE1v\xE1n\xEDm aktivit ulo\u017E po\u010D\xE1te\u010Dn\xED datum.",findHelp:"Vyber Vyhledat aktivity pro n\xE1hled od ulo\u017Een\xE9ho data.",previous:"P\u0159edchoz\xED strana",next:"Dal\u0161\xED strana",page:"Strana {{page}} z {{pages}}",unknown:"Nezn\xE1m\xE9",unnamed:"Aktivita bez n\xE1zvu",outside:"Ulo\u017Een\xE9 vylou\u010Den\xED mimo aktu\xE1ln\xED v\xFDsledky.",exclude:"Vylou\u010Dit",restore:"Obnovit",evidence_one:"{{count}} m\xEDstn\xED tr\xE9nink m\xE1 podobn\xFD \u010Das, typ a d\xE9lku.",evidence_few:"{{count}} m\xEDstn\xED tr\xE9ninky maj\xED podobn\xFD \u010Das, typ a d\xE9lku.",evidence_other:"{{count}} m\xEDstn\xEDch tr\xE9nink\u016F m\xE1 podobn\xFD \u010Das, typ a d\xE9lku.",labels:{all:"V\u0161echny stavy",new:"Nov\xFD kandid\xE1t",verified:"Ji\u017E importov\xE1no \xB7 ov\u011B\u0159eno",possible:"Mo\u017En\xE1 ji\u017E existuje",excluded:"Vylou\u010Deno",unresolved:"Nelze ur\u010Dit"},reasons:{sport:"Vylou\u010Deno podle typu aktivity",user:"Ru\u010Dn\u011B vylou\u010Deno",deleted:"M\xEDstn\xED tr\xE9nink byl z\xE1m\u011Brn\u011B smaz\xE1n"},columns:{date:"Datum",activity:"Aktivita",sport:"Typ aktivity",duration:"D\xE9lka",status:"Stav",action:"Akce"},sportNames:{running:"B\u011Bh",strength_training:"Silov\xFD tr\xE9nink"},errors:{invalidRequest:"Zkontroluj datum a nastaven\xED typ\u016F aktivit.",discoveryBusy:"Jin\xE1 operace Garmin pr\xE1v\u011B prob\xEDh\xE1. Zkus to za chv\xEDli.",discoveryLimit:"Byl dosa\u017Een limit vyhled\xE1v\xE1n\xED. Ulo\u017E pozd\u011Bj\u0161\xED po\u010D\xE1te\u010Dn\xED datum a zkus to znovu.",discoveryNeedsDate:"P\u0159ed vyhled\xE1v\xE1n\xEDm aktivit ulo\u017E po\u010D\xE1te\u010Dn\xED datum.",discoveryMissingActivity:"Aktivita u\u017E v n\xE1hledu nen\xED. Vyhledej aktivity znovu.",downloadMissing:"Garmin nena\u0161el p\u016Fvodn\xED soubor t\xE9to aktivity.",downloadRateLimited:"Garmin omezuje po\u010Det sta\u017Een\xED. Chv\xEDli po\u010Dkej a zkus to znovu.",invalidFitDownload:"Garmin vr\xE1til po\u0161kozen\xFD nebo nepodporovan\xFD soubor FIT \u010Di archiv ZIP.",downloadTooLarge:"Soubor z Garminu p\u0159ekra\u010Duje limit 16 MiB.",syncNeedsConfiguration:"Nejprve nastav p\u0159ipojen\xED ke Garminu a ulo\u017E po\u010D\xE1te\u010Dn\xED datum.",syncNeedsDiscovery:"P\u0159ed synchronizac\xED v\xFDb\u011Bru znovu vyhledej aktivity.",syncNeedsReview:"Je pot\u0159eba ov\u011B\u0159it toto\u017Enost aktivity.",identityConflict:"Aktivita Garmin nebo tr\xE9nink jsou ji\u017E propojeny s jin\xFDm z\xE1znamem."},download:"St\xE1hnout FIT",downloading:"Stahov\xE1n\xED z Garminu\u2026",autoSync:"Automatick\xE1 synchronizace",interval:"Interval (hodiny)",saveSchedule:"Ulo\u017Eit pl\xE1n",pause:"Pozastavit automatickou synchronizaci",syncNow:"Synchronizovat nyn\xED",syncSelected:"Synchronizovat vybran\xE9 ({{count}})",review:"Zkontrolovat p\u0159i\u0159azen\xED",noCandidates:"\u017D\xE1dn\xFD m\xEDstn\xED tr\xE9nink nem\xE1 dostatek odpov\xEDdaj\xEDc\xEDch \xFAdaj\u016F pro potvrzen\xED.",chooseWorkout:"Existuj\xEDc\xED tr\xE9nink",confirmAssociation:"Potvrdit p\u0159i\u0159azen\xED",automaticOn:"Automatick\xE1 synchronizace ka\u017Ed\xFDch {{hours}} hod.",automaticOff:"Automatick\xE1 synchronizace je pozastavena",syncWorking:"Prob\xEDh\xE1 synchronizace",lastSync:"Naposledy dokon\u010Deno {{date}}",syncSummary:"Zkontrolov\xE1no {{checked}}, importov\xE1no {{imported}}, p\u0159i\u0159azeno {{matched}}, ji\u017E ov\u011B\u0159eno {{verified}}, vylou\u010Deno {{excluded}}, ke kontrole {{review}}, selhalo {{failed}}, odlo\u017Eeno {{deferred}}",syncError:"Synchronizaci se nepoda\u0159ilo dokon\u010Dit. Zkus to znovu.",syncFailed:"Synchronizace selhala",retrySync:"Zkusit znovu",verifyFit:"Ov\u011B\u0159it pomoc\xED FIT",importFit:"Importovat aktivitu",selectActivity:"Vybrat {{name}} k synchronizaci",confirmSelected_one:"Synchronizovat nyn\xED {{count}} vybranou aktivitu Garmin?",confirmSelected_few:"Synchronizovat nyn\xED {{count}} vybran\xE9 aktivity Garmin?",confirmSelected_other:"Synchronizovat nyn\xED {{count}} vybran\xFDch aktivit Garmin?",confirmNow:"Vyhledat aktivity a synchronizovat nyn\xED a\u017E 20 odpov\xEDdaj\xEDc\xEDch aktivit Garmin?",synchronization:"Synchronizace",settings:"Nastaven\xED synchronizace",syncState:"Stav",syncIdle:"Neprob\xEDh\xE1",lastCompleted:"Posledn\xED dokon\u010Den\xE1",noSync:"Zat\xEDm neprob\u011Bhla",scheduleLabel:"Automatick\xE1 synchronizace",scheduleEvery:"Ka\u017Ed\xFDch {{hours}} h",scheduleDisabled:"Vypnuto"},connection:"P\u0159ipojen\xED",configure:"Nastavit kl\xED\u010D API"},exerciseCatalog:{title:"Katalog cvik\u016F",dictionary:"\u010C\xEDseln\xEDk",familyId:"Rodiny cvik\u016F",equipment:"Vybaven\xED",subtype:"Typy stroj\u016F",executionVariantId:"Varianty proveden\xED",gripOrientationId:"Orientace \xFAchopu",gripWidthId:"\u0160\xED\u0159ka \xFAchopu",variant:"Zapojen\xED kon\u010Detin",search:"Hledat v \u010D\xEDseln\xEDku",loading:"Na\u010D\xEDt\xE1n\xED \u010D\xEDseln\xEDku\u2026",empty:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED polo\u017Eky.",readOnly:"Referen\u010Dn\xED \u010D\xEDseln\xEDk pouze pro \u010Dten\xED",identifier:"Identifik\xE1tor",en:"Anglick\xFD n\xE1zev",cs:"\u010Cesk\xFD n\xE1zev",archived:"Archivov\xE1no",edit:"Upravit",archive:"Archivovat",restore:"Obnovit",save:"Ulo\u017Eit polo\u017Eku",create:"P\u0159idat polo\u017Eku",editNamed:"Upravit polo\u017Eku {{name}}",archiveNamed:"Archivovat polo\u017Eku {{name}}",restoreNamed:"Obnovit polo\u017Eku {{name}}",errors:{dictionaryDuplicate:"Tento identifik\xE1tor nebo p\u0159elo\u017Een\xFD n\xE1zev u\u017E v \u010D\xEDseln\xEDku existuje.",dictionaryChanged:"Polo\u017Eka byla mezit\xEDm zm\u011Bn\u011Bna. Na\u010Dt\u011Bte katalog znovu a opakujte akci.",invalidDictionaryId:"Pou\u017Eijte a\u017E 64 znak\u016F. Za\u010Dn\u011Bte mal\xFDm p\xEDsmenem bez diakritiky a pou\u017E\xEDvejte jen p\xEDsmena bez diakritiky, \u010D\xEDslice, spojovn\xEDky nebo podtr\u017E\xEDtka.",other:"\u010C\xEDseln\xEDk se nepoda\u0159ilo na\u010D\xEDst nebo ulo\u017Eit. Zkuste to znovu."},editable:"Upraviteln\xE9 slovn\xEDky",reference:"Referen\u010Dn\xED slovn\xEDky",status:"Stav",active:"Aktivn\xED",all:"V\u0161echny z\xE1znamy",name:"N\xE1zev",actions:"Akce"},selection:"V\xFDb\u011Br",filename:"P\u016Fvodn\xED soubor",source:"Zdroj z\xEDsk\xE1n\xED",actions:"Akce",actionsFor:"Akce pro {{name}}",allSources:"V\u0161echny zdroje",allStatuses:"V\u0161echny stavy",through:"Do",chooseRangeDate:"Vybrat datum: {{range}}, {{boundary}}",dateRanges:"Rozsahy dat",resetFilters:"Vymazat filtry",total:"Archivovan\xE9 soubory",attention:"Vy\u017Eaduj\xED pozornost",previous:"P\u0159edchoz\xED",next:"Dal\u0161\xED",page:"Strana {{page}} z {{pages}}",pageSelection:"V\xFDb\u011Br plat\xED pro tuto stranu a p\u0159i zm\u011Bn\u011B filtr\u016F nebo strany se zru\u0161\xED.",from:"Od",sources:{manual:"Ru\u010Dn\xED import",garmin:"Garmin Sync",both:"Oba zdroje",unknown:"Nezn\xE1m\xFD zdroj"},types:{allTypes:"V\u0161echny typy aktivit",strength:"Silov\xFD tr\xE9nink",running:"B\u011Bh",other:"Jin\xE9 nebo nezn\xE1m\xE9"}};var $i={equivalentUnilateral:"Ka\u017Ed\xFD \u0159\xE1dek p\u0159edstavuje jednu s\xE9rii na kon\u010Detinu. Jednotliv\xE9 z\xE1znamy jsou zobrazeny n\xED\u017Ee.",internalRest:"Pauza mezi s\xE9riemi kon\u010Detin",perLimb:"{{value}} na kon\u010Detinu",groupPhysiology:"Fyziologick\xE9 \xFAdaje skupiny",title:"Porovnat tr\xE9nink",back:"Zp\u011Bt na P\u0159ehled",summary:"Porovn\xE1n\xED tr\xE9ninku",cycle:"Tr\xE9ninkov\xFD cyklus",chooseReference:"Referen\u010Dn\xED tr\xE9nink",reference:"Reference",current:"Aktu\xE1ln\xED",metric:"Metrika",difference:"Zm\u011Bna",set:"S\xE9rie",volume:"Efektivn\xED ton\xE1\u017E",volumeSets:"S\xE9rie zahrnut\xE9 do objemu",totalReps:"Celkov\xFD po\u010Det opakov\xE1n\xED",expandAll:"Rozbalit v\u0161e",collapseAll:"Sbalit v\u0161e",physiology:"Fyziologick\xE9 \xFAdaje",followingRest:"N\xE1sleduj\xEDc\xED pauza",exerciseWindow:"M\u011B\u0159en\xED za cvik zahrnuj\xED zaznamenan\xE9 pauzy. M\u011B\u0159en\xED za s\xE9rii zahrnuj\xED pouze aktivn\xED \u010Das.",elapsedAxis:"\u010Cas od za\u010D\xE1tku cviku",chartLegend:"\u010Cas od za\u010D\xE1tku ka\u017Ed\xE9ho cviku. Barevn\xE9 \xFAseky ozna\u010Duj\xED aktivn\xED s\xE9rie, \u0161ed\xE9 zaznamenan\xE9 pauzy.",missingSeries:"Chyb\u011Bj\xEDc\xED m\u011B\u0159en\xED \u2014 {{side}}.",noCycle:"Tento tr\xE9nink nespad\xE1 do tr\xE9ninkov\xE9ho obdob\xED.",noIdentity:"U tohoto tr\xE9ninku se nepoda\u0159ilo ur\u010Dit opakuj\xEDc\xED se tr\xE9nink.",noReference:"V tomto cyklu nen\xED k dispozici d\u0159\xEDv\u011Bj\u0161\xED proveden\xED tohoto tr\xE9ninku.",noSet:"S\xE9rie chyb\xED",addedExercise:"P\u0159idan\xFD cvik",removedExercise:"Odebran\xFD cvik",unmatched:"Cvik bez p\u0159i\u0159azen\xE9 identity \xB7 {{side}}",incomplete:"N\u011Bkter\xE9 hodnoty s\xE9ri\xED chyb\xED",unchanged:"Hmotnost a opakov\xE1n\xED beze zm\u011Bny",repsUnchanged:"Opakov\xE1n\xED beze zm\u011Bny",durationUnchanged:"D\xE9lky s\xE9ri\xED beze zm\u011Bny",volumePercent:"Objem {{value}}",configurationChanged:"Zm\u011Bna proveden\xED s\xE9rie nebo po\u010Dtu jednoru\u010Dek",activityUnavailable:"Tento tr\xE9nink nen\xED dostupn\xFD.",unsupported:"Tento typ tr\xE9ninku nelze porovnat.",exerciseConfigurationChanged:"Zm\u011Bna konfigurace cviku",ambiguousOccurrence:"V\xFDskyt cviku nelze sp\xE1rovat \xB7 {{side}}",performedSets:"S\xE9rie",noPerformedSets:"\u017D\xE1dn\xE9 proveden\xE9 s\xE9rie.",notApplicable:"Net\xFDk\xE1 se",partialVolume:"{{value}} (\u010D\xE1ste\u010Dn\xFD sou\u010Det)",coverageValue:"{{known}} z {{total}}",nonStandardized:"Nestandardizovan\xFD cvik",recordedValues:"Zaznamenan\xE9 hodnoty",unknownWeightBasis:"Zp\u016Fsob ur\u010Den\xED z\xE1t\u011B\u017Ee nen\xED zn\xE1m",effectiveValues:"Efektivn\xED hodnoty",correctedValues:"Opraven\xE9 hodnoty",currentWorkout:"Aktu\xE1ln\xED tr\xE9nink",chipSets_one:"{{value}} s\xE9rie",chipSets_few:"{{value}} s\xE9rie",chipSets_other:"{{value}} s\xE9ri\xED",chipReps_one:"{{value}} opakov\xE1n\xED",chipReps_few:"{{value}} opakov\xE1n\xED",chipReps_other:"{{value}} opakov\xE1n\xED",recordedWeightContext:"Zaznamenan\xE1 hmotnost",totalLoadContext:"Celkov\xE1 z\xE1t\u011B\u017E",allSetsContext:"V\u0161echny s\xE9rie",runningChart:"Pr\u016Fb\u011Bh b\u011Bhu",runningScope:"Rozsah grafu",runningNoIntervals:"Nebyly zaznamen\xE1ny \u017E\xE1dn\xE9 intervaly tr\xE9ninku.",runningCurrentOnly:"Aktu\xE1ln\xED interval \xB7 Bez spolehliv\xE9ho prot\u011Bj\u0161ku v referenci",runningReferenceOnly:"Referen\u010Dn\xED interval \xB7 Bez spolehliv\xE9ho prot\u011Bj\u0161ku v aktu\xE1ln\xEDm tr\xE9ninku",period:{title:"Analytika obdob\xED",backOverview:"Zp\u011Bt na p\u0159ehled f\xE1ze",backPeriods:"Zp\u011Bt na obdob\xED",days_one:"{{count}} den",days_few:"{{count}} dny",days_many:"{{count}} dne",days_other:"{{count}} dn\xED",executions_one:"{{count}} zaznamenan\xFD tr\xE9nink",executions_few:"{{count}} zaznamenan\xE9 tr\xE9ninky",executions_many:"{{count}} zaznamenan\xE9ho tr\xE9ninku",executions_other:"{{count}} zaznamenan\xFDch tr\xE9nink\u016F",strength:"S\xEDla",running:"B\u011Bh",missing:"Bez z\xE1znamu",unresolved:"Nerozpoznan\xE1 identita",trends:"Zobrazit trendy",open:"Zobrazit trendy pro {{name}}",first:"Prvn\xED z\xE1znam",latest:"Posledn\xED z\xE1znam",difference:"Rozd\xEDl",scope:"Rozsah",metric:"Metrika",volumeUnit:"kg \xD7 opakov\xE1n\xED",reps:"Celkem opakov\xE1n\xED",count:"Proveden\xE9 s\xE9rie",duration:"D\xE9lka tr\xE9ninku",hr:"Pr\u016Fm\u011Brn\xE1 tepov\xE1 frekvence",exercise:"Cvik",unknownExercise:"Nerozpoznan\xFD cvik",exerciseAbsent:"Cvik v tomto tr\xE9ninku chyb\xED.",bodyweight:"Vlastn\xED v\xE1ha",missingLoad:"Z\xE1t\u011B\u017E bez z\xE1znamu",missingReps:"Opakov\xE1n\xED bez z\xE1znamu",set:"S\xE9rie {{number}}",repCount_one:"{{count}} opakov\xE1n\xED",repCount_few:"{{count}} opakov\xE1n\xED",repCount_many:"{{count}} opakov\xE1n\xED",repCount_other:"{{count}} opakov\xE1n\xED",setsTitle:"Zaznamenan\xE9 s\xE9rie",volumeHelp:"\u010Ctverce pod osou ozna\u010Duj\xED ne\xFApln\xE9 mezisou\u010Dty.",subtotal:"Ne\xFApln\xFD objem: {{value}} ({{known}} z {{total}} zapo\u010Ditateln\xFDch s\xE9ri\xED)",occurrence:"V\xFDskyt {{number}}",ambiguous:"Nejist\xE1 shoda",totalLoad:"{{value}} celkov\xE1 extern\xED z\xE1t\u011B\u017E",perDumbbellLoad:"{{value}} na jednoru\u010Dku \xB7 {{count}}",unresolvedLoad:"{{value}} \xB7 neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED z\xE1t\u011B\u017Ee",corrected:"Opraven\xE1 hodnota",originalLoad:"P\u016Fvodn\xED z\xE1t\u011B\u017E z FIT {{value}}",originalReps:"P\u016Fvodn\xED po\u010Det opakov\xE1n\xED z FIT {{value}}",loadAxis:"Z\xE1t\u011B\u017E (kg)",totalLoadLegend:"Ov\u011B\u0159en\xE1 celkov\xE1 extern\xED z\xE1t\u011B\u017E",unresolvedLoadLegend:"FIT nebo opraven\xE1 z\xE1t\u011B\u017E, neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED",repsAxis:"Opakov\xE1n\xED",durationAxis:"D\xE9lka s\xE9rie",missingDuration:"D\xE9lka s\xE9rie bez z\xE1znamu",adaptiveLoadHelp:"Popisky uv\xE1d\u011Bj\xED opakov\xE1n\xED nebo skute\u010Dnou d\xE9lku s\xE9rie. V\xFDb\u011Brem s\xE9rie zobraz\xEDte p\u0159esn\xE9 hodnoty a zp\u016Fsob zapo\u010Dten\xED z\xE1t\u011B\u017Ee.",adaptiveSetHelp:"V\xFDb\u011Brem s\xE9rie zobraz\xEDte p\u0159esn\xE9 zaznamenan\xE9 hodnoty.",correctedUnresolvedLoad:"{{value}} \xB7 opraven\xE1 z\xE1t\u011B\u017E, neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED",unresolvedBasis:"Neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED z\xE1t\u011B\u017Ee",correctedBasis:"Opraven\xE1 z\xE1t\u011B\u017E, neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED",recordedVolumeHelp:"Tr\xE9ninkov\xFD objem vypo\u010Dten\xFD z p\u016Fvodn\xEDch FIT hodnot z\xE1t\u011B\u017Ee a opakov\xE1n\xED, bez n\xE1sledn\xE9 interpretace vybaven\xED a korekc\xED.",effectiveVolumeHelp:"Tr\xE9ninkov\xFD objem zalo\u017Een\xFD na ov\u011B\u0159en\xE9 celkov\xE9 extern\xED z\xE1t\u011B\u017Ei a efektivn\xEDm po\u010Dtu opakov\xE1n\xED, v\u010Detn\u011B dostupn\xE9 standardizace a korekc\xED.",performance:"V\xFDkonov\xE1 metrika",physiology:"Fyziologick\xE1 metrika",phaseUnavailable:"F\xE1ze nen\xED dostupn\xE1.",workoutUnavailable:"Tr\xE9nink v t\xE9to f\xE1zi nen\xED dostupn\xFD.",empty:"V t\xE9to f\xE1zi nejsou zaznamen\xE1ny silov\xE9 ani b\u011B\u017Eeck\xE9 tr\xE9ninky.",entire:"Cel\xE1 f\xE1ze",weeks6:"6 t\xFDdn\u016F",weeks4:"4 t\xFDdny",window:"Posunout zobrazen\xE9 obdob\xED",inspect:"Zobrazit zaznamenan\xE9 hodnoty"}};var Li={eyebrow:"TV\u016EJ TR\xC9NINK V SOUVISLOSTECH",title:"V\xE1\u0161 tr\xE9nink v \u010Dase.",intro:"P\u0159ehled tr\xE9ninku v \u010Dase. Vytvo\u0159 si historii, kter\xE1 odr\xE1\u017E\xED tv\u016Fj \u017Eivot.",new:"Nov\xE9 obdob\xED",current:"Aktu\xE1ln\xED obdob\xED",selected:"Obdob\xED k vybran\xE9mu datu",asOf:"Zobrazit k datu",timeline:"Tvoje \u010Dasov\xE1 osa",timelineHint:"Ka\u017Ed\xFD den m\xE1 sv\xE9 m\xEDsto. Nezaznamenan\xFD \u010Das z\u016Fst\xE1v\xE1 viditeln\xFD.",coverage:"Spravov\xE1no od {{date}}",emptyTitle:"Za\u010Dni obdob\xEDm, kter\xE9 zn\xE1\u0161.",emptyIntro:"Vyber za\u010D\xE1tek \u010Dasov\xE9 osy. \u010Cas po uzav\u0159en\xE9m obdob\xED bude ozna\u010Den jako nezaznamenan\xFD. St\xE1vaj\xEDc\xED aktivity z\u016Fstanou bezpe\u010Dn\u011B ulo\u017Een\xE9.",initialize:"Vytvo\u0159it prvn\xED obdob\xED",plannedPeriods:"Pl\xE1novan\xE1 obdob\xED",pastPeriods:"Minul\xE1 obdob\xED",noCurrent:"K tomuto datu nen\xED obdob\xED",outside:"Toto datum je p\u0159ed za\u010D\xE1tkem spravovan\xE9 \u010Dasov\xE9 osy.",ongoing:"Bez konce",present:"Aktu\xE1ln\xED",past:"Minul\xE9",future:"Pl\xE1novan\xE9",days_one:"{{count}} den",days_few:"{{count}} dny",days_many:"{{count}} dne",days_other:"{{count}} dn\xED",elapsed:"Dosud {{duration}}",name:"N\xE1zev",type:"Kategorie",startDate:"Za\u010D\xE1tek",endDate:"Konec (pr\xE1zdn\xE9 p\u0159i otev\u0159en\xE9m konci)",notes:"Pozn\xE1mky (nepovinn\xE9)",normal:"B\u011B\u017En\xFD tr\xE9nink",deload:"Deload",injury:"Zran\u011Bn\xED",break:"Volno",unknown:"Nezn\xE1m\xE9",edit:"Upravit",boundary:"Upravit hranici",split:"Rozd\u011Blit obdob\xED",delete:"Smazat obdob\xED",edge:"Posouvan\xE1 hranice",start:"Za\u010D\xE1tek",end:"Konec",date:"Nov\xE9 datum hranice",splitDate:"Prvn\xED den nov\xE9ho obdob\xED",resolution:"\u010C\xEDm se maj\xED tyto dny pokr\xFDt?",previous:"Prodlou\u017Eit p\u0159edchoz\xED obdob\xED",following:"Prodlou\u017Eit n\xE1sleduj\xEDc\xED obdob\xED",replaceUnknown:"Nahradit stavem Nezn\xE1m\xE9",previewTitle:"Zkontroluj zm\u011Bny \u010Dasov\xE9 osy",before:"P\u0159ed zm\u011Bnou",after:"Po zm\u011Bn\u011B",affected:"Dot\u010Den\xE1 obdob\xED",createHelp:"Zn\xE1m\xE1 obdob\xED jsou chr\xE1n\u011Bna. Nov\xE9 obdob\xED uzav\u0159e p\u0159edchoz\xED otev\u0159en\xE9 obdob\xED den p\u0159ed za\u010D\xE1tkem; nepokryt\xE9 dny budou nezaznamenan\xE9.",boundaryHelp:"Zm\u011Bn\xED se jen toto obdob\xED a p\u0159\xEDm\xFD soused. Posun prvn\xEDho za\u010D\xE1tku v\xFDslovn\u011B m\u011Bn\xED rozsah \u010Dasov\xE9 osy.",deleteHelp:"Aktivity z\u016Fstanou zachovan\xE9. Smaz\xE1n\xED jedin\xE9ho obdob\xED zanech\xE1 nezaznamenanou \u010Dasovou osu.",splitHelp:"Nov\xE9 obdob\xED za\u010Dne vybran\xFDm dnem a zachov\xE1 p\u016Fvodn\xED konec.",editHelp:"Data a sousedn\xED obdob\xED z\u016Fstanou beze zm\u011Bny.",legend:"Typy obdob\xED",continuous:"Souvisl\xE1 historie",continuousHelp:"Tr\xE9nink, volno i nezn\xE1m\xE1 obdob\xED sem pat\u0159\xED.",inspected:"Vybran\xE9",training:"Tr\xE9nink",rest:"Volno",period:"Obdob\xED",phase:"F\xE1ze",phaseType:"Typ f\xE1ze",phaseTypes:"Typy f\xE1z\xED",noPhase:"Bez \u010Dlen\u011Bn\xED",pauseTraining:"Pozastavit tr\xE9nink",resumeTraining:"Obnovit tr\xE9nink",startTraining:"Zah\xE1jit tr\xE9nink",earlier:"P\u0159edchoz\xED m\u011Bs\xEDce",later:"N\xE1sleduj\xEDc\xED m\u011Bs\xEDce",today:"Dnes",visibleRange:"Zobrazen\xFD rozsah",months_one:"{{count}} m\u011Bs\xEDc",months_few:"{{count}} m\u011Bs\xEDce",months_many:"{{count}} m\u011Bs\xEDce",months_other:"{{count}} m\u011Bs\xEDc\u016F",details:"Podrobnosti vybran\xE9ho z\xE1znamu",parent:"Nad\u0159azen\xE9 obdob\xED",history:"Historie",newPhase:"Nov\xE1 f\xE1ze",editPhase:"Upravit f\xE1zi",deletePhase:"Smazat f\xE1zi",deletePhaseHelp:"Zkontrolujte smaz\xE1n\xED f\xE1ze. Nad\u0159azen\xE9 obdob\xED a aktivity z\u016Fstanou zachov\xE1ny.",transitionHelp:"Nov\xFD re\u017Eim za\u010D\xEDn\xE1 zvolen\xFDm dnem; p\u0159edchoz\xED kon\u010D\xED den p\u0159edt\xEDm. Pozd\u011Bj\u0161\xED pl\xE1novan\xE1 obdob\xED z\u016Fstanou zachov\xE1na.",effectiveDate:"Datum zm\u011Bny",firstDayHelp:"Toto obdob\xED za\u010Dalo dnes. Upravte jeho kategorii nebo zvolte pozd\u011Bj\u0161\xED datum.",editCategory:"Upravit aktu\xE1ln\xED kategorii",newType:"Nov\xFD typ f\xE1ze",editType:"Upravit typ",typeFirst:"Nejprve vytvo\u0159te typ f\xE1ze. Nap\u0159\xEDklad: Tr\xE9ninkov\xFD cyklus, Deload, Regenerace.",chooseType:"Vyberte typ f\xE1ze",archived:"Archivov\xE1no",showArchived:"Zobrazit archivovan\xE9 typy",reactivate:"Obnovit",manageType:"Archivovat nebo p\u0159ev\xE9st",color:"Barva",icon:"Ikona",typesHelp:"Vlastn\xED opakovan\u011B pou\u017Eiteln\xE9 ozna\u010Den\xED. Barvy a ikony plat\xED pro v\u0161echny f\xE1ze dan\xE9ho typu.",phaseCount_one:"{{count}} f\xE1ze",phaseCount_few:"{{count}} f\xE1ze",phaseCount_many:"{{count}} f\xE1ze",phaseCount_other:"{{count}} f\xE1z\xED",deleteType:"Smazat nepou\u017Eit\xFD typ",deleteTypeHelp:"Trvale smazat tento nepou\u017Eit\xFD typ?",archiveType:"Archivovat typ f\xE1ze",archiveHelp:"Zachovat v\u0161echny historick\xE9 f\xE1ze a skr\xFDt typ p\u0159i vytv\xE1\u0159en\xED nov\xFDch f\xE1z\xED. Pozd\u011Bji ho m\u016F\u017Eete obnovit.",convertPhases:"P\u0159ev\xE9st f\xE1ze",convertHelp:"Vyberte n\xE1hradn\xED typ. V\u0161echny p\u0159i\u0159azen\xE9 f\xE1ze se p\u0159evedou a p\u016Fvodn\xED typ se odstran\xED. Data, n\xE1zvy, pozn\xE1mky a nad\u0159azen\xE1 obdob\xED se nezm\u011Bn\xED.",destination:"C\xEDlov\xFD typ",color_sage:"\u0160alv\u011Bjov\xE1",color_blue:"Modr\xE1",color_amber:"Jantarov\xE1",color_rose:"R\u016F\u017Eov\xE1",color_violet:"Fialov\xE1",color_teal:"Tyrkysov\xE1",icon_cycle:"Cyklus","icon_trending-down":"Sn\xED\u017Een\xE1 z\xE1t\u011B\u017E",icon_activity:"Aktivita",icon_recovery:"Regenerace",icon_heart:"Zdrav\xED",icon_calendar:"Kalend\xE1\u0159",icon_target:"Ter\u010D",icon_pause:"Pauza",icon_running:"B\u011Bh",icon_cycling:"Cyklistika",approveShortening:"Souhlas\xEDm se zkr\xE1cen\xEDm t\xE9to f\xE1ze na den p\u0159ed pozastaven\xEDm.",create:"Vytvo\u0159it",manage:"Spr\xE1va",workspaceSettings:"Spr\xE1va \u010Dasov\xE9 osy",addPhase:"P\u0159idat f\xE1zi",moreActions:"Dal\u0161\xED akce pro tento z\xE1znam",classify:"Za\u0159adit obdob\xED",historyHint:"Naj\xEDt star\u0161\xED obdob\xED nebo f\xE1zi",periodName:"N\xE1zev obdob\xED (voliteln\xE9)",phaseName:"N\xE1zev f\xE1ze (voliteln\xE9)",editPeriod:"Upravit obdob\xED",periodEditHelp:"Upravte obdob\xED na jednom m\xEDst\u011B. Zm\u011Bna dat posouv\xE1 tak\xE9 spole\u010Dn\xE9 hranice se sousedn\xEDmi obdob\xEDmi. P\u0159ed ulo\u017Een\xEDm zkontrolujte v\u0161echny zm\u011Bny. Posledn\xED obdob\xED m\u016F\u017Ee z\u016Fstat bez konce.",createPhaseAt:"Vytvo\u0159it f\xE1zi v obdob\xED {{period}}",selectParentHelp:"Nejprve vyberte obdob\xED na \u010Dasov\xE9 ose a potom zvolte P\u0159idat f\xE1zi.",allowedRange:"V r\xE1mci tohoto obdob\xED",noPhaseRoom:"Toto obdob\xED je ji\u017E cel\xE9 rozd\u011Bleno na f\xE1ze. Nejprve upravte st\xE1vaj\xEDc\xED f\xE1zi a vytvo\u0159te prostor.",context:"V souvislostech",backToEdit:"Zp\u011Bt k \xFAprav\xE1m",visibleOverview:"P\u0159ehled zobrazen\xE9ho \xFAseku",record:"Z\xE1znam",categoryType:"Kategorie / typ",dates:"Data",actions:"Akce",emptyWindow:"V tomto \xFAseku nejsou \u017E\xE1dn\xE9 z\xE1znamy. Pou\u017Eijte \u0161ipky \u010Dasov\xE9 osy nebo tla\u010D\xEDtko Dnes.",inspectNotes:"Pozn\xE1mky",notesFor:"Pozn\xE1mky k z\xE1znamu {{name}}",editRecord:"Upravit {{name}}",moreActionsFor:"Dal\u0161\xED akce pro {{name}}",noTypeDefinition:"V tomto stavu nen\xED definice typu.",examplePhase:"Uk\xE1zkov\xE1 f\xE1ze",sharedTypeEffect_one:"Sd\xEDlen\xE1 definice pro {{count}} f\xE1zi.",sharedTypeEffect_few:"Sd\xEDlen\xE1 definice pro {{count}} f\xE1ze.",sharedTypeEffect_many:"Sd\xEDlen\xE1 definice pro {{count}} f\xE1ze.",sharedTypeEffect_other:"Sd\xEDlen\xE1 definice pro {{count}} f\xE1z\xED.",inspectAffected_one:"Zobrazit {{count}} dot\u010Denou f\xE1zi",inspectAffected_few:"Zobrazit {{count}} dot\u010Den\xE9 f\xE1ze",inspectAffected_many:"Zobrazit {{count}} dot\u010Den\xE9 f\xE1ze",inspectAffected_other:"Zobrazit {{count}} dot\u010Den\xFDch f\xE1z\xED"};async function Ai(e){let t=Ei.default.createInstance();return await t.init({lng:e,defaultNS:"common",interpolation:{escapeValue:!1},resources:{"en-US":{common:bi,workouts:yi,administration:wi,analytics:xi,periods:ki},"cs-CZ":{common:zi,workouts:Ci,administration:Si,analytics:$i,periods:Li}}}),t}(()=>{let e=["light","dark","system"],t=document.documentElement,o=matchMedia("(prefers-color-scheme: dark)"),a="system";try{let i=localStorage.getItem("ht.appearance");e.includes(i)&&(a=i)}catch{}let n=()=>{t.dataset.appearance=a,t.dataset.theme=a==="system"?o.matches?"dark":"light":a};globalThis.htAppearance={get value(){return a},set(i){a=e.includes(i)?i:"system";try{localStorage.setItem("ht.appearance",a)}catch{}n()}},o.addEventListener("change",()=>{a==="system"&&n()}),n()})();var Ol=Object.defineProperty,jl=Object.getOwnPropertyDescriptor,Ti=e=>{throw TypeError(e)},c=(e,t,o,a)=>{for(var n=a>1?void 0:a?jl(t,o):t,i=e.length-1,d;i>=0;i--)(d=e[i])&&(n=(a?d(t,o,n):d(n))||n);return a&&n&&Ol(t,o,n),n},Mi=(e,t,o)=>t.has(e)||Ti("Cannot "+o),Pi=(e,t,o)=>(Mi(e,t,"read from private field"),o?o.call(e):t.get(e)),Di=(e,t,o)=>t.has(e)?Ti("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),Ri=(e,t,o,a)=>(Mi(e,t,"write to private field"),a?a.call(e,o):t.set(e,o),o);var ir=new Set,Mo=new Map,_t,nr="ltr",sr="en",Fi=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Fi){let e=new MutationObserver(_i);nr=document.documentElement.dir||"ltr",sr=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function co(...e){e.map(t=>{let o=t.$code.toLowerCase();Mo.has(o)?Mo.set(o,Object.assign(Object.assign({},Mo.get(o)),t)):Mo.set(o,t),_t||(_t=t)}),_i()}function _i(){Fi&&(nr=document.documentElement.dir||"ltr",sr=document.documentElement.lang||navigator.language),[...ir.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var ya=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){ir.add(this.host)}hostDisconnected(){ir.delete(this.host)}dir(){return`${this.host.dir||nr}`.toLowerCase()}lang(){let t=`${this.host.lang||sr}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return _t?_t.$code.toLowerCase():"en"}}getTranslationData(t){var o,a;let n;try{n=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let i=n.language.toLowerCase(),d=(a=(o=n.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&a!==void 0?a:"",f=Mo.get(`${i}-${d}`),v=Mo.get(i);return{locale:n,language:i,region:d,primary:f,secondary:v}}exists(t,o){var a;let{primary:n,secondary:i}=this.getTranslationData((a=o.lang)!==null&&a!==void 0?a:this.lang());return o=Object.assign({includeFallback:!1},o),!!(n&&n[t]||i&&i[t]||o.includeFallback&&_t&&_t[t])}term(t,...o){let{primary:a,secondary:n}=this.getTranslationData(this.lang()),i;if(a&&a[t])i=a[t];else if(n&&n[t])i=n[t];else if(_t&&_t[t])i=_t[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof i=="function"?i(...o):i}date(t,o){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),o).format(t)}number(t,o){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),o).format(t)}relativeTime(t,o,a){return new Intl.RelativeTimeFormat(this.lang(),a).format(t,o)}};var Nl={$code:"cs",$name:"\u010Ce\u0161tina",$dir:"ltr",alignCenter:"Zarovnat na st\u0159ed",alignEnd:"Zarovnat na konec",alignJustify:"Zarovnat do bloku",alignment:"Zarovn\xE1n\xED",alignStart:"Zarovnat na za\u010D\xE1tek",allTagsRemoved:"V\u0161echny \u0161t\xEDtky odebr\xE1ny",alternativeText:"Alternativn\xED text",am:"dop.",apply:"Pou\u017E\xEDt",autosizeColumn:"P\u0159izp\u016Fsobit \u0161\xED\u0159ku obsahu",blockquote:"Citace",bold:"Tu\u010Dn\xE9",bulletList:"Odr\xE1\u017Ekov\xFD seznam",caption:"Popisek",captions:"Titulky",carousel:"Karusel",cell:"Bu\u0148ka",chooseDate:"Vyberte datum",chooseDecade:"Vyberte desetilet\xED",chooseMonth:"Vyberte m\u011Bs\xEDc",chooseTime:"Vyberte \u010Das",chooseYear:"Vyberte rok",clearEntry:"Smazat polo\u017Eku",clearFilter:"Zru\u0161it filtr",clearFormatting:"Vymazat form\xE1tov\xE1n\xED",clearSort:"Zru\u0161it \u0159azen\xED",close:"Zav\u0159\xEDt",closeCalendar:"Zav\u0159\xEDt kalend\xE1\u0159",closeTimeInput:"Zav\u0159\xEDt v\xFDb\u011Br \u010Dasu",code:"K\xF3d",codeBlock:"Blok k\xF3du",collapseRow:"Sbalit \u0159\xE1dek",colorBlue:"Modr\xE1",colorGray:"\u0160ed\xE1",colorGreen:"Zelen\xE1",colorOrange:"Oran\u017Eov\xE1",colorPink:"R\u016F\u017Eov\xE1",colorPurple:"Fialov\xE1",colorRed:"\u010Cerven\xE1",colorYellow:"\u017Dlut\xE1",column:"Sloupec",columnMenu:"Mo\u017Enosti sloupce",columnMovedToPosition:(e,t,o)=>`${e} p\u0159esunut na pozici ${t} z ${o}`,columns:"Sloupce",compactPageXOfY:(e,t)=>`${e} z ${t}`,completed:"Dokon\u010Deno",copied:"Zkop\xEDrov\xE1no",copy:"Kop\xEDrovat",createOption:e=>`Vytvo\u0159it "${e}"`,currentlyPlaying:"pr\xE1v\u011B se p\u0159ehr\xE1v\xE1",currentValue:"Sou\u010Dasn\xE1 hodnota",date:"Datum",datePickerKeyboardHelp:"Pomoc\xED \u0161ipek zm\u011B\u0148te hodnoty; stisknut\xEDm Alt+\u0160ipka dol\u016F otev\u0159ete kalend\xE1\u0159.",day:"Den",dayPeriod:"dop./odp.",decrement:"Sn\xED\u017Eit",deleteColumn:"Odstranit sloupec",deleteRow:"Odstranit \u0159\xE1dek",deleteTable:"Odstranit tabulku",deselectAllRows:"Zru\u0161it v\xFDb\u011Br v\u0161ech \u0159\xE1dk\u016F",disabled:"Zak\xE1z\xE1no",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Upravit vlo\u017Een\xFD obsah",editImage:"Upravit obr\xE1zek",editLink:"Upravit odkaz",embed:"Vlo\u017Een\xFD obsah",embedPlaceholder:"Vlo\u017Ete URL nebo k\xF3d pro vlo\u017Een\xED",embedRemoved:"Vlo\u017Een\xFD obsah odstran\u011Bn",embedUrl:"URL vlo\u017Een\xE9ho obsahu",empty:"Pr\xE1zdn\xE9",endDate:"Datum ukon\u010Den\xED",enterAtLeastNumCharacters:e=>e===1?"Zadejte alespo\u0148 1 znak":e>=2&&e<=4?`Zadejte alespo\u0148 ${e} znaky`:`Zadejte alespo\u0148 ${e} znak\u016F`,enterFullscreen:"P\u0159ej\xEDt na celou obrazovku",enterUpToNumCharacters:e=>e===1?"Zadejte nejv\xFD\u0161e 1 znak":e>=2&&e<=4?`Zadejte nejv\xFD\u0161e ${e} znaky`:`Zadejte nejv\xFD\u0161e ${e} znak\u016F`,error:"Chyba",exitFullscreen:"Ukon\u010Dit celou obrazovku",expandRow:"Rozbalit \u0159\xE1dek",filterByColumn:e=>`Filtrovat podle: ${e}`,filterFrom:"Od",filterMax:"Max",filterMin:"Min",filterTo:"Do",firstPage:"Prvn\xED str\xE1nka",formatMenu:"Dal\u0161\xED form\xE1tov\xE1n\xED",formatting:"Form\xE1tov\xE1n\xED",goToSlide:(e,t)=>`P\u0159ej\xEDt na slide ${e} z ${t}`,heading:"Nadpis",headingLevel:e=>`Nadpis ${e}`,hideColumn:"Skr\xFDt sloupec",hidePassword:"Skr\xFDt heslo",highlight:"Zv\xFDraznit",highlightColor:"Barva zv\xFDrazn\u011Bn\xED",horizontalRule:"Vodorovn\xE1 \u010D\xE1ra",hour:"Hodina",image:"Obr\xE1zek",imageRemoved:"Obr\xE1zek odstran\u011Bn",imageUrl:"URL obr\xE1zku",incompleteDate:"Zadejte platn\xE9 datum.",increment:"Zv\xFD\u0161it",indent:"Zv\u011Bt\u0161it odsazen\xED",insertColumnAfter:"Vlo\u017Eit sloupec za",insertColumnBefore:"Vlo\u017Eit sloupec p\u0159ed",insertEmbed:"P\u0159idat vlo\u017Een\xFD obsah",insertImage:"Vlo\u017Eit obr\xE1zek",insertLink:"Vlo\u017Eit odkaz",insertRowAbove:"Vlo\u017Eit \u0159\xE1dek nad",insertRowBelow:"Vlo\u017Eit \u0159\xE1dek pod",insertTable:"Vlo\u017Eit tabulku",insertTableOfSize:(e,t)=>`Vlo\u017Eit tabulku ${e} \xD7 ${t}`,italic:"Kurz\xEDva",jumpBackwardX:e=>e===1?"P\u0159ej\xEDt o 1 str\xE1nku zp\u011Bt":e>=2&&e<=4?`P\u0159ej\xEDt o ${e} str\xE1nky zp\u011Bt`:`P\u0159ej\xEDt o ${e} str\xE1nek zp\u011Bt`,jumpForwardX:e=>e===1?"P\u0159ej\xEDt o 1 str\xE1nku vp\u0159ed":e>=2&&e<=4?`P\u0159ej\xEDt o ${e} str\xE1nky vp\u0159ed`:`P\u0159ej\xEDt o ${e} str\xE1nek vp\u0159ed`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Posledn\xED str\xE1nka",lightbox:"Lightbox",link:"Odkaz",linkRemoved:"Odkaz odstran\u011Bn",linkUrl:"URL odkazu",lists:"Seznamy",loading:"Nahr\xE1v\xE1 se",locked:"Uzam\u010Deno",mediaLoadError:"M\xE9dia se nepoda\u0159ilo na\u010D\xEDst",mergeCells:"Slou\u010Dit bu\u0148ky",minute:"Minuta",month:"M\u011Bs\xEDc",moreOptions:"Dal\u0161\xED mo\u017Enosti",moveColumnAfter:"P\u0159esunout sloupec na dal\u0161\xED pozici",moveColumnBefore:"P\u0159esunout sloupec na p\u0159edchoz\xED pozici",moveRowDown:"P\u0159esunout \u0159\xE1dek dol\u016F",moveRowUp:"P\u0159esunout \u0159\xE1dek nahoru",mute:"Ztlumit",nextDecade:"Dal\u0161\xED desetilet\xED",nextMonth:"Dal\u0161\xED m\u011Bs\xEDc",nextPage:"Dal\u0161\xED str\xE1nka",nextSlide:"Dal\u0161\xED slide",nextVideo:"Dal\u0161\xED video",nextYear:"Dal\u0161\xED rok",noData:"\u017D\xE1dn\xE1 data",noOptions:"\u017D\xE1dn\xE9 mo\u017Enosti",noResults:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED v\xFDsledky",noSuggestions:"\u017D\xE1dn\xE9 n\xE1vrhy",notCompleted:"Nedokon\u010Deno",now:"Nyn\xED",numCharacters:e=>e===1?"1 znak":e>=2&&e<=4?`${e} znaky`:`${e} znak\u016F`,numCharactersRemaining:e=>e===1?"1 zb\xFDvaj\xEDc\xED znak":e>=2&&e<=4?`${e} zb\xFDvaj\xEDc\xED znaky`:`${e} zb\xFDvaj\xEDc\xEDch znak\u016F`,numOptionsAvailable:e=>e===0?"Nejsou k dispozici \u017E\xE1dn\xE9 mo\u017Enosti":e===1?"K dispozici je 1 mo\u017Enost":e>=2&&e<=4?`K dispozici jsou ${e} mo\u017Enosti`:`K dispozici je ${e} mo\u017Enost\xED`,numOptionsSelected:e=>e===0?"Nejsou vybr\xE1ny \u017E\xE1dn\xE9 mo\u017Enosti":e===1?"Je vybr\xE1na jedna mo\u017Enost":`Po\u010Det vybran\xFDch mo\u017Enost\xED: ${e}`,numRowsCopied:e=>e===1?"Byl zkop\xEDrov\xE1n 1 \u0159\xE1dek":e>=2&&e<=4?`Byly zkop\xEDrov\xE1ny ${e} \u0159\xE1dky`:`Bylo zkop\xEDrov\xE1no ${e} \u0159\xE1dk\u016F`,numRowsSelected:e=>e===1?"Je vybr\xE1n 1 \u0159\xE1dek":e>=2&&e<=4?`Jsou vybr\xE1ny ${e} \u0159\xE1dky`:`Je vybr\xE1no ${e} \u0159\xE1dk\u016F`,openInNewTab:"Otev\u0159\xEDt na nov\xE9 kart\u011B",openLink:"Otev\u0159\xEDt odkaz",optionPosition:(e,t,o)=>`${e}, ${t} z ${o}`,optionsLoadError:"Mo\u017Enosti se nepoda\u0159ilo na\u010D\xEDst",orderedList:"\u010C\xEDslovan\xFD seznam",outdent:"Zmen\u0161it odsazen\xED",pageXOfY:(e,t)=>`Str\xE1nka ${e} z ${t}`,pagination:"Str\xE1nkov\xE1n\xED",paragraph:"Odstavec",pasteAsPlainText:"Vlo\u017Eit jako prost\xFD text",pause:"Pozastavit",pauseAnimation:"Pozastavit animaci",pictureInPicture:"Obraz v obraze",pinLeft:"P\u0159ipnout vlevo",pinRight:"P\u0159ipnout vpravo",play:"P\u0159ehr\xE1t",playAnimation:"P\u0159ehr\xE1t animaci",playbackSpeed:"Rychlost p\u0159ehr\xE1v\xE1n\xED",playlist:"Playlist",pm:"odp.",previousDecade:"P\u0159edchoz\xED desetilet\xED",previousMonth:"P\u0159edchoz\xED m\u011Bs\xEDc",previousPage:"P\u0159edchoz\xED str\xE1nka",previousSlide:"P\u0159edchoz\xED slide",previousVideo:"P\u0159edchoz\xED video",previousYear:"P\u0159edchoz\xED rok",progress:"Pr\u016Fb\u011Bh",rangeTooLong:e=>e===1?"Vyberte rozsah nejv\xFD\u0161e 1 den":e>=2&&e<=4?`Vyberte rozsah nejv\xFD\u0161e ${e} dny`:`Vyberte rozsah nejv\xFD\u0161e ${e} dn\u016F`,rangeTooShort:e=>e===1?"Vyberte rozsah dlouh\xFD alespo\u0148 1 den":e>=2&&e<=4?`Vyberte rozsah dlouh\xFD alespo\u0148 ${e} dny`:`Vyberte rozsah dlouh\xFD alespo\u0148 ${e} dn\u016F`,readonly:"Jen pro \u010Dten\xED",redo:"Znovu",remove:"Odstranit",removeLink:"Odebrat odkaz",resetColumns:"Obnovit sloupce",resize:"Zm\u011Bnit velikost",resizeColumn:"Zm\u011Bnit \u0161\xED\u0159ku sloupce",row:"\u0158\xE1dek",rowsAndColumns:(e,t)=>`\u0158\xE1dky: ${e}, sloupce: ${t}`,rowsPerPage:"\u0158\xE1dk\u016F na str\xE1nku",scrollableRegion:"Posunovateln\xE1 oblast",scrollToEnd:"Scrollovat na konec",scrollToStart:"Scrollovat na za\u010D\xE1tek",search:"Hledat",second:"Sekunda",seek:"P\u0159ej\xEDt",seekProgress:(e,t)=>`${e} z ${t}`,selectAColorFromTheScreen:"Vybrat barvu z obrazovky",selectAllRows:"Vybrat v\u0161echny \u0159\xE1dky",selectCell:"Vybrat bu\u0148ku",selected:"Vybr\xE1no",selectedDateLabel:e=>`Vybr\xE1no: ${e}`,selectedRangeLabel:e=>`Vybran\xFD rozsah: ${e}`,selectGroup:"Vybrat skupinu",selectionCleared:"V\xFDb\u011Br zru\u0161en",selectRow:"Vybrat \u0159\xE1dek",selectTable:"Vybrat tabulku",showingNofMRows:(e,t)=>`Zobrazeno ${e} z ${t} \u0159\xE1dk\u016F`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} z ${o}`,showPassword:"Zobrazit heslo",slideNum:e=>`Slide ${e}`,sortAscending:"Se\u0159adit vzestupn\u011B",sortColumn:"Se\u0159adit sloupec",sortDescending:"Se\u0159adit sestupn\u011B",splitCell:"Rozd\u011Blit bu\u0148ku",startDate:"Datum zah\xE1jen\xED",steps:"Kroky",stepXOfY:(e,t)=>`Krok ${e} z ${t}`,strikethrough:"P\u0159e\u0161krtnut\xE9",subscript:"Doln\xED index",suggestions:"N\xE1vrhy",suggestionsAvailable:e=>e===1?"K dispozici je 1 n\xE1vrh":e>=2&&e<=4?`K dispozici jsou ${e} n\xE1vrhy`:`K dispozici je ${e} n\xE1vrh\u016F`,suggestionsLoadError:"N\xE1vrhy se nepoda\u0159ilo na\u010D\xEDst",superscript:"Horn\xED index",tableInserted:"Tabulka vlo\u017Eena",tableOptions:"Mo\u017Enosti tabulky",tableSize:"Velikost tabulky",tagAdded:e=>`${e} p\u0159id\xE1no`,tagAlreadyAdded:e=>`\u0160t\xEDtek ${e} ji\u017E existuje`,tagInputKeyboardHelp:"Stisknut\xEDm Backspace nebo Delete tento \u0161t\xEDtek odeberete.",tagRemoved:e=>`${e} odebr\xE1no`,textColor:"Barva textu",textStyle:"Styl textu",time:"\u010Cas",timeInputKeyboardHelp:"Pomoc\xED \u0161ipek zm\u011B\u0148te hodnoty; stisknut\xEDm Alt+\u0160ipka dol\u016F otev\u0159ete v\xFDb\u011Br \u010Dasu.",title:"N\xE1zev",today:"Dnes",toggleColorFormat:"P\u0159epnout form\xE1t barvy",toggleHeaderColumn:"Sloupec z\xE1hlav\xED",toggleHeaderRow:"\u0158\xE1dek z\xE1hlav\xED",tooFewTags:e=>e===1?"P\u0159idejte alespo\u0148 1 \u0161t\xEDtek":e>=2&&e<=4?`P\u0159idejte alespo\u0148 ${e} \u0161t\xEDtky`:`P\u0159idejte alespo\u0148 ${e} \u0161t\xEDtk\u016F`,tooManyTags:e=>e===1?"P\u0159idejte nejv\xFD\u0161e 1 \u0161t\xEDtek":e>=2&&e<=4?`P\u0159idejte nejv\xFD\u0161e ${e} \u0161t\xEDtky`:`P\u0159idejte nejv\xFD\u0161e ${e} \u0161t\xEDtk\u016F`,underline:"Podtr\u017Een\xE9",undo:"Zp\u011Bt",unmute:"Zapnout zvuk",unpin:"Odepnout",unpinColumn:"Odepnout sloupec",url:"URL",videoPlayer:"P\u0159ehr\xE1va\u010D videa",volume:"Hlasitost",wrapTextEnd:"Obr\xE1zek na konci, text obt\xE9k\xE1",wrapTextStart:"Obr\xE1zek na za\u010D\xE1tku, text obt\xE9k\xE1",year:"Rok",zoomIn:"P\u0159ibl\xED\u017Eit",zoomOut:"Odd\xE1lit"};co(Nl);var Zt=()=>({checkValidity(e){let t=e.input,o={message:"",isValid:!0,invalidKeys:[]};if(!t)return o;let a=!0;if("checkValidity"in t&&(a=t.checkValidity()),a)return o;if(o.isValid=!1,"validationMessage"in t&&(o.message=t.validationMessage),!("validity"in t))return o.invalidKeys.push("customError"),o;for(let n in t.validity){if(n==="valid")continue;let i=n;t.validity[i]&&o.invalidKeys.push(i)}return o}});var wa=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};var xa=globalThis,ka=xa.ShadowRoot&&(xa.ShadyCSS===void 0||xa.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,lr=Symbol(),Ii=new WeakMap,Vo=class{constructor(t,o,a){if(this._$cssResult$=!0,a!==lr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=o}get styleSheet(){let t=this.o,o=this.t;if(ka&&t===void 0){let a=o!==void 0&&o.length===1;a&&(t=Ii.get(o)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),a&&Ii.set(o,t))}return t}toString(){return this.cssText}},Oi=e=>new Vo(typeof e=="string"?e:e+"",void 0,lr),q=(e,...t)=>{let o=e.length===1?e[0]:t.reduce((a,n,i)=>a+(d=>{if(d._$cssResult$===!0)return d.cssText;if(typeof d=="number")return d;throw Error("Value passed to 'css' function must be a 'css' function result: "+d+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+e[i+1],e[0]);return new Vo(o,e,lr)},ji=(e,t)=>{if(ka)e.adoptedStyleSheets=t.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of t){let a=document.createElement("style"),n=xa.litNonce;n!==void 0&&a.setAttribute("nonce",n),a.textContent=o.cssText,e.appendChild(a)}},cr=ka?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let o="";for(let a of t.cssRules)o+=a.cssText;return Oi(o)})(e):e;var{is:Bl,defineProperty:Ul,getOwnPropertyDescriptor:Vl,getOwnPropertyNames:Hl,getOwnPropertySymbols:ql,getPrototypeOf:Wl}=Object,za=globalThis,Ni=za.trustedTypes,Zl=Ni?Ni.emptyScript:"",Kl=za.reactiveElementPolyfillSupport,Ho=(e,t)=>e,qo={toAttribute(e,t){switch(t){case Boolean:e=e?Zl:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let o=e;switch(t){case Boolean:o=e!==null;break;case Number:o=e===null?null:Number(e);break;case Object:case Array:try{o=JSON.parse(e)}catch{o=null}}return o}},Ca=(e,t)=>!Bl(e,t),Bi={attribute:!0,type:String,converter:qo,reflect:!1,useDefault:!1,hasChanged:Ca};Symbol.metadata??=Symbol("metadata"),za.litPropertyMetadata??=new WeakMap;var It=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,o=Bi){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(t,o),!o.noAccessor){let a=Symbol(),n=this.getPropertyDescriptor(t,a,o);n!==void 0&&Ul(this.prototype,t,n)}}static getPropertyDescriptor(t,o,a){let{get:n,set:i}=Vl(this.prototype,t)??{get(){return this[o]},set(d){this[o]=d}};return{get:n,set(d){let f=n?.call(this);i?.call(this,d),this.requestUpdate(t,f,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Bi}static _$Ei(){if(this.hasOwnProperty(Ho("elementProperties")))return;let t=Wl(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Ho("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ho("properties"))){let o=this.properties,a=[...Hl(o),...ql(o)];for(let n of a)this.createProperty(n,o[n])}let t=this[Symbol.metadata];if(t!==null){let o=litPropertyMetadata.get(t);if(o!==void 0)for(let[a,n]of o)this.elementProperties.set(a,n)}this._$Eh=new Map;for(let[o,a]of this.elementProperties){let n=this._$Eu(o,a);n!==void 0&&this._$Eh.set(n,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let o=[];if(Array.isArray(t)){let a=new Set(t.flat(1/0).reverse());for(let n of a)o.unshift(cr(n))}else t!==void 0&&o.push(cr(t));return o}static _$Eu(t,o){let a=o.attribute;return a===!1?void 0:typeof a=="string"?a:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,o=this.constructor.elementProperties;for(let a of o.keys())this.hasOwnProperty(a)&&(t.set(a,this[a]),delete this[a]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ji(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,o,a){this._$AK(t,a)}_$ET(t,o){let a=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,a);if(n!==void 0&&a.reflect===!0){let i=(a.converter?.toAttribute!==void 0?a.converter:qo).toAttribute(o,a.type);this._$Em=t,i==null?this.removeAttribute(n):this.setAttribute(n,i),this._$Em=null}}_$AK(t,o){let a=this.constructor,n=a._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let i=a.getPropertyOptions(n),d=typeof i.converter=="function"?{fromAttribute:i.converter}:i.converter?.fromAttribute!==void 0?i.converter:qo;this._$Em=n;let f=d.fromAttribute(o,i.type);this[n]=f??this._$Ej?.get(n)??f,this._$Em=null}}requestUpdate(t,o,a,n=!1,i){if(t!==void 0){let d=this.constructor;if(n===!1&&(i=this[t]),a??=d.getPropertyOptions(t),!((a.hasChanged??Ca)(i,o)||a.useDefault&&a.reflect&&i===this._$Ej?.get(t)&&!this.hasAttribute(d._$Eu(t,a))))return;this.C(t,o,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,o,{useDefault:a,reflect:n,wrapped:i},d){a&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,d??o??this[t]),i!==!0||d!==void 0)||(this._$AL.has(t)||(this.hasUpdated||a||(o=void 0),this._$AL.set(t,o)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,i]of this._$Ep)this[n]=i;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[n,i]of a){let{wrapped:d}=i,f=this[n];d!==!0||this._$AL.has(n)||f===void 0||this.C(n,void 0,i,f)}}let t=!1,o=this._$AL;try{t=this.shouldUpdate(o),t?(this.willUpdate(o),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(o)):this._$EM()}catch(a){throw t=!1,this._$EM(),a}t&&this._$AE(o)}willUpdate(t){}_$AE(t){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(t){}firstUpdated(t){}};It.elementStyles=[],It.shadowRootOptions={mode:"open"},It[Ho("elementProperties")]=new Map,It[Ho("finalized")]=new Map,Kl?.({ReactiveElement:It}),(za.reactiveElementVersions??=[]).push("2.1.2");var pr=globalThis,Ui=e=>e,Sa=pr.trustedTypes,Vi=Sa?Sa.createPolicy("lit-html",{createHTML:e=>e}):void 0,ur="$lit$",Ot=`lit$${Math.random().toFixed(9).slice(2)}$`,hr="?"+Ot,Gl=`<${hr}>`,ho=document,Zo=()=>ho.createComment(""),Ko=e=>e===null||typeof e!="object"&&typeof e!="function",mr=Array.isArray,Gi=e=>mr(e)||typeof e?.[Symbol.iterator]=="function",dr=`[ 	
\f\r]`,Wo=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Hi=/-->/g,qi=/>/g,po=RegExp(`>|${dr}(?:([^\\s"'>=/]+)(${dr}*=${dr}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Wi=/'/g,Zi=/"/g,Yi=/^(?:script|style|textarea|title)$/i,fr=e=>(t,...o)=>({_$litType$:e,strings:t,values:o}),N=fr(1),Xi=fr(2),Ji=fr(3),Ye=Symbol.for("lit-noChange"),Pe=Symbol.for("lit-nothing"),Ki=new WeakMap,uo=ho.createTreeWalker(ho,129);function Qi(e,t){if(!mr(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Vi!==void 0?Vi.createHTML(t):t}var en=(e,t)=>{let o=e.length-1,a=[],n,i=t===2?"<svg>":t===3?"<math>":"",d=Wo;for(let f=0;f<o;f++){let v=e[f],y,w,k=-1,S=0;for(;S<v.length&&(d.lastIndex=S,w=d.exec(v),w!==null);)S=d.lastIndex,d===Wo?w[1]==="!--"?d=Hi:w[1]!==void 0?d=qi:w[2]!==void 0?(Yi.test(w[2])&&(n=RegExp("</"+w[2],"g")),d=po):w[3]!==void 0&&(d=po):d===po?w[0]===">"?(d=n??Wo,k=-1):w[1]===void 0?k=-2:(k=d.lastIndex-w[2].length,y=w[1],d=w[3]===void 0?po:w[3]==='"'?Zi:Wi):d===Zi||d===Wi?d=po:d===Hi||d===qi?d=Wo:(d=po,n=void 0);let L=d===po&&e[f+1].startsWith("/>")?" ":"";i+=d===Wo?v+Gl:k>=0?(a.push(y),v.slice(0,k)+ur+v.slice(k)+Ot+L):v+Ot+(k===-2?f:L)}return[Qi(e,i+(e[o]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),a]},Go=class e{constructor({strings:t,_$litType$:o},a){let n;this.parts=[];let i=0,d=0,f=t.length-1,v=this.parts,[y,w]=en(t,o);if(this.el=e.createElement(y,a),uo.currentNode=this.el.content,o===2||o===3){let k=this.el.content.firstChild;k.replaceWith(...k.childNodes)}for(;(n=uo.nextNode())!==null&&v.length<f;){if(n.nodeType===1){if(n.hasAttributes())for(let k of n.getAttributeNames())if(k.endsWith(ur)){let S=w[d++],L=n.getAttribute(k).split(Ot),R=/([.?@])?(.*)/.exec(S);v.push({type:1,index:i,name:R[2],strings:L,ctor:R[1]==="."?La:R[1]==="?"?Ea:R[1]==="@"?Aa:fo}),n.removeAttribute(k)}else k.startsWith(Ot)&&(v.push({type:6,index:i}),n.removeAttribute(k));if(Yi.test(n.tagName)){let k=n.textContent.split(Ot),S=k.length-1;if(S>0){n.textContent=Sa?Sa.emptyScript:"";for(let L=0;L<S;L++)n.append(k[L],Zo()),uo.nextNode(),v.push({type:2,index:++i});n.append(k[S],Zo())}}}else if(n.nodeType===8)if(n.data===hr)v.push({type:2,index:i});else{let k=-1;for(;(k=n.data.indexOf(Ot,k+1))!==-1;)v.push({type:7,index:i}),k+=Ot.length-1}i++}}static createElement(t,o){let a=ho.createElement("template");return a.innerHTML=t,a}};function mo(e,t,o=e,a){if(t===Ye)return t;let n=a!==void 0?o._$Co?.[a]:o._$Cl,i=Ko(t)?void 0:t._$litDirective$;return n?.constructor!==i&&(n?._$AO?.(!1),i===void 0?n=void 0:(n=new i(e),n._$AT(e,o,a)),a!==void 0?(o._$Co??=[])[a]=n:o._$Cl=n),n!==void 0&&(t=mo(e,n._$AS(e,t.values),n,a)),t}var $a=class{constructor(t,o){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:o},parts:a}=this._$AD,n=(t?.creationScope??ho).importNode(o,!0);uo.currentNode=n;let i=uo.nextNode(),d=0,f=0,v=a[0];for(;v!==void 0;){if(d===v.index){let y;v.type===2?y=new Po(i,i.nextSibling,this,t):v.type===1?y=new v.ctor(i,v.name,v.strings,this,t):v.type===6&&(y=new Ta(i,this,t)),this._$AV.push(y),v=a[++f]}d!==v?.index&&(i=uo.nextNode(),d++)}return uo.currentNode=ho,n}p(t){let o=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(t,a,o),o+=a.strings.length-2):a._$AI(t[o])),o++}},Po=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,o,a,n){this.type=2,this._$AH=Pe,this._$AN=void 0,this._$AA=t,this._$AB=o,this._$AM=a,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,o=this._$AM;return o!==void 0&&t?.nodeType===11&&(t=o.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,o=this){t=mo(this,t,o),Ko(t)?t===Pe||t==null||t===""?(this._$AH!==Pe&&this._$AR(),this._$AH=Pe):t!==this._$AH&&t!==Ye&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Gi(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Pe&&Ko(this._$AH)?this._$AA.nextSibling.data=t:this.T(ho.createTextNode(t)),this._$AH=t}$(t){let{values:o,_$litType$:a}=t,n=typeof a=="number"?this._$AC(t):(a.el===void 0&&(a.el=Go.createElement(Qi(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===n)this._$AH.p(o);else{let i=new $a(n,this),d=i.u(this.options);i.p(o),this.T(d),this._$AH=i}}_$AC(t){let o=Ki.get(t.strings);return o===void 0&&Ki.set(t.strings,o=new Go(t)),o}k(t){mr(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,a,n=0;for(let i of t)n===o.length?o.push(a=new e(this.O(Zo()),this.O(Zo()),this,this.options)):a=o[n],a._$AI(i),n++;n<o.length&&(this._$AR(a&&a._$AB.nextSibling,n),o.length=n)}_$AR(t=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);t!==this._$AB;){let a=Ui(t).nextSibling;Ui(t).remove(),t=a}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},fo=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,o,a,n,i){this.type=1,this._$AH=Pe,this._$AN=void 0,this.element=t,this.name=o,this._$AM=n,this.options=i,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=Pe}_$AI(t,o=this,a,n){let i=this.strings,d=!1;if(i===void 0)t=mo(this,t,o,0),d=!Ko(t)||t!==this._$AH&&t!==Ye,d&&(this._$AH=t);else{let f=t,v,y;for(t=i[0],v=0;v<i.length-1;v++)y=mo(this,f[a+v],o,v),y===Ye&&(y=this._$AH[v]),d||=!Ko(y)||y!==this._$AH[v],y===Pe?t=Pe:t!==Pe&&(t+=(y??"")+i[v+1]),this._$AH[v]=y}d&&!n&&this.j(t)}j(t){t===Pe?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},La=class extends fo{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Pe?void 0:t}},Ea=class extends fo{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Pe)}},Aa=class extends fo{constructor(t,o,a,n,i){super(t,o,a,n,i),this.type=5}_$AI(t,o=this){if((t=mo(this,t,o,0)??Pe)===Ye)return;let a=this._$AH,n=t===Pe&&a!==Pe||t.capture!==a.capture||t.once!==a.once||t.passive!==a.passive,i=t!==Pe&&(a===Pe||n);n&&this.element.removeEventListener(this.name,this,a),i&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Ta=class{constructor(t,o,a){this.element=t,this.type=6,this._$AN=void 0,this._$AM=o,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(t){mo(this,t)}},tn={M:ur,P:Ot,A:hr,C:1,L:en,R:$a,D:Gi,V:mo,I:Po,H:fo,N:Ea,U:Aa,B:La,F:Ta},Yl=pr.litHtmlPolyfillSupport;Yl?.(Go,Po),(pr.litHtmlVersions??=[]).push("3.3.3");var on=(e,t,o)=>{let a=o?.renderBefore??t,n=a._$litPart$;if(n===void 0){let i=o?.renderBefore??null;a._$litPart$=n=new Po(t.insertBefore(Zo(),i),i,void 0,o??{})}return n._$AI(e),n};var gr=globalThis,Kt=class extends It{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=on(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ye}};Kt._$litElement$=!0,Kt.finalized=!0,gr.litElementHydrateSupport?.({LitElement:Kt});var Xl=gr.litElementPolyfillSupport;Xl?.({LitElement:Kt});(gr.litElementVersions??=[]).push("4.2.2");var X=e=>(t,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};var Jl={attribute:!0,type:String,converter:qo,reflect:!1,hasChanged:Ca},Ql=(e=Jl,t,o)=>{let{kind:a,metadata:n}=o,i=globalThis.litPropertyMetadata.get(n);if(i===void 0&&globalThis.litPropertyMetadata.set(n,i=new Map),a==="setter"&&((e=Object.create(e)).wrapped=!0),i.set(o.name,e),a==="accessor"){let{name:d}=o;return{set(f){let v=t.get.call(this);t.set.call(this,f),this.requestUpdate(d,v,e,!0,f)},init(f){return f!==void 0&&this.C(d,void 0,e,f),f}}}if(a==="setter"){let{name:d}=o;return function(f){let v=this[d];t.call(this,f),this.requestUpdate(d,v,e,!0,f)}}throw Error("Unsupported decorator location: "+a)};function m(e){return(t,o)=>typeof o=="object"?Ql(e,t,o):((a,n,i)=>{let d=n.hasOwnProperty(i);return n.constructor.createProperty(i,a),d?Object.getOwnPropertyDescriptor(n,i):void 0})(e,t,o)}function we(e){return m({...e,state:!0,attribute:!1})}var go=(e,t,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,o),o);function Q(e,t){return(o,a,n)=>{let i=d=>d.renderRoot?.querySelector(e)??null;if(t){let{get:d,set:f}=typeof a=="object"?o:n??(()=>{let v=Symbol();return{get(){return this[v]},set(y){this[v]=y}}})();return go(o,a,{get(){let v=d.call(this);return v===void 0&&(v=i(this),(v!==null||this.hasUpdated)&&f.call(this,v)),v}})}return go(o,a,{get(){return i(this)}})}}var ec=q`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`,tc=/;\s+$/;function oc(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function an(e){let{property:t,value:o,element:a}=e;if(o){let n=a.getAttribute("style")||"";n&&(n.match(tc)||(n+=";"),n+=" ");let i=`${t}: ${o}`;return n.includes(i)?void 0:`${n}${i};`}return null}var Ma,ae=class extends Kt{constructor(){super(),Di(this,Ma,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,o)=>{if(this.internals?.states)try{o?this.internals.states.add(t):this.internals.states.delete(t)}catch(a){if(String(a).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw a}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,o]of e.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${o.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[ec,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,o){Pi(this,Ma)||(this.constructor.elementProperties.forEach((a,n)=>{a.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),Ri(this,Ma,!0)),super.attributeChangedCallback(e,t,o)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,o)=>{e.has(o)&&this[o]==null&&(this[o]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=t,this.dispatchEvent(o)}throw t}}setStyle(e,t){if(!this.style){let o=an({property:oc(e),value:t,element:this});o&&this.setAttribute("style",o);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let o=an({property:e,value:t,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};Ma=new WeakMap;c([m()],ae.prototype,"dir",2);c([m()],ae.prototype,"lang",2);c([m({type:Boolean,reflect:!0,attribute:"did-ssr"})],ae.prototype,"didSSR",2);var ac=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),ke=class extends ae{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new wa))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[ac()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let o of t.observedAttributes)e.add(o);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let o of e)t.append(this.name,o);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],o=e[1],a=e[2];a||(a=this.validationTarget),this.internals.setValidity(t,o,a||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&o),this.customStates.set("user-valid",t&&o)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,o]=e;this.internals.setFormValue(t,o)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},o=this.validationTarget||this.input||void 0,a="";for(let n of e){let{isValid:i,message:d,invalidKeys:f}=n.checkValidity(this);i||(a||(a=d),f?.length>=0&&f.forEach(v=>t[v]=!0))}a||(a=this.validationMessage),this.setValidity(t,a,o)}};ke.formAssociated=!0;c([m({reflect:!0})],ke.prototype,"name",2);c([m({type:Boolean})],ke.prototype,"disabled",2);c([m({state:!0,attribute:!1})],ke.prototype,"valueHasChanged",2);c([m({state:!0,attribute:!1})],ke.prototype,"hasInteracted",2);c([m({attribute:"custom-error",reflect:!0})],ke.prototype,"customError",2);c([m({attribute:!1,state:!0,type:Object})],ke.prototype,"validity",1);var rn={small:"s",medium:"m",large:"l"},nn=new Set;function qe(e,t){t in rn&&!nn.has(`${e}:${t}`)&&(nn.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${rn[t]}" instead. The long-form value will be removed in the next major version.`))}var We=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=o=>{let a=o.target;(this.slotNames.includes("[default]")&&!a.name||a.name&&this.slotNames.includes(a.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};var Ie=q`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`;var sn=q`
  @layer wa-component {
    :host {
      display: inline-block;

      /* Workaround because Chrome doesn't like :host(:has()) below
       * https://issues.chromium.org/issues/40062355
       * Firefox doesn't like this nested rule, so both are needed */
      &:has(wa-badge) {
        position: relative;
      }
    }

    /* Apply relative positioning only when needed to position wa-badge
     * This avoids creating a new stacking context for every button */
    :host(:has(wa-badge)) {
      position: relative;
    }
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    transition-property: background, border, box-shadow, color, opacity, transform;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    transform-origin: center;
    cursor: pointer;
    padding: 0 var(--wa-form-control-padding-inline);
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--wa-font-weight-action);
    height: var(--wa-form-control-height);
    width: 100%;

    background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));

    border-color: transparent;
    color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-form-control-border-radius));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-form-control-border-radius));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-form-control-border-radius));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-form-control-border-radius));
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
  }

  /* Hover and active transforms */
  .button:not(.disabled):not(.loading) {
    @media (hover: hover) {
      &:hover {
        transform: var(--wa-button-transform-hover);
      }
    }
    &:active {
      transform: var(--wa-button-transform-active);
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover,
      &:active {
        transform: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled-outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='accent']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
        var(--wa-color-mix-active)
      );
    }
  }

  /* Focus states */
  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled state */
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    /* When disabled, prevent mouse events from bubbling up from children */
    .button {
      pointer-events: none;
    }
  }

  /* Keep it last so Safari doesn't stop parsing this block */
  .button::-moz-focus-inner {
    border: 0;
  }

  /* Icon buttons */
  .button.is-icon-button {
    outline-offset: 2px;
    width: var(--wa-form-control-height);
    aspect-ratio: 1;
  }

  /* Icon buttons with a caret need to grow to fit both the icon and the caret */
  .button.is-icon-button.caret {
    width: auto;
    aspect-ratio: auto;
    min-width: var(--wa-form-control-height);
  }

  /* Pill modifier */
  :host([pill]) .button {
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-border-radius-pill));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-border-radius-pill));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-border-radius-pill));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-border-radius-pill));
  }

  /*
   * Label
   */

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .label {
    display: inline-block;
  }

  .is-icon-button .label {
    display: flex;
    justify-content: center;
  }

  .label::slotted(wa-icon) {
    align-self: center;
  }

  /*
   * Caret modifier
   */

  wa-icon[part='caret'] {
    display: flex;
    align-self: center;
    align-items: center;

    &::part(svg) {
      width: 0.875em;
      height: 0.875em;
    }

    .button:has(&) .end {
      display: none;
    }
  }

  /*
   * Loading modifier
   */

  .loading {
    position: relative;
    cursor: wait;

    .start,
    .label,
    .end,
    .caret {
      /* Hidden with opacity, not visibility, so the label stays in the accessibility tree */
      opacity: 0;

      /* Unlike visibility: hidden, opacity leaves the content clickable */
      pointer-events: none;
    }

    wa-spinner {
      --indicator-color: currentColor;
      --track-color: color-mix(in oklab, currentColor, transparent 90%);

      position: absolute;
      font-size: 1em;
      height: 1em;
      width: 1em;
      top: calc(50% - 0.5em);
      left: calc(50% - 0.5em);
    }
  }

  /*
   * Badges
   */

  .button ::slotted(wa-badge) {
    border-color: var(--wa-color-surface-default);
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host(:dir(rtl)) ::slotted(wa-badge) {
    translate: -50% -50%;
  }

  /*
  * Button spacing
  */

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.75em;
  }

  slot[name='end']::slotted(*),
  .button:not(.visually-hidden-label) [part='caret'] {
    margin-inline-start: 0.75em;
  }
`;var Gt=q`
  :where(:root),
  .wa-neutral,
  :host([variant='neutral']) {
    --wa-color-fill-loud: var(--wa-color-neutral-fill-loud);
    --wa-color-fill-normal: var(--wa-color-neutral-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-neutral-fill-quiet);
    --wa-color-border-loud: var(--wa-color-neutral-border-loud);
    --wa-color-border-normal: var(--wa-color-neutral-border-normal);
    --wa-color-border-quiet: var(--wa-color-neutral-border-quiet);
    --wa-color-on-loud: var(--wa-color-neutral-on-loud);
    --wa-color-on-normal: var(--wa-color-neutral-on-normal);
    --wa-color-on-quiet: var(--wa-color-neutral-on-quiet);
  }

  .wa-brand,
  :host([variant='brand']) {
    --wa-color-fill-loud: var(--wa-color-brand-fill-loud);
    --wa-color-fill-normal: var(--wa-color-brand-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-brand-fill-quiet);
    --wa-color-border-loud: var(--wa-color-brand-border-loud);
    --wa-color-border-normal: var(--wa-color-brand-border-normal);
    --wa-color-border-quiet: var(--wa-color-brand-border-quiet);
    --wa-color-on-loud: var(--wa-color-brand-on-loud);
    --wa-color-on-normal: var(--wa-color-brand-on-normal);
    --wa-color-on-quiet: var(--wa-color-brand-on-quiet);
  }

  .wa-success,
  :host([variant='success']) {
    --wa-color-fill-loud: var(--wa-color-success-fill-loud);
    --wa-color-fill-normal: var(--wa-color-success-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-success-fill-quiet);
    --wa-color-border-loud: var(--wa-color-success-border-loud);
    --wa-color-border-normal: var(--wa-color-success-border-normal);
    --wa-color-border-quiet: var(--wa-color-success-border-quiet);
    --wa-color-on-loud: var(--wa-color-success-on-loud);
    --wa-color-on-normal: var(--wa-color-success-on-normal);
    --wa-color-on-quiet: var(--wa-color-success-on-quiet);
  }

  .wa-warning,
  :host([variant='warning']) {
    --wa-color-fill-loud: var(--wa-color-warning-fill-loud);
    --wa-color-fill-normal: var(--wa-color-warning-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-warning-fill-quiet);
    --wa-color-border-loud: var(--wa-color-warning-border-loud);
    --wa-color-border-normal: var(--wa-color-warning-border-normal);
    --wa-color-border-quiet: var(--wa-color-warning-border-quiet);
    --wa-color-on-loud: var(--wa-color-warning-on-loud);
    --wa-color-on-normal: var(--wa-color-warning-on-normal);
    --wa-color-on-quiet: var(--wa-color-warning-on-quiet);
  }

  .wa-danger,
  :host([variant='danger']) {
    --wa-color-fill-loud: var(--wa-color-danger-fill-loud);
    --wa-color-fill-normal: var(--wa-color-danger-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-danger-fill-quiet);
    --wa-color-border-loud: var(--wa-color-danger-border-loud);
    --wa-color-border-normal: var(--wa-color-danger-border-normal);
    --wa-color-border-quiet: var(--wa-color-danger-border-quiet);
    --wa-color-on-loud: var(--wa-color-danger-on-loud);
    --wa-color-on-normal: var(--wa-color-danger-on-normal);
    --wa-color-on-quiet: var(--wa-color-danger-on-quiet);
  }
`;function G(e,t){let o={waitUntilFirstUpdate:!1,...t};return(a,n)=>{let{update:i}=a,d=Array.isArray(e)?e:[e];a.update=function(f){d.forEach(v=>{let y=v;if(f.has(y)){let w=f.get(y),k=this[y];w!==k&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[n](w,k)}}),i.call(this,f)}}}var ln={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,o)=>`${e} moved to position ${t} of ${o}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,o)=>`${e}, ${t} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,o)=>`${e}\u2013${t} of ${o}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};co(ln);var cn=ln;var Ae=class extends ya{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};co(cn);var ht={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Do=e=>(...t)=>({_$litDirective$:e,values:t}),Yt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,o,a){this._$Ct=t,this._$AM=o,this._$Ci=a}_$AS(t,o){return this.update(t,o)}update(t,o){return this.render(...o)}};var de=Do(class extends Yt{constructor(e){if(super(e),e.type!==ht.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in t)t[a]&&!this.nt?.has(a)&&this.st.add(a);return this.render(t)}let o=e.element.classList;for(let a of this.st)a in t||(o.remove(a),this.st.delete(a));for(let a in t){let n=!!t[a];n===this.st.has(a)||this.nt?.has(a)||(n?(o.add(a),this.st.add(a)):(o.remove(a),this.st.delete(a)))}return Ye}});var J=e=>e??Pe;var pn=Symbol.for(""),rc=e=>{if(e?.r===pn)return e?._$litStatic$};var vr=(e,...t)=>({_$litStatic$:t.reduce((o,a,n)=>o+(i=>{if(i._$litStatic$!==void 0)return i._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${i}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(a)+e[n+1],e[0]),r:pn}),dn=new Map,br=e=>(t,...o)=>{let a=o.length,n,i,d=[],f=[],v,y=0,w=!1;for(;y<a;){for(v=t[y];y<a&&(i=o[y],(n=rc(i))!==void 0);)v+=n+t[++y],w=!0;y!==a&&f.push(i),d.push(v),y++}if(y===a&&d.push(t[a]),w){let k=d.join("$$lit$$");(t=dn.get(k))===void 0&&(d.raw=d,dn.set(k,t=d)),o=f}return e(t,...o)},Pa=br(N),Ph=br(Xi),Dh=br(Ji);var ce=class extends ke{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new We(this,"[default]","start","end"),this.localize=new Ae(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,Zt()]}handleSizeChange(){qe(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,a=()=>{if(o||(o=!0,window.removeEventListener("click",n),e.defaultPrevented))return;let i=this.constructLightDOMButton();this.parentElement?.append(i),i.click(),i.remove()},n=i=>{i===e&&a()};window.addEventListener("click",n),setTimeout(a)}handleInvalid(){this.dispatchEvent(new wa)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,o=!1,a=!1,n=!1;[...e].forEach(i=>{if(i.nodeType===Node.ELEMENT_NODE){let d=i;d.localName==="wa-icon"?(o=!0,t||(t=d.label!==void 0)):n=!0}else i.nodeType===Node.TEXT_NODE&&(i.textContent?.trim()||"").length>0&&(a=!0)}),this.isIconButton=o&&!a&&!n,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?vr`a`:vr`button`;return Pa`
      <${t}
        part="base button"
        class=${de({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${J(e?void 0:this.disabled)}
        type=${J(e?void 0:this.type)}
        title=${this.title}
        name=${J(e?void 0:this.name)}
        value=${J(e?void 0:this.value)}
        href=${J(e?this.href:void 0)}
        target=${J(e?this.target:void 0)}
        download=${J(e?this.download:void 0)}
        rel=${J(e&&this.rel?this.rel:void 0)}
        role=${J(e?void 0:"button")}
        aria-disabled=${J(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Pa`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Pa`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};ce.shadowRootOptions={...ke.shadowRootOptions,delegatesFocus:!0};ce.css=[sn,Gt,Ie];c([Q(".button")],ce.prototype,"button",2);c([Q("slot:not([name])")],ce.prototype,"labelSlot",2);c([we()],ce.prototype,"invalid",2);c([we()],ce.prototype,"isIconButton",2);c([m()],ce.prototype,"title",2);c([m({reflect:!0})],ce.prototype,"variant",2);c([m({reflect:!0})],ce.prototype,"appearance",2);c([m({reflect:!0})],ce.prototype,"size",2);c([G("size")],ce.prototype,"handleSizeChange",1);c([m({attribute:"with-caret",type:Boolean,reflect:!0})],ce.prototype,"withCaret",2);c([m({attribute:"with-start",type:Boolean})],ce.prototype,"withStart",2);c([m({attribute:"with-end",type:Boolean})],ce.prototype,"withEnd",2);c([m({type:Boolean})],ce.prototype,"disabled",2);c([m({type:Boolean,reflect:!0})],ce.prototype,"loading",2);c([m({type:Boolean,reflect:!0})],ce.prototype,"pill",2);c([m()],ce.prototype,"type",2);c([m({reflect:!0})],ce.prototype,"name",2);c([m({reflect:!0})],ce.prototype,"value",2);c([m({reflect:!0})],ce.prototype,"href",2);c([m()],ce.prototype,"target",2);c([m()],ce.prototype,"rel",2);c([m()],ce.prototype,"download",2);c([m({attribute:"formaction"})],ce.prototype,"formAction",2);c([m({attribute:"formenctype"})],ce.prototype,"formEnctype",2);c([m({attribute:"formmethod"})],ce.prototype,"formMethod",2);c([m({attribute:"formnovalidate",type:Boolean})],ce.prototype,"formNoValidate",2);c([m({attribute:"formtarget"})],ce.prototype,"formTarget",2);c([G("disabled",{waitUntilFirstUpdate:!0})],ce.prototype,"handleDisabledChange",1);c([G("href")],ce.prototype,"handleHrefChange",1);c([G("loading",{waitUntilFirstUpdate:!0})],ce.prototype,"handleLoadingChange",1);ce=c([X("wa-button")],ce);ce.disableWarning?.("change-in-update");var un=q`
  :host {
    --track-width: 2px;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --speed: 2s;
    --size: 1em;

    /*
      Resizing a spinner element using anything but font-size will break the animation because the animation uses em
      units. Therefore, if a spinner is used in a flex container without \`flex: none\` applied, the spinner can
      grow/shrink and break the animation. The use of \`flex: none\` on the host element prevents this by always having
      the spinner sized according to its actual dimensions.
    */
    flex: none;
    display: inline-flex;
    width: var(--size);
    height: var(--size);
  }

  svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1;
    animation: spin var(--speed) linear infinite;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - var(--track-width) / 2);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
    r: var(--radius);
    fill: none;
    stroke-width: var(--track-width);
  }

  .track {
    stroke: var(--track-color);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: calc(0.597 * var(--circumference)), calc(0.796 * var(--circumference));
    stroke-dashoffset: calc(-0.04 * var(--circumference));
    animation: dash 1.5s ease-in-out infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: calc(0.008 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.278 * var(--circumference));
    }
    100% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.987 * var(--circumference));
    }
  }
`;var Da=class extends ae{constructor(){super(...arguments),this.localize=new Ae(this)}render(){return N`
      <svg
        part="base spinner"
        role="progressbar"
        aria-label=${this.localize.term("loading")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}};Da.css=un;Da=c([X("wa-spinner")],Da);var hn=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};var mn=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};var fn=q`
  :host {
    --primary-color: currentColor;
    --primary-opacity: 1;
    --secondary-color: currentColor;
    --secondary-opacity: 0.4;
    --rotate-angle: 0deg;

    box-sizing: content-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: -0.125em;
  }

  /* #region Canvas — the box the icon is centered within (mirrors Font Awesome's icon canvas). Orthogonal to font-size. */

  /* Fixed width (default): 1.25em × 1em (20 × 16px) */
  :host(:not([canvas])),
  :host([canvas='fixed']) {
    width: 1.25em;
    height: 1em;
    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Auto: hug the icon's width. \`auto-width\` is the deprecated alias for canvas="auto". */
  :host([canvas='auto']),
  :host([auto-width]:not([canvas])) {
    width: auto;
    height: 1em;
  }

  /* Square: 1.25em × 1.25em (20 × 20px) */
  :host([canvas='square']) {
    width: 1.25em;
    height: 1.25em;
    min-width: 1.25em;
    min-height: 1.25em;
  }

  /* Roomy: 1.5em × 1.5em (24 × 24px) */
  :host([canvas='roomy']) {
    width: 1.5em;
    height: 1.5em;
    min-width: 1.5em;
    min-height: 1.5em;
  }

  /* #endregion */

  svg {
    /* NOTE: Avoid setting fill here. A stylesheet rule beats SVG presentation attributes, breaking stroke-based
       libraries like Lucide (fill="none" stroke="currentColor") and attribute-based mutators (issue #1733). The default
       library applies fill="currentColor" in its mutator instead. */
    height: 1em;
    overflow: visible;
    width: auto;

    /* Duotone colors with path-specific opacity fallback */
    path[data-duotone-primary] {
      color: var(--primary-color);
      opacity: var(--path-opacity, var(--primary-opacity));
    }

    path[data-duotone-secondary] {
      color: var(--secondary-color);
      opacity: var(--path-opacity, var(--secondary-opacity));
    }
  }

  /* Rotation */
  :host([rotate]) {
    transform: rotate(var(--rotate-angle, 0deg));
  }

  /* Flipping */
  :host([flip='x']) {
    transform: scaleX(-1);
  }
  :host([flip='y']) {
    transform: scaleY(-1);
  }
  :host([flip='both']) {
    transform: scale(-1, -1);
  }

  /* Rotation and Flipping combined */
  :host([rotate][flip='x']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleX(-1);
  }
  :host([rotate][flip='y']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleY(-1);
  }
  :host([rotate][flip='both']) {
    transform: rotate(var(--rotate-angle, 0deg)) scale(-1, -1);
  }

  /* #region Animations — ported from Font Awesome 7.3 (--fa-* props mapped to wa-icon's --* names) */

  :host([animation='beat']) {
    animation-name: beat;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='bounce']) {
    animation-name: bounce;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }

  :host([animation='fade']) {
    animation-name: fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='beat-fade']) {
    animation-name: beat-fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip']) {
    animation-name: flip;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.5s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip-360']) {
    animation-name: flip-360;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='shake']) {
    animation-name: shake;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.75s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='spin']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-pulse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, steps(8));
  }

  /* spin-reverse is FA's reverse modifier expressed as a standalone value; reverse any spin via --animation-direction: reverse */
  :host([animation='spin-reverse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, reverse);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap']) {
    animation-name: spin-snap;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-4']) {
    animation-name: spin-snap-4;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2.4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-8']) {
    animation-name: spin-snap-8;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='buzz']) {
    animation-name: buzz;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.6s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='wag']) {
    animation-name: wag;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: bottom center;
  }

  :host([animation='float']) {
    animation-name: float;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
    will-change: transform;
  }

  :host([animation='swing']) {
    animation-name: swing;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: top center;
  }

  :host([animation='jello']) {
    animation-name: jello;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
  }

  @media (prefers-reduced-motion: reduce) {
    :host([animation='beat']),
    :host([animation='bounce']),
    :host([animation='fade']),
    :host([animation='beat-fade']),
    :host([animation='flip']),
    :host([animation='flip-360']),
    :host([animation='shake']),
    :host([animation='spin']),
    :host([animation='spin-pulse']),
    :host([animation='spin-reverse']),
    :host([animation='spin-snap']),
    :host([animation='spin-snap-4']),
    :host([animation='spin-snap-8']),
    :host([animation='buzz']),
    :host([animation='wag']),
    :host([animation='float']),
    :host([animation='swing']),
    :host([animation='jello']) {
      animation: none !important;
      transition: none !important;
    }
  }

  /* #endregion */

  /* #region Keyframes — ported verbatim from Font Awesome 7.3 */

  @keyframes beat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    45% {
      transform: scale(calc(1.22 * var(--beat-scale, 1.22)));
    }
    65% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    90% {
      transform: scale(1);
    }
  }

  @keyframes bounce {
    0% {
      transform: scale(1, 1) translateY(0);
      /* No fallback by design (ported from FA 7.3): the first segment uses the user's --animation-timing or the CSS
         initial ease, while the explicit cubic-beziers on later stops drive the bounce physics. */
      animation-timing-function: var(--animation-timing);
    }
    14% {
      transform: scale(var(--bounce-start-scale-x, 1.06), var(--bounce-start-scale-y, 0.94))
        translateY(var(--bounce-anticipation, 3px));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    32% {
      transform: scale(var(--bounce-jump-scale-x, 0.94), var(--bounce-jump-scale-y, 1.12))
        translateY(calc(-1 * var(--bounce-height, 0.5em)));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    52% {
      transform: scale(1, 1) translateY(calc(-1 * var(--bounce-height, 0.5em) * 1.1));
      animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
    }
    70% {
      transform: scale(var(--bounce-land-scale-x, 1.06), var(--bounce-land-scale-y, 0.92)) translateY(0);
      animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
    }
    85% {
      transform: scale(0.98, 1.04) translateY(calc(-2px * var(--bounce-rebound, 1)));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }

  @keyframes fade {
    0% {
      opacity: 1;
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    40% {
      opacity: var(--fade-opacity, 0.4);
      transform: scale(0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes beat-fade {
    0% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    25% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    45% {
      opacity: 1;
      transform: scale(var(--beat-fade-scale, 1.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    65% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
    }
  }

  @keyframes flip {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    35% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: linear;
    }
    65% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.5));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    92% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes flip-360 {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    50% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    80% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes shake {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(35deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    20% {
      transform: rotate(-22deg) translateX(-1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    35% {
      transform: rotate(15deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    50% {
      transform: rotate(-9deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    65% {
      transform: rotate(5deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    78% {
      transform: rotate(-3deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    90% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    12% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    16.67% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    28.67% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    33.33% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    45.33% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    62% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    66.67% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    78.67% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    83.33% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    95.33% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-4 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    15% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    40% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    65% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    90% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-8 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    9% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    12.5% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    21.5% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    34% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    37.5% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    46.5% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    59% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    62.5% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    71.5% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    84% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    87.5% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    96.5% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes buzz {
    0% {
      transform: translateX(0) rotate(0deg);
      animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
    }
    5% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.5deg);
    }
    10% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.5deg);
    }
    15% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.3deg);
    }
    20% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.3deg);
    }
    25% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.7)) rotate(0.2deg);
    }
    30% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
    }
    35% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.4)) rotate(0.1deg);
    }
    40% {
      transform: translateX(0) rotate(0deg);
    }
    100% {
      transform: translateX(0) rotate(0deg);
    }
  }

  @keyframes wag {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    12% {
      transform: rotate(var(--wag-angle, 12deg));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    24% {
      transform: rotate(2deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    36% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.85));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    48% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    58% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.6));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes float {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    15% {
      transform: translateY(calc(-0.4 * var(--float-height, 6px))) translateX(var(--float-drift, 1px))
        rotate(var(--float-tilt, 1deg)) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    35% {
      transform: translateY(calc(-1 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-stretch-x, 0.98), var(--float-stretch-y, 1.03));
      animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
    }
    50% {
      transform: translateY(calc(-0.92 * var(--float-height, 6px))) translateX(calc(-0.5 * var(--float-drift, 1px)))
        rotate(calc(-0.5 * var(--float-tilt, 1deg))) scale(0.995, 1.01);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    70% {
      transform: translateY(calc(-0.3 * var(--float-height, 6px))) translateX(calc(-1 * var(--float-drift, 1px)))
        rotate(calc(-1 * var(--float-tilt, 1deg))) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    90% {
      transform: translateY(calc(0.05 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(var(--swing-angle, 22deg));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    18% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.85));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    28% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.65));
      animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
    }
    38% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.45));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    56% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.1));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    64% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes jello {
    0% {
      transform: scale(1, 1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    12% {
      transform: scale(var(--jello-scale-x, 1.15), calc(2 - var(--jello-scale-x, 1.15)));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    24% {
      transform: scale(calc(2 - var(--jello-scale-y, 1.12)), var(--jello-scale-y, 1.12));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    36% {
      transform: scale(
        calc(1 + (var(--jello-scale-x, 1.15) - 1) * 0.5),
        calc(2 - (1 + (var(--jello-scale-x, 1.15) - 1) * 0.5))
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: scale(
        calc(2 - (1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)),
        calc(1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    58% {
      transform: scale(1.02, 0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: scale(1, 1);
    }
    100% {
      transform: scale(1, 1);
    }
  }

  /* #endregion */
`;var yr="",wr="";function vo(){return yr||(yr=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),yr}function Ra(){return wr||(wr=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),wr}var ic="",xr="";function gn(){return ic.replace(/\/$/,"")}function nc(e){xr=e}function vn(){if(!xr){let e=document.querySelector("[data-fa-kit-code]");e&&nc(e.getAttribute("data-fa-kit-code")||"")}return xr}var bn="7.3.0";function kr(e,t,o){let a="solid";return t==="chisel"&&(a="chisel-regular"),t==="etch"&&(a="etch-solid"),t==="graphite"&&(a="graphite-thin"),t==="jelly"&&(a="jelly-regular",o==="duo-regular"&&(a="jelly-duo-regular"),o==="fill-regular"&&(a="jelly-fill-regular")),t==="jelly-duo"&&(a="jelly-duo-regular"),t==="jelly-fill"&&(a="jelly-fill-regular"),t==="notdog"&&(o==="solid"&&(a="notdog-solid"),o==="duo-solid"&&(a="notdog-duo-solid")),t==="notdog-duo"&&(a="notdog-duo-solid"),t==="slab"&&((o==="solid"||o==="regular")&&(a="slab-regular"),o==="press-regular"&&(a="slab-press-regular")),t==="slab-press"&&(a="slab-press-regular"),t==="slab-duo"&&(a="slab-duo-regular"),t==="slab-press-duo"&&(a="slab-press-duo-regular"),t==="thumbprint"&&(a="thumbprint-light"),t==="utility"&&(a="utility-semibold"),t==="utility-duo"&&(a="utility-duo-semibold"),t==="utility-fill"&&(a="utility-fill-semibold"),t==="whiteboard"&&(a="whiteboard-semibold"),t==="mosaic"&&(a="mosaic-solid"),t==="pixel"&&(a="pixel-regular"),t==="vellum"&&(a="vellum-solid"),t==="classic"&&(o==="thin"&&(a="thin"),o==="light"&&(a="light"),o==="regular"&&(a="regular"),o==="solid"&&(a="solid")),t==="duotone"&&(o==="thin"&&(a="duotone-thin"),o==="light"&&(a="duotone-light"),o==="regular"&&(a="duotone-regular"),o==="solid"&&(a="duotone")),t==="sharp"&&(o==="thin"&&(a="sharp-thin"),o==="light"&&(a="sharp-light"),o==="regular"&&(a="sharp-regular"),o==="solid"&&(a="sharp-solid")),t==="sharp-duotone"&&(o==="thin"&&(a="sharp-duotone-thin"),o==="light"&&(a="sharp-duotone-light"),o==="regular"&&(a="sharp-duotone-regular"),o==="solid"&&(a="sharp-duotone-solid")),t==="brands"&&(a="brands"),a}function sc(e,t,o){let a=kr(e,t,o),n=gn();if(n)return`${n}/${a}/${e}.svg`;let i=vn();return i.length>0?`https://ka-p.fontawesome.com/releases/v${bn}/svgs/${a}/${e}.svg?token=${encodeURIComponent(i)}`:`https://ka-f.fontawesome.com/releases/v${bn}/svgs/${a}/${e}.svg`}var lc={name:"default",resolver:(e,t,o)=>sc(e,t||vo(),o||Ra()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let o=t.family||vo(),{variant:a}=t;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&a==="duo-solid"||o==="jelly-duo"||o==="jelly"&&a==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let n=[...e.querySelectorAll("path")],i=n.find(f=>!f.hasAttribute("opacity")),d=n.find(f=>f.hasAttribute("opacity"));if(!i||!d)return;if(i.setAttribute("data-duotone-primary",""),d.setAttribute("data-duotone-secondary",""),t.swapOpacity&&i&&d){let f=d.getAttribute("opacity")||"0.4";i.style.setProperty("--path-opacity",f),d.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},yn=lc;var wn={};function cc(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var Fa={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},xn=new Map,dc={name:"system",resolver:(e,t="classic",o="solid")=>{let a=f=>{let v=f?.[o]?.[e]??(Fa[o]??Fa.solid)[e]??Fa.regular[e]??Fa.regular["circle-question"];return v?cc(v):""},n=kr(e,vo(),Ra()),i=wn[n];if(!i)return a();let d=xn.get(n);return d||(d=i().then(f=>f.default,()=>{}),xn.set(n,d)),d.then(a)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},kn=dc;var pc=[yn,kn],zn=new Set;function Cn(e){zn.add(e)}function Sn(e){zn.delete(e)}function _a(e){return pc.find(t=>t.name===e)}var{I:Pm}=tn;var $n=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var Ln=e=>e.strings===void 0;var uc={},En=(e,t=uc)=>e._$AH=t;var Yo=Symbol(),Ia=Symbol(),zr,Cr=new Map,Ze=class extends ae{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let o;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=N`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let a=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(a,this),this.svg}try{if(o=await fetch(e,{mode:"cors"}),!o.ok)return o.status===410?Yo:Ia}catch{return Ia}try{let a=document.createElement("div");a.innerHTML=await o.text();let n=a.firstElementChild;if(n?.tagName?.toLowerCase()!=="svg")return Yo;zr||(zr=new DOMParser);let d=zr.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return d?(d.part.add("svg"),document.adoptNode(d)):Yo}catch{return Yo}}}connectedCallback(){super.connectedCallback(),Cn(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Sn(this)}async getIconSource(){let e=_a(this.library),t=this.family||vo();if(this.name&&e){let o=this.canvas==="auto"||this.autoWidth,a;try{a=await e.resolver(this.name,t,this.variant,o)}catch{a=void 0}return{url:a,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),o=t?_a(this.library):void 0;if(!e){this.svg=null;return}let a=Cr.get(e);a||(a=this.resolveIcon(e,o),Cr.set(e,a));let n=await a;n===Ia&&Cr.delete(e);let i=await this.getIconSource();if(e===i.url){if($n(n)){this.svg=n;return}switch(n){case Ia:case Yo:this.svg=null,this.dispatchEvent(new hn);break;default:this.svg=n.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new mn)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=_a(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&t?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:N`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Ze.css=fn;c([we()],Ze.prototype,"svg",2);c([m({reflect:!0})],Ze.prototype,"name",2);c([m({reflect:!0})],Ze.prototype,"family",2);c([m({reflect:!0})],Ze.prototype,"variant",2);c([m({reflect:!0})],Ze.prototype,"canvas",2);c([m({attribute:"auto-width",type:Boolean,reflect:!0})],Ze.prototype,"autoWidth",2);c([m({attribute:"swap-opacity",type:Boolean,reflect:!0})],Ze.prototype,"swapOpacity",2);c([m()],Ze.prototype,"src",2);c([m()],Ze.prototype,"label",2);c([m({reflect:!0})],Ze.prototype,"library",2);c([m({type:Number,reflect:!0})],Ze.prototype,"rotate",2);c([m({type:String,reflect:!0})],Ze.prototype,"flip",2);c([m({type:String,reflect:!0})],Ze.prototype,"animation",2);c([G("label")],Ze.prototype,"handleLabelChange",1);c([G(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Ze.prototype,"setIcon",1);Ze=c([X("wa-icon")],Ze);var An=q`
  :host {
    display: inline-flex;
  }

  .button-group {
    display: flex;
    position: relative;
    isolation: isolate;
    flex-wrap: wrap;

    @media (hover: hover) {
      & ::slotted(:hover) {
        z-index: 1;
      }
    }

    /* Focus and checked are always on top */
    & ::slotted(:focus),
    & ::slotted([aria-checked='true']),
    & ::slotted([checked]) {
      z-index: 2 !important;
    }

    :host([orientation='horizontal']) & {
      flex-direction: row;
    }

    :host([orientation='vertical']) & {
      flex-direction: column;
    }
  }

  /* Set custom properties to be inherited by slotted buttons */
  :host([orientation='horizontal']) {
    --_button-horizontal-indent: var(--wa-form-control-border-width);
    --_button-horizontal-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-horizontal-indent: 0;
      --_button-horizontal-indent-outlined: 0;
    }
  }

  :host([orientation='vertical']) {
    --_button-vertical-indent: var(--wa-form-control-border-width);
    --_button-vertical-indent-outlined: calc(var(--wa-form-control-border-width) * -1);

    ::slotted(:first-child) {
      --_button-vertical-indent: 0;
      --_button-vertical-indent-outlined: 0;
    }
  }

  /* All buttons that are not in front or at the end get their border radius removed */
  ::slotted(:not(:first-child):not(:last-child)) {
    --_button-start-start-radius: 0;
    --_button-start-end-radius: 0;
    --_button-end-start-radius: 0;
    --_button-end-end-radius: 0;
  }

  /* Remove leading and trailing buttons border radius individually */
  :host([orientation='horizontal']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-start-end-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-end-start-radius: 0;
    }
  }

  :host([orientation='vertical']) {
    ::slotted(:first-child:not(:last-child)) {
      --_button-end-start-radius: 0;
      --_button-end-end-radius: 0;
    }

    ::slotted(:last-child:not(:first-child)) {
      --_button-start-start-radius: 0;
      --_button-start-end-radius: 0;
    }
  }
`;var Ct=class extends ae{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){Oa(e.target)?.classList.add("button-focus")}handleBlur(e){Oa(e.target)?.classList.remove("button-focus")}handleMouseOver(e){Oa(e.target)?.classList.add("button-hover")}handleMouseOut(e){Oa(e.target)?.classList.remove("button-hover")}render(){return N`
      <div
        part="base button-group"
        class="button-group"
        @focusout=${this.handleBlur}
        @focusin=${this.handleFocus}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      >
        <slot></slot>
      </div>
    `}};Ct.css=[An];c([Q("slot")],Ct.prototype,"defaultSlot",2);c([we()],Ct.prototype,"disableRole",2);c([we()],Ct.prototype,"hasOutlined",2);c([m()],Ct.prototype,"label",2);c([m({reflect:!0})],Ct.prototype,"orientation",2);c([G(["label","disableRole"])],Ct.prototype,"handleLabelChange",1);Ct=c([X("wa-button-group")],Ct);function Oa(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}var Tn=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};function Mn(e,t){let o=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!o&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&gc(t)})}var hc=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),mc=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),fc=e=>{let t=e?.localName;if(!t||!!!hc.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let a=e.type;return!!mc.get(a)};function gc(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let o=Array.from(t.elements),a=o.find(n=>n.type==="submit");if(a){if(a.matches(":disabled"))return;["input","button"].includes(a.localName)?t.requestSubmit(a):a.click();return}o.filter(fc).length===1&&t.requestSubmit(null)}var Pn=q`
  :host {
    border-width: 0;
  }

  :host(:focus) {
    outline: none;
  }

  .text-field {
    display: flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    transition: inherit;
    height: var(--wa-form-control-height);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    cursor: text;
    color: var(--wa-form-control-value-color);
    font-size: var(--wa-form-control-value-font-size);
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    vertical-align: middle;
    width: 100%;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    background-color: var(--wa-form-control-background-color);
    box-shadow: var(--box-shadow);
    padding: 0 var(--wa-form-control-padding-inline);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Only ring the field when the text input has focus, not inner buttons */
    &:has(input:focus, textarea:focus) {
      outline-color: var(--wa-color-focus);
    }

    /* Style disabled inputs */
    &:has(:disabled) {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .text-field {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .text-field {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  :host([pill]) .text-field {
    border-radius: var(--wa-border-radius-pill) !important;
  }

  .text-field {
    /* Show autofill styles over the entire text field, not just the native <input> */
    &:has(:autofill),
    &:has(:-webkit-autofill) {
      background-color: var(--wa-color-brand-fill-quiet) !important;
    }

    input,
    textarea {
      /*
      Fixes an alignment issue with placeholders.
      https://github.com/shoelace-style/webawesome/issues/342
    */
      height: 100%;

      padding: 0;
      border: none;
      outline: none;
      box-shadow: none;
      margin: 0;
      cursor: inherit;
      -webkit-appearance: none;
      font: inherit;

      /* Turn off Safari's autofill styles */
      &:-webkit-autofill,
      &:-webkit-autofill:hover,
      &:-webkit-autofill:focus,
      &:-webkit-autofill:active {
        -webkit-background-clip: text;
        background-color: transparent;
        -webkit-text-fill-color: inherit;
      }
    }
  }

  input {
    flex: 1 1 auto;
    min-width: 0;
    height: 100%;
    transition: inherit;

    /* prettier-ignore */
    background-color: rgb(118 118 118 / 0); /* ensures proper placeholder styles in webkit's date input */
    height: calc(var(--wa-form-control-height) - var(--border-width) * 2);
    padding-block: 0;
    color: inherit;

    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }

    &::-webkit-search-decoration,
    &::-webkit-search-cancel-button,
    &::-webkit-search-results-button,
    &::-webkit-search-results-decoration {
      -webkit-appearance: none;
    }

    &:focus {
      outline: none;
    }
  }

  textarea {
    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }
  }

  .start,
  .end {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;

    &::slotted(wa-icon) {
      color: var(--wa-color-neutral-on-quiet);
    }
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  /*
   * Clearable + Password Toggle
   */

  .clear,
  .password-toggle {
    position: relative;
    display: inline-flex;
    align-self: center;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    height: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    border-radius: var(--wa-border-radius-s);
    background: none;
    padding: 0;
    transition: var(--wa-transition-normal) color;
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half of that growth on each side. Keeps the
       glyph flush with the field's trailing padding edge, like every other form control. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      height: var(--wa-form-control-height);
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  /* Don't show the browser's password toggle in Edge */
  ::-ms-reveal {
    display: none;
  }

  /* Hide the built-in number spinner */
  :host([without-spin-buttons]) input[type='number'] {
    -moz-appearance: textfield;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none;
      display: none;
    }
  }
`;var st=q`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`;var jt=Do(class extends Yt{constructor(e){if(super(e),e.type!==ht.PROPERTY&&e.type!==ht.ATTRIBUTE&&e.type!==ht.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ln(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Ye||t===Pe)return t;let o=e.element,a=e.name;if(e.type===ht.PROPERTY){if(t===o[a])return Ye}else if(e.type===ht.BOOLEAN_ATTRIBUTE){if(!!t===o.hasAttribute(a))return Ye}else if(e.type===ht.ATTRIBUTE&&o.getAttribute(a)===t+"")return Ye;return En(e),t}});var re=class extends ke{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new We(this,"hint","label"),this.localize=new Ae(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,Zt()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}updateFormValue(e){if(e==null){this.setValue("",null);return}super.updateFormValue(e)}handleSizeChange(){qe(this.localName,this.size)}handleChange(e){this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleClearClick(e){e.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new Tn),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(e){Mn(e,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(e){if(super.updated(e),e.has("value")||e.has("defaultValue")||e.has("type")){let o=["number","date","time","datetime-local"];this.input&&o.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}e.size===1&&e.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,o="none"){this.input.setSelectionRange(e,t,o)}setRangeText(e,t,o,a="preserve"){let n=t??this.input.selectionStart,i=o??this.input.selectionEnd;this.input.setRangeText(e,n,i,a),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,a=this.hint?!0:!!t,n=this.withClear&&!this.disabled&&!this.readonly,i=(!this.didSSR||this.hasUpdated)&&n&&(typeof this.value=="number"||this.value&&this.value.length>0);return N`
      <label
        part="form-control-label label"
        class=${de({label:!0,"has-label":o})}
        for="input"
        aria-hidden=${o?"false":"true"}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div part="base input-wrapper" class="text-field">
        <slot name="start" part="start" class="start"></slot>

        <input
          part="input"
          id="input"
          class="control"
          type=${this.type==="password"&&this.passwordVisible?"text":this.type}
          title=${this.title}
          name=${J(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${J(this.placeholder)}
          minlength=${J(this.minlength)}
          maxlength=${J(this.maxlength)}
          min=${J(this.min)}
          max=${J(this.max)}
          step=${J(this.step)}
          .value=${jt(this.value??"")}
          autocapitalize=${J(this.autocapitalize)}
          autocomplete=${J(this.autocomplete)}
          autocorrect=${this.autocorrect?"on":"off"}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${J(this.pattern)}
          enterkeyhint=${J(this.enterkeyhint)}
          inputmode=${J(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        ${i?N`
              <button
                part="clear-button"
                class="clear"
                type="button"
                aria-label=${this.localize.term("clearEntry")}
                @click=${this.handleClearClick}
                tabindex="-1"
              >
                <slot name="clear-icon">
                  <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                </slot>
              </button>
            `:""}
        ${this.passwordToggle&&!this.disabled?N`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible?"hidePassword":"showPassword")}
                @click=${this.handlePasswordToggle}
              >
                ${this.passwordVisible?N`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `:N`
                      <slot name="show-password-icon">
                        <wa-icon name="eye" library="system" variant="regular"></wa-icon>
                      </slot>
                    `}
              </button>
            `:""}

        <slot name="end" part="end" class="end"></slot>
      </div>

      <slot
        id="hint"
        part="hint"
        name="hint"
        class=${de({"has-slotted":a})}
        aria-hidden=${a?"false":"true"}
        >${this.hint}</slot
      >
    `}};re.css=[Ie,st,Pn];re.shadowRootOptions={...ke.shadowRootOptions,delegatesFocus:!0};c([Q("input")],re.prototype,"input",2);c([m()],re.prototype,"title",2);c([m({reflect:!0})],re.prototype,"type",2);c([we()],re.prototype,"value",1);c([m({attribute:"value",reflect:!0})],re.prototype,"defaultValue",2);c([m({reflect:!0})],re.prototype,"size",2);c([G("size")],re.prototype,"handleSizeChange",1);c([m({reflect:!0})],re.prototype,"appearance",2);c([m({type:Boolean,reflect:!0})],re.prototype,"pill",2);c([m()],re.prototype,"label",2);c([m({attribute:"hint"})],re.prototype,"hint",2);c([m({attribute:"with-clear",type:Boolean})],re.prototype,"withClear",2);c([m()],re.prototype,"placeholder",2);c([m({type:Boolean,reflect:!0})],re.prototype,"readonly",2);c([m({attribute:"password-toggle",type:Boolean})],re.prototype,"passwordToggle",2);c([m({attribute:"password-visible",type:Boolean})],re.prototype,"passwordVisible",2);c([m({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],re.prototype,"withoutSpinButtons",2);c([m({type:Boolean,reflect:!0})],re.prototype,"required",2);c([m()],re.prototype,"pattern",2);c([m({type:Number})],re.prototype,"minlength",2);c([m({type:Number})],re.prototype,"maxlength",2);c([m()],re.prototype,"min",2);c([m()],re.prototype,"max",2);c([m()],re.prototype,"step",2);c([m()],re.prototype,"autocapitalize",2);c([m({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="off"),toAttribute:e=>e?"on":"off"}})],re.prototype,"autocorrect",2);c([m()],re.prototype,"autocomplete",2);c([m({type:Boolean})],re.prototype,"autofocus",2);c([m()],re.prototype,"enterkeyhint",2);c([m({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],re.prototype,"spellcheck",2);c([m()],re.prototype,"inputmode",2);c([m({attribute:"with-label",type:Boolean})],re.prototype,"withLabel",2);c([m({attribute:"with-hint",type:Boolean})],re.prototype,"withHint",2);c([G("step",{waitUntilFirstUpdate:!0})],re.prototype,"handleStepChange",1);re=c([X("wa-input")],re);re.disableWarning?.("change-in-update");var Dn=q`
  :host {
    border-width: 0;
  }

  .textarea {
    display: grid;
    align-items: center;
    margin: 0;
    border: none;
    outline: none;
    cursor: inherit;
    font: inherit;
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    -webkit-appearance: none;
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    &:focus-within {
      outline-color: var(--wa-color-focus);
    }

    /* Style disabled textareas */
    &:has(:disabled) {
      cursor: not-allowed;
      opacity: 0.5;
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .textarea {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .textarea {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .textarea {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  textarea {
    display: block;
    width: 100%;
    border: none;
    background: transparent;
    font: inherit;
    color: inherit;
    cursor: inherit;
    scroll-padding-block: var(--wa-form-control-padding-block);
    padding: calc(var(--wa-form-control-padding-block) - ((1lh - 1em) / 2)) var(--wa-form-control-padding-inline); /* accounts for the larger line height of textarea content */
    min-height: calc(var(--wa-form-control-height) - var(--border-width) * 2);
    box-shadow: none;
    margin: 0;

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
      user-select: none;
      -webkit-user-select: none;
    }

    &:autofill {
      &,
      &:hover,
      &:focus,
      &:active {
        box-shadow: none;
        caret-color: var(--wa-form-control-value-color);
      }
    }

    &:focus {
      outline: none;
    }
  }

  /* Shared textarea and size-adjuster positioning */
  .control,
  .size-adjuster {
    grid-area: 1 / 1 / 2 / 2;
  }

  .size-adjuster {
    visibility: hidden;
    pointer-events: none;
    opacity: 0;
    padding: 0;
  }

  textarea::-webkit-search-decoration,
  textarea::-webkit-search-cancel-button,
  textarea::-webkit-search-results-button,
  textarea::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  /*
   * Resize types
   */

  :host([resize='none']) textarea {
    resize: none;
  }

  textarea,
  :host([resize='vertical']) textarea {
    resize: vertical;
  }

  :host([resize='horizontal']) textarea {
    resize: horizontal;
  }

  :host([resize='both']) textarea {
    resize: both;
  }

  :host([resize='auto']) textarea {
    height: auto;
    resize: none;
    overflow-y: hidden;
  }

  /*
   * Footer (hint + character count)
   */

  /*
   * This element carries the hint part, so the shared form control styles apply to it. Those styles set display:block
   * and hide the element when it has no hint, both of which have to be undone when a character count is present.
   */
  .footer.has-slotted,
  .footer.has-count {
    display: flex;
    align-items: baseline;
    gap: 1em;
  }

  /* Slots default to display:contents, which would leave the hint unable to shrink below its content */
  .footer.has-count .hint {
    display: block;
    flex: 1 1 auto;
    min-width: 0;
  }

  .count {
    flex: 0 0 auto;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);
    margin-inline-start: auto;
  }
`;var Rn=q`
  .wa-visually-hidden:not(:focus-within),
  .wa-visually-hidden-force,
  .wa-visually-hidden-hint::part(hint),
  .wa-visually-hidden-label::part(label),
  .wa-visually-hidden-label::part(form-control-label) {
    top: 0px !important;
    left: 0px !important;
    position: absolute !important;
    width: 1px !important;
    height: 1px !important;
    clip: rect(0 0 0 0) !important;
    clip-path: inset(50%) !important;
    border: none !important;
    overflow: hidden !important;
    white-space: nowrap !important;
    padding: 0 !important;
  }
`;var ie=class extends ke{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new We(this,"hint","label"),this.localize=new Ae(this),this.announcedCountText="",this.title="",this.name=null,this._value=null,this.defaultValue=this.getAttribute("value")??"",this.size="m",this.appearance="outlined",this.label="",this.hint="",this.placeholder="",this.rows=4,this.resize="vertical",this.disabled=!1,this.readonly=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1,this.withCount=!1,this.lastObservedWidth=0}static get validators(){return[...super.validators,Zt()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}handleSizeChange(){qe(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{if(this.setTextareaDimensions(),this.updateResizeObserver(),this.didSSR&&this.input&&this.value!==this.input.value){let e=this.input.value;this.value=e}})}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.countAnnounceTimeout),this.resizeObserver?.disconnect(),this.resizeObserver=void 0}updateFormValue(e){if(e==null){this.setValue("",null);return}super.updateFormValue(e)}updateResizeObserver(){let e=this.resize!=="none";this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=void 0),e&&this.input&&(this.resize==="auto"?(this.resizeObserver=new ResizeObserver(t=>{let o=t[0]?.contentRect.width??0;o!==this.lastObservedWidth&&(this.lastObservedWidth=o,requestAnimationFrame(()=>this.setTextareaDimensions()))}),this.resizeObserver.observe(this)):(this.resizeObserver=new ResizeObserver(()=>this.setTextareaDimensions()),this.resizeObserver.observe(this.input)))}handleBlur(){this.checkValidity()}handleChange(e){this.valueHasChanged=!0,this.value=this.input.value,this.setTextareaDimensions(),this.checkValidity(),this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleInput(e){this.valueHasChanged=!0,this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0}),this.scheduleCountAnnouncement()}scheduleCountAnnouncement(){clearTimeout(this.countAnnounceTimeout),this.countAnnounceTimeout=setTimeout(()=>{let e=(this.value??"").length;this.announcedCountText=this.maxlength!=null?this.localize.term("numCharactersRemaining",this.maxlength-e):this.localize.term("numCharacters",e)},1e3)}setTextareaDimensions(){if(this.resize==="none"){this.wrapper.style.width="",this.wrapper.style.height="";return}if(this.resize==="auto"){this.sizeAdjuster.style.height=`${this.input.clientHeight}px`,this.input.style.height="auto";let e=this.input.scrollHeight;this.input.style.height=`${e}px`,this.sizeAdjuster.style.height=`${e}px`,this.wrapper.style.width="",this.wrapper.style.height="";return}if(this.input.style.width){let e=Number(this.input.style.width.split(/px/)[0])+2;this.wrapper.style.width=`${e}px`}if(this.input.style.height){let e=Number(this.input.style.height.split(/px/)[0])+2;this.wrapper.style.height=`${e}px`}}handleRowsChange(){this.setTextareaDimensions()}async handleValueChange(){await this.updateComplete,this.checkValidity(),this.setTextareaDimensions()}updated(e){e.has("resize")&&(this.setTextareaDimensions(),this.updateResizeObserver()),super.updated(e),e.has("value")&&this.customStates.set("blank",!this.value)}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(e){if(e){typeof e.top=="number"&&(this.input.scrollTop=e.top),typeof e.left=="number"&&(this.input.scrollLeft=e.left);return}return{top:this.input.scrollTop,left:this.input.scrollLeft}}setSelectionRange(e,t,o="none"){this.input.setSelectionRange(e,t,o)}setRangeText(e,t,o,a="preserve"){let n=t??this.input.selectionStart,i=o??this.input.selectionEnd;this.input.setRangeText(e,n,i,a),this.value!==this.input.value&&(this.value=this.input.value,this.setTextareaDimensions())}formResetCallback(){this._value=null,this.input&&(this.input.value=this.value||""),super.formResetCallback()}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,a=this.hint?!0:!!t,n=(this.value??"").length,i=this.maxlength!=null?this.localize.term("numCharactersRemaining",this.maxlength-n):this.localize.term("numCharacters",n);return N`
      <label
        part="form-control-label label"
        class=${de({label:!0,"has-label":o})}
        for="input"
        aria-hidden=${o?"false":"true"}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div part="base textarea-wrapper" class="textarea">
        <textarea
          part="textarea"
          id="input"
          class="control"
          title=${this.title}
          name=${J(this.name)}
          .value=${jt(this.value)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${J(this.placeholder)}
          rows=${J(this.rows)}
          minlength=${J(this.minlength)}
          maxlength=${J(this.maxlength)}
          autocapitalize=${J(this.autocapitalize)}
          autocorrect=${J(this.autocorrect)}
          ?autofocus=${this.autofocus}
          spellcheck=${J(this.spellcheck)}
          enterkeyhint=${J(this.enterkeyhint)}
          inputmode=${J(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @blur=${this.handleBlur}
        ></textarea>

        <!-- This "adjuster" exists to prevent layout shifting. https://github.com/shoelace-style/shoelace/issues/2180 -->
        <div part="textarea-adjuster" class="size-adjuster" ?hidden=${this.resize!=="auto"}></div>
      </div>

      <div
        part="hint"
        class=${de({footer:!0,"has-count":this.withCount,"has-slotted":a})}
      >
        <slot id="hint" name="hint" class="hint" aria-hidden=${a?"false":"true"}>${this.hint}</slot>

        ${this.withCount?N`
              <div part="count" class="count" aria-hidden="true">${i}</div>
              <div class="wa-visually-hidden-force" aria-live="polite">${this.announcedCountText}</div>
            `:""}
      </div>
    `}};ie.css=[Dn,st,Ie,Rn];c([we()],ie.prototype,"announcedCountText",2);c([Q(".control")],ie.prototype,"input",2);c([Q('[part~="textarea-wrapper"]')],ie.prototype,"wrapper",2);c([Q('[part~="textarea-wrapper"]')],ie.prototype,"base",2);c([Q(".size-adjuster")],ie.prototype,"sizeAdjuster",2);c([m()],ie.prototype,"title",2);c([m({reflect:!0})],ie.prototype,"name",2);c([we()],ie.prototype,"value",1);c([m({attribute:"value",reflect:!0})],ie.prototype,"defaultValue",2);c([m({reflect:!0})],ie.prototype,"size",2);c([G("size")],ie.prototype,"handleSizeChange",1);c([m({reflect:!0})],ie.prototype,"appearance",2);c([m()],ie.prototype,"label",2);c([m({attribute:"hint"})],ie.prototype,"hint",2);c([m()],ie.prototype,"placeholder",2);c([m({type:Number})],ie.prototype,"rows",2);c([m({reflect:!0})],ie.prototype,"resize",2);c([m({type:Boolean})],ie.prototype,"disabled",2);c([m({type:Boolean,reflect:!0})],ie.prototype,"readonly",2);c([m({type:Boolean,reflect:!0})],ie.prototype,"required",2);c([m({type:Number})],ie.prototype,"minlength",2);c([m({type:Number})],ie.prototype,"maxlength",2);c([m()],ie.prototype,"autocapitalize",2);c([m({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="off"),toAttribute:e=>e?"on":"off"}})],ie.prototype,"autocorrect",2);c([m()],ie.prototype,"autocomplete",2);c([m({type:Boolean})],ie.prototype,"autofocus",2);c([m()],ie.prototype,"enterkeyhint",2);c([m({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],ie.prototype,"spellcheck",2);c([m()],ie.prototype,"inputmode",2);c([m({attribute:"with-label",type:Boolean})],ie.prototype,"withLabel",2);c([m({attribute:"with-hint",type:Boolean})],ie.prototype,"withHint",2);c([m({attribute:"with-count",type:Boolean,reflect:!0})],ie.prototype,"withCount",2);c([G("rows",{waitUntilFirstUpdate:!0})],ie.prototype,"handleRowsChange",1);c([G("value",{waitUntilFirstUpdate:!0})],ie.prototype,"handleValueChange",1);ie=c([X("wa-textarea")],ie);ie.disableWarning?.("change-in-update");var ja=(e={})=>{let{validationElement:t,validationProperty:o}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let a={observedAttributes:["required"],message:t?.validationMessage,checkValidity(n){let i={message:"",isValid:!0,invalidKeys:[]};return(n.required??n.hasAttribute("required"))&&!n[o]&&(i.message=typeof a.message=="function"?a.message(n):a.message||"",i.isValid=!1,i.invalidKeys.push("valueMissing")),i}};return a};var Fn=q`
  :host {
    --checked-icon-color: var(--wa-color-brand-on-loud);
    --checked-icon-scale: 0.8;

    display: inline-flex;
    color: var(--wa-form-control-value-color);
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    user-select: none;
    -webkit-user-select: none;
  }

  [part~='control'] {
    display: inline-flex;
    flex: 0 0 auto;
    position: relative;
    align-items: center;
    justify-content: center;
    width: var(--wa-form-control-toggle-size);
    height: var(--wa-form-control-toggle-size);
    border-color: var(--wa-form-control-border-color);
    border-radius: min(
      calc(var(--wa-form-control-toggle-size) * 0.375),
      var(--wa-border-radius-s)
    ); /* min prevents entirely circular checkbox */
    border-style: var(--wa-border-style);
    border-width: var(--wa-form-control-border-width);
    background-color: var(--wa-form-control-background-color);
    transition:
      background var(--wa-transition-normal),
      border-color var(--wa-transition-fast),
      box-shadow var(--wa-transition-fast),
      color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);

    margin-inline-end: 0.5em;
  }

  [part~='checkbox'] {
    display: flex;
    align-items: flex-start;
    position: relative;
    color: currentColor;
    vertical-align: middle;
    cursor: pointer;
  }

  [part~='label'] {
    display: inline;
  }

  /* Checked */
  [part~='control']:has(:checked, :indeterminate) {
    color: var(--checked-icon-color);
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-form-control-activated-color);
  }

  /* Focus */
  [part~='control']:has(> input:focus-visible:not(:disabled)) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled */
  :host [part~='checkbox']:has(input:disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  input {
    position: absolute;
    padding: 0;
    margin: 0;
    height: 100%;
    width: 100%;
    opacity: 0;
    pointer-events: none;
  }

  [part~='icon'] {
    display: flex;
    scale: var(--checked-icon-scale);

    /* Without this, Safari renders the icon slightly to the left */
    &::part(svg) {
      translate: 0.0009765625em;
    }

    input:not(:checked, :indeterminate) + & {
      visibility: hidden;
    }
  }

  :host([required]) [part~='label']::after {
    content: var(--wa-form-control-required-content);
    color: var(--wa-form-control-required-content-color);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }
`;var Oe=class extends ke{constructor(){super(...arguments),this.hasSlotController=new We(this,"hint"),this.title="",this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this.indeterminate=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint=""}static get validators(){let e=[ja({validationProperty:"checked",validationElement:Object.assign(document.createElement("input"),{type:"checkbox",required:!0})})];return[...super.validators,...e]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){qe(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.indeterminate=!1,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}connectedCallback(){if(super.connectedCallback(),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultCheckedChange()});return}this.handleDefaultCheckedChange()}handleDefaultCheckedChange(){this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked,this.input.indeterminate=this.indeterminate),this.customStates.set("checked",this.checked),this.customStates.set("indeterminate",this.indeterminate),this.updateValidity()}handleDisabledChange(){this.customStates.set("disabled",this.disabled)}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}render(){let e=this.hasSlotController.test("hint"),t=this.hint?!0:!!e,o=!this.checked&&this.indeterminate,a=o?"minus":"check",n=o?"indeterminate":"checked",i=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,d=this.didSSR&&!this.hasUpdated?null:jt(this.checked);return N`
      <label part="base checkbox">
        <span part="control">
          <input
            class="input"
            type="checkbox"
            title=${this.title}
            name=${J(this.name)}
            value=${J(this.value)}
            .indeterminate=${jt(this.indeterminate)}
            .checked=${J(d)}
            ?checked=${i}
            ?disabled=${this.disabled}
            ?required=${this.required}
            aria-checked=${this.indeterminate?"mixed":this.checked?"true":"false"}
            aria-describedby="hint"
            @click=${this.handleClick}
          />

          <wa-icon part="${n}-icon icon" library="system" name=${a}></wa-icon>
        </span>

        <slot part="label"></slot>
      </label>

      <slot
        id="hint"
        part="hint"
        name="hint"
        aria-hidden=${t?"false":"true"}
        class="${de({"has-slotted":t})}"
      >
        ${this.hint}
      </slot>
    `}};Oe.css=[st,Ie,Fn];Oe.shadowRootOptions={...ke.shadowRootOptions,delegatesFocus:!0};c([Q('input[type="checkbox"]')],Oe.prototype,"input",2);c([m()],Oe.prototype,"title",2);c([m({reflect:!0})],Oe.prototype,"value",1);c([m({reflect:!0})],Oe.prototype,"size",2);c([G("size")],Oe.prototype,"handleSizeChange",1);c([m({type:Boolean})],Oe.prototype,"disabled",2);c([m({type:Boolean,reflect:!0})],Oe.prototype,"indeterminate",2);c([m({type:Boolean,attribute:!1})],Oe.prototype,"checked",1);c([m({type:Boolean,reflect:!0,attribute:"checked"})],Oe.prototype,"defaultChecked",2);c([m({type:Boolean,reflect:!0})],Oe.prototype,"required",2);c([m()],Oe.prototype,"hint",2);c([G(["checked","defaultChecked"])],Oe.prototype,"handleDefaultCheckedChange",1);c([G(["checked","indeterminate"])],Oe.prototype,"handleStateChange",1);c([G("disabled")],Oe.prototype,"handleDisabledChange",1);Oe=c([X("wa-checkbox")],Oe);Oe.disableWarning?.("change-in-update");var _n=q`
  .form-control {
    position: relative;
    border: none;
    padding: 0;
    margin: 0;
  }

  .label {
    padding: 0;
  }

  .radio-group-required .label::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  [part~='form-control-input'] {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    gap: 0; /* Radios handle their own spacing */
  }

  /* Horizontal */
  :host([orientation='horizontal']) [part~='form-control-input'] {
    flex-direction: row;
  }

  /* Help text */
  [part~='hint'] {
    margin-block-start: 0.5em;
  }
`;var In="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var On=(e=21)=>{let t="",o=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=In[o[e]&63];return t};function Sr(e,t,o){let a=n=>Object.is(n,-0)?0:n;return e<t?a(t):e>o?a(o):a(e)}function Xt(e=""){return`${e}${On()}`}var He=class extends ke{constructor(){super(),this.hasSlotController=new We(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=e=>{let t=e.target.closest("wa-radio");if(!t||t.disabled||t.forceDisabled||this.disabled)return;let o=this.value;this.value=t.value,t.checked=!0;let a=this.getAllRadios();for(let n of a)t!==n&&(n.checked=!1,n.setAttribute("tabindex","-1"));this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){let e=[ja({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:Xt("__wa-radio")})})];return[...super.validators,...e]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){typeof e=="number"&&(e=String(e)),this.valueHasChanged=!0,this._value=e}handleSizeChange(){qe(this.localName,this.size)}get validationTarget(){if(!1)return;let e=this.querySelector(":is(wa-radio):not([disabled])");if(e)return e}updated(e){(e.has("disabled")||e.has("size")||e.has("value")||e.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...e){this._value=null,super.formResetCallback(...e),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){let e=this.getAllRadios();if(e.forEach((t,o)=>{this.size&&t.setAttribute("size",this.size),t.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),t.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),t.toggleAttribute("data-wa-radio-first",o===0),t.toggleAttribute("data-wa-radio-inner",o!==0&&o!==e.length-1),t.toggleAttribute("data-wa-radio-last",o===e.length-1),t.forceDisabled=this.disabled}),await Promise.all(e.map(async t=>{await t.updateComplete,t.value===this.value?t.checked=!0:t.checked=!1})),this.disabled)e.forEach(t=>{t.tabIndex=-1});else{let t=e.filter(a=>!a.disabled),o=t.find(a=>a.checked);t.length>0&&(o?t.forEach(a=>{a.tabIndex=a.checked?0:-1}):t.forEach((a,n)=>{a.tabIndex=n===0?0:-1})),e.filter(a=>a.disabled).forEach(a=>{a.tabIndex=-1})}}handleKeyDown(e){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)||this.disabled)return;let t=this.getAllRadios().filter(f=>!f.disabled);if(t.length<=0)return;e.preventDefault();let o=this.value,a=t.find(f=>f.checked)??t[0],n=e.key===" "?0:["ArrowUp","ArrowLeft"].includes(e.key)?-1:1,i=t.indexOf(a)+n;i||(i=0),i<0&&(i=t.length-1),i>t.length-1&&(i=0);let d=t.some(f=>f.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(f=>{f.checked=!1,d||f.setAttribute("tabindex","-1")}),this.value=t[i].value,t[i].checked=!0,d?t[i].shadowRoot.querySelector("button").focus():(t[i].setAttribute("tabindex","0"),t[i].focus()),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),e.preventDefault()}focus(e){if(this.disabled)return;let t=this.getAllRadios(),o=t.find(i=>i.checked&&!i.disabled),a=t.find(i=>!i.disabled),n=o||a;n&&n.focus(e)}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!e,a=this.hint?!0:!!t;return N`
      <fieldset
        part="form-control"
        class=${de({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":o})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${de({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <slot part="form-control-input" @slotchange=${this.syncRadioElements}></slot>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${de({"has-slotted":a})}
          aria-hidden=${a?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};He.css=[Ie,st,_n];He.shadowRootOptions={...ke.shadowRootOptions,delegatesFocus:!0};c([Q("slot:not([name])")],He.prototype,"defaultSlot",2);c([m()],He.prototype,"label",2);c([m({attribute:"hint"})],He.prototype,"hint",2);c([m({reflect:!0})],He.prototype,"name",2);c([m({type:Boolean})],He.prototype,"disabled",2);c([m({reflect:!0})],He.prototype,"orientation",2);c([we()],He.prototype,"value",1);c([m({attribute:"value",reflect:!0})],He.prototype,"defaultValue",2);c([m({reflect:!0})],He.prototype,"size",2);c([G("size")],He.prototype,"handleSizeChange",1);c([m({type:Boolean,reflect:!0})],He.prototype,"required",2);c([m({type:Boolean,attribute:"with-label"})],He.prototype,"withLabel",2);c([m({type:Boolean,attribute:"with-hint"})],He.prototype,"withHint",2);He=c([X("wa-radio-group")],He);He.disableWarning?.("change-in-update");var jn=q`
  :host {
    --checked-icon-color: var(--wa-form-control-activated-color);
    --checked-icon-scale: 0.7;

    color: var(--wa-form-control-value-color);
    display: inline-flex;
    flex-direction: row;
    align-items: top;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:focus) {
    outline: none;
  }

  /* When the control isn't checked, hide the circle for Windows High Contrast mode a11y */
  :host(:not(:state(checked))) svg circle {
    opacity: 0;
  }

  [part~='label'] {
    display: inline;
  }

  [part~='hint'] {
    margin-block-start: 0.5em;
  }

  /* Default spacing for default appearance radios */
  :host([appearance='default']) {
    margin-block: 0.375em; /* Half of the original 0.75em gap on each side */
  }

  :host([appearance='default'][data-wa-radio-horizontal]) {
    margin-block: 0;
    margin-inline: 0.5em; /* Half of the original 1em gap on each side */
  }

  /* Remove margin from first/last items to prevent extra space */
  :host([appearance='default'][data-wa-radio-first]) {
    margin-block-start: 0;
    margin-inline-start: 0;
  }

  :host([appearance='default'][data-wa-radio-last]) {
    margin-block-end: 0;
    margin-inline-end: 0;
  }

  /* Button appearance have no spacing, they get handled by the overlap margins below */
  :host([appearance='button']) {
    margin: 0;
    align-items: center;
    min-height: var(--wa-form-control-height);
    background-color: var(--wa-color-surface-default);
    border: var(--wa-form-control-border-width) var(--wa-form-control-border-style) var(--wa-form-control-border-color);
    border-radius: var(--wa-border-radius-m);
    padding: 0 var(--wa-form-control-padding-inline);
    transition:
      background-color var(--wa-transition-fast),
      border-color var(--wa-transition-fast);
  }

  /* Default appearance */
  :host([appearance='default']) {
    .control {
      flex: 0 0 auto;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      border-color: var(--wa-form-control-border-color);
      border-radius: 50%;
      border-style: var(--wa-form-control-border-style);
      border-width: var(--wa-form-control-border-width);
      background-color: var(--wa-form-control-background-color);
      color: transparent;
      transition:
        background var(--wa-transition-normal),
        border-color var(--wa-transition-fast),
        box-shadow var(--wa-transition-fast),
        color var(--wa-transition-fast);
      transition-timing-function: var(--wa-transition-easing);

      margin-inline-end: 0.5em;
    }

    .checked-icon {
      display: flex;
      fill: currentColor;
      width: var(--wa-form-control-toggle-size);
      height: var(--wa-form-control-toggle-size);
      scale: var(--checked-icon-scale);
    }
  }

  /* Button appearance */
  :host([appearance='button']) {
    .control {
      display: none;
    }
  }

  /* Checked */
  :host(:state(checked)) .control {
    color: var(--checked-icon-color);
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-form-control-background-color);
  }

  /* Focus */
  :host(:focus-visible) .control {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled */
  :host(:state(disabled)) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Horizontal grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-first]) {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-horizontal][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Vertical grouping - remove inner border radius */
  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-inner]) {
    border-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-first]) {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  :host([appearance='button'][data-wa-radio-vertical][data-wa-radio-last]) {
    border-start-start-radius: 0;
    border-start-end-radius: 0;
  }

  @media (hover: hover) {
    :host([appearance='button']:hover:not(:state(disabled), :state(checked))) {
      background-color: color-mix(in srgb, var(--wa-color-surface-default) 95%, var(--wa-color-mix-hover));
    }
  }

  :host([appearance='button']:focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  :host([appearance='button']:state(checked)) {
    border-color: var(--wa-form-control-activated-color);
    background-color: var(--wa-color-brand-fill-quiet);
  }

  :host([appearance='button']:state(checked):focus-visible) {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Button overlap margins */
  :host([appearance='button'][data-wa-radio-horizontal]:not([data-wa-radio-first])) {
    margin-inline-start: calc(-1 * var(--wa-form-control-border-width));
  }

  :host([appearance='button'][data-wa-radio-vertical]:not([data-wa-radio-first])) {
    margin-block-start: calc(-1 * var(--wa-form-control-border-width));
  }

  /* Ensure interactive states are visible above adjacent buttons */
  :host([appearance='button']:hover),
  :host([appearance='button']:state(checked)) {
    position: relative;
    z-index: 1;
  }

  :host([appearance='button']:focus-visible) {
    z-index: 2;
  }
`;var lt=class extends ke{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){qe(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(e){if(super.updated(e),e.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),e.has("disabled")||e.has("forceDisabled")){let t=this.disabled||this.forceDisabled;this.customStates.set("disabled",t),this.setAttribute("aria-disabled",t?"true":"false"),t?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return N`
      <span part="control" class="control">
        ${this.checked?N`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};lt.css=[st,Ie,jn];c([we()],lt.prototype,"checked",2);c([we()],lt.prototype,"forceDisabled",2);c([m({reflect:!0})],lt.prototype,"value",2);c([m({reflect:!0})],lt.prototype,"appearance",2);c([m({reflect:!0})],lt.prototype,"size",2);c([G("size")],lt.prototype,"handleSizeChange",1);c([m({type:Boolean})],lt.prototype,"disabled",2);lt=c([X("wa-radio")],lt);lt.disableWarning?.("change-in-update");var Nn=q`
  :host {
    --height: var(--wa-form-control-toggle-size);
    --width: calc(var(--height) * 1.75);
    --thumb-size: 0.75em;

    display: inline-flex;
    line-height: var(--wa-form-control-value-line-height);
  }

  label {
    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    color: var(--wa-form-control-value-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch {
    flex: 0 0 auto;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: var(--width);
    height: var(--height);
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--height);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    transition-property: translate, background, border-color, box-shadow;
    transition-duration: var(--wa-transition-normal);
    transition-timing-function: var(--wa-transition-easing);
  }

  :host([did-ssr]:not(:defined)) .switch {
    transition-property: unset;
    transition-duration: unset;
    transition-timing-function: unset;
  }

  .switch .thumb {
    aspect-ratio: 1 / 1;
    width: var(--thumb-size);
    height: var(--thumb-size);
    background-color: var(--wa-form-control-border-color);
    border-radius: 50%;
    translate: calc((var(--width) - var(--height)) / -2);
    transition: inherit;
  }
  .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / 2);
  }

  .input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Focus */
  label:not(.disabled) .input:focus-visible ~ [part~='control'] {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Checked */
  .checked .switch {
    background-color: var(--wa-form-control-activated-color);
    border-color: var(--wa-form-control-activated-color);
  }

  .checked .switch .thumb {
    background-color: var(--wa-color-surface-default);
    translate: calc((var(--width) - var(--height)) / 2);
  }
  .checked .switch .thumb:dir(rtl) {
    translate: calc((var(--width) - var(--height)) / -2);
  }

  /* Disabled */
  label:has(> :disabled) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  [part~='label'] {
    display: inline-block;
    line-height: var(--height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) [part~='label']::after {
    content: var(--wa-form-control-required-content);
    color: var(--wa-form-control-required-content-color);
    margin-inline-start: var(--wa-form-control-required-content-offset);
  }

  @media (forced-colors: active) {
    :checked:enabled + .switch:hover .thumb,
    :checked + .switch .thumb {
      background-color: ButtonText;
    }
  }
`;var je=class extends ke{constructor(){super(...arguments),this.hasSlotController=new We(this,"hint"),this.localize=new Ae(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,Zt()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){qe(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,a=this.didSSR&&!this.hasUpdated?null:jt(this.checked);return N`
      <label
        part="base switch"
        class=${de({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${J(this.name)}
          value=${J(this.value)}
          .checked=${J(a)}
          ?checked=${o}
          ?disabled=${this.disabled}
          ?required=${this.required}
          role="switch"
          aria-checked=${this.checked?"true":"false"}
          aria-describedby="hint"
          @click=${this.handleClick}
          @keydown=${this.handleKeyDown}
        />

        <span part="control" class="switch">
          <span part="thumb" class="thumb"></span>
        </span>

        <slot part="label" class="label"></slot>
      </label>

      <slot
        id="hint"
        name="hint"
        part="hint"
        class=${de({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};je.shadowRootOptions={...ke.shadowRootOptions,delegatesFocus:!0};je.css=[st,Ie,Nn];c([Q('input[type="checkbox"]')],je.prototype,"input",2);c([m()],je.prototype,"title",2);c([m({reflect:!0})],je.prototype,"name",2);c([m({reflect:!0})],je.prototype,"value",1);c([m({reflect:!0})],je.prototype,"size",2);c([G("size")],je.prototype,"handleSizeChange",1);c([m({type:Boolean})],je.prototype,"disabled",2);c([m({type:Boolean,attribute:!1})],je.prototype,"checked",1);c([m({type:Boolean,attribute:"checked",reflect:!0})],je.prototype,"defaultChecked",2);c([m({type:Boolean,reflect:!0})],je.prototype,"required",2);c([m({attribute:"hint"})],je.prototype,"hint",2);c([m({attribute:"with-hint",type:Boolean})],je.prototype,"withHint",2);c([G(["checked","defaultChecked"])],je.prototype,"handleStateChange",1);c([G("disabled",{waitUntilFirstUpdate:!0})],je.prototype,"handleDisabledChange",1);je=c([X("wa-switch")],je);je.disableWarning?.("change-in-update");var Bn=class{constructor(e,t){this.element=e,this.callback=t}start(...e){if(!!1){this.observer??(this.observer=new ResizeObserver(()=>this.check())),this.observer.observe(this.element);for(let t of e)this.observer.observe(t);this.initialCheckHandle??(this.initialCheckHandle=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()}))}}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}};function Un(e,t){let o=t.getBoundingClientRect();return e.clientX>=o.left&&e.clientX<=o.right&&e.clientY>=o.top&&e.clientY<=o.bottom}var $r=new Set;function vc(){let e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function bc(){let e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(e)||!e?0:e}function Na(e){if($r.add(e),!document.documentElement.classList.contains("wa-scroll-lock")){let t=vc()+bc(),o=getComputedStyle(document.documentElement).scrollbarGutter;(!o||o==="auto")&&(o="stable"),t<2&&(o=""),document.documentElement.style.setProperty("--wa-scroll-lock-gutter",o),document.documentElement.classList.add("wa-scroll-lock"),document.documentElement.style.setProperty("--wa-scroll-lock-size",`${t}px`)}}function Ba(e){$r.delete(e),$r.size===0&&(document.documentElement.classList.remove("wa-scroll-lock"),document.documentElement.style.removeProperty("--wa-scroll-lock-size"))}function Vn(e){return e.split(" ").map(t=>t.trim()).filter(t=>t!=="")}var Hn=q`
  :host {
    --width: 31rem;
    --spacing: var(--wa-space-l);
    --backdrop-color: var(--wa-color-overlay-modal);
    --backdrop-filter: none;
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: none;
  }

  :host([open]) {
    display: block;
  }

  .dialog {
    display: flex;
    flex-direction: column;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    width: var(--width);
    max-width: calc(100% - var(--wa-space-2xl));
    max-height: calc(100% - var(--wa-space-2xl));
    color: inherit;
    background-color: var(--wa-color-surface-raised);
    border-radius: var(--wa-panel-border-radius);
    border: none;
    box-shadow: var(--wa-shadow-l);
    padding: 0;
    margin: auto;

    &.show {
      animation: show-dialog var(--show-duration) ease;

      &::backdrop {
        animation: show-backdrop var(--show-duration, 200ms) ease;
      }
    }

    &.hide {
      animation: show-dialog var(--hide-duration) ease reverse;

      &::backdrop {
        animation: show-backdrop var(--hide-duration, 200ms) ease reverse;
      }
    }

    &.pulse {
      animation: pulse 250ms ease;
    }
  }

  .dialog:focus {
    outline: none;
  }

  /* Ensure there's enough vertical padding for phones that don't update vh when chrome appears (e.g. iPhone) */
  @media screen and (max-width: 420px) {
    .dialog {
      max-height: 80vh;
    }
  }

  .open {
    display: flex;
    opacity: 1;
  }

  .header {
    flex: 0 0 auto;
    display: flex;
    flex-wrap: nowrap;

    padding-inline-start: var(--spacing);
    padding-block-end: 0;

    /* Subtract the close button's padding so that the X is visually aligned with the edges of the dialog content */
    padding-inline-end: calc(var(--spacing) - var(--wa-form-control-padding-block));
    padding-block-start: calc(var(--spacing) - var(--wa-form-control-padding-block));
  }

  .title {
    align-self: center;
    flex: 1 1 auto;
    font-family: inherit;
    font-size: var(--wa-font-size-l);
    font-weight: var(--wa-font-weight-heading);
    line-height: var(--wa-line-height-condensed);
    margin: 0;
  }

  .header-actions {
    align-self: start;
    display: flex;
    flex-shrink: 0;
    flex-wrap: wrap;
    justify-content: end;
    gap: var(--wa-space-2xs);
    padding-inline-start: var(--spacing);
  }

  .header-actions wa-button,
  .header-actions ::slotted(wa-button) {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .body {
    flex: 1 1 auto;
    display: block;
    padding: var(--spacing);
    overflow: auto;
    -webkit-overflow-scrolling: touch;

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: var(--wa-focus-ring-offset);
    }
  }

  .footer {
    flex: 0 0 auto;
    display: flex;
    flex-wrap: wrap;
    gap: var(--wa-space-xs);
    justify-content: end;
    padding: var(--spacing);
    padding-block-start: 0;
  }

  .footer ::slotted(wa-button:not(:first-of-type)) {
    margin-inline-start: var(--wa-spacing-xs);
  }

  .dialog::backdrop {
    /*
      NOTE: the ::backdrop element doesn't inherit properly in Safari yet, but it will in 17.4! At that time, we can
      remove the fallback values here.
    */
    background-color: var(--backdrop-color, rgb(0 0 0 / 0.25));
    backdrop-filter: var(--backdrop-filter);
  }

  @keyframes pulse {
    0% {
      scale: 1;
    }
    50% {
      scale: 1.02;
    }
    100% {
      scale: 1;
    }
  }

  @keyframes show-dialog {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }

  @keyframes show-backdrop {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (forced-colors: active) {
    .dialog {
      border: solid 1px white;
    }
  }
`;var St=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};var $t=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};var Lt=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};var Et=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};var bo=[];function Ro(e){Nt(e),bo.push(e)}function Nt(e){for(let t=bo.length-1;t>=0;t--)if(bo[t]===e){bo.splice(t,1);break}}function yo(e){return bo.length>0&&bo[bo.length-1]===e}async function Jt(e,t,o){return e.animate(t,o).finished.catch(()=>{})}async function et(e,t){e.getAnimations(),e.classList.add(t),await new Promise(a=>requestAnimationFrame(()=>a()));let o=[];for(let a of e.getAnimations())a instanceof CSSAnimation&&a.effect?.getComputedTiming().endTime!==1/0&&o.push(a.finished);await Promise.allSettled(o),e.classList.remove(t)}function Fo(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}function qn(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}var ct=class extends ae{constructor(){super(...arguments),this.localize=new Ae(this),this.hasSlotController=new We(this,"footer","header-actions","label"),this.renderedWatcher=new Bn(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label="",this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key==="Escape"&&this.open&&yo(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.dialog))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.dialog.showModal(),Na(this),this.renderedWatcher.start(this.dialog))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),Ba(this),this.removeOpenListeners()}async requestClose(e){let t=new $t({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,et(this.dialog,"pulse");return}this.removeOpenListeners(),await et(this.dialog,"hide"),this.open=!1,this.dialog.close(),Ba(this),this.renderedWatcher.stop();let o=this.originalTrigger;typeof o?.focus=="function"&&setTimeout(()=>o.focus()),this.dispatchEvent(new Lt)}addOpenListeners(){document.addEventListener("keydown",this.handleDocumentKeyDown),Ro(this)}removeOpenListeners(){document.removeEventListener("keydown",this.handleDocumentKeyDown),Nt(this)}handleDialogCancel(e){e.preventDefault(),!this.dialog.classList.contains("hide")&&e.target===this.dialog&&yo(this)&&this.requestClose(this.dialog)}handleDialogClick(e){let o=e.target.closest('[data-dialog="close"]');o&&(e.stopPropagation(),this.requestClose(o))}async handleDialogPointerDown(e){e.target===this.dialog&&!Un(e,this.dialog)&&(this.lightDismiss?this.requestClose(this.dialog):await et(this.dialog,"pulse"))}handleRenderedChange(e){if(!this.open){this.renderedWatcher.stop();return}!e&&this.dialog.open?(this.removeOpenListeners(),this.dialog.close(),Ba(this)):e&&!this.dialog.open&&(this.addOpenListeners(),this.dialog.showModal(),Na(this))}handleOpenChange(){this.open&&!this.dialog.open?this.show():!this.open&&this.dialog.open?(this.open=!0,this.requestClose(this.dialog)):this.open||this.renderedWatcher.stop()}async show(){let e=new St;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.dialog.showModal(),Na(this),this.renderedWatcher.start(this.dialog),requestAnimationFrame(()=>{let t=this.querySelector("[autofocus]");t&&typeof t.focus=="function"?t.focus():this.dialog.focus()}),await et(this.dialog,"show"),this.dispatchEvent(new Et)}render(){let e=!this.withoutHeader,t=this.hasSlotController.test("footer","withFooter"),o=this.label.length>0||this.hasSlotController.test("label","withLabel");return N`
      <dialog
        part="dialog"
        aria-labelledby=${J(e&&o?"title":void 0)}
        aria-label=${J(!e&&this.label?this.label:void 0)}
        class=${de({dialog:!0,open:this.open})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?N`
              <div part="header" class="header">
                <h2 part="title" class="title" id="title">
                  <!-- If there's no label, use an invisible character to prevent the header from collapsing -->
                  <slot name="label"> ${this.label.length>0?this.label:"\u200B"} </slot>
                </h2>
                <div part="header-actions" class="header-actions">
                  <slot name="header-actions"></slot>
                  <wa-button
                    part="close-button"
                    exportparts="base:close-button__base, button:close-button__button"
                    class="close"
                    appearance="plain"
                    @click="${a=>this.requestClose(a.target)}"
                  >
                    <wa-icon
                      name="xmark"
                      label=${this.localize.term("close")}
                      library="system"
                      variant="solid"
                    ></wa-icon>
                  </wa-button>
                </div>
              </div>
            `:""}

        <div part="body" class="body"><slot></slot></div>

        <!-- Use a hidden element so we still get "slotchange" events. -->
        <div part="footer" class="footer" ?hidden=${!t}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}};ct.css=Hn;c([Q(".dialog")],ct.prototype,"dialog",2);c([m({type:Boolean,reflect:!0})],ct.prototype,"open",2);c([m({reflect:!0})],ct.prototype,"label",2);c([m({attribute:"without-header",type:Boolean,reflect:!0})],ct.prototype,"withoutHeader",2);c([m({attribute:"light-dismiss",type:Boolean})],ct.prototype,"lightDismiss",2);c([m({attribute:"with-footer",type:Boolean})],ct.prototype,"withFooter",2);c([m({attribute:"with-label",type:Boolean})],ct.prototype,"withLabel",2);c([G("open",{waitUntilFirstUpdate:!0})],ct.prototype,"handleOpenChange",1);ct=c([X("wa-dialog")],ct);document.addEventListener("click",e=>{let t=e.target.closest("[data-dialog]");if(t instanceof Element){let[o,a]=Vn(t.getAttribute("data-dialog")||"");if(o==="open"&&a?.length){let i=t.getRootNode().getElementById(a);i?.localName==="wa-dialog"?i.open=!0:console.warn(`A dialog with an ID of "${a}" could not be found in this document.`)}}}),document.addEventListener("pointerdown",()=>{});var Wn=q`
  :host {
    --max-width: 30ch;

    /** These styles are added so we don't interfere in the DOM. */
    display: inline-block;
    position: absolute;

    /** Defaults for inherited CSS properties */
    color: var(--wa-tooltip-content-color);
    font-size: var(--wa-tooltip-font-size);
    line-height: var(--wa-tooltip-line-height);
    text-align: start;
    white-space: normal;
  }

  .tooltip {
    --arrow-size: var(--wa-tooltip-arrow-size);
    --arrow-color: var(--wa-tooltip-background-color);
  }

  .tooltip::part(popup) {
    z-index: 1000;
  }

  .tooltip[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .tooltip[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .tooltip[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .tooltip[placement^='right']::part(popup) {
    transform-origin: left;
  }

  .body {
    display: block;
    width: max-content;
    max-width: var(--max-width);
    border-radius: var(--wa-tooltip-border-radius);
    background-color: var(--wa-tooltip-background-color);
    border: var(--wa-tooltip-border-width) var(--wa-tooltip-border-style) var(--wa-tooltip-border-color);
    padding: 0.25em 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  .tooltip {
    --popup-border-width: var(--wa-tooltip-border-width);

    /* Inset box-shadow, not a border: Safari seams a clip-path edge that runs along a border. */
    &::part(arrow) {
      box-shadow: inset calc(-1 * var(--wa-tooltip-border-width)) calc(-1 * var(--wa-tooltip-border-width)) 0 0
        var(--wa-tooltip-border-color);
    }
  }
`;var Zn=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};var Kn=q`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`;var At=Math.min,mt=Math.max,Jo=Math.round,Qo=Math.floor,Tt=e=>({x:e,y:e}),yc={left:"right",right:"left",bottom:"top",top:"bottom"};function Lr(e,t,o){return mt(e,At(t,o))}function wo(e,t){return typeof e=="function"?e(t):e}function Qt(e){return e.split("-")[0]}function xo(e){return e.split("-")[1]}function Er(e){return e==="x"?"y":"x"}function Va(e){return e==="y"?"height":"width"}function Mt(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function Ha(e){return Er(Mt(e))}function Xn(e,t,o){o===void 0&&(o=!1);let a=xo(e),n=Ha(e),i=Va(n),d=n==="x"?a===(o?"end":"start")?"right":"left":a==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(d=Xo(d)),[d,Xo(d)]}function Jn(e){let t=Xo(e);return[Ua(e),t,Ua(t)]}function Ua(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Gn=["left","right"],Yn=["right","left"],wc=["top","bottom"],xc=["bottom","top"];function kc(e,t,o){switch(e){case"top":case"bottom":return o?t?Yn:Gn:t?Gn:Yn;case"left":case"right":return t?wc:xc;default:return[]}}function Qn(e,t,o,a){let n=xo(e),i=kc(Qt(e),o==="start",a);return n&&(i=i.map(d=>d+"-"+n),t&&(i=i.concat(i.map(Ua)))),i}function Xo(e){let t=Qt(e);return yc[t]+e.slice(t.length)}function zc(e){var t,o,a,n;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(a=e.bottom)!=null?a:0,left:(n=e.left)!=null?n:0}}function Ar(e){return typeof e!="number"?zc(e):{top:e,right:e,bottom:e,left:e}}function ko(e){let{x:t,y:o,width:a,height:n}=e;return{width:a,height:n,top:o,left:t,right:t+a,bottom:o+n,x:t,y:o}}function es(e,t,o){let{reference:a,floating:n}=e,i=Mt(t),d=Ha(t),f=Va(d),v=Qt(t),y=i==="y",w=a.x+a.width/2-n.width/2,k=a.y+a.height/2-n.height/2,S=a[f]/2-n[f]/2,L;switch(v){case"top":L={x:w,y:a.y-n.height};break;case"bottom":L={x:w,y:a.y+a.height};break;case"right":L={x:a.x+a.width,y:k};break;case"left":L={x:a.x-n.width,y:k};break;default:L={x:a.x,y:a.y}}let R=xo(t);return R&&(L[d]+=S*(R==="end"?1:-1)*(o&&y?-1:1)),L}async function ts(e,t){var o;t===void 0&&(t={});let{x:a,y:n,platform:i,rects:d,elements:f,strategy:v}=e,{boundary:y="clippingAncestors",rootBoundary:w="viewport",elementContext:k="floating",altBoundary:S=!1,padding:L=0}=wo(t,e),R=Ar(L),A=f[S?k==="floating"?"reference":"floating":k],F=ko(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(A)))==null||o?A:A.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(f.floating)),boundary:y,rootBoundary:w,strategy:v})),M=k==="floating"?{x:a,y:n,width:d.floating.width,height:d.floating.height}:d.reference,B=await(i.getOffsetParent==null?void 0:i.getOffsetParent(f.floating)),U=await(i.isElement==null?void 0:i.isElement(B))&&await(i.getScale==null?void 0:i.getScale(B))||{x:1,y:1},se=ko(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:f,rect:M,offsetParent:B,strategy:v}):M);return{top:(F.top-se.top+R.top)/U.y,bottom:(se.bottom-F.bottom+R.bottom)/U.y,left:(F.left-se.left+R.left)/U.x,right:(se.right-F.right+R.right)/U.x}}var Cc=50,os=async(e,t,o)=>{let{placement:a="bottom",strategy:n="absolute",middleware:i=[],platform:d}=o,f=d.detectOverflow?d:{...d,detectOverflow:ts},v=await(d.isRTL==null?void 0:d.isRTL(t)),y=await d.getElementRects({reference:e,floating:t,strategy:n}),{x:w,y:k}=es(y,a,v),S=a,L=0,R={};for(let D=0;D<i.length;D++){let A=i[D];if(!A)continue;let{name:F,fn:M}=A,{x:B,y:U,data:se,reset:W}=await M({x:w,y:k,initialPlacement:a,placement:S,strategy:n,middlewareData:R,rects:y,platform:f,elements:{reference:e,floating:t}});w=B??w,k=U??k,R[F]={...R[F],...se},W&&L<Cc&&(L++,typeof W=="object"&&(W.placement&&(S=W.placement),W.rects&&(y=W.rects===!0?await d.getElementRects({reference:e,floating:t,strategy:n}):W.rects),{x:w,y:k}=es(y,S,v)),D=-1)}return{x:w,y:k,placement:S,strategy:n,middlewareData:R}},as=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:a,placement:n,rects:i,platform:d,elements:f,middlewareData:v}=t,{element:y,padding:w=0}=wo(e,t)||{};if(y==null)return{};let k=Ar(w),S={x:o,y:a},L=Ha(n),R=Va(L),D=await d.getDimensions(y),A=L==="y",F=A?"top":"left",M=A?"bottom":"right",B=A?"clientHeight":"clientWidth",U=i.reference[R]+i.reference[L]-S[L]-i.floating[R],se=S[L]-i.reference[L],W=await(d.getOffsetParent==null?void 0:d.getOffsetParent(y)),oe=W?W[B]:0;(!oe||!await(d.isElement==null?void 0:d.isElement(W)))&&(oe=f.floating[B]||i.floating[R]);let le=U/2-se/2,ge=oe/2-D[R]/2-1,xe=At(k[F],ge),De=At(k[M],ge),Ne=oe-D[R]-De,ve=oe/2-D[R]/2+le,be=Lr(xe,ve,Ne),Re=!v.arrow&&xo(n)!=null&&ve!==be&&i.reference[R]/2-(ve<xe?xe:De)-D[R]/2<0,Ce=Re?ve<xe?ve-xe:ve-Ne:0;return{[L]:S[L]+Ce,data:{[L]:be,centerOffset:ve-be-Ce,...Re&&{alignmentOffset:Ce}},reset:Re}}});var rs=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,a;let{placement:n,middlewareData:i,rects:d,initialPlacement:f,platform:v,elements:y}=t,{mainAxis:w=!0,crossAxis:k=!0,fallbackPlacements:S,fallbackStrategy:L="bestFit",fallbackAxisSideDirection:R="none",flipAlignment:D=!0,...A}=wo(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let F=Qt(n),M=Mt(f),B=Qt(f)===f,U=await(v.isRTL==null?void 0:v.isRTL(y.floating)),se=S||(B||!D?[Xo(f)]:Jn(f)),W=R!=="none";!S&&W&&se.push(...Qn(f,D,R,U));let oe=[f,...se],le=await v.detectOverflow(t,A),ge=[],xe=((a=i.flip)==null?void 0:a.overflows)||[];if(w&&ge.push(le[F]),k){let be=Xn(n,d,U);ge.push(le[be[0]],le[be[1]])}if(xe=[...xe,{placement:n,overflows:ge}],!ge.every(be=>be<=0)){var De,Ne;let be=(((De=i.flip)==null?void 0:De.index)||0)+1,Re=oe[be];if(Re&&(!(k==="alignment"?M!==Mt(Re):!1)||xe.every(Se=>Mt(Se.placement)===M?Se.overflows[0]>0:!0)))return{data:{index:be,overflows:xe},reset:{placement:Re}};let Ce=(Ne=xe.filter(ye=>ye.overflows[0]<=0).sort((ye,Se)=>ye.overflows[1]-Se.overflows[1])[0])==null?void 0:Ne.placement;if(!Ce)switch(L){case"bestFit":{var ve;let ye=(ve=xe.filter(Se=>{if(W){let Me=Mt(Se.placement);return Me===M||Me==="y"}return!0}).map(Se=>[Se.placement,Se.overflows.filter(Me=>Me>0).reduce((Me,$e)=>Me+$e,0)]).sort((Se,Me)=>Se[1]-Me[1])[0])==null?void 0:ve[0];ye&&(Ce=ye);break}case"initialPlacement":Ce=f;break}if(n!==Ce)return{reset:{placement:Ce}}}return{}}}};var Sc=new Set(["left","top"]);async function $c(e,t){let{placement:o,platform:a,elements:n}=e,i=await(a.isRTL==null?void 0:a.isRTL(n.floating)),d=Qt(o),f=xo(o),v=Mt(o)==="y",y=Sc.has(d)?-1:1,w=i&&v?-1:1,k=wo(t,e),{mainAxis:S,crossAxis:L,alignmentAxis:R}=typeof k=="number"?{mainAxis:k,crossAxis:0,alignmentAxis:null}:{mainAxis:k.mainAxis||0,crossAxis:k.crossAxis||0,alignmentAxis:k.alignmentAxis};return f&&typeof R=="number"&&(L=f==="end"?R*-1:R),v?{x:L*w,y:S*y}:{x:S*y,y:L*w}}var is=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,a;let{x:n,y:i,placement:d,middlewareData:f}=t,v=await $c(t,e);return d===((o=f.offset)==null?void 0:o.placement)&&(a=f.arrow)!=null&&a.alignmentOffset?{}:{x:n+v.x,y:i+v.y,data:{...v,placement:d}}}}},ns=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:a,placement:n,platform:i}=t,{mainAxis:d=!0,crossAxis:f=!1,limiter:v={fn:M=>{let{x:B,y:U}=M;return{x:B,y:U}}},...y}=wo(e,t),w={x:o,y:a},k=await i.detectOverflow(t,y),S=Mt(n),L=Er(S),R=w[L],D=w[S],A=(M,B)=>Lr(B+k[M==="y"?"top":"left"],B,B-k[M==="y"?"bottom":"right"]);d&&(R=A(L,R)),f&&(D=A(S,D));let F=v.fn({...t,[L]:R,[S]:D});return{...F,data:{x:F.x-o,y:F.y-a,enabled:{[L]:d,[S]:f}}}}}};var ss=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:a,platform:n,elements:i}=t,{apply:d=()=>{},...f}=wo(e,t),v=await n.detectOverflow(t,f),y=Qt(o),w=xo(o),k=Mt(o)==="y",{width:S,height:L}=a.floating,R,D;y==="top"||y==="bottom"?(R=y,D=w===(await(n.isRTL==null?void 0:n.isRTL(i.floating))?"start":"end")?"left":"right"):(D=y,R=w==="end"?"top":"bottom");let A=L-v.top-v.bottom,F=S-v.left-v.right,M=At(L-v[R],A),B=At(S-v[D],F),U=t.middlewareData.shift,se=!U,W=M,oe=B;U!=null&&U.enabled.x&&(oe=F),U!=null&&U.enabled.y&&(W=A),se&&!w&&(k?oe=S-2*mt(v.left,v.right):W=L-2*mt(v.top,v.bottom)),await d({...t,availableWidth:oe,availableHeight:W});let le=await n.getDimensions(i.floating);return S!==le.width||L!==le.height?{reset:{rects:!0}}:{}}}};function qa(){return typeof window<"u"}function Co(e){return cs(e)?(e.nodeName||"").toLowerCase():"#document"}function Qe(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Pt(e){var t;return(t=(cs(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function cs(e){return qa()?e instanceof Node||e instanceof Qe(e).Node:!1}function ft(e){return qa()?e instanceof Element||e instanceof Qe(e).Element:!1}function Ut(e){return qa()?e instanceof HTMLElement||e instanceof Qe(e).HTMLElement:!1}function ls(e){return!qa()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof Qe(e).ShadowRoot}function ea(e){let{overflow:t,overflowX:o,overflowY:a,display:n}=gt(e);return/auto|scroll|overlay|hidden|clip/.test(t+a+o)&&n!=="inline"&&n!=="contents"}function ds(e){return/^(table|td|th)$/.test(Co(e))}function ta(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Lc=/transform|translate|scale|rotate|perspective|filter/,Ec=/paint|layout|strict|content/,zo=e=>!!e&&e!=="none",Tr;function _o(e){let t=ft(e)?gt(e):e;return zo(t.transform)||zo(t.translate)||zo(t.scale)||zo(t.rotate)||zo(t.perspective)||!Wa()&&(zo(t.backdropFilter)||zo(t.filter))||Lc.test(t.willChange||"")||Ec.test(t.contain||"")}function ps(e){let t=eo(e);for(;Ut(t)&&!Io(t);){if(_o(t))return t;if(ta(t))return null;t=eo(t)}return null}function Wa(){return Tr==null&&(Tr=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Tr}function Io(e){return/^(html|body|#document)$/.test(Co(e))}function gt(e){return Qe(e).getComputedStyle(e)}function oa(e){return ft(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function eo(e){if(Co(e)==="html")return e;let t=e.assignedSlot||e.parentNode||ls(e)&&e.host||Pt(e);return ls(t)?t.host:t}function us(e){let t=eo(e);return Io(t)?(e.ownerDocument||e).body:Ut(t)&&ea(t)?t:us(t)}function Bt(e,t,o){var a;t===void 0&&(t=[]),o===void 0&&(o=!0);let n=us(e),i=n===((a=e.ownerDocument)==null?void 0:a.body),d=Qe(n);if(i){let f=Za(d);return t.concat(d,d.visualViewport||[],ea(n)?n:[],f&&o?Bt(f):[])}else return t.concat(n,Bt(n,[],o))}function Za(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function fs(e){let t=gt(e),o=parseFloat(t.width)||0,a=parseFloat(t.height)||0,n=Ut(e),i=n?e.offsetWidth:o,d=n?e.offsetHeight:a,f=Jo(o)!==i||Jo(a)!==d;return f&&(o=i,a=d),{width:o,height:a,$:f}}function Pr(e){return ft(e)?e:e.contextElement}function Oo(e){let t=Pr(e);if(!Ut(t))return Tt(1);let o=t.getBoundingClientRect(),{width:a,height:n,$:i}=fs(t),d=(i?Jo(o.width):o.width)/a,f=(i?Jo(o.height):o.height)/n;return(!d||!Number.isFinite(d))&&(d=1),(!f||!Number.isFinite(f))&&(f=1),{x:d,y:f}}var Ac=Tt(0);function gs(e){let t=Qe(e);return!Wa()||!t.visualViewport?Ac:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Tc(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===Qe(e)}function So(e,t,o,a){t===void 0&&(t=!1),o===void 0&&(o=!1);let n=e.getBoundingClientRect(),i=Pr(e),d=Tt(1);t&&(a?ft(a)&&(d=Oo(a)):d=Oo(e));let f=Tc(i,o,a)?gs(i):Tt(0),v=(n.left+f.x)/d.x,y=(n.top+f.y)/d.y,w=n.width/d.x,k=n.height/d.y;if(i&&a){let S=Qe(i),L=ft(a)?Qe(a):a,R=S,D=Za(R);for(;D&&L!==R;){let A=Oo(D),F=D.getBoundingClientRect(),M=gt(D),B=F.left+(D.clientLeft+parseFloat(M.paddingLeft))*A.x,U=F.top+(D.clientTop+parseFloat(M.paddingTop))*A.y;v*=A.x,y*=A.y,w*=A.x,k*=A.y,v+=B,y+=U,R=Qe(D),D=Za(R)}}return ko({width:w,height:k,x:v,y})}function Ka(e,t){let o=oa(e).scrollLeft;return t?t.left+o:So(Pt(e)).left+o}function vs(e,t){let o=e.getBoundingClientRect(),a=o.left+t.scrollLeft-Ka(e,o),n=o.top+t.scrollTop;return{x:a,y:n}}function Mc(e){let{elements:t,rect:o,offsetParent:a,strategy:n}=e,i=n==="fixed",d=Pt(a),f=t?ta(t.floating):!1;if(a===d||f&&i)return o;let v={scrollLeft:0,scrollTop:0},y=Tt(1),w=Tt(0),k=Ut(a);if((k||!i)&&((Co(a)!=="body"||ea(d))&&(v=oa(a)),k)){let L=So(a);y=Oo(a),w.x=L.x+a.clientLeft,w.y=L.y+a.clientTop}let S=d&&!k&&!i?vs(d,v):Tt(0);return{width:o.width*y.x,height:o.height*y.y,x:o.x*y.x-v.scrollLeft*y.x+w.x+S.x,y:o.y*y.y-v.scrollTop*y.y+w.y+S.y}}function Pc(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Dc(e){let t=oa(e),o=e.ownerDocument.body,a=mt(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),n=mt(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+Ka(e),d=-t.scrollTop;return gt(o).direction==="rtl"&&(i+=mt(e.clientWidth,o.clientWidth)-a),{width:a,height:n,x:i,y:d}}var Rc=25;function Fc(e,t,o){o===void 0&&(o="viewport");let a=o==="layoutViewport",n=Qe(e),i=Pt(e),d=n.visualViewport,f=i.clientWidth,v=i.clientHeight,y=0,w=0;if(d){let S=!Wa()||t==="fixed";a?S||(y=-d.offsetLeft,w=-d.offsetTop):(f=d.width,v=d.height,S&&(y=d.offsetLeft,w=d.offsetTop))}if(Ka(i)<=0){let S=i.ownerDocument,L=S.body,R=getComputedStyle(L),D=S.compatMode==="CSS1Compat"&&parseFloat(R.marginLeft)+parseFloat(R.marginRight)||0,A=Math.abs(i.clientWidth-L.clientWidth-D),F=getComputedStyle(i).scrollbarGutter==="stable both-edges"?A/2:A;F<=Rc&&(f-=F)}return{width:f,height:v,x:y,y:w}}function _c(e,t){let o=So(e,!0,t==="fixed"),a=o.top+e.clientTop,n=o.left+e.clientLeft,i=Oo(e),d=e.clientWidth*i.x,f=e.clientHeight*i.y,v=n*i.x,y=a*i.y;return{width:d,height:f,x:v,y}}function hs(e,t,o){let a;if(t==="viewport"||t==="layoutViewport")a=Fc(e,o,t);else if(t==="document")a=Dc(Pt(e));else if(ft(t))a=_c(t,o);else{let n=gs(e);a={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return ko(a)}function Ic(e,t){let o=t.get(e);if(o)return o;let a=Bt(e,[],!1).filter(f=>ft(f)&&Co(f)!=="body"),n=null,i=gt(e).position==="fixed",d=i?eo(e):e;for(;ft(d)&&!Io(d);){let f=gt(d),v=_o(d),y=n?n.position:i?"fixed":"";!v&&(y==="fixed"||y==="absolute"&&f.position==="static")?a=a.filter(k=>k!==d):n=f,d=eo(d)}return t.set(e,a),a}function Oc(e){let{element:t,boundary:o,rootBoundary:a,strategy:n}=e,d=[...o==="clippingAncestors"?ta(t)?[]:Ic(t,this._c):[].concat(o),a],f=hs(t,d[0],n),v=f.top,y=f.right,w=f.bottom,k=f.left;for(let S=1;S<d.length;S++){let L=hs(t,d[S],n);v=mt(L.top,v),y=At(L.right,y),w=At(L.bottom,w),k=mt(L.left,k)}return{width:y-k,height:w-v,x:k,y:v}}function jc(e){let{width:t,height:o}=fs(e);return{width:t,height:o}}function Nc(e,t,o){let a=Ut(t),n=Pt(t),i=o==="fixed",d=So(e,!0,i,t),f={scrollLeft:0,scrollTop:0},v=Tt(0);if((a||!i)&&((Co(t)!=="body"||ea(n))&&(f=oa(t)),a)){let S=So(t,!0,i,t);v.x=S.x+t.clientLeft,v.y=S.y+t.clientTop}!a&&n&&(v.x=Ka(n));let y=n&&!a&&!i?vs(n,f):Tt(0),w=d.left+f.scrollLeft-v.x-y.x,k=d.top+f.scrollTop-v.y-y.y;return{x:w,y:k,width:d.width,height:d.height}}function Mr(e){return gt(e).position==="static"}function ms(e,t){if(!Ut(e)||gt(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Pt(e)===o&&(o=o.ownerDocument.body),o}function bs(e,t){let o=Qe(e);if(ta(e))return o;if(!Ut(e)){let n=eo(e);for(;n&&!Io(n);){if(ft(n)&&!Mr(n))return n;n=eo(n)}return o}let a=ms(e,t);for(;a&&ds(a)&&Mr(a);)a=ms(a,t);return a&&Io(a)&&Mr(a)&&!_o(a)?o:a||ps(e)||o}var Bc=async function(e){let t=this.getOffsetParent||bs,o=this.getDimensions,a=await o(e.floating);return{reference:Nc(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:a.width,height:a.height}}};function Uc(e){return gt(e).direction==="rtl"}var aa={convertOffsetParentRelativeRectToViewportRelativeRect:Mc,getDocumentElement:Pt,getClippingRect:Oc,getOffsetParent:bs,getElementRects:Bc,getClientRects:Pc,getDimensions:jc,getScale:Oo,isElement:ft,isRTL:Uc};function ys(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Vc(e,t,o){let a=null,n,i=Pt(e);function d(){var w;clearTimeout(n),(w=a)==null||w.disconnect(),a=null}function f(w,k){w===void 0&&(w=!1),k===void 0&&(k=1),d();let S=e.getBoundingClientRect(),{left:L,top:R,width:D,height:A}=S;if(w||t(),!D||!A)return;let F=Qo(R),M=Qo(i.clientWidth-(L+D)),B=Qo(i.clientHeight-(R+A)),U=Qo(L),W={rootMargin:-F+"px "+-M+"px "+-B+"px "+-U+"px",threshold:mt(0,At(1,k))||1},oe=!0;function le(ge){let xe=ge[0].intersectionRatio;if(!ys(S,e.getBoundingClientRect()))return f();if(xe!==k){if(!oe)return f();xe?f(!1,xe):n=setTimeout(()=>{f(!1,1e-7)},1e3)}oe=!1}try{a=new IntersectionObserver(le,{...W,root:i.ownerDocument})}catch{a=new IntersectionObserver(le,W)}a.observe(e)}let v=Qe(e),y=()=>f(o);return v.addEventListener("resize",y),f(!0),()=>{v.removeEventListener("resize",y),d()}}function ws(e,t,o,a){a===void 0&&(a={});let{ancestorScroll:n=!0,ancestorResize:i=!0,elementResize:d=typeof ResizeObserver=="function",layoutShift:f=typeof IntersectionObserver=="function",animationFrame:v=!1}=a,y=Pr(e),w=n||i?[...y?Bt(y):[],...t?Bt(t):[]]:[];w.forEach(F=>{n&&F.addEventListener("scroll",o),i&&F.addEventListener("resize",o)});let k=y&&f?Vc(y,o,i):null,S=-1,L=null;d&&(L=new ResizeObserver(F=>{let[M]=F;M&&M.target===y&&L&&t&&(L.unobserve(t),cancelAnimationFrame(S),S=requestAnimationFrame(()=>{var B;(B=L)==null||B.observe(t)})),o()}),y&&!v&&L.observe(y),t&&L.observe(t));let R,D=v?So(e):null;v&&A();function A(){let F=So(e);D&&!ys(D,F)&&o(),D=F,R=requestAnimationFrame(A)}return o(),()=>{var F;w.forEach(M=>{n&&M.removeEventListener("scroll",o),i&&M.removeEventListener("resize",o)}),k?.(),(F=L)==null||F.disconnect(),L=null,v&&cancelAnimationFrame(R)}}var xs=is;var ks=ns,zs=rs,Dr=ss;var Cs=as;var Ss=(e,t,o)=>{let a=new Map,n=o??{},i={...aa,...n.platform,_c:a};return os(e,t,{...n,platform:i})};function $s(e){return Hc(e)}function Rr(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function Hc(e){for(let t=e;t;t=Rr(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Rr(e);t;t=Rr(t)){if(!(t instanceof Element))continue;let o=getComputedStyle(t);if(o.display!=="contents"&&(o.position!=="static"||_o(o)||t.tagName==="BODY"))return t}return null}function Ls(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var qc=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),fe=class extends ae{constructor(){super(...arguments),this.localize=new Ae(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),a=0,n=0,i=0,d=0,f=0,v=0,y=0,w=0;o?e.top<t.top?(a=e.left,n=e.bottom,i=e.right,d=e.bottom,f=t.left,v=t.top,y=t.right,w=t.top):(a=t.left,n=t.bottom,i=t.right,d=t.bottom,f=e.left,v=e.top,y=e.right,w=e.top):e.left<t.left?(a=e.right,n=e.top,i=t.left,d=t.top,f=e.right,v=e.bottom,y=t.left,w=t.bottom):(a=t.right,n=t.top,i=e.left,d=e.top,f=t.right,v=t.bottom,y=e.left,w=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${a}px`),this.style.setProperty("--hover-bridge-top-left-y",`${n}px`),this.style.setProperty("--hover-bridge-top-right-x",`${i}px`),this.style.setProperty("--hover-bridge-top-right-y",`${d}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${f}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${v}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${y}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${w}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=qc,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||Ls(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=ws(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[xs({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(Dr({apply:({rects:a})=>{let n=this.sync==="width"||this.sync==="both",i=this.sync==="height"||this.sync==="both";this.popup.style.width=n?`${a.reference.width}px`:"",this.popup.style.height=i?`${a.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Ls(this.anchor)&&this.boundary==="scroll"&&(t=Bt(this.anchorEl).filter(a=>a instanceof Element)),this.flip&&e.push(zs({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(ks({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(Dr({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:a,availableHeight:n})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${n}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${a}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(Cs({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?a=>aa.getOffsetParent(a,$s):aa.getOffsetParent;Ss(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...aa,getOffsetParent:o}}).then(({x:a,y:n,middlewareData:i,placement:d})=>{let f=this.localize.dir()==="rtl",v={top:"bottom",right:"left",bottom:"top",left:"right"}[d.split("-")[0]];if(this.setAttribute("data-current-placement",d),Object.assign(this.popup.style,{left:`${a}px`,top:`${n}px`}),this.arrow){let y=i.arrow.x,w=i.arrow.y,k="",S="",L="",R="";if(this.arrowPlacement==="start"){let D=typeof y=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";k=typeof w=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",S=f?D:"",R=f?"":D}else if(this.arrowPlacement==="end"){let D=typeof y=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";S=f?"":D,R=f?D:"",L=typeof w=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(R=typeof y=="number"?"calc(50% - var(--arrow-size-diagonal))":"",k=typeof w=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(R=typeof y=="number"?`${y}px`:"",k=typeof w=="number"?`${w}px`:"");Object.assign(this.arrowEl.style,{top:k,right:S,bottom:L,left:R,[v]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Zn)}render(){return N`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${de({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${de({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?N`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};fe.css=Kn;c([Q(".popup")],fe.prototype,"popup",2);c([Q(".arrow")],fe.prototype,"arrowEl",2);c([m({attribute:!1,type:Boolean})],fe.prototype,"SUPPORTS_POPOVER",2);c([m()],fe.prototype,"anchor",2);c([m({type:Boolean,reflect:!0})],fe.prototype,"active",2);c([m({reflect:!0})],fe.prototype,"placement",2);c([m()],fe.prototype,"boundary",2);c([m({type:Number})],fe.prototype,"distance",2);c([m({type:Number})],fe.prototype,"skidding",2);c([m({type:Boolean})],fe.prototype,"arrow",2);c([m({attribute:"arrow-placement"})],fe.prototype,"arrowPlacement",2);c([m({attribute:"arrow-padding",type:Number})],fe.prototype,"arrowPadding",2);c([m({type:Boolean})],fe.prototype,"flip",2);c([m({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],fe.prototype,"flipFallbackPlacements",2);c([m({attribute:"flip-fallback-strategy"})],fe.prototype,"flipFallbackStrategy",2);c([m({type:Object})],fe.prototype,"flipBoundary",2);c([m({attribute:"flip-padding",type:Number})],fe.prototype,"flipPadding",2);c([m({type:Boolean})],fe.prototype,"shift",2);c([m({type:Object})],fe.prototype,"shiftBoundary",2);c([m({attribute:"shift-padding",type:Number})],fe.prototype,"shiftPadding",2);c([m({attribute:"auto-size"})],fe.prototype,"autoSize",2);c([m()],fe.prototype,"sync",2);c([m({type:Object})],fe.prototype,"autoSizeBoundary",2);c([m({attribute:"auto-size-padding",type:Number})],fe.prototype,"autoSizePadding",2);c([m({attribute:"hover-bridge",type:Boolean})],fe.prototype,"hoverBridge",2);fe=c([X("wa-popup")],fe);function dt(e,t){return new Promise(o=>{function a(n){n.target===e&&(e.removeEventListener(t,a),o())}e.addEventListener(t,a)})}function Es(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var Te=class extends ae{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&yo(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,o=!!(t&&this.anchor&&Es(this.anchor,t)),a=!!(t&&Es(this,t));o||a||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=Xt("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Nt(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let a=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);a.includes(t)||(a.push(t),e.setAttribute("aria-labelledby",a.join(" ")))}removeFromAriaLabelledBy(e,t){let n=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(i=>i!==t);n.length>0?e.setAttribute("aria-labelledby",n.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new St;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),Ro(this)),this.body.hidden=!1,this.popup.active=!0,await et(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Et)}else{let e=new $t;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Nt(this),await et(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Lt)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,o=this.anchor;if(t===o)return;this.dismissedByPress=!1;let{signal:a}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:a}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:a}),t.addEventListener("click",this.handleClick,{signal:a}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:a}),t.addEventListener("mouseover",this.handleMouseOver,{signal:a}),t.addEventListener("mouseout",this.handleMouseOut,{signal:a})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,dt(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,dt(this,"wa-after-hide")}render(){return N`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${de({tooltip:!0,"tooltip-open":this.open})}
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        flip
        shift
        ?arrow=${!this.withoutArrow}
        hover-bridge
        .anchor=${this.anchor}
      >
        <div part="body" class="body">
          <slot></slot>
        </div>
      </wa-popup>
    `}};Te.css=Wn;Te.dependencies={"wa-popup":fe};c([Q("slot:not([name])")],Te.prototype,"defaultSlot",2);c([Q(".body")],Te.prototype,"body",2);c([Q("wa-popup")],Te.prototype,"popup",2);c([m()],Te.prototype,"placement",2);c([m({type:Boolean,reflect:!0})],Te.prototype,"disabled",2);c([m({type:Number})],Te.prototype,"distance",2);c([m({type:Boolean,reflect:!0})],Te.prototype,"open",2);c([m({type:Number})],Te.prototype,"skidding",2);c([m({attribute:"show-delay",type:Number})],Te.prototype,"showDelay",2);c([m({attribute:"hide-delay",type:Number})],Te.prototype,"hideDelay",2);c([m()],Te.prototype,"trigger",2);c([m({attribute:"without-arrow",type:Boolean,reflect:!0})],Te.prototype,"withoutArrow",2);c([m()],Te.prototype,"for",2);c([we()],Te.prototype,"anchor",2);c([G("open",{waitUntilFirstUpdate:!0})],Te.prototype,"handleOpenChange",1);c([G("for")],Te.prototype,"handleForChange",1);c([G(["distance","placement","skidding"])],Te.prototype,"handleOptionsChange",1);c([G("disabled")],Te.prototype,"handleDisabledChange",1);Te=c([X("wa-tooltip")],Te);var As=q`
  :host {
    --arrow-size: 0.375rem;
    --max-width: 25rem;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    display: contents;

    /** Defaults for inherited CSS properties */
    font-size: var(--wa-font-size-m);
    line-height: var(--wa-line-height-normal);
    text-align: start;
    white-space: normal;
  }

  /* The native dialog element */
  .dialog {
    display: none;
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    border: none;
    background: transparent;
    overflow: visible;
    pointer-events: none;

    &:focus {
      outline: none;
    }

    &[open] {
      display: block;
    }
  }

  /* The <wa-popup> element */
  .popover {
    --arrow-size: inherit;
    --popup-border-width: var(--wa-panel-border-width);
    --show-duration: inherit;
    --hide-duration: inherit;

    pointer-events: auto;

    /* Inset box-shadow, not a border: Safari seams a clip-path edge that runs along a border. */
    &::part(arrow) {
      background-color: var(--wa-color-surface-default);
      border: none;
      box-shadow: inset calc(-1 * var(--wa-panel-border-width)) calc(-1 * var(--wa-panel-border-width)) 0 0
        var(--wa-color-surface-border);
    }
  }

  .popover[placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .popover[placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  .popover[placement^='left']::part(popup) {
    transform-origin: right;
  }

  .popover[placement^='right']::part(popup) {
    transform-origin: left;
  }

  /* Body */
  .body {
    display: flex;
    flex-direction: column;
    width: auto;
    max-width: min(var(--max-width), 100vw);
    padding: var(--wa-space-l);
    background-color: var(--wa-color-surface-default);
    border: var(--wa-panel-border-width) solid var(--wa-color-surface-border);
    border-radius: var(--wa-panel-border-radius);
    border-style: var(--wa-panel-border-style);
    box-shadow: var(--wa-shadow-l);
    color: var(--wa-color-text-normal);
  }
`;var Fr=new Set,Ke=class extends ae{constructor(){super(...arguments),this.anchor=null,this.placement="top",this.open=!1,this.distance=8,this.skidding=0,this.for=null,this.withoutArrow=!1,this.eventController=new AbortController,this.pressStartedInside=!1,this.handleAnchorClick=()=>{this.open=!this.open},this.handleBodyClick=e=>{e.target.closest('[data-popover="close"]')&&(e.stopPropagation(),this.open=!1,this.focusAnchor())},this.handleDocumentKeyDown=e=>{e.key==="Escape"&&this.open&&yo(this)&&(e.preventDefault(),e.stopPropagation(),this.open=!1,this.focusAnchor())},this.handleDocumentPointerDown=e=>{this.pressStartedInside=e.composedPath().includes(this)},this.handleDocumentClick=e=>{let t=this.pressStartedInside;this.pressStartedInside=!1,!t&&(this.anchor instanceof Element&&e.composedPath().includes(this.anchor)||e.composedPath().includes(this)||(this.open=!1))}}connectedCallback(){super.connectedCallback(),this.id||(this.id=Xt("wa-popover-")),this.eventController.signal.aborted&&(this.eventController=new AbortController),this.for&&this.anchor&&(this.anchor=null,this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0}),Nt(this),this.eventController.abort(),this.anchor instanceof Element&&this.removeTriggerAria(this.anchor)}firstUpdated(e){super.firstUpdated(e),this.open&&(this.dialog.show(),this.popup.active=!0,this.popup.reposition())}updated(e){e.has("open")&&this.customStates.set("open",this.open),(e.has("open")||e.has("anchor"))&&this.anchor instanceof Element&&this.syncTriggerAria(this.anchor)}getTriggerAriaTarget(e){return e.localName==="wa-button"?e.shadowRoot?.querySelector('[part~="button"]')??e:e}async syncTriggerAria(e){if(e.localName==="wa-button"&&(await customElements.whenDefined("wa-button"),await e.updateComplete),e!==this.anchor||!this.isConnected)return;let t=this.getTriggerAriaTarget(e);t.setAttribute("aria-haspopup","dialog"),t.setAttribute("aria-expanded",this.open?"true":"false")}removeTriggerAria(e){let t=this.getTriggerAriaTarget(e);t.removeAttribute("aria-haspopup"),t.removeAttribute("aria-expanded")}focusAnchor(){(this.anchor instanceof HTMLElement||this.anchor instanceof SVGElement)&&this.anchor.focus({preventScroll:!0})}async handleOpenChange(){if(this.open){let e=new St;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}Fr.forEach(t=>t.open=!1),document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0,signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),this.dialog.setAttribute("open",""),this.popup.active=!0,Fr.add(this),Ro(this),requestAnimationFrame(()=>{let t=this.querySelector("[autofocus]");t&&typeof t.focus=="function"?t.focus({preventScroll:!0}):this.dialog.focus({preventScroll:!0})}),await et(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Et)}else{let e=new $t;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0}),document.removeEventListener("click",this.handleDocumentClick),this.pressStartedInside=!1,Fr.delete(this),Nt(this),await et(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.dialog.close(),this.dispatchEvent(new Lt)}}handleForChange(){let e=this.getRootNode();if(!e)return;let t=this.for?e.getElementById(this.for):null,o=this.anchor;if(t===o)return;let{signal:a}=this.eventController;t&&t.addEventListener("click",this.handleAnchorClick,{signal:a}),o instanceof Element&&(o.removeEventListener("click",this.handleAnchorClick),this.removeTriggerAria(o)),this.anchor=t,this.for&&!t&&console.warn(`A popover was assigned to an element with an ID of "${this.for}" but the element could not be found.`,this)}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}async show(){if(!this.open)return this.open=!0,dt(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,dt(this,"wa-after-hide")}render(){return N`
      <dialog part="dialog" class="dialog">
        <wa-popup
          part="popup"
          exportparts="
            popup:popup__popup,
            arrow:popup__arrow
          "
          class=${de({popover:!0,"popover-open":this.open})}
          placement=${this.placement}
          distance=${this.distance}
          skidding=${this.skidding}
          flip
          shift
          shift-padding="8"
          ?arrow=${!this.withoutArrow}
          .anchor=${this.anchor}
        >
          <div part="body" class="body" @click=${this.handleBodyClick}>
            <slot></slot>
          </div>
        </wa-popup>
      </dialog>
    `}};Ke.css=As;Ke.dependencies={"wa-popup":fe};c([Q("dialog")],Ke.prototype,"dialog",2);c([Q(".body")],Ke.prototype,"body",2);c([Q("wa-popup")],Ke.prototype,"popup",2);c([we()],Ke.prototype,"anchor",2);c([m()],Ke.prototype,"placement",2);c([m({type:Boolean,reflect:!0})],Ke.prototype,"open",2);c([m({type:Number})],Ke.prototype,"distance",2);c([m({type:Number})],Ke.prototype,"skidding",2);c([m()],Ke.prototype,"for",2);c([m({attribute:"without-arrow",type:Boolean,reflect:!0})],Ke.prototype,"withoutArrow",2);c([G("open",{waitUntilFirstUpdate:!0})],Ke.prototype,"handleOpenChange",1);c([G("for")],Ke.prototype,"handleForChange",1);c([G(["distance","placement","skidding"])],Ke.prototype,"handleOptionsChange",1);Ke=c([X("wa-popover")],Ke);var Ts=q`
  :host {
    --pulse-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));

    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.375em 0.625em;
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    font-size: max(var(--wa-font-size-3xs), 0.75em);
    font-weight: var(--wa-font-weight-semibold);
    line-height: 1;
    vertical-align: middle;
    white-space: nowrap;
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;
    border-radius: var(--wa-border-radius-s);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    user-select: none;
    -webkit-user-select: none;
    cursor: inherit;

    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) {
    --pulse-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));

    color: var(--wa-color-on-quiet, var(--wa-color-brand-on-quiet));
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance='filled']) {
    --pulse-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));

    color: var(--wa-color-on-normal, var(--wa-color-brand-on-normal));
    background-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) {
    --pulse-color: var(--wa-color-border-normal, var(--wa-color-brand-border-normal));

    color: var(--wa-color-on-normal, var(--wa-color-brand-on-normal));
    background-color: var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal));
    border-color: var(--wa-color-border-normal, var(--wa-color-brand-border-normal));
  }

  :host([appearance='accent']) {
    --pulse-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));

    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;
  }

  /* Pill modifier */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }

  /* Pulse attention */
  :host([attention='pulse']) {
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--pulse-color);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }

  /* Bounce attention */
  :host([attention='bounce']) {
    animation: bounce 1s cubic-bezier(0.28, 0.84, 0.42, 1) infinite;
  }

  @keyframes bounce {
    0%,
    20%,
    50%,
    80%,
    100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-5px);
    }
    60% {
      transform: translateY(-2px);
    }
  }

  /* Prevents vertical space when icons with vertical-align are slotted in - https://github.com/shoelace-style/webawesome/issues/2280 */
  [part='start'],
  [part='end'] {
    line-height: 0;
  }

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.375em;
  }

  slot[name='end']::slotted(*) {
    margin-inline-start: 0.375em;
  }
`;var to=class extends ae{constructor(){super(...arguments),this.variant="brand",this.appearance="accent",this.pill=!1,this.attention="none"}render(){return N`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}};to.css=[Gt,Ts];c([m({reflect:!0})],to.prototype,"variant",2);c([m({reflect:!0})],to.prototype,"appearance",2);c([m({type:Boolean,reflect:!0})],to.prototype,"pill",2);c([m({reflect:!0})],to.prototype,"attention",2);to=c([X("wa-badge")],to);var Ms=q`
  :host {
    --spacing: var(--wa-space-l);

    /* Internal calculated properties */
    --inner-border-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));

    display: flex;
    flex-direction: column;
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-panel-border-radius);
    border-style: var(--wa-panel-border-style);
    box-shadow: var(--wa-shadow-s);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    background-color: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  :host([appearance='outlined']) {
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='filled']) {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='accent']) {
    color: var(--wa-color-neutral-on-loud);
    background-color: var(--wa-color-neutral-fill-loud);
    border-color: transparent;
  }

  /* Take care of top and bottom radii */
  .media,
  :host(:not([with-media])) .header,
  :host(:not([with-media], [with-header])) .body {
    border-start-start-radius: var(--inner-border-radius);
    border-start-end-radius: var(--inner-border-radius);
  }

  :host(:not([with-footer])) .body,
  .footer {
    border-end-start-radius: var(--inner-border-radius);
    border-end-end-radius: var(--inner-border-radius);
  }

  .media {
    display: flex;
    overflow: hidden;

    &::slotted(*) {
      display: block;
      width: 100%;
      border-radius: 0 !important;
    }
  }

  /* Round all corners for plain appearance */
  :host([appearance='plain']) .media {
    border-radius: var(--inner-border-radius);

    &::slotted(*) {
      border-radius: inherit !important;
    }
  }

  .header {
    display: block;
    border-block-end-style: inherit;
    border-block-end-color: var(--wa-color-surface-border);
    border-block-end-width: var(--wa-panel-border-width);
    padding: calc(var(--spacing) / 2) var(--spacing);
  }

  .body {
    display: block;
    padding: var(--spacing);
  }

  .footer {
    display: block;
    border-block-start-style: inherit;
    border-block-start-color: var(--wa-color-surface-border);
    border-block-start-width: var(--wa-panel-border-width);
    padding: var(--spacing);
  }

  /* Push slots to sides when the action slots renders */
  .has-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  :host(:not([with-header])) .header,
  :host(:not([with-footer])) .footer,
  :host(:not([with-media])) .media {
    display: none;
  }

  /* Orientation Styles */
  :host([orientation='horizontal']) {
    flex-direction: row;

    .media {
      border-start-start-radius: var(--inner-border-radius);
      border-end-start-radius: var(--inner-border-radius);
      border-start-end-radius: 0;

      &::slotted(*) {
        block-size: 100%;
        inline-size: 100%;
        object-fit: cover;
      }
    }
  }

  :host([orientation='horizontal']) .body slot::slotted(*) {
    display: block;
    height: 100%;
    margin: 0;
  }

  :host([orientation='horizontal']) slot[name='actions']::slotted(*) {
    display: flex;
    align-items: center;
    padding: var(--spacing);
  }
`;var pt=class extends ae{constructor(){super(...arguments),this.hasSlotController=new We(this,"footer","header","media","header-actions","footer-actions","actions"),this.appearance="outlined",this.withHeader=!1,this.withMedia=!1,this.withFooter=!1,this.withHeaderActions=!1,this.withFooterActions=!1,this.orientation="vertical"}willUpdate(e){this.withHeader=this.hasSlotController.test("header","withHeader"),this.withMedia=this.hasSlotController.test("media","withMedia"),this.withFooter=this.hasSlotController.test("footer","withFooter"),super.willUpdate(e)}render(){if(this.orientation==="horizontal")return N`
        <slot name="media" part="media" class="media"></slot>
        <div part="body" class="body"><slot></slot></div>
        <slot name="actions" part="actions" class="actions"></slot>
      `;let e=this.hasSlotController.test("header-actions","withHeaderActions"),t=this.hasSlotController.test("footer-actions","withFooterActions");return N`
      <slot name="media" part="media" class="media"></slot>

      <div
        part="header"
        class=${de({header:!0,"has-actions":e})}
      >
        <slot name="header"></slot>
        <slot name="header-actions"></slot>
      </div>

      <div part="body" class="body"><slot></slot></div>

      <div
        part="footer"
        class=${de({footer:!0,"has-actions":t})}
      >
        <slot name="footer"></slot>
        <slot name="footer-actions"></slot>
      </div>
    `}};pt.css=[Ie,Ms];c([m({reflect:!0})],pt.prototype,"appearance",2);c([m({attribute:"with-header",type:Boolean,reflect:!0})],pt.prototype,"withHeader",2);c([m({attribute:"with-media",type:Boolean,reflect:!0})],pt.prototype,"withMedia",2);c([m({attribute:"with-footer",type:Boolean,reflect:!0})],pt.prototype,"withFooter",2);c([m({attribute:"with-header-actions",type:Boolean,reflect:!0})],pt.prototype,"withHeaderActions",2);c([m({attribute:"with-footer-actions",type:Boolean,reflect:!0})],pt.prototype,"withFooterActions",2);c([m({reflect:!0})],pt.prototype,"orientation",2);pt=c([X("wa-card")],pt);pt.disableWarning?.("change-in-update");var Ps=q`
  :host {
    --spacing: var(--wa-space-m);
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);

    display: block;
  }

  details {
    display: block;
    overflow-anchor: none;
    border: var(--wa-panel-border-width) var(--wa-color-surface-border) var(--wa-panel-border-style);
    background-color: var(--wa-color-surface-default);
    border-radius: var(--wa-panel-border-radius);
    color: var(--wa-color-text-normal);

    /* Print styles */
    @media print {
      background: none;
      border: solid var(--wa-border-width-s) var(--wa-color-surface-border);

      summary {
        list-style: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) details {
    background-color: transparent;
    border-color: transparent;
    border-radius: 0;
  }

  :host([appearance='outlined']) details {
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='filled']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) details {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-border-quiet);
  }

  :host([disabled]) details {
    opacity: 0.5;
    cursor: not-allowed;
  }

  summary {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing);
    padding: var(--spacing); /* Add padding here */
    border-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;

    &::marker,
    &::-webkit-details-marker {
      display: none;
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: calc(var(--wa-panel-border-width) + var(--wa-focus-ring-offset));
    }
  }

  :host([open]) summary {
    border-end-start-radius: 0;
    border-end-end-radius: 0;
  }

  /* 'Start' icon placement */
  :host([icon-placement='start']) summary {
    flex-direction: row-reverse;
    justify-content: start;
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-text-quiet);
    transition: rotate var(--wa-transition-normal) var(--wa-transition-easing);
  }

  :host([open]) [part~='icon'] {
    rotate: 90deg;
  }

  :host([open]:dir(rtl)) [part~='icon'] {
    rotate: -90deg;
  }

  :host([open]) slot[name='expand-icon'],
  :host(:not([open])) slot[name='collapse-icon'] {
    display: none;
  }

  .body.animating {
    overflow: hidden;
  }

  .content {
    display: block;
    box-sizing: border-box; /* Ensure contents don't overflow */
    padding-block-start: var(--spacing);
    padding-inline: var(--spacing); /* Add horizontal padding */
    padding-block-end: var(--spacing); /* Add bottom padding */
  }
`;var Xe=class extends ae{constructor(){super(...arguments),this.localize=new Ae(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let o of t)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(a=>{if(!(a instanceof HTMLElement))return!1;let n=a.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(n)?!0:a instanceof ke?!("disabled"in a)||!a.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new St;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=Fo(getComputedStyle(this.body).getPropertyValue("--show-duration")),a=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Jt(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:a}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Et)}else{let t=new $t;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=Fo(getComputedStyle(this.body).getPropertyValue("--hide-duration")),a=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Jt(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:a}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Lt)}}async show(){if(!(this.open||this.disabled))return this.open=!0,dt(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,dt(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return N`
      <details part="base details">
        <summary
          part="header"
          role="button"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="content"
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
          @click=${this.handleSummaryClick}
          @keydown=${this.handleSummaryKeyDown}
        >
          <slot name="summary" part="summary">${this.summary}</slot>

          <span part="icon">
            <slot name="expand-icon">
              <wa-icon library="system" variant="solid" name=${e?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
            <slot name="collapse-icon">
              <wa-icon library="system" variant="solid" name=${e?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
          </span>
        </summary>

        <div
          class=${de({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};Xe.css=Ps;c([Q("details")],Xe.prototype,"details",2);c([Q("summary")],Xe.prototype,"header",2);c([Q(".body")],Xe.prototype,"body",2);c([Q(".expand-icon-slot")],Xe.prototype,"expandIconSlot",2);c([we()],Xe.prototype,"isAnimating",2);c([m({type:Boolean,reflect:!0})],Xe.prototype,"open",2);c([m()],Xe.prototype,"summary",2);c([m({reflect:!0})],Xe.prototype,"name",2);c([m({type:Boolean,reflect:!0})],Xe.prototype,"disabled",2);c([m({reflect:!0})],Xe.prototype,"appearance",2);c([m({attribute:"icon-placement",reflect:!0})],Xe.prototype,"iconPlacement",2);c([G("open",{waitUntilFirstUpdate:!0})],Xe.prototype,"handleOpenChange",1);Xe=c([X("wa-details")],Xe);var Ds=class extends Event{constructor(e){super("wa-after-collapse",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};var Rs=class extends Event{constructor(e){super("wa-after-expand",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};var Fs=class extends Event{constructor(e){super("wa-collapse",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};var _s=class extends Event{constructor(e){super("wa-expand",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};var Is=q`
  @layer wa-component {
    :host {
      display: block;
      border: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
      border-radius: var(--wa-panel-border-radius);
      overflow: hidden;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      background-color: var(--wa-color-surface-default);
      border-color: var(--wa-color-surface-border);
    }

    :host([appearance='filled']) {
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      background-color: var(--wa-color-neutral-fill-quiet);
      border-color: var(--wa-color-neutral-border-quiet);
    }

    :host([appearance='plain']) {
      background-color: transparent;
      border-color: transparent;
      border-radius: 0;
    }
  }
`;var ut=class extends ae{constructor(){super(...arguments),this.mode="multiple",this.iconPlacement="end",this.headingLevel="3",this.appearance="outlined"}getAllItems(){return this.defaultSlot.assignedElements({flatten:!0}).filter(e=>e.tagName.toLowerCase()==="wa-accordion-item")}getFocusableItems(){return this.getAllItems().filter(e=>!e.disabled)}ownsItem(e){return e.closest("wa-accordion")===this}handleSlotChange(){if(this.didSSR){let e=[];if(this.getAllItems().forEach(t=>{t.didSSR&&!t.hasUpdated&&e.push(t.updateComplete)}),e.length>0){Promise.allSettled(e).then(()=>{this.handleSlotChange()});return}}this.syncIconPlacement(),this.syncHeadingLevel(),this.syncAppearance()}handleKeyDown(e){let t=this.getFocusableItems();if(!t.length)return;let a=e.composedPath().find(d=>d instanceof Element&&d.tagName.toLowerCase()==="wa-accordion-item");if(!a||!this.ownsItem(a))return;let n=t.findIndex(d=>d===a),i=n;switch(e.key){case"ArrowDown":e.preventDefault(),i=(n+1)%t.length;break;case"ArrowUp":e.preventDefault(),i=(n-1+t.length)%t.length;break;case"Home":e.preventDefault(),i=0;break;case"End":e.preventDefault(),i=t.length-1;break;default:return}t[i].focus()}syncIconPlacement(){this.getAllItems().forEach(e=>e.iconPlacement=this.iconPlacement)}syncHeadingLevel(){this.getAllItems().forEach(e=>e.headingLevel=this.headingLevel)}syncAppearance(){this.getAllItems().forEach(e=>e.appearance=this.appearance)}async handleItemTrigger(e){let{item:t}=e.detail;if(this.ownsItem(t)&&(e.stopPropagation(),!t.disabled))if(t.expanded){if(this.mode==="single")return;let o=new Fs({item:t});if(this.dispatchEvent(o),o.defaultPrevented)return;await t.collapse(),this.dispatchEvent(new Ds({item:t}))}else{(this.mode==="single"||this.mode==="single-collapsible")&&this.getAllItems().filter(a=>a!==t&&a.expanded).forEach(a=>a.collapse());let o=new _s({item:t});if(this.dispatchEvent(o),o.defaultPrevented)return;await t.expand(),this.dispatchEvent(new Rs({item:t}))}}expandAll(){this.mode==="single"||this.mode==="single-collapsible"||this.getAllItems().filter(e=>!e.disabled&&!e.expanded).forEach(e=>e.expand())}collapseAll(){this.getAllItems().filter(e=>e.expanded).forEach(e=>e.collapse())}render(){return N`
      <slot
        @slotchange=${this.handleSlotChange}
        @wa-accordion-item-trigger=${this.handleItemTrigger}
        @keydown=${this.handleKeyDown}
      ></slot>
    `}};ut.css=Is;c([Q("slot")],ut.prototype,"defaultSlot",2);c([m({reflect:!0})],ut.prototype,"mode",2);c([m({attribute:"icon-placement",reflect:!0})],ut.prototype,"iconPlacement",2);c([m({attribute:"heading-level",reflect:!0})],ut.prototype,"headingLevel",2);c([m({reflect:!0})],ut.prototype,"appearance",2);c([G("iconPlacement",{waitUntilFirstUpdate:!0})],ut.prototype,"syncIconPlacement",1);c([G("headingLevel",{waitUntilFirstUpdate:!0})],ut.prototype,"syncHeadingLevel",1);c([G("appearance",{waitUntilFirstUpdate:!0})],ut.prototype,"syncAppearance",1);ut=c([X("wa-accordion")],ut);var Os=class extends Event{constructor(){super("wa-accordion-item-collapsed",{bubbles:!1,cancelable:!1,composed:!1})}};var js=class extends Event{constructor(){super("wa-accordion-item-expanded",{bubbles:!1,cancelable:!1,composed:!1})}};var Ns=class extends Event{constructor(e){super("wa-accordion-item-trigger",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};var Bs=q`
  @layer wa-component {
    :host {
      --spacing: var(--wa-space-m);
      --show-duration: var(--wa-transition-normal);
      --hide-duration: var(--wa-transition-normal);
      --easing: var(--wa-transition-easing);

      display: block;
    }

    :host(:not(:first-child)) {
      border-top: var(--wa-panel-border-width) var(--wa-panel-border-style) var(--wa-color-surface-border);
    }

    :host([appearance='filled']) {
      background-color: var(--wa-color-neutral-fill-quiet);
    }

    :host([appearance='filled']:not(:first-child)) {
      margin-block-start: var(--wa-panel-border-width);
      border-top: none;
    }

    :host([appearance='filled-outlined']:not(:first-child)) {
      border-top-color: var(--wa-color-neutral-border-quiet);
    }

    [part~='heading'] {
      margin: 0;
      font: inherit;
    }

    [part~='button'] {
      display: flex;
      align-items: center;
      gap: var(--spacing);
      padding: var(--spacing);
      width: 100%;
      background: none;
      border: none;
      cursor: pointer;
      text-align: start;
      color: var(--wa-color-text-normal);
      font: inherit;

      &:focus {
        outline: none;
      }

      &:focus-visible {
        outline: var(--wa-focus-ring);
        /* Inset by the full ring width + offset so the parent's overflow:hidden doesn't clip it */
        outline-offset: calc(0px - var(--wa-focus-ring-width) - var(--wa-focus-ring-offset));
      }
    }

    /* Icon at end (default) */
    :host([icon-placement='end']) [part~='button'] {
      justify-content: space-between;
    }

    /* Icon at start */
    :host([icon-placement='start']) [part~='button'] {
      flex-direction: row-reverse;
      justify-content: flex-end;
    }

    :host([disabled]) {
      opacity: 0.5;
      cursor: not-allowed;
    }

    :host([disabled]) [part~='button'] {
      cursor: not-allowed;
      pointer-events: none;
    }

    :host(:first-child) [part~='button'] {
      border-top-left-radius: var(--wa-panel-border-radius);
      border-top-right-radius: var(--wa-panel-border-radius);
    }

    :host(:last-child:not([expanded])) [part~='button'] {
      border-bottom-left-radius: var(--wa-panel-border-radius);
      border-bottom-right-radius: var(--wa-panel-border-radius);
    }

    [part~='icon'] {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      color: var(--wa-color-text-quiet);
      transition: rotate var(--hide-duration) var(--easing);
    }

    :host([expanded]) [part~='icon'] {
      rotate: 90deg;
      transition-duration: var(--show-duration);
    }

    :host([expanded]:dir(rtl)) [part~='icon'] {
      rotate: -90deg;
    }

    .body {
      overflow: hidden;
    }

    :host([expanded]) .body:not(.animating) {
      overflow: visible;
    }

    .content {
      display: block;
      padding: var(--spacing);
    }
  }
`;var tt=class extends ae{constructor(){super(...arguments),this.animationGeneration=0,this.localize=new Ae(this),this.isAnimating=!1,this.label="",this.expanded=!1,this.disabled=!1,this.headingLevel="3",this.iconPlacement="end",this.appearance="outlined"}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.expanded?"auto":"0"}updated(){this.customStates.set("animating",this.isAnimating)}handleTriggerClick(){this.disabled||this.dispatchEvent(new Ns({item:this}))}handleTriggerKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.handleTriggerClick())}async handleExpandedChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.expanded){this.isAnimating=!0;let t=Fo(getComputedStyle(this.body).getPropertyValue("--show-duration")||"200ms"),o=getComputedStyle(this.body).getPropertyValue("--easing")||"ease";if(await Jt(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:t,easing:o}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new js)}else{this.isAnimating=!0;let t=Fo(getComputedStyle(this.body).getPropertyValue("--hide-duration")||"200ms"),o=getComputedStyle(this.body).getPropertyValue("--easing")||"ease";if(await Jt(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:t,easing:o}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.dispatchEvent(new Os)}}async expand(){if(!(this.expanded||this.disabled))return this.expanded=!0,dt(this,"wa-accordion-item-expanded")}async collapse(){if(!(!this.expanded||this.disabled))return this.expanded=!1,dt(this,"wa-accordion-item-collapsed")}async toggle(){return this.expanded?this.collapse():this.expand()}focus(e){this.triggerButton?.focus(e)}renderHeadingWrapper(e){let t=parseInt(this.headingLevel,10);switch(t>=1&&t<=6?t:3){case 1:return N`<h1 part="heading">${e}</h1>`;case 2:return N`<h2 part="heading">${e}</h2>`;case 4:return N`<h4 part="heading">${e}</h4>`;case 5:return N`<h5 part="heading">${e}</h5>`;case 6:return N`<h6 part="heading">${e}</h6>`;default:return N`<h3 part="heading">${e}</h3>`}}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl",t=N`
      <button
        part="button"
        type="button"
        id="trigger"
        aria-expanded=${this.expanded?"true":"false"}
        aria-controls="panel"
        aria-disabled=${this.disabled?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @click=${this.handleTriggerClick}
        @keydown=${this.handleTriggerKeyDown}
      >
        <slot name="label" part="label">${this.label}</slot>
        <span part="icon">
          <slot name="icon">
            <wa-icon library="system" variant="solid" name=${e?"chevron-left":"chevron-right"}></wa-icon>
          </slot>
        </span>
      </button>
    `;return N`
      <div part="base accordion-item">
        ${this.headingLevel==="none"?t:this.renderHeadingWrapper(t)}
        <div
          part="panel"
          id="panel"
          class=${de({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="trigger"
        >
          <slot part="content" class="content"></slot>
        </div>
      </div>
    `}};tt.css=Bs;c([Q(".body")],tt.prototype,"body",2);c([Q('[part~="button"]')],tt.prototype,"triggerButton",2);c([we()],tt.prototype,"isAnimating",2);c([m()],tt.prototype,"label",2);c([m({type:Boolean,reflect:!0})],tt.prototype,"expanded",2);c([m({type:Boolean,reflect:!0})],tt.prototype,"disabled",2);c([m({attribute:"heading-level",reflect:!0})],tt.prototype,"headingLevel",2);c([m({attribute:"icon-placement",reflect:!0})],tt.prototype,"iconPlacement",2);c([m({reflect:!0})],tt.prototype,"appearance",2);c([G("expanded",{waitUntilFirstUpdate:!0})],tt.prototype,"handleExpandedChange",1);tt=c([X("wa-accordion-item")],tt);var Us=q`
  :host {
    --gap: var(--wa-space-s);
    --width: 28rem;
    --reorder-duration: var(--wa-transition-normal);

    display: flex;
    flex-direction: column;
    position: fixed;
    width: var(--width);
    height: 100dvh;
    max-height: 100dvh;
    margin: 0;
    padding: var(--wa-space-m);
    overflow-y: auto;
    gap: var(--gap);
    border: none;
    background: transparent;
    pointer-events: none;
    scrollbar-width: thin;

    /* Reset inset properties so placement changes work correctly */
    inset-block-start: auto;
    inset-block-end: auto;
    inset-inline-start: auto;
    inset-inline-end: auto;
    translate: none;
    align-content: normal;
    justify-content: normal;
  }

  :host(:not(:popover-open)) {
    display: none;
  }

  /* Placement positioning using logical properties for RTL support */
  :host([placement='top-start']) {
    inset-block-start: 0;
    inset-inline-start: 0;
  }

  :host([placement='top-center']) {
    inset-block-start: 0;
    inset-inline-start: 50%;
    translate: -50% 0;
  }

  :host([placement='top-end']) {
    inset-block-start: 0;
    inset-inline-start: auto;
    inset-inline-end: 0;
  }

  :host([placement='bottom-start']) {
    inset-block-end: 0;
    inset-inline-start: 0;
    align-content: end;
  }

  :host([placement='bottom-center']) {
    inset-block-end: 0;
    inset-inline-start: 50%;
    translate: -50% 0;
    align-content: end;
  }

  :host([placement='bottom-end']) {
    inset-block-end: 0;
    inset-inline-start: auto;
    inset-inline-end: 0;
    align-content: end;
  }

  /* Bottom placements: justify content to end */
  :host([placement^='bottom']) {
    justify-content: end;
  }

  .stack {
    display: flex;
    flex-direction: column;
    gap: var(--gap);
    width: 100%;
    pointer-events: auto;
  }

  /* Bottom placements: reverse stack order so newest appears at bottom */
  :host([placement^='bottom']) .stack {
    flex-direction: column-reverse;
  }

  /* Mobile: full width */
  @media (max-width: 480px) {
    :host {
      width: 100%;
      padding: var(--wa-space-s);
    }
  }
`;var ra=null,Ga=0;function Wc(){if(Ga+=1,ra||typeof document>"u")return;let e=document.createElement("div");e.id=Xt("wa-toast-live-region-"),e.setAttribute("data-wa-toast-live-region",""),e.style.cssText=`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    white-space: nowrap;
    clip-path: inset(50%);
    pointer-events: none;
    top: 0;
    left: 0;
  `,document.body.append(e),ra=e}function Zc(){Ga=Math.max(0,Ga-1),!(Ga>0)&&(ra?.remove(),ra=null)}function Kc(e,t){if(typeof document>"u")return;let o=ra;if(!o)return;let a=e.trim();if(!a)return;let n=document.createElement("div");n.setAttribute("role",t==="danger"?"alert":"status"),n.setAttribute("aria-live",t==="danger"?"assertive":"polite"),n.setAttribute("aria-atomic","true"),o.append(n),requestAnimationFrame(()=>{requestAnimationFrame(()=>{n.textContent=a})}),setTimeout(()=>n.remove(),1e3)}var jo=class extends ae{constructor(){super(...arguments),this.activatedToastItems=new WeakSet,this.positionCache=new Map,this.placement="top-end",this.handleDocumentKeyDown=async e=>{if(await new Promise(t=>setTimeout(t)),e.key==="Escape"&&!e.defaultPrevented){let t=this.getToastItems();t.length>0&&(e.preventDefault(),t[t.length-1]?.hide())}},this.handleAfterHide=async e=>{let t=e.target;t.parentElement===this&&(this.capturePositions(),t.remove(),await this.animatePositions()),this.getToastItems().length===0&&this.hideStack()}}connectedCallback(){super.connectedCallback(),this.popover="manual",Wc(),document.addEventListener("keydown",this.handleDocumentKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener?.("keydown",this.handleDocumentKeyDown),Zc()}handleSlotChange(){let e=this.getToastItems(),t=[];e.forEach(o=>{this.activatedToastItems.has(o)||t.push(o)}),t.length>0&&(this.capturePositions(),t.forEach(o=>{this.activatedToastItems.add(o),this.showStack(),o.startTimer(),this.announceToastItem(o)}),requestAnimationFrame(()=>this.animatePositions()))}announceToastItem(e){Kc(e.textContent??"",e.variant)}getToastItems(){return[...this.querySelectorAll(":scope > wa-toast-item")]}capturePositions(){this.positionCache.clear();for(let e of this.getToastItems())this.positionCache.set(e,e.getBoundingClientRect())}async animatePositions(){if(qn()){this.positionCache.clear();return}let e=[];for(let t of this.getToastItems()){let o=this.positionCache.get(t);if(!o)continue;let a=t.getBoundingClientRect(),n=o.top-a.top;if(Math.abs(n)>1){let i=Jt(t,[{transform:`translateY(${n}px)`},{transform:"translateY(0)"}],{duration:200,easing:"cubic-bezier(0.2, 0, 0, 1)"});e.push(i)}}this.positionCache.clear(),await Promise.all(e)}showStack(){this.matches(":popover-open")||(this.showPopover(),this.customStates.set("visible",!0))}hideStack(){this.matches(":popover-open")&&(this.hidePopover(),this.customStates.set("visible",!1))}async create(e,t){let o={allowHtml:!1,duration:5e3,variant:"neutral",size:"m",...t},a=document.createElement("wa-toast-item");if(a.variant=o.variant,a.size=o.size,a.duration=o.duration,o.allowHtml?a.innerHTML=e:a.textContent=e,o.icon){let n=document.createElement("wa-icon");n.setAttribute("slot","icon"),typeof o.icon=="string"?n.setAttribute("name",o.icon):(n.setAttribute("name",o.icon.name),o.icon.library&&n.setAttribute("library",o.icon.library),o.icon.family&&n.setAttribute("family",o.icon.family),o.icon.variant&&n.setAttribute("variant",o.icon.variant)),a.prepend(n)}return this.activatedToastItems.add(a),this.capturePositions(),this.showStack(),this.prepend(a),await a.updateComplete,this.animatePositions(),a.startTimer(),this.announceToastItem(a),a}render(){return N`
      <div part="stack" class="stack" @wa-after-hide=${this.handleAfterHide}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};jo.css=Us;c([Q(".stack")],jo.prototype,"stack",2);c([m({reflect:!0})],jo.prototype,"placement",2);jo=c([X("wa-toast")],jo);var Vs=q`
  :host {
    --accent-width: 4px;
    --show-duration: var(--wa-transition-normal);
    --hide-duration: var(--wa-transition-normal);
    --accent-color: var(--wa-color-fill-loud);

    display: block;
    pointer-events: auto;
  }

  /* Sizes */
  :host([size='xs']) {
    --padding: var(--wa-space-xs);
  }
  :host([size='s']),
  :host([size='small']) {
    --padding: var(--wa-space-s);
  }
  :host([size='m']),
  :host([size='medium']) {
    --padding: var(--wa-space-m);
  }
  :host([size='l']),
  :host([size='large']) {
    --padding: var(--wa-space-l);
  }
  :host([size='xl']) {
    --padding: var(--wa-space-xl);
  }

  .toast-item {
    display: flex;
    align-items: stretch;
    background: var(--wa-color-surface-raised);
    border: var(--wa-border-width-s) solid var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    box-shadow: var(--wa-shadow-l);
    overflow: hidden;
  }

  /* Animations */
  .toast-item.show {
    animation: toast-show var(--show-duration) var(--wa-transition-easing) forwards;
  }

  .toast-item.hide {
    animation: toast-hide var(--hide-duration) var(--wa-transition-easing) forwards;
  }

  @keyframes toast-show {
    from {
      opacity: 0;
      translate: 0 -0.5rem;
    }
    to {
      opacity: 1;
      translate: 0;
    }
  }

  @keyframes toast-hide {
    from {
      opacity: 1;
      translate: 0;
    }
    to {
      opacity: 0;
      translate: 0 -0.5rem;
    }
  }

  /* Accent line */
  .accent {
    flex: 0 0 auto;
    width: var(--accent-width);
    background: var(--accent-color);
  }

  /* Icon - only show if slot has content */
  .icon {
    display: flex;
    align-items: center;
    padding: var(--padding);
    padding-inline-end: 0;
    color: var(--accent-color);
    font-size: 1.25em;
  }

  .toast-item:not(.toast-item--has-icon) .icon {
    display: none;
  }

  /* Content */
  .content {
    flex: 1 1 auto;
    align-self: center;
    min-width: 0;
    padding: var(--padding);
    color: var(--wa-color-text-normal);
  }

  /* Close button */
  .close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    align-self: stretch;
    padding-inline: var(--padding);
    background: transparent;
    border: none;
    border-start-end-radius: var(--border-radius);
    border-end-end-radius: var(--border-radius);
    color: var(--wa-color-neutral-on-quiet);
    font-size: inherit;
    cursor: pointer;
    transition: background-color var(--wa-transition-fast);

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:focus {
      outline: none;
    }

    &:focus-visible {
      outline: var(--wa-focus-ring);
      outline-offset: calc(var(--wa-focus-ring-width) * -1);
    }
  }

  /* Progress ring styling */
  wa-progress-ring {
    --size: var(--wa-form-control-height);
    --track-width: 0.125rem;
    --indicator-width: 0.125rem;
    --track-color: var(--wa-color-neutral-fill-quiet);
    --indicator-color: var(--accent-color);
    --indicator-transition-duration: 50ms;
  }

  /* Hide progress ring indicator when no duration */
  .toast-item:not(.toast-item--has-duration) wa-progress-ring {
    --track-color: transparent;
    --indicator-color: transparent;
  }

  /* Reduced motion */
  @media (prefers-reduced-motion: reduce) {
    .toast-item.show,
    .toast-item.hide {
      animation: none;
    }
  }
`;var vt=class extends ae{constructor(){super(...arguments),this.hasSlotController=new We(this,"icon"),this.localize=new Ae(this),this.animationFrame=null,this.startTime=null,this.isHovering=!1,this.isFocused=!1,this.timeLeft=100,this.variant="neutral",this.size="m",this.duration=5e3,this.withIcon=!1,this.tick=()=>{if(!this.startTime)return;let e=performance.now()-this.startTime,t=Math.min(e/this.duration,1);this.timeLeft=100*(1-t),t<1?this.animationFrame=requestAnimationFrame(this.tick):this.hide()},this.handlePointerEnter=e=>{(e.pointerType==="mouse"||e.pointerType==="pen")&&(this.isHovering=!0,this.pauseTimer())},this.handlePointerLeave=()=>{this.isHovering&&(this.isHovering=!1,this.resumeTimer())},this.handleFocusIn=()=>{this.isFocused=!0,this.pauseTimer()},this.handleFocusOut=()=>{this.isFocused=!1,this.resumeTimer()}}handleSizeChange(){qe(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener("pointerenter",this.handlePointerEnter),this.addEventListener("pointerleave",this.handlePointerLeave)}disconnectedCallback(){super.disconnectedCallback(),this.stopTimer(),this.removeEventListener("pointerenter",this.handlePointerEnter),this.removeEventListener("pointerleave",this.handlePointerLeave)}async startTimer(){let e=new St;this.dispatchEvent(e),!e.defaultPrevented&&(await this.updateComplete,await et(this.toastItemElement,"show"),this.dispatchEvent(new Et),this.duration>0&&Number.isFinite(this.duration)&&(this.startTime=performance.now(),this.timeLeft=100,this.tick()))}stopTimer(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}async hide(){this.stopTimer();let e=new $t;this.dispatchEvent(e),!e.defaultPrevented&&(await et(this.toastItemElement,"hide"),this.dispatchEvent(new Lt),this.remove())}handleCloseClick(){this.hide()}pauseTimer(){this.stopTimer(),this.timeLeft=100}resumeTimer(){!this.isHovering&&!this.isFocused&&this.duration>0&&(this.startTime=performance.now(),this.tick())}render(){let e=this.hasUpdated?this.hasSlotController.test("icon"):this.withIcon,t=this.duration>0;return N`
      <div
        part="toast-item"
        class=${de({"toast-item":!0,"toast-item--has-icon":e,"toast-item--has-duration":t})}
      >
        <div part="accent" class="accent"></div>

        <div part="icon" class="icon">
          <slot name="icon"></slot>
        </div>

        <div part="content" class="content">
          <slot></slot>
        </div>

        <button
          part="close-button"
          class="close-button"
          type="button"
          aria-label=${this.localize.term("close")}
          @click=${this.handleCloseClick}
          @focusin=${this.handleFocusIn}
          @focusout=${this.handleFocusOut}
        >
          <wa-progress-ring
            part="progress-ring"
            exportparts="
              base:progress-ring__base,
              progress-ring:progress-ring__progress-ring,
              label:progress-ring__label,
              track:progress-ring__track,
              indicator:progress-ring__indicator
            "
            value=${this.timeLeft}
            aria-hidden="true"
          >
            <wa-icon
              part="close-icon"
              exportparts="svg:close-icon__svg"
              name="xmark"
              library="system"
              variant="solid"
            ></wa-icon>
          </wa-progress-ring>
        </button>
      </div>
    `}};vt.css=[Vs,Gt,Ie];c([Q(".toast-item")],vt.prototype,"toastItemElement",2);c([we()],vt.prototype,"timeLeft",2);c([m({reflect:!0})],vt.prototype,"variant",2);c([m({reflect:!0})],vt.prototype,"size",2);c([G("size")],vt.prototype,"handleSizeChange",1);c([m({type:Number})],vt.prototype,"duration",2);c([m({attribute:"with-icon",type:Boolean})],vt.prototype,"withIcon",2);vt=c([X("wa-toast-item")],vt);var Hs=q`
  :host {
    --size: 8rem;
    --track-width: 0.25em; /* avoid using rems here */
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-width: var(--track-width);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --indicator-transition-duration: 0.35s;

    display: inline-flex;
  }

  .progress-ring {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .image {
    width: var(--size);
    height: var(--size);
    rotate: -90deg;
    transform-origin: 50% 50%;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - max(var(--track-width), var(--indicator-width)) * 0.5);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    fill: none;
    r: var(--radius);
    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
  }

  .track {
    stroke: var(--track-color);
    stroke-width: var(--track-width);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-width: var(--indicator-width);
    stroke-linecap: round;
    transition-property: stroke-dashoffset;
    transition-duration: var(--indicator-transition-duration);
    stroke-dasharray: var(--circumference) var(--circumference);
    stroke-dashoffset: calc(var(--circumference) - var(--percentage) * var(--circumference));
  }

  .label {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    text-align: center;
    user-select: none;
    -webkit-user-select: none;
  }
`;var qs="important",Gc=" !"+qs,_r=Do(class extends Yt{constructor(e){if(super(e),e.type!==ht.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,o)=>{let a=e[o];return a==null?t:t+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(e,[t]){let{style:o}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let a of this.ft)t[a]==null&&(this.ft.delete(a),a.includes("-")?o.removeProperty(a):o[a]=null);for(let a in t){let n=t[a];if(n!=null){this.ft.add(a);let i=typeof n=="string"&&n.endsWith(Gc);a.includes("-")||i?o.setProperty(a,i?n.slice(0,-11):n,i?qs:""):o[a]=n}}return Ye}});var oo=class extends ae{constructor(){super(...arguments),this.localize=new Ae(this),this.value=0,this.label=""}updated(e){if(super.updated(e),e.has("value")){let t=parseFloat(getComputedStyle(this.indicator).getPropertyValue("r")),o=2*Math.PI*t,a=o-this.value/100*o;this.indicatorOffset=`${a}px`}}render(){return N`
      <div
        part="base progress-ring"
        class="progress-ring"
        role="progressbar"
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-describedby="label"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${this.value}"
        style=${_r({"--percentage":this.value/100})}
      >
        <svg class="image">
          <circle part="track" class="track"></circle>
          <circle
            part="indicator"
            class="indicator"
            style=${_r({"stroke-dashoffset":this.indicatorOffset})}
          ></circle>
        </svg>

        <slot id="label" part="label" class="label"></slot>
      </div>
    `}};oo.css=Hs;c([Q(".indicator")],oo.prototype,"indicator",2);c([we()],oo.prototype,"indicatorOffset",2);c([m({type:Number,reflect:!0})],oo.prototype,"value",2);c([m()],oo.prototype,"label",2);oo=c([X("wa-progress-ring")],oo);oo.disableWarning?.("change-in-update");var Ws=q`
  :host {
    display: flex;
    position: relative;
    align-items: stretch;
    border-radius: var(--wa-panel-border-radius);
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
    border-style: var(--wa-panel-border-style);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
    padding: 1em;
  }

  /* Appearance modifiers */
  :host([appearance~='plain']) {
    background-color: transparent;
    border-color: transparent;
  }

  :host([appearance~='outlined']) {
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance~='filled']) {
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: transparent;
  }

  :host([appearance~='filled-outlined']) {
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
  }

  :host([appearance~='accent']) {
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;

    [part~='icon'] {
      color: currentColor;
    }
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-on-quiet);
    font-size: 1.25em;
  }

  ::slotted([slot='icon']) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  [part~='message'] {
    flex: 1 1 auto;
    display: block;
    overflow: hidden;
  }
`;var ao=class extends ae{constructor(){super(...arguments),this.variant="brand",this.size="m"}handleSizeChange(){qe(this.localName,this.size)}render(){return N`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}};ao.css=[Ws,Gt,Ie];c([m({reflect:!0})],ao.prototype,"variant",2);c([m({reflect:!0})],ao.prototype,"appearance",2);c([m({reflect:!0})],ao.prototype,"size",2);c([G("size")],ao.prototype,"handleSizeChange",1);ao=c([X("wa-callout")],ao);var Zs=q`
  :host {
    --track-height: 1rem;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);

    display: flex;
  }

  .progress-bar {
    flex: 1 1 auto;
    display: flex;
    position: relative;
    overflow: hidden;
    height: var(--track-height);
    border-radius: var(--wa-border-radius-pill);
    background-color: var(--track-color);
    color: var(--wa-color-brand-on-loud);
    font-size: var(--wa-font-size-s);
  }

  .indicator {
    width: var(--percentage);
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--indicator-color);
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    line-height: 1;
    font-weight: var(--wa-font-weight-semibold);
    transition: all var(--wa-transition-slow, 200ms) var(--wa-transition-easing, ease);
    user-select: none;
    -webkit-user-select: none;
  }

  /* Indeterminate */
  :host([indeterminate]) .indicator {
    position: absolute;
    inset-block: 0;
    inline-size: 50%;
    animation: wa-progress-indeterminate 2.5s infinite cubic-bezier(0.37, 0, 0.63, 1);
  }

  @media (forced-colors: active) {
    .progress-bar {
      outline: solid 1px SelectedItem;
      background-color: var(--wa-color-surface-default);
    }

    .indicator {
      outline: solid 1px SelectedItem;
      background-color: SelectedItem;
    }
  }

  @keyframes wa-progress-indeterminate {
    0% {
      inset-inline-start: -50%;
    }

    75%,
    100% {
      inset-inline-start: 100%;
    }
  }
`;var $o=class extends ae{constructor(){super(...arguments),this.localize=new Ae(this),this.value=0,this.indeterminate=!1,this.label=""}willUpdate(e){this.style==null&&this.setStyleProperty("--percentage",`${Sr(this.value,0,100)}%`),super.willUpdate(e)}updated(e){e.has("value")&&requestAnimationFrame(()=>{this.style.setProperty("--percentage",`${Sr(this.value,0,100)}%`)}),super.updated(e)}render(){return N`
      <div
        part="base progress-bar"
        class="progress-bar"
        role="progressbar"
        title=${J(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?"0":this.value}
      >
        <div part="indicator" class="indicator">
          ${this.indeterminate?"":N` <slot part="label" class="label"></slot> `}
        </div>
      </div>
    `}};$o.css=Zs;c([m({type:Number,reflect:!0})],$o.prototype,"value",2);c([m({type:Boolean,reflect:!0})],$o.prototype,"indeterminate",2);c([m()],$o.prototype,"label",2);$o=c([X("wa-progress-bar")],$o);var Ks=q`
  :host {
    --color: var(--wa-color-neutral-fill-normal);
    --sheen-color: color-mix(in oklab, var(--color), var(--wa-color-surface-raised));

    display: flex;
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 1rem;
  }

  .indicator {
    flex: 1 1 auto;
    background: var(--color);
    border-radius: var(--wa-border-radius-pill);
  }

  :host([effect='sheen']) .indicator {
    background: linear-gradient(270deg, var(--sheen-color), var(--color), var(--color), var(--sheen-color));
    background-size: 400% 100%;
    animation: sheen 8s ease-in-out infinite;
  }

  :host([effect='pulse']) .indicator {
    animation: pulse 2s ease-in-out 0.5s infinite;
  }

  /* Forced colors mode */
  @media (forced-colors: active) {
    :host {
      --color: GrayText;
    }
  }

  @keyframes sheen {
    0% {
      background-position: 200% 0;
    }
    to {
      background-position: -200% 0;
    }
  }

  @keyframes pulse {
    0% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
    100% {
      opacity: 1;
    }
  }
`;var ia=class extends ae{constructor(){super(...arguments),this.effect="none"}render(){return N` <div part="indicator" class="indicator"></div> `}};ia.css=Ks;c([m({reflect:!0})],ia.prototype,"effect",2);ia=c([X("wa-skeleton")],ia);var Ir=globalThis.htAppearance,na=document.documentElement;na.dataset.htDesignSystem="";function Ys(){let e=na.dataset.theme==="dark";na.classList.toggle("wa-dark",e),na.classList.toggle("wa-light",!e)}Ys();new MutationObserver(Ys).observe(na,{attributes:!0,attributeFilter:["data-theme"]});var Lo=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Gs=Object.freeze({primary:'variant="brand" appearance="accent"',secondary:'variant="neutral" appearance="accent"',contextual:'variant="brand" appearance="outlined"',destructive:'variant="danger" appearance="accent"'});function Je(e,t="secondary",o={}){if(!Object.hasOwn(Gs,t))throw new TypeError("Unknown action intent");let{id:a,href:n,icon:i,disabled:d=!1,loading:f=!1}=o;return`<wa-button ${Gs[t]} data-intent="${t}" ${a?`id="${Lo(a)}"`:""}
    ${n?`href="${Lo(n)}"`:'type="button"'} ${d?"disabled":""} ${f?"loading":""}
    ${i?`label="${Lo(e)}" aria-label="${Lo(e)}"`:""}>${i||Lo(e)}</wa-button>`}function Or(e,{cancel:t,confirm:o,fallback:a,onConfirm:n,onError:i,signal:d}){let f,v=!1,y=(w,k,S)=>w.addEventListener(k,S,{signal:d});return y(e,"wa-hide",w=>{v&&w.target===e&&w.preventDefault()}),y(e,"wa-after-show",w=>{w.target===e&&t.focus()}),y(e,"wa-after-hide",w=>{w.target===e&&(f?.isConnected?f:a)?.focus()}),y(t,"click",()=>{v||(e.open=!1)}),y(o,"click",async()=>{if(!v){v=o.loading=t.disabled=!0;try{await n(),v=!1,e.open=!1}catch(w){i?.(w)}finally{v=o.loading=t.disabled=!1}}}),w=>{f=w,e.open=!0}}var Vt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Xs({start:e,weekActivities:t,card:o,w:a,i18n:n}){let i=qt(e),d=Array.from({length:7},(v,y)=>Ve(e,y)),f=v=>xt(v,n.language);return`  <section aria-labelledby="week-heading"><div class="section-heading workout-toolbar"><div><h2 id="week-heading">${Vt(a("week",{number:i.number,year:i.year}))}</h2><p>${Vt(f(e))} \u2013 ${Vt(f(i.end))}</p></div><div class="timeline-tools"><button id="week-prev" aria-label="${Vt(a("previous"))}">\u2190</button><button id="week-today">${Vt(a("current"))}</button><button id="week-next" aria-label="${Vt(a("next"))}">\u2192</button><button id="week-calendar" type="button" aria-label="${Vt(a("chooseWeek"))}" aria-haspopup="dialog" aria-controls="calendar">\u25A6</button><input id="week-date" type="hidden" value="${e}"></div></div>
  <div class="workout-week">${d.map(v=>`<section class="workout-day ${v===kt()?"is-today":""}"><h3>${Vt(new Intl.DateTimeFormat(n.language,{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}).format(me(v)))}</h3>${t.filter(y=>y.date===v).map(y=>o(y,!0)).join("")||`<span class="workout-no-data">${Vt(a("noImports"))}</span>`}</section>`).join("")}</div>
  </section>`}function Js(e,{start:t,i18n:o,onChange:a}){let n=d=>a(qt(d).start);e.querySelector("#week-prev").onclick=()=>n(Ve(t,-7)),e.querySelector("#week-next").onclick=()=>n(Ve(t,7)),e.querySelector("#week-today").onclick=()=>n(kt());let i=e.querySelector("#week-date");i.oninput=()=>n(i.value),e.querySelector("#week-calendar").onclick=()=>{Wt(i,o),document.querySelector("#calendar").onclose=()=>e.querySelector("#week-calendar")?.focus()}}var Ya={base:1,steps:[1,2,5]},Yc=[1,2,5,10,15,20,30,60,120,180,240,300,600,900,1200,1800,3600],Xc={base:1,steps:[1,2,2.5,5]},Jc={base:.001,steps:[1,2.5,5]},Qc={volume:{base:1,steps:[1,2.5,5]},bpm:Ya,breaths:Ya,W:{base:1,steps:[1,2.5,5]},pace:{base:5,steps:[1,2,3,6]},distance:{base:10,steps:[1,2,5]}};function Qs(e,{base:t,steps:o},a=!1){let n=Math.max(0,Math.floor(Math.log10(e/t))),i=[Math.max(0,n-1),n,n+1].flatMap(d=>o.map(f=>Number((f*t*10**d).toPrecision(12))));return Math.min(...i.filter(d=>d>=e&&(!a||Number.isInteger(d))))}function ed(e){let t=Yc.find(a=>a>=e),o=[2,3,4,6,8,12,24].find(a=>a*3600>=e);return t??3600*(o??Qs(e/3600,Ya))}function el(e,{metric:t,unit:o,zero:a=!1,height:n,locale:i,formatTime:d}){let f=1/0,v=-1/0;for(let W of e)Number.isFinite(W)&&(f=Math.min(f,W),v=Math.max(v,W));if(f===1/0)return null;a&&(f=Math.min(f,0),v=Math.max(v,0));let y=o==="kg"&&(Math.max(Math.abs(f),Math.abs(v))>=1||f===v&&f===0),w=o==="kg"?y?Xc:Jc:Qc[o]??Ya;if(f===v){let W=o==="time"&&t!=="setDuration"&&f>=60?60:w.base,oe=Math.max(W,Math.abs(f)*.01);a||(f=f>=0?Math.max(0,f-oe):f-oe),v+=oe}let k=Math.max(2,Math.min(6,Math.floor(n/36))),S=v-f,L=o==="time"?ed:W=>Qs(W,w,y),R=L(S/k*(y?.95:1)),D=(y||o==="time"&&S>=180)&&f===0&&k===5?L(S/6):R,A=D*6===S?Math.min(D,R):R,F=Math.floor(f/A),M=Math.ceil(v/A),B=Array.from({length:M-F+1},(W,oe)=>Number(((F+oe)*A).toPrecision(15))),U=new Intl.NumberFormat(i,{maximumFractionDigits:6}),se=o==="pace"||o==="time"?d:o==="distance"?W=>U.format(W/1e3):W=>U.format(W);return{min:B[0],max:B.at(-1),step:A,ticks:B,format:se}}function jr(e){let t=e.startTime;if(typeof t!="string"||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(t))return null;try{me(t.slice(0,10))}catch{return null}let o=Date.parse(t);return Number.isFinite(o)?o:null}var Ht=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);var td=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});function od(e,t){let o=jr(t),a=o!==null?td.format(o).split(":").map(Number):[12,0,0];return tr(e,t.date)-1+(a[0]*3600+a[1]*60+a[2])/86400}var Nr=new WeakMap;function ad(e,t,o,a){return Nr.has(e)||Nr.set(e,[0,1].map(n=>{let i=e.filter(S=>(S.axis??0)===n);if(!i.length)return null;let d=i.flatMap(S=>S.points.flatMap(L=>t?L.sets.map(R=>S.setReading(R).value):[L.value])),{metric:f,unit:v,tick:y}=i[0],w=el(d,{metric:f,unit:v,zero:t,height:o,locale:a,formatTime:y});if(!w)return null;let k=w.ticks.map(w.format);return{...w,labels:k,gutter:Math.max(...k.map(S=>S.length))*7+8}})),Nr.get(e)}function rd(e,t,o,a,n){let i=e.reduce((w,k)=>w+k.sets.length,0),d=Math.min(n,(a-o)*.75/Math.max(1,i)),f=Math.min(6,d/3),v=e.filter(w=>w.sets.length).map(w=>({point:w,width:w.sets.length*d,anchor:t(w.row)})),y=o;for(let w of v)w.start=Math.max(y,w.anchor-w.width/2),y=w.start+w.width+f;y=a;for(let w=v.length-1;w>=0;w--){let k=v[w];k.start=Math.min(k.start,y-k.width),y=k.start-f}return new Map(v.map(w=>[w.point,{...w,step:d}]))}function tl(e,{series:t,window:o,locale:a,label:n,missing:i,sets:d=!1}){let{from:f,to:v,length:y}=o,w=Math.max(280,e.clientWidth),k=250,S=25,L=211,R=t.length>1&&t.some(x=>x.axis===1),D=ad(t,d,L-S,a),A=Math.max(d?43:62,D[0]?.gutter??0),F=w-(R?Math.max(62,D[1]?.gutter??0):12),M=F-A,B=x=>A+od(f,x)*M/y,U=new Intl.DateTimeFormat(a,{day:"numeric",month:"short",timeZone:"UTC"}),se=x=>U.format(me(x)),W=t.map(x=>({...x,points:x.points.filter(T=>T.row.date>=f&&T.row.date<=v)})),oe=(x,T=0)=>{let{min:I,max:ee}=D[T];return L-(x-I)/(ee-I)*(L-S)},le=Math.min(y,Math.max(2,Math.floor(M/83))),ge=Array.from({length:le},(x,T)=>{let I=Math.round(T*(y-1)/Math.max(1,le-1)),ee=A+(I+.5)/y*M;return`<text x="${Math.max(A+14,Math.min(F-17,ee))}" y="238" text-anchor="middle">${Ht(se(Ve(f,I)))}</text>`}).join(""),xe=W.some(x=>x.points.some(T=>d?T.sets.length:Number.isFinite(T.value)||T.coverage==="partial")),De=D[0]?0:1,Ne=D.map((x,T)=>x?x.ticks.map((I,ee)=>{let he=oe(I,T);return(T===De?`<line class="pa-grid" x1="${A}" x2="${F}" y1="${he}" y2="${he}"/>`:"")+`<text data-axis="${T}" data-value="${I}" x="${T?F+5:A-5}" y="${he+4}" text-anchor="${T?"start":"end"}">${Ht(x.labels[ee])}</text>`}).join(""):"").join(""),ve=[];function be(x,T){return`<g class="pa-mark" tabindex="0" role="button" data-reading="${ve.push(T)-1}" aria-label="${Ht(T)}"><title>${Ht(T)}</title>${x}</g>`}let Re=new Intl.DateTimeFormat(a,{timeZone:"Europe/Prague",hour:"numeric",minute:"2-digit",second:"2-digit"}),Ce=er(a),ye=(x,T)=>{let I=jr(x.row);return Ce(x.row.date)+(I===null?"":" "+Re.format(I))+" \xB7 "+T.label},Se=W.map(x=>{let T=x.axis??0,I=x.points,ee=d?rd(I,B,A,F,x.setLabelWidth):null,he=null;return`<g style="--pa-series:${x.color}">`+I.map(u=>{let r=B(u.row),s=ye(u,x);if(d&&u.sets.length){let{start:p,step:h,width:g}=ee.get(u);return`<path class="pa-anchor" d="M${p+g/2},${L} L${r},${L+7}"/>`+u.sets.map(($,P)=>{let _=p+P*h,j=x.setReading($),te=Number.isFinite(j.value),H=D[0]?oe(0):L,Le=te?oe(j.value):L+8,Be=te?Math.min(H,Le)-(j.value===0?2:0):L+1,Ge=te?Math.max(2,Math.abs(H-Le)):7,z=x.setLabel($,j),V=`<rect class="${te?j.basis==="total"||j.basis==="measured"?"pa-bar":"pa-load-unresolved":"pa-unknown"}" x="${_}" y="${Be}" width="${Math.max(.2,h*.92)}" height="${Ge}" opacity="${1-P%4*.15}"/>`+(h>=Math.max(12,String(z??"\u2013").length*6)?`<text class="pa-reps" x="${_+h/2}" y="${Math.min(L,Be)-5}" text-anchor="middle">${Ht(z??"\u2013")}</text>`:"");return be(V,`${s} \xB7 ${x.setText($,P,u.occurrence,j)}`)}).join("")}if(!d&&Number.isFinite(u.value)){let p=oe(u.value,T),h=x.tick(u.value),g=he&&(!x.comparable||x.comparable(he.point,u))?`<line class="pa-line" x1="${he.x}" y1="${he.y}" x2="${r}" y2="${p}"/>`:"";he={x:r,y:p,point:u};let b=I.length<=Math.floor(M/70)&&t.length===1?`<text x="${Math.max(A+21,Math.min(F-21,r))}" y="${p-9}" text-anchor="middle">${Ht(h)}</text>`:"";return g+be(`<circle class="pa-point" cx="${r}" cy="${p}" r="4"/>`+b,`${s} \xB7 ${x.readPoint?.(u)??x.read(u.value)}`)}he=null;let l=u.coverage==="partial"?`<rect class="pa-unscaled" x="${r-3}" y="${L+3}" width="6" height="6"/>`:`<circle class="pa-unknown" cx="${r}" cy="${L+6}" r="3"/>`;return be(l,`${s} \xB7 ${u.note??i}`)}).join("")+"</g>"}).join("");e.innerHTML=`<svg width="100%" height="${k}" viewBox="0 0 ${w} ${k}" role="group" aria-label="${Ht(n)}">${Ne}${ge}${Se}</svg>
  <p class="chart-reading pa-reading" aria-live="polite">${xe?"&nbsp;":Ht(i)}</p>`;let Me=e.querySelector(".pa-reading"),$e=[...e.querySelectorAll("[data-reading]")],ze=x=>{Me.textContent=ve[x.dataset.reading]},ot=e.querySelector("svg");ot.onclick=x=>{if(x.target.closest("[data-reading]"))return;let T,I=12;for(let ee of $e){let{left:he,right:u,top:r,bottom:s}=ee.firstElementChild.getBoundingClientRect(),l=Math.hypot(Math.max(he-x.clientX,x.clientX-u,0),Math.max(r-x.clientY,x.clientY-s,0));l<I&&(T=ee,I=l)}T&&ze(T)};for(let[x,T]of $e.entries())T.onfocus=T.onpointerenter=T.onclick=()=>ze(T),T.onkeydown=I=>{let ee={ArrowLeft:x-1,ArrowRight:x+1,Home:0,End:$e.length-1}[I.key];$e[ee]&&(I.preventDefault(),$e[ee].focus()),["Enter"," "].includes(I.key)&&(I.preventDefault(),ze(T))}}var id=["en-US","cs-CZ"];function ol(e,t){return id.includes(e)?e:(t?.[0]?.toLowerCase()||"").startsWith("cs")?"cs-CZ":"en-US"}function al(){try{return localStorage.getItem("ht.locale")}catch{return null}}function rl(e){try{localStorage.setItem("ht.locale",e)}catch{}}var Br=[["appearance","Theme and appearance","Motiv a vzhled","Use the shared appearance preference.","Pou\u017Eijte spole\u010Dnou p\u0159edvolbu vzhledu."],["tokens","Design tokens","Tokeny vzhledu","Hybrid Training roles drive native and Core components.","Role Hybrid Training \u0159\xEDd\xED nativn\xED komponenty i komponenty Core."],["typography","Typography","Typografie","Use the shared type scale and readable hierarchy.","Pou\u017E\xEDvejte spole\u010Dnou typografickou \u0161k\xE1lu a \u010Ditelnou hierarchii."],["layout","Layout utilities","N\xE1stroje rozvr\u017Een\xED","Compose stacks, clusters, grids, splits and flanks.","Skl\xE1dejte sloupce, skupiny, m\u0159\xED\u017Eky a rozd\u011Blen\xE9 plochy."],["icons","Icons","Ikony","Give icon-only actions a localized accessible name.","Akce tvo\u0159en\xE9 ikonou opat\u0159ete lokalizovan\xFDm p\u0159\xEDstupn\xFDm n\xE1zvem."],["actions","Actions and buttons","Akce a tla\u010D\xEDtka","Web Awesome Core buttons use Hybrid Training action roles.","Tla\u010D\xEDtka Web Awesome Core pou\u017E\xEDvaj\xED ak\u010Dn\xED role Hybrid Training."],["controls","Form controls","Ovl\xE1dac\xED prvky formul\xE1\u0159\u016F","Web Awesome Core fields use a dedicated required marker.","Pole Web Awesome Core ozna\u010Duj\xED povinn\xE9 \xFAdaje samostatnou barvou."],["selects","Select and searchable select","V\xFDb\u011Br a vyhled\xE1v\xE1n\xED","Hybrid Training AppSelect handles short lists and searchable choices.","AppSelect z Hybrid Training obsluhuje kr\xE1tk\xE9 seznamy i v\xFDb\u011Br s vyhled\xE1v\xE1n\xEDm."],["dates","Calendar and date ranges","Kalend\xE1\u0159 a rozsahy dat","Use the shared calendar and validate date order with the form.","Pou\u017Eijte spole\u010Dn\xFD kalend\xE1\u0159 a ov\u011B\u0159te po\u0159ad\xED dat ve formul\xE1\u0159i."],["navigation","Navigation and selection","Navigace a v\xFDb\u011Br","Hybrid Training provides route tabs and Back Navigation. Core buttons support local modes.","Hybrid Training poskytuje naviga\u010Dn\xED z\xE1lo\u017Eky a n\xE1vrat. Tla\u010D\xEDtka Core slou\u017E\xED k m\xEDstn\xEDmu v\xFDb\u011Bru."],["overlays","Dialogs and overlays","Dialogy a p\u0159ekryvn\xE9 prvky","Return focus to the trigger or a meaningful fallback.","Vra\u0165te fokus na spou\u0161t\u011B\u010D nebo vhodn\xFD n\xE1hradn\xED prvek."],["feedback","Feedback and application states","Odezva a stavy aplikace","Distinguish empty, unavailable, partial, busy and error states.","Rozli\u0161ujte pr\xE1zdn\xE9, nedostupn\xE9, \u010D\xE1ste\u010Dn\xE9, prob\xEDhaj\xEDc\xED a chybov\xE9 stavy."],["metrics","Cards and metrics","Karty a metriky","Keep labels, values, units and provenance together.","Udr\u017Eujte popisky, hodnoty, jednotky i p\u016Fvod pohromad\u011B."],["tables","Tables, filters and pagination","Tabulky, filtry a str\xE1nkov\xE1n\xED","Hybrid Training Workout History and Imported Files use synthetic responses.","Historie tr\xE9nink\u016F a importovan\xE9 soubory Hybrid Training pou\u017E\xEDvaj\xED syntetick\xE1 data."],["analytics","Analytical data","Analytick\xE1 data","Changes show direction, with outcome left to interpretation.","Zm\u011Bny vyjad\u0159uj\xED sm\u011Br, jejich v\xFDznam z\u016Fst\xE1v\xE1 k interpretaci."],["domain","Training domain","Tr\xE9ninkov\xE1 dom\xE9na","Retain the training models and their shared rendering.","Zachovejte tr\xE9ninkov\xE9 modely a jejich spole\u010Dn\xE9 vykreslen\xED."]],il={en:{primary:"Primary",primaryUse:"Commit a change, such as saving a period.",secondary:"Secondary",secondaryUse:"Leave an edit without saving.",contextual:"Contextual",contextualUse:"Start a related task, such as comparing workouts.",destructive:"Destructive",destructiveUse:"Confirm a permanent action, such as deleting a file.",disabled:"Disabled",disabledUse:"Show an unavailable command, such as saving before editing.",information:"Informational",informationUse:"Show access status when viewing a shared plan.",standardSelect:"Standard AppSelect",standardUse:"Choose from a short list, such as activity types.",searchableSelect:"Searchable AppSelect",searchableUse:"Find an exercise in a long list.",single:"Workout date",singleDate:"Single date",singleDateUse:"Choose the day of a workout.",dateRange:"Period date range",routeTabs:"Route navigation tabs",routeTabsUse:"Switch between sections with separate destinations.",back:"Back to Workout History",backUse:"Open a workout from filtered history and return to the same results.",localMode:"Local mode",localModeUse:"Switch between recorded and effective values in the same view.",historyUse:"Group by sport, sort the groups, then expand a group and sort its workouts.",filesUse:"Inspect or delete a sample file using its direct row actions.",title:"Design System",nav:"Gallery sections",skip:"Skip to content",language:"Language",theme:"Appearance",light:"Light",dark:"Dark",system:"System",save:"Save changes",cancel:"Cancel",compare:"Compare workouts",remove:"Delete file",close:"Close",working:"Saving",input:"Period name",search:"Search exercises",emptySearch:"No matching exercises.",choice:"Choose an exercise",sport:"Activity type",all:"All activities",running:"Running",strength:"Strength training",bike:"Cycling",squat:"Barbell squat",press:"Dumbbell bench press",row:"Seated cable row",notes:"Training notes",checked:"Include archived files",switch:"Show physiological data",views:"Summary scope",start:"First day",end:"Last day",pick:"Choose a date",previousMonth:"Previous month",nextMonth:"Next month",invalid:"Enter a name and a valid date range.",saved:"Sample period saved.",overview:"Overview",details:"Details",recorded:"Recorded",corrected:"Corrected",effective:"Effective",derived:"Derived",dialog:"Open information dialog",dialogTitle:"About the sample",example:"This example uses synthetic data.",confirm:"Permanently delete this file?",consequence:"The sample archive will no longer contain this original.",deleted:"Sample file removed.",more:"More information",error:"Activities could not be loaded.",retry:"Retry",ready:"Activities loaded.",loading:"Loading activities\u2026",none:"No activities yet.",noPeriod:"No recorded data in this period.",missing:"Heart-rate measurements unavailable.",partial:"Partial coverage \xB7 2 of 3 sets",sync:"Synchronization pending",volume:"Training volume",distance:"Distance",pace:"Pace",current:"Current",reference:"Reference",change:"Change",metric:"Measurement",history:"Workout History",files:"Imported Files",activity:"Activity",duration:"Duration",source:"Acquisition source",actions:"Actions",menu:"Actions for",origin:"Manual import",noMatch:"No matching activities.",unavailable:"Unavailable",access:"Editing access",readOnly:"Read-only",signedIn:"Authenticated example",download:"Inspect original",week:"Week",minutes:"min",noImports:"No imports",unnamed:"Unnamed",undated:"Undated",set:"Set",reps:"reps",next:"Next week",previous:"Previous week",today:"This week",chooseWeek:"Choose week",note:"Changes are local to this gallery.",active:"Active filter",finished:"Processed",typographyHeading:"Section heading",typographyText:"Body text",typographyLabel:"Field label"},cs:{primary:"Prim\xE1rn\xED",primaryUse:"Potvr\u010Fte zm\u011Bnu, nap\u0159\xEDklad ulo\u017Een\xED obdob\xED.",secondary:"Sekund\xE1rn\xED",secondaryUse:"Ukon\u010Dete \xFApravu bez ulo\u017Een\xED.",contextual:"Kontextov\xE1",contextualUse:"Spus\u0165te souvisej\xEDc\xED \xFAlohu, nap\u0159\xEDklad porovn\xE1n\xED tr\xE9nink\u016F.",destructive:"Destruktivn\xED",destructiveUse:"Potvr\u010Fte nevratnou akci, nap\u0159\xEDklad smaz\xE1n\xED souboru.",disabled:"Nedostupn\xE1",disabledUse:"Zobrazte nedostupn\xFD p\u0159\xEDkaz, nap\u0159\xEDklad ulo\u017Een\xED p\u0159ed \xFApravou.",information:"Informa\u010Dn\xED",informationUse:"Zobrazte opr\xE1vn\u011Bn\xED p\u0159i prohl\xED\u017Een\xED sd\xEDlen\xE9ho pl\xE1nu.",standardSelect:"Standardn\xED AppSelect",standardUse:"Vyberte polo\u017Eku z kr\xE1tk\xE9ho seznamu, nap\u0159\xEDklad typ aktivity.",searchableSelect:"AppSelect s vyhled\xE1v\xE1n\xEDm",searchableUse:"Najd\u011Bte cvik v dlouh\xE9m seznamu.",single:"Datum tr\xE9ninku",singleDate:"Jedno datum",singleDateUse:"Vyberte den tr\xE9ninku.",dateRange:"Rozsah tr\xE9ninkov\xE9ho obdob\xED",routeTabs:"Naviga\u010Dn\xED z\xE1lo\u017Eky",routeTabsUse:"P\u0159ech\xE1zejte mezi samostatn\xFDmi sekcemi.",back:"Zp\u011Bt do historie tr\xE9nink\u016F",backUse:"Otev\u0159ete tr\xE9nink z filtrovan\xE9 historie a vra\u0165te se ke stejn\xFDm v\xFDsledk\u016Fm.",localMode:"M\xEDstn\xED re\u017Eim",localModeUse:"P\u0159ep\xEDnejte mezi zaznamenan\xFDmi a efektivn\xEDmi hodnotami v jednom zobrazen\xED.",historyUse:"Seskupte aktivity podle sportu, se\u0159a\u010Fte skupiny a pot\xE9 rozbalte skupinu a se\u0159a\u010Fte jej\xED tr\xE9ninky.",filesUse:"Prohl\xE9dn\u011Bte nebo sma\u017Ete uk\xE1zkov\xFD soubor p\u0159\xEDmo z jeho \u0159\xE1dku.",title:"Design syst\xE9m",nav:"Sekce galerie",skip:"P\u0159esko\u010Dit na obsah",language:"Jazyk",theme:"Vzhled",light:"Sv\u011Btl\xFD",dark:"Tmav\xFD",system:"Syst\xE9mov\xFD",save:"Ulo\u017Eit zm\u011Bny",cancel:"Zru\u0161it",compare:"Porovnat tr\xE9ninky",remove:"Smazat soubor",close:"Zav\u0159\xEDt",working:"Ukl\xE1d\xE1n\xED",input:"N\xE1zev tr\xE9ninkov\xE9ho obdob\xED",search:"Vyhledat cvik",emptySearch:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED cviky.",choice:"Vyberte cvik",sport:"Typ aktivity",all:"V\u0161echny aktivity",running:"B\u011Bh",strength:"Silov\xFD tr\xE9nink",bike:"Cyklistika",squat:"D\u0159ep s velkou \u010Dinkou",press:"Tlaky s jednoru\u010Dkami na lavici",row:"P\u0159\xEDtahy kladky vsed\u011B",notes:"Tr\xE9ninkov\xE9 pozn\xE1mky",checked:"Zahrnout archivovan\xE9 soubory",switch:"Zobrazit fyziologick\xE1 m\u011B\u0159en\xED",views:"Rozsah p\u0159ehledu",start:"Prvn\xED den obdob\xED",end:"Posledn\xED den obdob\xED",pick:"Vybrat datum",previousMonth:"P\u0159edchoz\xED m\u011Bs\xEDc",nextMonth:"N\xE1sleduj\xEDc\xED m\u011Bs\xEDc",invalid:"Zadejte n\xE1zev a platn\xFD rozsah dat.",saved:"Uk\xE1zkov\xE9 obdob\xED bylo ulo\u017Eeno.",overview:"P\u0159ehled",details:"Podrobnosti",recorded:"Zaznamenan\xE9",corrected:"Opraven\xE9",effective:"Efektivn\xED",derived:"Odvozen\xE9",dialog:"Otev\u0159\xEDt informa\u010Dn\xED dialog",dialogTitle:"O uk\xE1zce",example:"Tato uk\xE1zka pou\u017E\xEDv\xE1 syntetick\xE1 data.",confirm:"Trvale smazat tento soubor?",consequence:"Uk\xE1zkov\xFD archiv u\u017E nebude obsahovat tento origin\xE1l.",deleted:"Uk\xE1zkov\xFD soubor byl odstran\u011Bn.",more:"Dal\u0161\xED informace",error:"Aktivity se nepoda\u0159ilo na\u010D\xEDst.",retry:"Zkusit znovu",ready:"Aktivity byly na\u010Dteny.",loading:"Na\u010D\xEDt\xE1n\xED aktivit\u2026",none:"Zat\xEDm \u017E\xE1dn\xE9 aktivity.",noPeriod:"V tomto obdob\xED nejsou \u017E\xE1dn\xE1 data.",missing:"M\u011B\u0159en\xED srde\u010Dn\xED frekvence nejsou k dispozici.",partial:"\u010C\xE1ste\u010Dn\xE9 pokryt\xED \xB7 2 ze 3 s\xE9ri\xED",sync:"\u010Cek\xE1 na synchronizaci",volume:"Tr\xE9ninkov\xFD objem",distance:"Vzd\xE1lenost",pace:"Tempo",current:"Aktu\xE1ln\xED tr\xE9nink",reference:"Referen\u010Dn\xED tr\xE9nink",change:"Zm\u011Bna",metric:"M\u011B\u0159en\xED",history:"Historie tr\xE9nink\u016F",files:"Importovan\xE9 soubory",activity:"Aktivita",duration:"D\xE9lka trv\xE1n\xED",source:"Zdroj souboru",actions:"Akce",menu:"Akce pro",origin:"Ru\u010Dn\xED import",noMatch:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED aktivity.",unavailable:"Nedostupn\xE9",access:"P\u0159\xEDstup k \xFAprav\xE1m",readOnly:"Pouze pro \u010Dten\xED",signedIn:"P\u0159\xEDklad p\u0159ihl\xE1\u0161en\xE9ho u\u017Eivatele",download:"Prohl\xE9dnout origin\xE1l",week:"T\xFDden",minutes:"min",noImports:"Bez import\u016F",unnamed:"Bez n\xE1zvu",undated:"Bez data",set:"S\xE9rie",reps:"opakov\xE1n\xED",next:"Dal\u0161\xED t\xFDden",previous:"P\u0159edchoz\xED t\xFDden",today:"Tento t\xFDden",chooseWeek:"Vybrat t\xFDden",note:"Zm\u011Bny plat\xED jen v t\xE9to galerii.",active:"Aktivn\xED filtr",finished:"Zpracov\xE1no",typographyHeading:"Nadpis sekce",typographyText:"Z\xE1kladn\xED text",typographyLabel:"Popisek pole"}};var Eo=[{id:"tempo",workoutName:"Tempo Run",name:"Tempo Run",type:"run",date:"2026-11-12",durationMin:44.5,sport:"running"},{id:"deadlift",workoutName:"Deadlift",name:"Deadlift",type:"strength",date:"2026-11-10",durationMin:52,sport:"strength"},{id:"ride",workoutName:"Easy Ride",name:"Easy Ride",type:"cycling",date:"2026-11-09",durationMin:36,sport:"bike"}],nd=gi(),bt=ol(al(),navigator.languages),Ur,Z=e=>document.getElementById(e),sd=["--canvas","--surface","--text","--muted","--line","--action","--focus","--danger","--ht-required-ink","--selection","--sport-running","--analytics-hr"];async function nl(){Ur?.abort(),Z("calendar").close(),Ur=new AbortController;let{signal:e}=Ur,t=await Ai(bt);if(e.aborted)return;let o=(x,T,I)=>x.addEventListener(T,I,{signal:e}),a=(x,T)=>o(Z(x),"click",T),n=bt==="cs-CZ",i=il[n?"cs":"en"],d=(x,T)=>new Intl.NumberFormat(bt,{style:"unit",unit:T,maximumFractionDigits:2}).format(x);document.documentElement.lang=bt,Z("skip").textContent=i.skip;let f=(x,T)=>`<div class="ht-field"><label for="${x}">${T}</label><div data-select="${x}"></div></div>`,v=(x,T,I,ee,he,u)=>{document.querySelector(`[data-select="${x}"]`).append(Rt({id:x,label:T,options:I,value:ee,onChange:he,search:u,placeholder:u?i.choice:"\u2014"}))},y=x=>x.map(T=>({value:T,label:i[T]}));Z("masthead").innerHTML=`<div><p>Hybrid Training</p><h1>${i.title}</h1></div>
    <div class="wa-cluster">${f("language",i.language)}${f("appearance-control",i.theme)}</div>`,Z("sections").setAttribute("aria-label",i.nav),Z("sections").innerHTML=Br.map(([x,T,I])=>`<a href="#${x}" data-section="${x}">${n?I:T}</a>`).join("");let w=(x,T,I=!1)=>`<div class="ht-field administration"><label for="${x}">${i[x]}${I?' <span class="required-marker" aria-hidden="true">*</span>':""}</label><div class="date-input">
    <input id="${x}" value="${T}" ${I?"required":""} inputmode="numeric" placeholder="YYYY-MM-DD" aria-describedby="form-alert">
    ${Uo(i.pick+" \xB7 "+i[x],x)}</div></div>`,k=(x,T,I)=>`<div class="variant"><strong>${x}</strong><p>${T}</p>${I}</div>`,S=[{href:"#sample-history",label:i.history,icon:Ue.workouts},{href:"#sample-archive",label:i.files,icon:Ue.import}],L=(x,T,I)=>`<wa-card class="metric"><div class="wa-stack wa-gap-2xs"><span>${x}</span>
    <strong>${T}</strong><small>${I}</small></div></wa-card>`,R=(x,T,I,ee=!1)=>`<wa-dialog id="${x}" label="${T}" ${ee?"":"light-dismiss"}>
    <p>${I}</p><div slot="footer" class="wa-cluster">${Je(i.cancel,"secondary",{id:x+"-cancel"})}
    ${Je(ee?i.remove:i.close,ee?"destructive":"primary",{id:x+"-confirm"})}</div></wa-dialog>`,D={appearance:`<wa-callout><strong>${i.theme}</strong><br>${i.light} \xB7 ${i.dark} \xB7 ${i.system}</wa-callout>`,tokens:`<div class="wa-grid">${sd.map(x=>`<div class="token"><span style="background:var(${x})"></span><code>${x}</code></div>`).join("")}</div>`,typography:`<div class="wa-stack wa-gap-xs"><h3>${i.typographyHeading}</h3><span>${i.typographyText}</span><small>${i.typographyLabel}</small><code>12.50 km</code></div>`,layout:`<div class="wa-stack"><div class="wa-split layout-example"><strong>${i.history}</strong>${Je(i.compare,"contextual",{href:"#analytics"})}</div>
      <div class="wa-grid"><div class="layout-example">${i.current}</div><div class="layout-example">${i.reference}</div></div>
      <div class="wa-flank:start layout-example"><wa-badge>FIT</wa-badge><span>${i.files}</span></div></div>`,icons:`<div class="wa-cluster">${["standard","compact","dense"].map((x,T)=>`<span class="icon-sample" data-icon-size="${x}">${Ue.compare} ${[20,16,14][T]} px</span>`).join("")}
      ${Je(i.compare,"contextual",{id:"icon-example",icon:Ue.compare})}
      <wa-tooltip for="icon-example">${i.compare}</wa-tooltip><span id="icon-feedback" role="status"></span></div>`,actions:`<div class="wa-stack"><div class="wa-grid">
      ${k(i.primary,i.primaryUse,Je(i.save,"primary",{id:"demo-save"}))}
      ${k(i.secondary,i.secondaryUse,Je(i.cancel,"secondary",{id:"demo-cancel"}))}
      ${k(i.contextual,i.contextualUse,Je(i.compare,"contextual",{href:"#analytics"}))}
      ${k(i.destructive,i.destructiveUse,Je(i.remove,"destructive",{id:"remove-example"}))}
      </div><span id="action-feedback" role="status"></span>
      ${k(i.disabled,i.disabledUse,Je(i.save,"primary",{disabled:!0,id:"disabled-example"}))}
      <wa-switch id="access-control">${i.access}</wa-switch>${k(i.information,i.informationUse,'<div id="access-sample" class="wa-cluster"></div>')}</div>`,controls:`<div class="wa-grid"><wa-input label="${i.input}" required></wa-input><wa-input label="${i.input}" value="2026" readonly></wa-input>
      <wa-textarea rows="2" label="${i.notes}"></wa-textarea><wa-checkbox checked required>${i.checked}</wa-checkbox>
      <wa-switch>${i.switch}</wa-switch><wa-radio-group label="${i.views}" value="recorded" required>
      <wa-radio value="recorded">${i.recorded}</wa-radio><wa-radio value="effective">${i.effective}</wa-radio></wa-radio-group></div>`,selects:`<div class="wa-grid">${k(i.standardSelect,i.standardUse,f("static-select",i.sport))}
      ${k(i.searchableSelect,i.searchableUse,f("exercise-search",i.search))}</div>`,dates:`<div class="wa-stack">${k(i.singleDate,i.singleDateUse,w("single","2026-11-12"))}
      <form id="period" novalidate class="wa-stack"><h3>${i.dateRange}</h3><div class="wa-grid"><wa-input id="period-name" name="name" label="${i.input}" required></wa-input>
      ${w("start","2026-11-01",!0)}${w("end","2026-11-30",!0)}</div><div class="wa-cluster">${Je(i.cancel,"secondary",{id:"reset-period"})}
      <wa-button id="save-period" type="submit" variant="brand">${i.save}</wa-button></div><div id="form-alert" role="alert"></div><div id="form-status" role="status"></div></form></div>`,navigation:`<div class="wa-stack">${k(i.routeTabs,i.routeTabsUse,'<div id="nav-example"></div><p id="nav-route" role="status"></p>')}
      ${k(i.back,i.backUse,`<a href="#tables">${i.history}</a>`)}
      ${k(i.localMode,i.localModeUse,`<wa-button-group label="${i.views}"><wa-button aria-pressed="true" data-mode>${i.recorded}</wa-button><wa-button aria-pressed="false" data-mode>${i.effective}</wa-button></wa-button-group>`)}
      <wa-details summary="${i.details}">${i.example}</wa-details><wa-accordion><wa-accordion-item label="${i.notes}">${i.example}</wa-accordion-item></wa-accordion></div>`,overlays:`<div class="wa-cluster">${Je(i.dialog,"secondary",{id:"open-info"})}${Je(i.more,"secondary",{id:"popover-trigger"})}
      <wa-popover for="popover-trigger">${i.example}</wa-popover></div>
      ${R("info",i.dialogTitle,i.example)}${R("confirm",i.confirm,i.consequence,!0)}`,feedback:`<div class="wa-stack">
      <wa-callout variant="danger"><span role="alert">${i.error}</span> ${Je(i.retry,"secondary",{id:"retry"})}</wa-callout>
      <div id="busy-example" role="status"></div><wa-skeleton effect="pulse" aria-hidden="true"></wa-skeleton>
      <wa-progress-bar value="66" aria-label="${i.sync}"></wa-progress-bar>
      <div class="wa-cluster"><wa-badge variant="neutral">${i.sync}</wa-badge><wa-badge variant="warning">${i.partial}</wa-badge></div>
      ${Je(i.ready,"secondary",{id:"toast-example"})}<wa-toast id="toast"></wa-toast><wa-callout>${i.none}</wa-callout><wa-callout>${i.noPeriod}</wa-callout><wa-callout variant="warning">${i.missing}</wa-callout></div>`,metrics:`<div class="wa-grid">${L(i.volume,d(3420,"kilogram"),i.effective)}${L(i.distance,d(7.5,"kilometer"),i.recorded)}
      ${L(i.pace,"5:12 / km",i.derived)}</div>`,tables:`<div class="wa-stack"><h3 id="sample-history" tabindex="-1">${i.history}</h3><p>${i.historyUse}</p><div id="history-table"></div><div id="history-detail" hidden></div>
      <h3 id="sample-archive" tabindex="-1">${i.files}</h3><p>${i.filesUse}</p><div id="files-table" class="administration"></div></div>`,analytics:`<div class="wa-stack"><div id="comparison-table" class="analytics-scroll"></div>
      <div class="wa-cluster">${["recorded","corrected","effective","derived"].map(x=>`<span class="passive-status">${i[x]}</span>`).join("")}</div>
      <wa-callout variant="warning">${i.partial}</wa-callout><div id="trend-example" class="pa-chart"></div></div>`,domain:`<div class="wa-stack"><div id="activity-card"></div><div class="week-scroll" role="region" aria-label="${i.week}" tabindex="0" id="week-sample"></div></div>`};Z("content").innerHTML=Br.map(([x,T,I,ee,he])=>`<section id="${x}" tabindex="-1" aria-labelledby="${x}-heading">
    <header><h2 id="${x}-heading">${n?I:T}</h2><p>${n?he:ee}</p></header>${D[x]}</section>`).join(""),Z("content").classList.add("wa-stack"),v("language",i.language,[{value:"en-US",label:"English"},{value:"cs-CZ",label:"\u010Ce\u0161tina"}],bt,async x=>{bt=x,rl(bt),await nl(),Z("language")?.focus()}),v("appearance-control",i.theme,y(["light","dark","system"]),Ir.value,x=>Ir.set(x)),v("static-select",i.sport,y(["all","running","strength","bike"]),"all"),v("exercise-search",i.search,y(["squat","press","row"]),void 0,void 0,{label:i.search,empty:i.emptySearch,matches:(x,T)=>F(x.label).includes(F(T))});function A(x){Z("nav-example").innerHTML=Ja(i.routeTabs,S,x),Z("nav-route").textContent=S.find(T=>T.href===x).label}A(S[0].href),o(Z("nav-example"),"click",x=>{let T=x.target.closest("a");!T||x.metaKey||x.ctrlKey||x.shiftKey||x.altKey||(x.preventDefault(),A(T.hash),Z("nav-example").querySelector("[aria-current]").focus())}),o(document,"click",x=>{if(x.defaultPrevented)return;let T=x.composedPath().find(ee=>ee?.matches?.('a[href^="#"],wa-button[href^="#"]'));if(!T)return;let I=Z(T.getAttribute("href").slice(1));I&&(x.preventDefault(),I.focus(),I.scrollIntoView({block:"start"}))});function F(x){return String(x??"").toLocaleLowerCase(bt).normalize("NFD").replace(/\p{M}/gu,"")}for(let x of document.querySelectorAll("#dates [data-archive-calendar]"))o(x,"click",()=>Wt(Z(x.dataset.archiveCalendar),t));o(Z("period"),"submit",x=>{x.preventDefault();let T=Z("period-name"),I=Z("start"),ee=Z("end"),he=s=>{try{return me(s),!0}catch{return!1}},u=[T,I,ee],r=[!String(T.value??"").trim(),!he(I.value),!he(ee.value)||I.value>ee.value];u.forEach((s,l)=>{s.toggleAttribute("data-error",r[l]),r[l]?s.setAttribute("aria-invalid","true"):s.removeAttribute("aria-invalid")}),T.setCustomValidity(r[0]?i.invalid:""),Z("form-alert").textContent=r.includes(!0)?i.invalid:"",Z("form-status").textContent=r.includes(!0)?"":i.saved,r.includes(!0)&&u[r.indexOf(!0)].focus()}),a("reset-period",()=>{Z("period").reset(),Z("period-name").setCustomValidity("");for(let x of Z("period").querySelectorAll("[data-error]"))x.removeAttribute("data-error"),x.removeAttribute("aria-invalid");Z("form-alert").textContent=Z("form-status").textContent=""});let M=Or(Z("confirm"),{cancel:Z("confirm-cancel"),confirm:Z("confirm-confirm"),signal:e,onConfirm(){Z("action-feedback").textContent=i.deleted}}),B=Or(Z("info"),{cancel:Z("info-cancel"),confirm:Z("info-confirm"),signal:e,onConfirm(){}});a("open-info",()=>B(Z("open-info"))),a("remove-example",()=>M(Z("remove-example")));function U(){let x=Z("access-control").checked;Z("access-sample").innerHTML=`<span class="passive-status">${x?i.signedIn:i.readOnly}</span>
      ${x?Je(i.save,"primary",{id:"auth-save"}):""}`}o(Z("access-control"),"change",U),o(Z("access-sample"),"click",x=>{x.target.id==="auth-save"&&(Z("action-feedback").textContent=i.saved)}),U(),a("demo-save",()=>Z("action-feedback").textContent=i.saved),a("demo-cancel",()=>Z("action-feedback").textContent=i.cancel),a("icon-example",()=>Z("icon-feedback").textContent=i.compare);let se=[...document.querySelectorAll("[data-mode]")];for(let x of se)o(x,"click",()=>se.forEach(T=>T.setAttribute("aria-pressed",String(T===x))));a("toast-example",()=>Z("toast").create(i.ready,{variant:"success"})),a("retry",()=>{let x=Z("busy-example"),T=Z("retry");x.innerHTML=`<wa-spinner></wa-spinner> ${i.loading}`,T.loading=!0;let I=setTimeout(()=>{x.textContent=i.ready,T.loading=!1},750);e.addEventListener("abort",()=>clearTimeout(I),{once:!0})});let W=(x,T)=>t.t("workouts:"+x,T),oe=Z("history-table"),le=Z("history-detail");function ge(x){let T=oe.querySelector(`[data-workout="${CSS.escape(x)}"]`);oe.hidden=!0,le.hidden=!1,le.innerHTML=`${Wr(i.back)}<h4>${Lo(T.textContent)}</h4><p>${i.example}</p>`;let I=le.querySelector("button");I.focus(),I.onclick=()=>{le.hidden=!0,oe.hidden=!1,T.focus()}}let xe=ri(oe,{w:W,i18n:t,api:fi,open:ge,canEdit:!1,showInactiveSort:!0,hideVisibleFilterChips:!0});e.addEventListener("abort",()=>xe(!1),{once:!0});let De=ci(Z("files-table"),t,nd,()=>{},{directActions:!0});e.addEventListener("abort",De,{once:!0});let Ne=ui(t);Z("comparison-table").innerHTML=hi([[i.volume,3210,3420,x=>d(x,"kilogram"),"kg"],[i.distance,7.8,7.5,x=>d(x,"kilometer"),"km"],[i.pace,null,312,x=>x==null?i.unavailable:"5:12 / km","",!1]],Ne);let ve=Z("trend-example"),be=x=>d(x,"kilogram"),Re=[{metric:"volume",unit:"volume",label:i.volume,tick:be,read:be,color:"var(--analytics-load)",points:[{row:Eo[2],value:2900},{row:Eo[1],coverage:"partial",note:i.partial},{row:Eo[0],value:3420}]}],Ce=()=>tl(ve,{series:Re,window:{from:"2026-11-09",to:"2026-11-15",length:7},locale:bt,label:i.volume,missing:i.unavailable}),ye,Se,Me=new ResizeObserver(()=>{ye!==ve.clientWidth&&(ye=ve.clientWidth,cancelAnimationFrame(Se),Se=requestAnimationFrame(Ce))});Me.observe(ve),e.addEventListener("abort",()=>{Me.disconnect(),cancelAnimationFrame(Se)},{once:!0});let $e=Eo[0].id,ze=(x,T)=>Qr(x,T,{selectedActivityId:$e,w:W,sports:I=>i[I]||i.bike,duration:I=>ei(I,W,bt),date:I=>xt(I,bt),time:()=>"",i18n:t});function ot(x){Z("activity-card").innerHTML=ze(Eo.find(T=>T.id===$e),!1),Z("week-sample").innerHTML=Xs({start:x,weekActivities:Eo,card:ze,w:W,i18n:t}),Js(Z("week-sample"),{start:x,i18n:t,onChange:ot})}o(Z("week-sample"),"click",x=>{let T=x.target.closest("[data-workout]");if(T){$e=T.dataset.workout;for(let I of Z("week-sample").querySelectorAll("[data-workout]"))I.setAttribute("aria-pressed",String(I.dataset.workout===$e));Z("activity-card").innerHTML=ze(Eo.find(I=>I.id===$e),!1)}}),ot("2026-11-09"),Z("content").setAttribute("aria-busy","false")}await Promise.all(["wa-input","wa-dialog"].map(e=>customElements.whenDefined(e)));await nl();
/*! Bundled license information:

@awesome.me/webawesome/dist/chunks/chunk.7VGCIHDG.js:
@awesome.me/webawesome/dist/translations/cs.js:
@awesome.me/webawesome/dist/chunks/chunk.R7QX4M6R.js:
@awesome.me/webawesome/dist/chunks/chunk.VC3BPUZJ.js:
@awesome.me/webawesome/dist/chunks/chunk.AOKMSJXD.js:
@awesome.me/webawesome/dist/chunks/chunk.KBXNFZQL.js:
@awesome.me/webawesome/dist/chunks/chunk.RPQJAXXR.js:
@awesome.me/webawesome/dist/chunks/chunk.RWNXKUCF.js:
@awesome.me/webawesome/dist/chunks/chunk.G5ZZIGWB.js:
@awesome.me/webawesome/dist/chunks/chunk.S35PLDPD.js:
@awesome.me/webawesome/dist/chunks/chunk.XNTP7DEQ.js:
@awesome.me/webawesome/dist/chunks/chunk.PZAN6FPN.js:
@awesome.me/webawesome/dist/chunks/chunk.35XIIBFX.js:
@awesome.me/webawesome/dist/chunks/chunk.CZIZ2N7K.js:
@awesome.me/webawesome/dist/chunks/chunk.R2GT5Y4P.js:
@awesome.me/webawesome/dist/chunks/chunk.W7A2VLCT.js:
@awesome.me/webawesome/dist/chunks/chunk.AT4ZOBT7.js:
@awesome.me/webawesome/dist/chunks/chunk.YDQCS2HK.js:
@awesome.me/webawesome/dist/chunks/chunk.WDIIGUNP.js:
@awesome.me/webawesome/dist/chunks/chunk.O74G5RVH.js:
@awesome.me/webawesome/dist/chunks/chunk.PM4OOGCP.js:
@awesome.me/webawesome/dist/chunks/chunk.HGBRCPUS.js:
@awesome.me/webawesome/dist/chunks/chunk.JE7SQLHI.js:
@awesome.me/webawesome/dist/chunks/chunk.NRKYOGEO.js:
@awesome.me/webawesome/dist/chunks/chunk.L5A4HNJK.js:
@awesome.me/webawesome/dist/chunks/chunk.BC3PCNTX.js:
@awesome.me/webawesome/dist/chunks/chunk.N556ZCKP.js:
@awesome.me/webawesome/dist/components/button/button.js:
@awesome.me/webawesome/dist/chunks/chunk.LPUW7RMN.js:
@awesome.me/webawesome/dist/chunks/chunk.7MDK5UKJ.js:
@awesome.me/webawesome/dist/components/button-group/button-group.js:
@awesome.me/webawesome/dist/chunks/chunk.JTOY5KP3.js:
@awesome.me/webawesome/dist/chunks/chunk.MHRYUHI3.js:
@awesome.me/webawesome/dist/chunks/chunk.3ZKPD2O5.js:
@awesome.me/webawesome/dist/chunks/chunk.JPBXG7RE.js:
@awesome.me/webawesome/dist/chunks/chunk.UQFXQRWM.js:
@awesome.me/webawesome/dist/components/input/input.js:
@awesome.me/webawesome/dist/chunks/chunk.IOB2JHMR.js:
@awesome.me/webawesome/dist/chunks/chunk.HEEBTYY6.js:
@awesome.me/webawesome/dist/chunks/chunk.32KCEW6F.js:
@awesome.me/webawesome/dist/components/textarea/textarea.js:
@awesome.me/webawesome/dist/chunks/chunk.GWSUX3V5.js:
@awesome.me/webawesome/dist/chunks/chunk.4Q6SVTOQ.js:
@awesome.me/webawesome/dist/chunks/chunk.XT22FALC.js:
@awesome.me/webawesome/dist/components/checkbox/checkbox.js:
@awesome.me/webawesome/dist/chunks/chunk.GBDIGVZM.js:
@awesome.me/webawesome/dist/chunks/chunk.KNJT7KBU.js:
@awesome.me/webawesome/dist/chunks/chunk.G4XPRTJE.js:
@awesome.me/webawesome/dist/chunks/chunk.BELHQIBT.js:
@awesome.me/webawesome/dist/chunks/chunk.7PO7HNMU.js:
@awesome.me/webawesome/dist/components/radio-group/radio-group.js:
@awesome.me/webawesome/dist/components/radio/radio.js:
@awesome.me/webawesome/dist/chunks/chunk.DWWFIQKG.js:
@awesome.me/webawesome/dist/chunks/chunk.FZZRDCIJ.js:
@awesome.me/webawesome/dist/components/switch/switch.js:
@awesome.me/webawesome/dist/chunks/chunk.HKHINDC2.js:
@awesome.me/webawesome/dist/chunks/chunk.DITA2S5A.js:
@awesome.me/webawesome/dist/chunks/chunk.RMZ7BVDM.js:
@awesome.me/webawesome/dist/chunks/chunk.SP42P4TE.js:
@awesome.me/webawesome/dist/chunks/chunk.4ZAKP7NY.js:
@awesome.me/webawesome/dist/chunks/chunk.MQODJ75V.js:
@awesome.me/webawesome/dist/chunks/chunk.3NKIHICW.js:
@awesome.me/webawesome/dist/chunks/chunk.PX3HMKF7.js:
@awesome.me/webawesome/dist/chunks/chunk.3H2FQERJ.js:
@awesome.me/webawesome/dist/chunks/chunk.JATN5J6W.js:
@awesome.me/webawesome/dist/chunks/chunk.VEDZJMXI.js:
@awesome.me/webawesome/dist/components/dialog/dialog.js:
@awesome.me/webawesome/dist/chunks/chunk.DJLBC7Q4.js:
@awesome.me/webawesome/dist/chunks/chunk.ZWQCGLB5.js:
@awesome.me/webawesome/dist/chunks/chunk.HS5AYC6E.js:
@awesome.me/webawesome/dist/chunks/chunk.DC6YZU3I.js:
@awesome.me/webawesome/dist/chunks/chunk.F25QOBDY.js:
@awesome.me/webawesome/dist/chunks/chunk.U6U6F4KE.js:
@awesome.me/webawesome/dist/components/tooltip/tooltip.js:
@awesome.me/webawesome/dist/chunks/chunk.O62ZPKPP.js:
@awesome.me/webawesome/dist/chunks/chunk.4R4TUZGE.js:
@awesome.me/webawesome/dist/components/popover/popover.js:
@awesome.me/webawesome/dist/chunks/chunk.SUWP4C7R.js:
@awesome.me/webawesome/dist/chunks/chunk.EVUNHVNL.js:
@awesome.me/webawesome/dist/components/badge/badge.js:
@awesome.me/webawesome/dist/chunks/chunk.ATI2KDM5.js:
@awesome.me/webawesome/dist/chunks/chunk.YKC4SGGJ.js:
@awesome.me/webawesome/dist/components/card/card.js:
@awesome.me/webawesome/dist/chunks/chunk.W62SLQ7P.js:
@awesome.me/webawesome/dist/chunks/chunk.MW5BGCHS.js:
@awesome.me/webawesome/dist/components/details/details.js:
@awesome.me/webawesome/dist/chunks/chunk.VO4OKF3D.js:
@awesome.me/webawesome/dist/chunks/chunk.MF234WAF.js:
@awesome.me/webawesome/dist/chunks/chunk.T6GGTYHD.js:
@awesome.me/webawesome/dist/chunks/chunk.ZZPJSMJ4.js:
@awesome.me/webawesome/dist/chunks/chunk.AFGZQYUZ.js:
@awesome.me/webawesome/dist/chunks/chunk.AVXDKXS4.js:
@awesome.me/webawesome/dist/chunks/chunk.4MQTK254.js:
@awesome.me/webawesome/dist/chunks/chunk.M7O5VY4E.js:
@awesome.me/webawesome/dist/chunks/chunk.NSSMHWNA.js:
@awesome.me/webawesome/dist/chunks/chunk.O7OUMHIB.js:
@awesome.me/webawesome/dist/chunks/chunk.2GTI7XAJ.js:
@awesome.me/webawesome/dist/components/accordion/accordion.js:
@awesome.me/webawesome/dist/components/accordion-item/accordion-item.js:
@awesome.me/webawesome/dist/chunks/chunk.FVSSD7XB.js:
@awesome.me/webawesome/dist/chunks/chunk.5TQT2PZC.js:
@awesome.me/webawesome/dist/chunks/chunk.6AMLOZPA.js:
@awesome.me/webawesome/dist/chunks/chunk.Q7SVQQUM.js:
@awesome.me/webawesome/dist/chunks/chunk.3HIXNYAW.js:
@awesome.me/webawesome/dist/chunks/chunk.MCCJ6S3W.js:
@awesome.me/webawesome/dist/components/toast/toast.js:
@awesome.me/webawesome/dist/components/toast-item/toast-item.js:
@awesome.me/webawesome/dist/chunks/chunk.LCEGCF5S.js:
@awesome.me/webawesome/dist/chunks/chunk.C6MKRB3S.js:
@awesome.me/webawesome/dist/components/callout/callout.js:
@awesome.me/webawesome/dist/chunks/chunk.VTVNMJUY.js:
@awesome.me/webawesome/dist/chunks/chunk.ENOWCCK2.js:
@awesome.me/webawesome/dist/components/progress-bar/progress-bar.js:
@awesome.me/webawesome/dist/components/spinner/spinner.js:
@awesome.me/webawesome/dist/chunks/chunk.JLCUD5BZ.js:
@awesome.me/webawesome/dist/chunks/chunk.XQCWQFLH.js:
@awesome.me/webawesome/dist/components/skeleton/skeleton.js:
  (*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *)

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/if-defined.js:
lit-html/directives/style-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/static.js:
lit-html/directive-helpers.js:
lit-html/directives/live.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
