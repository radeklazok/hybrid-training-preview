var Nd=Object.create;var un=Object.defineProperty;var Bd=Object.getOwnPropertyDescriptor;var qd=Object.getOwnPropertyNames;var Ud=Object.getPrototypeOf,Hd=Object.prototype.hasOwnProperty;var Vd=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports);var Wd=(e,t,a,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of qd(t))!Hd.call(e,i)&&i!==a&&un(e,i,{get:()=>t[i],enumerable:!(o=Bd(t,i))||o.enumerable});return e};var Zd=(e,t,a)=>(a=e!=null?Nd(Ud(e)):{},Wd(t||!e||!e.__esModule?un(a,"default",{value:e,enumerable:!0}):a,e));var hd=Vd((an,on)=>{(function(e,t){typeof an=="object"&&typeof on<"u"?on.exports=t():typeof define=="function"&&define.amd?define(t):(e=typeof globalThis<"u"?globalThis:e||self).i18next=t()})(an,(function(){"use strict";let e=P=>typeof P=="string",t=()=>{let P,l,g=new Promise(((p,f)=>{P=p,l=f}));return g.resolve=P,g.reject=l,g},a=P=>P==null?"":""+P,o=/###/g,i=P=>P&&P.indexOf("###")>-1?P.replace(o,"."):P,r=P=>!P||e(P),n=(P,l,g)=>{let p=e(l)?l.split("."):l,f=0;for(;f<p.length-1;){if(r(P))return{};let S=i(p[f]);!P[S]&&g&&(P[S]=new g),P=Object.prototype.hasOwnProperty.call(P,S)?P[S]:{},++f}return r(P)?{}:{obj:P,k:i(p[f])}},c=(P,l,g)=>{let{obj:p,k:f}=n(P,l,Object);if(p!==void 0||l.length===1)return void(p[f]=g);let S=l[l.length-1],k=l.slice(0,l.length-1),E=n(P,k,Object);for(;E.obj===void 0&&k.length;)S=`${k[k.length-1]}.${S}`,k=k.slice(0,k.length-1),E=n(P,k,Object),E?.obj&&E.obj[`${E.k}.${S}`]!==void 0&&(E.obj=void 0);E.obj[`${E.k}.${S}`]=g},d=(P,l)=>{let{obj:g,k:p}=n(P,l);if(g&&Object.prototype.hasOwnProperty.call(g,p))return g[p]},m=(P,l,g)=>{for(let p in l)p!=="__proto__"&&p!=="constructor"&&(p in P?e(P[p])||P[p]instanceof String||e(l[p])||l[p]instanceof String?g&&(P[p]=l[p]):m(P[p],l[p],g):P[p]=l[p]);return P},s=P=>P.replace(/[\-\[\]\/\{\}\(\)\*\+\?\.\\\^\$\|]/g,"\\$&");var b={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;","/":"&#x2F;"};let v=P=>e(P)?P.replace(/[&<>"'\/]/g,(l=>b[l])):P,w=[" ",",","?","!",";"],C=new class{constructor(P){this.capacity=P,this.regExpMap=new Map,this.regExpQueue=[]}getRegExp(P){let l=this.regExpMap.get(P);if(l!==void 0)return l;let g=new RegExp(P);return this.regExpQueue.length===this.capacity&&this.regExpMap.delete(this.regExpQueue.shift()),this.regExpMap.set(P,g),this.regExpQueue.push(P),g}}(20),L=(P,l,g=".")=>{if(!P)return;if(P[l])return Object.prototype.hasOwnProperty.call(P,l)?P[l]:void 0;let p=l.split(g),f=P;for(let S=0;S<p.length;){if(!f||typeof f!="object")return;let k,E="";for(let I=S;I<p.length;++I)if(I!==S&&(E+=g),E+=p[I],k=f[E],k!==void 0){if(["string","number","boolean"].indexOf(typeof k)>-1&&I<p.length-1)continue;S+=I-S+1;break}f=k}return f},y=P=>P?.replace("_","-"),$={type:"logger",log(P){this.output("log",P)},warn(P){this.output("warn",P)},error(P){this.output("error",P)},output(P,l){console?.[P]?.apply?.(console,l)}};class T{constructor(l,g={}){this.init(l,g)}init(l,g={}){this.prefix=g.prefix||"i18next:",this.logger=l||$,this.options=g,this.debug=g.debug}log(...l){return this.forward(l,"log","",!0)}warn(...l){return this.forward(l,"warn","",!0)}error(...l){return this.forward(l,"error","")}deprecate(...l){return this.forward(l,"warn","WARNING DEPRECATED: ",!0)}forward(l,g,p,f){return f&&!this.debug?null:(e(l[0])&&(l[0]=`${p}${this.prefix} ${l[0]}`),this.logger[g](l))}create(l){return new T(this.logger,{prefix:`${this.prefix}:${l}:`,...this.options})}clone(l){return(l=l||this.options).prefix=l.prefix||this.prefix,new T(this.logger,l)}}var u=new T;class A{constructor(){this.observers={}}on(l,g){return l.split(" ").forEach((p=>{this.observers[p]||(this.observers[p]=new Map);let f=this.observers[p].get(g)||0;this.observers[p].set(g,f+1)})),this}off(l,g){this.observers[l]&&(g?this.observers[l].delete(g):delete this.observers[l])}emit(l,...g){this.observers[l]&&Array.from(this.observers[l].entries()).forEach((([p,f])=>{for(let S=0;S<f;S++)p(...g)})),this.observers["*"]&&Array.from(this.observers["*"].entries()).forEach((([p,f])=>{for(let S=0;S<f;S++)p.apply(p,[l,...g])}))}}class R extends A{constructor(l,g={ns:["translation"],defaultNS:"translation"}){super(),this.data=l||{},this.options=g,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.options.ignoreJSONStructure===void 0&&(this.options.ignoreJSONStructure=!0)}addNamespaces(l){this.options.ns.indexOf(l)<0&&this.options.ns.push(l)}removeNamespaces(l){let g=this.options.ns.indexOf(l);g>-1&&this.options.ns.splice(g,1)}getResource(l,g,p,f={}){let S=f.keySeparator!==void 0?f.keySeparator:this.options.keySeparator,k=f.ignoreJSONStructure!==void 0?f.ignoreJSONStructure:this.options.ignoreJSONStructure,E;l.indexOf(".")>-1?E=l.split("."):(E=[l,g],p&&(Array.isArray(p)?E.push(...p):e(p)&&S?E.push(...p.split(S)):E.push(p)));let I=d(this.data,E);return!I&&!g&&!p&&l.indexOf(".")>-1&&(l=E[0],g=E[1],p=E.slice(2).join(".")),!I&&k&&e(p)?L(this.data?.[l]?.[g],p,S):I}addResource(l,g,p,f,S={silent:!1}){let k=S.keySeparator!==void 0?S.keySeparator:this.options.keySeparator,E=[l,g];p&&(E=E.concat(k?p.split(k):p)),l.indexOf(".")>-1&&(E=l.split("."),f=g,g=E[1]),this.addNamespaces(g),c(this.data,E,f),S.silent||this.emit("added",l,g,p,f)}addResources(l,g,p,f={silent:!1}){for(let S in p)(e(p[S])||Array.isArray(p[S]))&&this.addResource(l,g,S,p[S],{silent:!0});f.silent||this.emit("added",l,g,p)}addResourceBundle(l,g,p,f,S,k={silent:!1,skipCopy:!1}){let E=[l,g];l.indexOf(".")>-1&&(E=l.split("."),f=p,p=g,g=E[1]),this.addNamespaces(g);let I=d(this.data,E)||{};k.skipCopy||(p=JSON.parse(JSON.stringify(p))),f?m(I,p,S):I={...I,...p},c(this.data,E,I),k.silent||this.emit("added",l,g,p)}removeResourceBundle(l,g){this.hasResourceBundle(l,g)&&delete this.data[l][g],this.removeNamespaces(g),this.emit("removed",l,g)}hasResourceBundle(l,g){return this.getResource(l,g)!==void 0}getResourceBundle(l,g){return g||(g=this.options.defaultNS),this.getResource(l,g)}getDataByLanguage(l){return this.data[l]}hasLanguageSomeTranslations(l){let g=this.getDataByLanguage(l);return!!(g&&Object.keys(g)||[]).find((p=>g[p]&&Object.keys(g[p]).length>0))}toJSON(){return this.data}}var B={processors:{},addPostProcessor(P){this.processors[P.name]=P},handle(P,l,g,p,f){return P.forEach((S=>{l=this.processors[S]?.process(l,g,p,f)??l})),l}};let N=Symbol("i18next/PATH_KEY");function re(P,l){let{[N]:g}=P((function(){let p=[],f=Object.create(null),S;return f.get=(k,E)=>(S?.revoke?.(),E===N?p:(p.push(E),S=Proxy.revocable(k,f),S.proxy)),Proxy.revocable(Object.create(null),f).proxy})());return g.join(l?.keySeparator??".")}let te={},J=P=>!e(P)&&typeof P!="boolean"&&typeof P!="number";class V extends A{constructor(l,g={}){var p,f;super(),p=l,f=this,["resourceStore","languageUtils","pluralResolver","interpolator","backendConnector","i18nFormat","utils"].forEach((S=>{p[S]&&(f[S]=p[S])})),this.options=g,this.options.keySeparator===void 0&&(this.options.keySeparator="."),this.logger=u.create("translator")}changeLanguage(l){l&&(this.language=l)}exists(l,g={interpolation:{}}){let p={...g};if(l==null)return!1;let f=this.resolve(l,p);if(f?.res===void 0)return!1;let S=J(f.res);return p.returnObjects!==!1||!S}extractFromKey(l,g){let p=g.nsSeparator!==void 0?g.nsSeparator:this.options.nsSeparator;p===void 0&&(p=":");let f=g.keySeparator!==void 0?g.keySeparator:this.options.keySeparator,S=g.ns||this.options.defaultNS||[],k=p&&l.indexOf(p)>-1,E=!(this.options.userDefinedKeySeparator||g.keySeparator||this.options.userDefinedNsSeparator||g.nsSeparator||((I,j,H)=>{j=j||"",H=H||"";let M=w.filter((F=>j.indexOf(F)<0&&H.indexOf(F)<0));if(M.length===0)return!0;let x=C.getRegExp(`(${M.map((F=>F==="?"?"\\?":F)).join("|")})`),D=!x.test(I);if(!D){let F=I.indexOf(H);F>0&&!x.test(I.substring(0,F))&&(D=!0)}return D})(l,p,f));if(k&&!E){let I=l.match(this.interpolator.nestingRegexp);if(I&&I.length>0)return{key:l,namespaces:e(S)?[S]:S};let j=l.split(p);(p!==f||p===f&&this.options.ns.indexOf(j[0])>-1)&&(S=j.shift()),l=j.join(f)}return{key:l,namespaces:e(S)?[S]:S}}translate(l,g,p){let f=typeof g=="object"?{...g}:g;if(typeof f!="object"&&this.options.overloadTranslationOptionHandler&&(f=this.options.overloadTranslationOptionHandler(arguments)),typeof f=="object"&&(f={...f}),f||(f={}),l==null)return"";typeof l=="function"&&(l=re(l,{...this.options,...f})),Array.isArray(l)||(l=[String(l)]);let S=f.returnDetails!==void 0?f.returnDetails:this.options.returnDetails,k=f.keySeparator!==void 0?f.keySeparator:this.options.keySeparator,{key:E,namespaces:I}=this.extractFromKey(l[l.length-1],f),j=I[I.length-1],H=f.nsSeparator!==void 0?f.nsSeparator:this.options.nsSeparator;H===void 0&&(H=":");let M=f.lng||this.language,x=f.appendNamespaceToCIMode||this.options.appendNamespaceToCIMode;if(M?.toLowerCase()==="cimode")return x?S?{res:`${j}${H}${E}`,usedKey:E,exactUsedKey:E,usedLng:M,usedNS:j,usedParams:this.getUsedParamsDetails(f)}:`${j}${H}${E}`:S?{res:E,usedKey:E,exactUsedKey:E,usedLng:M,usedNS:j,usedParams:this.getUsedParamsDetails(f)}:E;let D=this.resolve(l,f),F=D?.res,Z=D?.usedKey||E,ce=D?.exactUsedKey||E,oe=f.joinArrays!==void 0?f.joinArrays:this.options.joinArrays,G=!this.i18nFormat||this.i18nFormat.handleAsObject,ee=f.count!==void 0&&!e(f.count),O=V.hasDefaultValue(f),ne=ee?this.pluralResolver.getSuffix(M,f.count,f):"",pe=f.ordinal&&ee?this.pluralResolver.getSuffix(M,f.count,{ordinal:!1}):"",Q=ee&&!f.ordinal&&f.count===0,Le=Q&&f[`defaultValue${this.options.pluralSeparator}zero`]||f[`defaultValue${ne}`]||f[`defaultValue${pe}`]||f.defaultValue,le=F;G&&!F&&O&&(le=Le);let Ge=J(le),De=Object.prototype.toString.apply(le);if(!(G&&le&&Ge&&["[object Number]","[object Function]","[object RegExp]"].indexOf(De)<0)||e(oe)&&Array.isArray(le))if(G&&e(oe)&&Array.isArray(F))F=F.join(oe),F&&(F=this.extendTranslation(F,l,f,p));else{let Ie=!1,We=!1;!this.isValidLookup(F)&&O&&(Ie=!0,F=Le),this.isValidLookup(F)||(We=!0,F=E);let Gr=(f.missingKeyNoValueFallbackToKey||this.options.missingKeyNoValueFallbackToKey)&&We?void 0:F,zt=O&&Le!==F&&this.options.updateMissing;if(We||Ie||zt){if(this.logger.log(zt?"updateKey":"missingKey",M,j,E,zt?Le:F),k){let St=this.resolve(E,{...f,keySeparator:!1});St&&St.res&&this.logger.warn("Seems the loaded translations were in flat JSON format instead of nested. Either set keySeparator: false on init or make sure your translations are published in nested format.")}let ta=[],Vo=this.languageUtils.getFallbackCodes(this.options.fallbackLng,f.lng||this.language);if(this.options.saveMissingTo==="fallback"&&Vo&&Vo[0])for(let St=0;St<Vo.length;St++)ta.push(Vo[St]);else this.options.saveMissingTo==="all"?ta=this.languageUtils.toResolveHierarchy(f.lng||this.language):ta.push(f.lng||this.language);let cn=(St,Da,vo)=>{let dn=O&&vo!==F?vo:Gr;this.options.missingKeyHandler?this.options.missingKeyHandler(St,j,Da,dn,zt,f):this.backendConnector?.saveMissing&&this.backendConnector.saveMissing(St,j,Da,dn,zt,f),this.emit("missingKey",St,j,Da,F)};this.options.saveMissing&&(this.options.saveMissingPlurals&&ee?ta.forEach((St=>{let Da=this.pluralResolver.getSuffixes(St,f);Q&&f[`defaultValue${this.options.pluralSeparator}zero`]&&Da.indexOf(`${this.options.pluralSeparator}zero`)<0&&Da.push(`${this.options.pluralSeparator}zero`),Da.forEach((vo=>{cn([St],E+vo,f[`defaultValue${vo}`]||Le)}))})):cn(ta,E,Le))}F=this.extendTranslation(F,l,f,D,p),We&&F===E&&this.options.appendNamespaceToMissingKey&&(F=`${j}${H}${E}`),(We||Ie)&&this.options.parseMissingKeyHandler&&(F=this.options.parseMissingKeyHandler(this.options.appendNamespaceToMissingKey?`${j}${H}${E}`:E,Ie?F:void 0,f))}else{if(!f.returnObjects&&!this.options.returnObjects){this.options.returnedObjectHandler||this.logger.warn("accessing an object - but returnObjects options is not enabled!");let Ie=this.options.returnedObjectHandler?this.options.returnedObjectHandler(Z,le,{...f,ns:I}):`key '${E} (${this.language})' returned an object instead of string.`;return S?(D.res=Ie,D.usedParams=this.getUsedParamsDetails(f),D):Ie}if(k){let Ie=Array.isArray(le),We=Ie?[]:{},Gr=Ie?ce:Z;for(let zt in le)if(Object.prototype.hasOwnProperty.call(le,zt)){let ta=`${Gr}${k}${zt}`;We[zt]=O&&!F?this.translate(ta,{...f,defaultValue:J(Le)?Le[zt]:void 0,joinArrays:!1,ns:I}):this.translate(ta,{...f,joinArrays:!1,ns:I}),We[zt]===ta&&(We[zt]=le[zt])}F=We}}return S?(D.res=F,D.usedParams=this.getUsedParamsDetails(f),D):F}extendTranslation(l,g,p,f,S){if(this.i18nFormat?.parse)l=this.i18nFormat.parse(l,{...this.options.interpolation.defaultVariables,...p},p.lng||this.language||f.usedLng,f.usedNS,f.usedKey,{resolved:f});else if(!p.skipInterpolation){p.interpolation&&this.interpolator.init({...p,interpolation:{...this.options.interpolation,...p.interpolation}});let I=e(l)&&(p?.interpolation?.skipOnVariables!==void 0?p.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables),j;if(I){let M=l.match(this.interpolator.nestingRegexp);j=M&&M.length}let H=p.replace&&!e(p.replace)?p.replace:p;if(this.options.interpolation.defaultVariables&&(H={...this.options.interpolation.defaultVariables,...H}),l=this.interpolator.interpolate(l,H,p.lng||this.language||f.usedLng,p),I){let M=l.match(this.interpolator.nestingRegexp);j<(M&&M.length)&&(p.nest=!1)}!p.lng&&f&&f.res&&(p.lng=this.language||f.usedLng),p.nest!==!1&&(l=this.interpolator.nest(l,((...M)=>S?.[0]!==M[0]||p.context?this.translate(...M,g):(this.logger.warn(`It seems you are nesting recursively key: ${M[0]} in key: ${g[0]}`),null)),p)),p.interpolation&&this.interpolator.reset()}let k=p.postProcess||this.options.postProcess,E=e(k)?[k]:k;return l!=null&&E?.length&&p.applyPostProcessor!==!1&&(l=B.handle(E,l,g,this.options&&this.options.postProcessPassResolved?{i18nResolved:{...f,usedParams:this.getUsedParamsDetails(p)},...p}:p,this)),l}resolve(l,g={}){let p,f,S,k,E;return e(l)&&(l=[l]),l.forEach((I=>{if(this.isValidLookup(p))return;let j=this.extractFromKey(I,g),H=j.key;f=H;let M=j.namespaces;this.options.fallbackNS&&(M=M.concat(this.options.fallbackNS));let x=g.count!==void 0&&!e(g.count),D=x&&!g.ordinal&&g.count===0,F=g.context!==void 0&&(e(g.context)||typeof g.context=="number")&&g.context!=="",Z=g.lngs?g.lngs:this.languageUtils.toResolveHierarchy(g.lng||this.language,g.fallbackLng);M.forEach((ce=>{this.isValidLookup(p)||(E=ce,te[`${Z[0]}-${ce}`]||!this.utils?.hasLoadedNamespace||this.utils?.hasLoadedNamespace(E)||(te[`${Z[0]}-${ce}`]=!0,this.logger.warn(`key "${f}" for languages "${Z.join(", ")}" won't get resolved as namespace "${E}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")),Z.forEach((oe=>{if(this.isValidLookup(p))return;k=oe;let G=[H];if(this.i18nFormat?.addLookupKeys)this.i18nFormat.addLookupKeys(G,H,oe,ce,g);else{let O;x&&(O=this.pluralResolver.getSuffix(oe,g.count,g));let ne=`${this.options.pluralSeparator}zero`,pe=`${this.options.pluralSeparator}ordinal${this.options.pluralSeparator}`;if(x&&(g.ordinal&&O.indexOf(pe)===0&&G.push(H+O.replace(pe,this.options.pluralSeparator)),G.push(H+O),D&&G.push(H+ne)),F){let Q=`${H}${this.options.contextSeparator||"_"}${g.context}`;G.push(Q),x&&(g.ordinal&&O.indexOf(pe)===0&&G.push(Q+O.replace(pe,this.options.pluralSeparator)),G.push(Q+O),D&&G.push(Q+ne))}}let ee;for(;ee=G.pop();)this.isValidLookup(p)||(S=ee,p=this.getResource(oe,ce,ee,g))})))}))})),{res:p,usedKey:f,exactUsedKey:S,usedLng:k,usedNS:E}}isValidLookup(l){return!(l===void 0||!this.options.returnNull&&l===null||!this.options.returnEmptyString&&l==="")}getResource(l,g,p,f={}){return this.i18nFormat?.getResource?this.i18nFormat.getResource(l,g,p,f):this.resourceStore.getResource(l,g,p,f)}getUsedParamsDetails(l={}){let g=["defaultValue","ordinal","context","replace","lng","lngs","fallbackLng","ns","keySeparator","nsSeparator","returnObjects","returnDetails","joinArrays","postProcess","interpolation"],p=l.replace&&!e(l.replace),f=p?l.replace:l;if(p&&l.count!==void 0&&(f.count=l.count),this.options.interpolation.defaultVariables&&(f={...this.options.interpolation.defaultVariables,...f}),!p){f={...f};for(let S of g)delete f[S]}return f}static hasDefaultValue(l){let g="defaultValue";for(let p in l)if(Object.prototype.hasOwnProperty.call(l,p)&&g===p.substring(0,12)&&l[p]!==void 0)return!0;return!1}}class W{constructor(l){this.options=l,this.supportedLngs=this.options.supportedLngs||!1,this.logger=u.create("languageUtils")}getScriptPartFromCode(l){if(!(l=y(l))||l.indexOf("-")<0)return null;let g=l.split("-");return g.length===2?null:(g.pop(),g[g.length-1].toLowerCase()==="x"?null:this.formatLanguageCode(g.join("-")))}getLanguagePartFromCode(l){if(!(l=y(l))||l.indexOf("-")<0)return l;let g=l.split("-");return this.formatLanguageCode(g[0])}formatLanguageCode(l){if(e(l)&&l.indexOf("-")>-1){let g;try{g=Intl.getCanonicalLocales(l)[0]}catch{}return g&&this.options.lowerCaseLng&&(g=g.toLowerCase()),g||(this.options.lowerCaseLng?l.toLowerCase():l)}return this.options.cleanCode||this.options.lowerCaseLng?l.toLowerCase():l}isSupportedCode(l){return(this.options.load==="languageOnly"||this.options.nonExplicitSupportedLngs)&&(l=this.getLanguagePartFromCode(l)),!this.supportedLngs||!this.supportedLngs.length||this.supportedLngs.indexOf(l)>-1}getBestMatchFromCodes(l){if(!l)return null;let g;return l.forEach((p=>{if(g)return;let f=this.formatLanguageCode(p);this.options.supportedLngs&&!this.isSupportedCode(f)||(g=f)})),!g&&this.options.supportedLngs&&l.forEach((p=>{if(g)return;let f=this.getScriptPartFromCode(p);if(this.isSupportedCode(f))return g=f;let S=this.getLanguagePartFromCode(p);if(this.isSupportedCode(S))return g=S;g=this.options.supportedLngs.find((k=>k===S?k:k.indexOf("-")<0&&S.indexOf("-")<0?void 0:k.indexOf("-")>0&&S.indexOf("-")<0&&k.substring(0,k.indexOf("-"))===S||k.indexOf(S)===0&&S.length>1?k:void 0))})),g||(g=this.getFallbackCodes(this.options.fallbackLng)[0]),g}getFallbackCodes(l,g){if(!l)return[];if(typeof l=="function"&&(l=l(g)),e(l)&&(l=[l]),Array.isArray(l))return l;if(!g)return l.default||[];let p=l[g];return p||(p=l[this.getScriptPartFromCode(g)]),p||(p=l[this.formatLanguageCode(g)]),p||(p=l[this.getLanguagePartFromCode(g)]),p||(p=l.default),p||[]}toResolveHierarchy(l,g){let p=this.getFallbackCodes((g===!1?[]:g)||this.options.fallbackLng||[],l),f=[],S=k=>{k&&(this.isSupportedCode(k)?f.push(k):this.logger.warn(`rejecting language code not found in supportedLngs: ${k}`))};return e(l)&&(l.indexOf("-")>-1||l.indexOf("_")>-1)?(this.options.load!=="languageOnly"&&S(this.formatLanguageCode(l)),this.options.load!=="languageOnly"&&this.options.load!=="currentOnly"&&S(this.getScriptPartFromCode(l)),this.options.load!=="currentOnly"&&S(this.getLanguagePartFromCode(l))):e(l)&&S(this.formatLanguageCode(l)),p.forEach((k=>{f.indexOf(k)<0&&S(this.formatLanguageCode(k))})),f}}let K={zero:0,one:1,two:2,few:3,many:4,other:5},q={select:P=>P===1?"one":"other",resolvedOptions:()=>({pluralCategories:["one","other"]})};class ae{constructor(l,g={}){this.languageUtils=l,this.options=g,this.logger=u.create("pluralResolver"),this.pluralRulesCache={}}addRule(l,g){this.rules[l]=g}clearCache(){this.pluralRulesCache={}}getRule(l,g={}){let p=y(l==="dev"?"en":l),f=g.ordinal?"ordinal":"cardinal",S=JSON.stringify({cleanedCode:p,type:f});if(S in this.pluralRulesCache)return this.pluralRulesCache[S];let k;try{k=new Intl.PluralRules(p,{type:f})}catch{if(!Intl)return this.logger.error("No Intl support, please use an Intl polyfill!"),q;if(!l.match(/-|_/))return q;let I=this.languageUtils.getLanguagePartFromCode(l);k=this.getRule(I,g)}return this.pluralRulesCache[S]=k,k}needsPlural(l,g={}){let p=this.getRule(l,g);return p||(p=this.getRule("dev",g)),p?.resolvedOptions().pluralCategories.length>1}getPluralFormsOfKey(l,g,p={}){return this.getSuffixes(l,p).map((f=>`${g}${f}`))}getSuffixes(l,g={}){let p=this.getRule(l,g);return p||(p=this.getRule("dev",g)),p?p.resolvedOptions().pluralCategories.sort(((f,S)=>K[f]-K[S])).map((f=>`${this.options.prepend}${g.ordinal?`ordinal${this.options.prepend}`:""}${f}`)):[]}getSuffix(l,g,p={}){let f=this.getRule(l,p);return f?`${this.options.prepend}${p.ordinal?`ordinal${this.options.prepend}`:""}${f.select(g)}`:(this.logger.warn(`no plural rule found for: ${l}`),this.getSuffix("dev",g,p))}}let se=(P,l,g,p=".",f=!0)=>{let S=((k,E,I)=>{let j=d(k,I);return j!==void 0?j:d(E,I)})(P,l,g);return!S&&f&&e(g)&&(S=L(P,g,p),S===void 0&&(S=L(l,g,p))),S},X=P=>P.replace(/\$/g,"$$$$");class ge{constructor(l={}){this.logger=u.create("interpolator"),this.options=l,this.format=l?.interpolation?.format||(g=>g),this.init(l)}init(l={}){l.interpolation||(l.interpolation={escapeValue:!0});let{escape:g,escapeValue:p,useRawValueToEscape:f,prefix:S,prefixEscaped:k,suffix:E,suffixEscaped:I,formatSeparator:j,unescapeSuffix:H,unescapePrefix:M,nestingPrefix:x,nestingPrefixEscaped:D,nestingSuffix:F,nestingSuffixEscaped:Z,nestingOptionsSeparator:ce,maxReplaces:oe,alwaysFormat:G}=l.interpolation;this.escape=g!==void 0?g:v,this.escapeValue=p===void 0||p,this.useRawValueToEscape=f!==void 0&&f,this.prefix=S?s(S):k||"{{",this.suffix=E?s(E):I||"}}",this.formatSeparator=j||",",this.unescapePrefix=H?"":M||"-",this.unescapeSuffix=this.unescapePrefix?"":H||"",this.nestingPrefix=x?s(x):D||s("$t("),this.nestingSuffix=F?s(F):Z||s(")"),this.nestingOptionsSeparator=ce||",",this.maxReplaces=oe||1e3,this.alwaysFormat=G!==void 0&&G,this.resetRegExp()}reset(){this.options&&this.init(this.options)}resetRegExp(){let l=(g,p)=>g?.source===p?(g.lastIndex=0,g):new RegExp(p,"g");this.regexp=l(this.regexp,`${this.prefix}(.+?)${this.suffix}`),this.regexpUnescape=l(this.regexpUnescape,`${this.prefix}${this.unescapePrefix}(.+?)${this.unescapeSuffix}${this.suffix}`),this.nestingRegexp=l(this.nestingRegexp,`${this.nestingPrefix}((?:[^()"']+|"[^"]*"|'[^']*'|\\((?:[^()]|"[^"]*"|'[^']*')*\\))*?)${this.nestingSuffix}`)}interpolate(l,g,p,f){let S,k,E,I=this.options&&this.options.interpolation&&this.options.interpolation.defaultVariables||{},j=x=>{if(x.indexOf(this.formatSeparator)<0){let ce=se(g,I,x,this.options.keySeparator,this.options.ignoreJSONStructure);return this.alwaysFormat?this.format(ce,void 0,p,{...f,...g,interpolationkey:x}):ce}let D=x.split(this.formatSeparator),F=D.shift().trim(),Z=D.join(this.formatSeparator).trim();return this.format(se(g,I,F,this.options.keySeparator,this.options.ignoreJSONStructure),Z,p,{...f,...g,interpolationkey:F})};this.resetRegExp();let H=f?.missingInterpolationHandler||this.options.missingInterpolationHandler,M=f?.interpolation?.skipOnVariables!==void 0?f.interpolation.skipOnVariables:this.options.interpolation.skipOnVariables;return[{regex:this.regexpUnescape,safeValue:x=>X(x)},{regex:this.regexp,safeValue:x=>this.escapeValue?X(this.escape(x)):X(x)}].forEach((x=>{for(E=0;S=x.regex.exec(l);){let D=S[1].trim();if(k=j(D),k===void 0)if(typeof H=="function"){let Z=H(l,S,f);k=e(Z)?Z:""}else if(f&&Object.prototype.hasOwnProperty.call(f,D))k="";else{if(M){k=S[0];continue}this.logger.warn(`missed to pass in variable ${D} for interpolating ${l}`),k=""}else e(k)||this.useRawValueToEscape||(k=a(k));let F=x.safeValue(k);if(l=l.replace(S[0],F),M?(x.regex.lastIndex+=k.length,x.regex.lastIndex-=S[0].length):x.regex.lastIndex=0,E++,E>=this.maxReplaces)break}})),l}nest(l,g,p={}){let f,S,k,E=(I,j)=>{let H=this.nestingOptionsSeparator;if(I.indexOf(H)<0)return I;let M=I.split(new RegExp(`${H}[ ]*{`)),x=`{${M[1]}`;I=M[0],x=this.interpolate(x,k);let D=x.match(/'/g),F=x.match(/"/g);((D?.length??0)%2==0&&!F||F.length%2!=0)&&(x=x.replace(/'/g,'"'));try{k=JSON.parse(x),j&&(k={...j,...k})}catch(Z){return this.logger.warn(`failed parsing options string in nesting for key ${I}`,Z),`${I}${H}${x}`}return k.defaultValue&&k.defaultValue.indexOf(this.prefix)>-1&&delete k.defaultValue,I};for(;f=this.nestingRegexp.exec(l);){let I=[];k={...p},k=k.replace&&!e(k.replace)?k.replace:k,k.applyPostProcessor=!1,delete k.defaultValue;let j=/{.*}/.test(f[1])?f[1].lastIndexOf("}")+1:f[1].indexOf(this.formatSeparator);if(j!==-1&&(I=f[1].slice(j).split(this.formatSeparator).map((H=>H.trim())).filter(Boolean),f[1]=f[1].slice(0,j)),S=g(E.call(this,f[1].trim(),k),k),S&&f[0]===l&&!e(S))return S;e(S)||(S=a(S)),S||(this.logger.warn(`missed to resolve ${f[1]} for nesting ${l}`),S=""),I.length&&(S=I.reduce(((H,M)=>this.format(H,M,p.lng,{...p,interpolationkey:f[1].trim()})),S.trim())),l=l.replace(f[0],S),this.regexp.lastIndex=0}return l}}let Te=P=>{let l={};return(g,p,f)=>{let S=f;f&&f.interpolationkey&&f.formatParams&&f.formatParams[f.interpolationkey]&&f[f.interpolationkey]&&(S={...S,[f.interpolationkey]:void 0});let k=p+JSON.stringify(S),E=l[k];return E||(E=P(y(p),f),l[k]=E),E(g)}},Re=P=>(l,g,p)=>P(y(g),p)(l);class be{constructor(l={}){this.logger=u.create("formatter"),this.options=l,this.init(l)}init(l,g={interpolation:{}}){this.formatSeparator=g.interpolation.formatSeparator||",";let p=g.cacheInBuiltFormats?Te:Re;this.formats={number:p(((f,S)=>{let k=new Intl.NumberFormat(f,{...S});return E=>k.format(E)})),currency:p(((f,S)=>{let k=new Intl.NumberFormat(f,{...S,style:"currency"});return E=>k.format(E)})),datetime:p(((f,S)=>{let k=new Intl.DateTimeFormat(f,{...S});return E=>k.format(E)})),relativetime:p(((f,S)=>{let k=new Intl.RelativeTimeFormat(f,{...S});return E=>k.format(E,S.range||"day")})),list:p(((f,S)=>{let k=new Intl.ListFormat(f,{...S});return E=>k.format(E)}))}}add(l,g){this.formats[l.toLowerCase().trim()]=g}addCached(l,g){this.formats[l.toLowerCase().trim()]=Te(g)}format(l,g,p,f={}){let S=g.split(this.formatSeparator);if(S.length>1&&S[0].indexOf("(")>1&&S[0].indexOf(")")<0&&S.find((k=>k.indexOf(")")>-1))){let k=S.findIndex((E=>E.indexOf(")")>-1));S[0]=[S[0],...S.splice(1,k)].join(this.formatSeparator)}return S.reduce(((k,E)=>{let{formatName:I,formatOptions:j}=(H=>{let M=H.toLowerCase().trim(),x={};if(H.indexOf("(")>-1){let D=H.split("(");M=D[0].toLowerCase().trim();let F=D[1].substring(0,D[1].length-1);M==="currency"&&F.indexOf(":")<0?x.currency||(x.currency=F.trim()):M==="relativetime"&&F.indexOf(":")<0?x.range||(x.range=F.trim()):F.split(";").forEach((Z=>{if(Z){let[ce,...oe]=Z.split(":"),G=oe.join(":").trim().replace(/^'+|'+$/g,""),ee=ce.trim();x[ee]||(x[ee]=G),G==="false"&&(x[ee]=!1),G==="true"&&(x[ee]=!0),isNaN(G)||(x[ee]=parseInt(G,10))}}))}return{formatName:M,formatOptions:x}})(E);if(this.formats[I]){let H=k;try{let M=f?.formatParams?.[f.interpolationkey]||{},x=M.locale||M.lng||f.locale||f.lng||p;H=this.formats[I](k,x,{...j,...f,...M})}catch(M){this.logger.warn(M)}return H}return this.logger.warn(`there was no format function for ${I}`),k}),l)}}class Y extends A{constructor(l,g,p,f={}){super(),this.backend=l,this.store=g,this.services=p,this.languageUtils=p.languageUtils,this.options=f,this.logger=u.create("backendConnector"),this.waitingReads=[],this.maxParallelReads=f.maxParallelReads||10,this.readingCalls=0,this.maxRetries=f.maxRetries>=0?f.maxRetries:5,this.retryTimeout=f.retryTimeout>=1?f.retryTimeout:350,this.state={},this.queue=[],this.backend?.init?.(p,f.backend,f)}queueLoad(l,g,p,f){let S={},k={},E={},I={};return l.forEach((j=>{let H=!0;g.forEach((M=>{let x=`${j}|${M}`;!p.reload&&this.store.hasResourceBundle(j,M)?this.state[x]=2:this.state[x]<0||(this.state[x]===1?k[x]===void 0&&(k[x]=!0):(this.state[x]=1,H=!1,k[x]===void 0&&(k[x]=!0),S[x]===void 0&&(S[x]=!0),I[M]===void 0&&(I[M]=!0)))})),H||(E[j]=!0)})),(Object.keys(S).length||Object.keys(k).length)&&this.queue.push({pending:k,pendingCount:Object.keys(k).length,loaded:{},errors:[],callback:f}),{toLoad:Object.keys(S),pending:Object.keys(k),toLoadLanguages:Object.keys(E),toLoadNamespaces:Object.keys(I)}}loaded(l,g,p){let f=l.split("|"),S=f[0],k=f[1];g&&this.emit("failedLoading",S,k,g),!g&&p&&this.store.addResourceBundle(S,k,p,void 0,void 0,{skipCopy:!0}),this.state[l]=g?-1:2,g&&p&&(this.state[l]=0);let E={};this.queue.forEach((I=>{((j,H,M)=>{let{obj:x,k:D}=n(j,H,Object);x[D]=x[D]||[],x[D].push(M)})(I.loaded,[S],k),((j,H)=>{j.pending[H]!==void 0&&(delete j.pending[H],j.pendingCount--)})(I,l),g&&I.errors.push(g),I.pendingCount!==0||I.done||(Object.keys(I.loaded).forEach((j=>{E[j]||(E[j]={});let H=I.loaded[j];H.length&&H.forEach((M=>{E[j][M]===void 0&&(E[j][M]=!0)}))})),I.done=!0,I.errors.length?I.callback(I.errors):I.callback())})),this.emit("loaded",E),this.queue=this.queue.filter((I=>!I.done))}read(l,g,p,f=0,S=this.retryTimeout,k){if(!l.length)return k(null,{});if(this.readingCalls>=this.maxParallelReads)return void this.waitingReads.push({lng:l,ns:g,fcName:p,tried:f,wait:S,callback:k});this.readingCalls++;let E=(j,H)=>{if(this.readingCalls--,this.waitingReads.length>0){let M=this.waitingReads.shift();this.read(M.lng,M.ns,M.fcName,M.tried,M.wait,M.callback)}j&&H&&f<this.maxRetries?setTimeout((()=>{this.read.call(this,l,g,p,f+1,2*S,k)}),S):k(j,H)},I=this.backend[p].bind(this.backend);if(I.length!==2)return I(l,g,E);try{let j=I(l,g);j&&typeof j.then=="function"?j.then((H=>E(null,H))).catch(E):E(null,j)}catch(j){E(j)}}prepareLoading(l,g,p={},f){if(!this.backend)return this.logger.warn("No backend was added via i18next.use. Will not load resources."),f&&f();e(l)&&(l=this.languageUtils.toResolveHierarchy(l)),e(g)&&(g=[g]);let S=this.queueLoad(l,g,p,f);if(!S.toLoad.length)return S.pending.length||f(),null;S.toLoad.forEach((k=>{this.loadOne(k)}))}load(l,g,p){this.prepareLoading(l,g,{},p)}reload(l,g,p){this.prepareLoading(l,g,{reload:!0},p)}loadOne(l,g=""){let p=l.split("|"),f=p[0],S=p[1];this.read(f,S,"read",void 0,void 0,((k,E)=>{k&&this.logger.warn(`${g}loading namespace ${S} for language ${f} failed`,k),!k&&E&&this.logger.log(`${g}loaded namespace ${S} for language ${f}`,E),this.loaded(l,k,E)}))}saveMissing(l,g,p,f,S,k={},E=()=>{}){if(!this.services?.utils?.hasLoadedNamespace||this.services?.utils?.hasLoadedNamespace(g)){if(p!=null&&p!==""){if(this.backend?.create){let I={...k,isUpdate:S},j=this.backend.create.bind(this.backend);if(j.length<6)try{let H;H=j.length===5?j(l,g,p,f,I):j(l,g,p,f),H&&typeof H.then=="function"?H.then((M=>E(null,M))).catch(E):E(null,H)}catch(H){E(H)}else j(l,g,p,f,E,I)}l&&l[0]&&this.store.addResource(l[0],g,p,f)}}else this.logger.warn(`did not save key "${p}" as the namespace "${g}" was not yet loaded`,"This means something IS WRONG in your setup. You access the t function before i18next.init / i18next.loadNamespace / i18next.changeLanguage was done. Wait for the callback or Promise to resolve before accessing it!!!")}}let we=()=>({debug:!1,initAsync:!0,ns:["translation"],defaultNS:["translation"],fallbackLng:["dev"],fallbackNS:!1,supportedLngs:!1,nonExplicitSupportedLngs:!1,load:"all",preload:!1,simplifyPluralSuffix:!0,keySeparator:".",nsSeparator:":",pluralSeparator:"_",contextSeparator:"_",partialBundledLanguages:!1,saveMissing:!1,updateMissing:!1,saveMissingTo:"fallback",saveMissingPlurals:!0,missingKeyHandler:!1,missingInterpolationHandler:!1,postProcess:!1,postProcessPassResolved:!1,returnNull:!1,returnEmptyString:!0,returnObjects:!1,joinArrays:!1,returnedObjectHandler:!1,parseMissingKeyHandler:!1,appendNamespaceToMissingKey:!1,appendNamespaceToCIMode:!1,overloadTranslationOptionHandler:P=>{let l={};if(typeof P[1]=="object"&&(l=P[1]),e(P[1])&&(l.defaultValue=P[1]),e(P[2])&&(l.tDescription=P[2]),typeof P[2]=="object"||typeof P[3]=="object"){let g=P[3]||P[2];Object.keys(g).forEach((p=>{l[p]=g[p]}))}return l},interpolation:{escapeValue:!0,format:P=>P,prefix:"{{",suffix:"}}",formatSeparator:",",unescapePrefix:"-",nestingPrefix:"$t(",nestingSuffix:")",nestingOptionsSeparator:",",maxReplaces:1e3,skipOnVariables:!0},cacheInBuiltFormats:!0}),Se=P=>(e(P.ns)&&(P.ns=[P.ns]),e(P.fallbackLng)&&(P.fallbackLng=[P.fallbackLng]),e(P.fallbackNS)&&(P.fallbackNS=[P.fallbackNS]),P.supportedLngs?.indexOf?.("cimode")<0&&(P.supportedLngs=P.supportedLngs.concat(["cimode"])),typeof P.initImmediate=="boolean"&&(P.initAsync=P.initImmediate),P),_=()=>{};class U extends A{constructor(l={},g){var p;if(super(),this.options=Se(l),this.services={},this.logger=u,this.modules={external:[]},p=this,Object.getOwnPropertyNames(Object.getPrototypeOf(p)).forEach((f=>{typeof p[f]=="function"&&(p[f]=p[f].bind(p))})),g&&!this.isInitialized&&!l.isClone){if(!this.options.initAsync)return this.init(l,g),this;setTimeout((()=>{this.init(l,g)}),0)}}init(l={},g){this.isInitializing=!0,typeof l=="function"&&(g=l,l={}),l.defaultNS==null&&l.ns&&(e(l.ns)?l.defaultNS=l.ns:l.ns.indexOf("translation")<0&&(l.defaultNS=l.ns[0]));let p=we();this.options={...p,...this.options,...Se(l)},this.options.interpolation={...p.interpolation,...this.options.interpolation},l.keySeparator!==void 0&&(this.options.userDefinedKeySeparator=l.keySeparator),l.nsSeparator!==void 0&&(this.options.userDefinedNsSeparator=l.nsSeparator);let f=E=>E?typeof E=="function"?new E:E:null;if(!this.options.isClone){let E;this.modules.logger?u.init(f(this.modules.logger),this.options):u.init(null,this.options),E=this.modules.formatter?this.modules.formatter:be;let I=new W(this.options);this.store=new R(this.options.resources,this.options);let j=this.services;j.logger=u,j.resourceStore=this.store,j.languageUtils=I,j.pluralResolver=new ae(I,{prepend:this.options.pluralSeparator,simplifyPluralSuffix:this.options.simplifyPluralSuffix}),this.options.interpolation.format&&this.options.interpolation.format!==p.interpolation.format&&this.logger.deprecate("init: you are still using the legacy format function, please use the new approach: https://www.i18next.com/translation-function/formatting"),!E||this.options.interpolation.format&&this.options.interpolation.format!==p.interpolation.format||(j.formatter=f(E),j.formatter.init&&j.formatter.init(j,this.options),this.options.interpolation.format=j.formatter.format.bind(j.formatter)),j.interpolator=new ge(this.options),j.utils={hasLoadedNamespace:this.hasLoadedNamespace.bind(this)},j.backendConnector=new Y(f(this.modules.backend),j.resourceStore,j,this.options),j.backendConnector.on("*",((H,...M)=>{this.emit(H,...M)})),this.modules.languageDetector&&(j.languageDetector=f(this.modules.languageDetector),j.languageDetector.init&&j.languageDetector.init(j,this.options.detection,this.options)),this.modules.i18nFormat&&(j.i18nFormat=f(this.modules.i18nFormat),j.i18nFormat.init&&j.i18nFormat.init(this)),this.translator=new V(this.services,this.options),this.translator.on("*",((H,...M)=>{this.emit(H,...M)})),this.modules.external.forEach((H=>{H.init&&H.init(this)}))}if(this.format=this.options.interpolation.format,g||(g=_),this.options.fallbackLng&&!this.services.languageDetector&&!this.options.lng){let E=this.services.languageUtils.getFallbackCodes(this.options.fallbackLng);E.length>0&&E[0]!=="dev"&&(this.options.lng=E[0])}this.services.languageDetector||this.options.lng||this.logger.warn("init: no languageDetector is used and no lng is defined"),["getResource","hasResourceBundle","getResourceBundle","getDataByLanguage"].forEach((E=>{this[E]=(...I)=>this.store[E](...I)})),["addResource","addResources","addResourceBundle","removeResourceBundle"].forEach((E=>{this[E]=(...I)=>(this.store[E](...I),this)}));let S=t(),k=()=>{let E=(I,j)=>{this.isInitializing=!1,this.isInitialized&&!this.initializedStoreOnce&&this.logger.warn("init: i18next is already initialized. You should call init just once!"),this.isInitialized=!0,this.options.isClone||this.logger.log("initialized",this.options),this.emit("initialized",this.options),S.resolve(j),g(I,j)};if(this.languages&&!this.isInitialized)return E(null,this.t.bind(this));this.changeLanguage(this.options.lng,E)};return this.options.resources||!this.options.initAsync?k():setTimeout(k,0),S}loadResources(l,g=_){let p=g,f=e(l)?l:this.language;if(typeof l=="function"&&(p=l),!this.options.resources||this.options.partialBundledLanguages){if(f?.toLowerCase()==="cimode"&&(!this.options.preload||this.options.preload.length===0))return p();let S=[],k=E=>{E&&E!=="cimode"&&this.services.languageUtils.toResolveHierarchy(E).forEach((I=>{I!=="cimode"&&S.indexOf(I)<0&&S.push(I)}))};f?k(f):this.services.languageUtils.getFallbackCodes(this.options.fallbackLng).forEach((E=>k(E))),this.options.preload?.forEach?.((E=>k(E))),this.services.backendConnector.load(S,this.options.ns,(E=>{E||this.resolvedLanguage||!this.language||this.setResolvedLanguage(this.language),p(E)}))}else p(null)}reloadResources(l,g,p){let f=t();return typeof l=="function"&&(p=l,l=void 0),typeof g=="function"&&(p=g,g=void 0),l||(l=this.languages),g||(g=this.options.ns),p||(p=_),this.services.backendConnector.reload(l,g,(S=>{f.resolve(),p(S)})),f}use(l){if(!l)throw new Error("You are passing an undefined module! Please check the object you are passing to i18next.use()");if(!l.type)throw new Error("You are passing a wrong module! Please check the object you are passing to i18next.use()");return l.type==="backend"&&(this.modules.backend=l),(l.type==="logger"||l.log&&l.warn&&l.error)&&(this.modules.logger=l),l.type==="languageDetector"&&(this.modules.languageDetector=l),l.type==="i18nFormat"&&(this.modules.i18nFormat=l),l.type==="postProcessor"&&B.addPostProcessor(l),l.type==="formatter"&&(this.modules.formatter=l),l.type==="3rdParty"&&this.modules.external.push(l),this}setResolvedLanguage(l){if(l&&this.languages&&!(["cimode","dev"].indexOf(l)>-1)){for(let g=0;g<this.languages.length;g++){let p=this.languages[g];if(!(["cimode","dev"].indexOf(p)>-1)&&this.store.hasLanguageSomeTranslations(p)){this.resolvedLanguage=p;break}}!this.resolvedLanguage&&this.languages.indexOf(l)<0&&this.store.hasLanguageSomeTranslations(l)&&(this.resolvedLanguage=l,this.languages.unshift(l))}}changeLanguage(l,g){this.isLanguageChangingTo=l;let p=t();this.emit("languageChanging",l);let f=E=>{this.language=E,this.languages=this.services.languageUtils.toResolveHierarchy(E),this.resolvedLanguage=void 0,this.setResolvedLanguage(E)},S=(E,I)=>{I?this.isLanguageChangingTo===l&&(f(I),this.translator.changeLanguage(I),this.isLanguageChangingTo=void 0,this.emit("languageChanged",I),this.logger.log("languageChanged",I)):this.isLanguageChangingTo=void 0,p.resolve(((...j)=>this.t(...j))),g&&g(E,((...j)=>this.t(...j)))},k=E=>{l||E||!this.services.languageDetector||(E=[]);let I=e(E)?E:E&&E[0],j=this.store.hasLanguageSomeTranslations(I)?I:this.services.languageUtils.getBestMatchFromCodes(e(E)?[E]:E);j&&(this.language||f(j),this.translator.language||this.translator.changeLanguage(j),this.services.languageDetector?.cacheUserLanguage?.(j)),this.loadResources(j,(H=>{S(H,j)}))};return l||!this.services.languageDetector||this.services.languageDetector.async?!l&&this.services.languageDetector&&this.services.languageDetector.async?this.services.languageDetector.detect.length===0?this.services.languageDetector.detect().then(k):this.services.languageDetector.detect(k):k(l):k(this.services.languageDetector.detect()),p}getFixedT(l,g,p){let f=(S,k,...E)=>{let I;I=typeof k!="object"?this.options.overloadTranslationOptionHandler([S,k].concat(E)):{...k},I.lng=I.lng||f.lng,I.lngs=I.lngs||f.lngs,I.ns=I.ns||f.ns,I.keyPrefix!==""&&(I.keyPrefix=I.keyPrefix||p||f.keyPrefix);let j=this.options.keySeparator||".",H;return I.keyPrefix&&Array.isArray(S)?H=S.map((M=>(typeof M=="function"&&(M=re(M,{...this.options,...k})),`${I.keyPrefix}${j}${M}`))):(typeof S=="function"&&(S=re(S,{...this.options,...k})),H=I.keyPrefix?`${I.keyPrefix}${j}${S}`:S),this.t(H,I)};return e(l)?f.lng=l:f.lngs=l,f.ns=g,f.keyPrefix=p,f}t(...l){return this.translator?.translate(...l)}exists(...l){return this.translator?.exists(...l)}setDefaultNamespace(l){this.options.defaultNS=l}hasLoadedNamespace(l,g={}){if(!this.isInitialized)return this.logger.warn("hasLoadedNamespace: i18next was not initialized",this.languages),!1;if(!this.languages||!this.languages.length)return this.logger.warn("hasLoadedNamespace: i18n.languages were undefined or empty",this.languages),!1;let p=g.lng||this.resolvedLanguage||this.languages[0],f=!!this.options&&this.options.fallbackLng,S=this.languages[this.languages.length-1];if(p.toLowerCase()==="cimode")return!0;let k=(E,I)=>{let j=this.services.backendConnector.state[`${E}|${I}`];return j===-1||j===0||j===2};if(g.precheck){let E=g.precheck(this,k);if(E!==void 0)return E}return!!this.hasResourceBundle(p,l)||!(this.services.backendConnector.backend&&(!this.options.resources||this.options.partialBundledLanguages))||!(!k(p,l)||f&&!k(S,l))}loadNamespaces(l,g){let p=t();return this.options.ns?(e(l)&&(l=[l]),l.forEach((f=>{this.options.ns.indexOf(f)<0&&this.options.ns.push(f)})),this.loadResources((f=>{p.resolve(),g&&g(f)})),p):(g&&g(),Promise.resolve())}loadLanguages(l,g){let p=t();e(l)&&(l=[l]);let f=this.options.preload||[],S=l.filter((k=>f.indexOf(k)<0&&this.services.languageUtils.isSupportedCode(k)));return S.length?(this.options.preload=f.concat(S),this.loadResources((k=>{p.resolve(),g&&g(k)})),p):(g&&g(),Promise.resolve())}dir(l){if(l||(l=this.resolvedLanguage||(this.languages?.length>0?this.languages[0]:this.language)),!l)return"rtl";try{let p=new Intl.Locale(l);if(p&&p.getTextInfo){let f=p.getTextInfo();if(f&&f.direction)return f.direction}}catch{}let g=this.services?.languageUtils||new W(we());return l.toLowerCase().indexOf("-latn")>1?"ltr":["ar","shu","sqr","ssh","xaa","yhd","yud","aao","abh","abv","acm","acq","acw","acx","acy","adf","ads","aeb","aec","afb","ajp","apc","apd","arb","arq","ars","ary","arz","auz","avl","ayh","ayl","ayn","ayp","bbz","pga","he","iw","ps","pbt","pbu","pst","prp","prd","ug","ur","ydd","yds","yih","ji","yi","hbo","men","xmn","fa","jpr","peo","pes","prs","dv","sam","ckb"].indexOf(g.getLanguagePartFromCode(l))>-1||l.toLowerCase().indexOf("-arab")>1?"rtl":"ltr"}static createInstance(l={},g){return new U(l,g)}cloneInstance(l={},g=_){let p=l.forkResourceStore;p&&delete l.forkResourceStore;let f={...this.options,...l,isClone:!0},S=new U(f);if(l.debug===void 0&&l.prefix===void 0||(S.logger=S.logger.clone(l)),["store","services","language"].forEach((k=>{S[k]=this[k]})),S.services={...this.services},S.services.utils={hasLoadedNamespace:S.hasLoadedNamespace.bind(S)},p){let k=Object.keys(this.store.data).reduce(((E,I)=>(E[I]={...this.store.data[I]},E[I]=Object.keys(E[I]).reduce(((j,H)=>(j[H]={...E[I][H]},j)),E[I]),E)),{});S.store=new R(k,f),S.services.resourceStore=S.store}return S.translator=new V(S.services,f),S.translator.on("*",((k,...E)=>{S.emit(k,...E)})),S.init(f,g),S.translator.options=f,S.translator.backendConnector.services.utils={hasLoadedNamespace:S.hasLoadedNamespace.bind(S)},S}toJSON(){return{options:this.options,store:this.store,language:this.language,languages:this.languages,resolvedLanguage:this.resolvedLanguage}}}let ie=U.createInstance();return ie.createInstance=U.createInstance,ie.keyFromSelector=re,ie}))});(()=>{let e=["light","dark","system"],t=document.documentElement,a=matchMedia("(prefers-color-scheme: dark)"),o="system";try{let r=localStorage.getItem("ht.appearance");e.includes(r)&&(o=r)}catch{}let i=()=>{t.dataset.appearance=o,t.dataset.theme=o==="system"?a.matches?"dark":"light":o};globalThis.htAppearance={get value(){return o},set(r){o=e.includes(r)?r:"system";try{localStorage.setItem("ht.appearance",o)}catch{}i()}},a.addEventListener("change",()=>{o==="system"&&i()}),i()})();var Kd=Object.defineProperty,Gd=Object.getOwnPropertyDescriptor,pn=e=>{throw TypeError(e)},h=(e,t,a,o)=>{for(var i=o>1?void 0:o?Gd(t,a):t,r=e.length-1,n;r>=0;r--)(n=e[r])&&(i=(o?n(t,a,i):n(i))||i);return o&&i&&Kd(t,a,i),i},hn=(e,t,a)=>t.has(e)||pn("Cannot "+a),mn=(e,t,a)=>(hn(e,t,"read from private field"),a?a.call(e):t.get(e)),fn=(e,t,a)=>t.has(e)?pn("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),gn=(e,t,a,o)=>(hn(e,t,"write to private field"),o?o.call(e,a):t.set(e,a),a);var Yr=new Set,io=new Map,aa,Xr="ltr",Jr="en",vn=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(vn){let e=new MutationObserver(bn);Xr=document.documentElement.dir||"ltr",Jr=document.documentElement.lang||navigator.language,e.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Pa(...e){e.map(t=>{let a=t.$code.toLowerCase();io.has(a)?io.set(a,Object.assign(Object.assign({},io.get(a)),t)):io.set(a,t),aa||(aa=t)}),bn()}function bn(){vn&&(Xr=document.documentElement.dir||"ltr",Jr=document.documentElement.lang||navigator.language),[...Yr.keys()].map(e=>{typeof e.requestUpdate=="function"&&e.requestUpdate()})}var Wo=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Yr.add(this.host)}hostDisconnected(){Yr.delete(this.host)}dir(){return`${this.host.dir||Xr}`.toLowerCase()}lang(){let t=`${this.host.lang||Jr}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return aa?aa.$code.toLowerCase():"en"}}getTranslationData(t){var a,o;let i;try{i=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let r=i.language.toLowerCase(),n=(o=(a=i.region)===null||a===void 0?void 0:a.toLowerCase())!==null&&o!==void 0?o:"",c=io.get(`${r}-${n}`),d=io.get(r);return{locale:i,language:r,region:n,primary:c,secondary:d}}exists(t,a){var o;let{primary:i,secondary:r}=this.getTranslationData((o=a.lang)!==null&&o!==void 0?o:this.lang());return a=Object.assign({includeFallback:!1},a),!!(i&&i[t]||r&&r[t]||a.includeFallback&&aa&&aa[t])}term(t,...a){let{primary:o,secondary:i}=this.getTranslationData(this.lang()),r;if(o&&o[t])r=o[t];else if(i&&i[t])r=i[t];else if(aa&&aa[t])r=aa[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof r=="function"?r(...a):r}date(t,a){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),a).format(t)}number(t,a){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),a).format(t)}relativeTime(t,a,o){return new Intl.RelativeTimeFormat(this.lang(),o).format(t,a)}};var Yd={$code:"cs",$name:"\u010Ce\u0161tina",$dir:"ltr",alignCenter:"Zarovnat na st\u0159ed",alignEnd:"Zarovnat na konec",alignJustify:"Zarovnat do bloku",alignment:"Zarovn\xE1n\xED",alignStart:"Zarovnat na za\u010D\xE1tek",allTagsRemoved:"V\u0161echny \u0161t\xEDtky odebr\xE1ny",alternativeText:"Alternativn\xED text",am:"dop.",apply:"Pou\u017E\xEDt",autosizeColumn:"P\u0159izp\u016Fsobit \u0161\xED\u0159ku obsahu",blockquote:"Citace",bold:"Tu\u010Dn\xE9",bulletList:"Odr\xE1\u017Ekov\xFD seznam",caption:"Popisek",captions:"Titulky",carousel:"Karusel",cell:"Bu\u0148ka",chooseDate:"Vyberte datum",chooseDecade:"Vyberte desetilet\xED",chooseMonth:"Vyberte m\u011Bs\xEDc",chooseTime:"Vyberte \u010Das",chooseYear:"Vyberte rok",clearEntry:"Smazat polo\u017Eku",clearFilter:"Zru\u0161it filtr",clearFormatting:"Vymazat form\xE1tov\xE1n\xED",clearSort:"Zru\u0161it \u0159azen\xED",close:"Zav\u0159\xEDt",closeCalendar:"Zav\u0159\xEDt kalend\xE1\u0159",closeTimeInput:"Zav\u0159\xEDt v\xFDb\u011Br \u010Dasu",code:"K\xF3d",codeBlock:"Blok k\xF3du",collapseRow:"Sbalit \u0159\xE1dek",colorBlue:"Modr\xE1",colorGray:"\u0160ed\xE1",colorGreen:"Zelen\xE1",colorOrange:"Oran\u017Eov\xE1",colorPink:"R\u016F\u017Eov\xE1",colorPurple:"Fialov\xE1",colorRed:"\u010Cerven\xE1",colorYellow:"\u017Dlut\xE1",column:"Sloupec",columnMenu:"Mo\u017Enosti sloupce",columnMovedToPosition:(e,t,a)=>`${e} p\u0159esunut na pozici ${t} z ${a}`,columns:"Sloupce",compactPageXOfY:(e,t)=>`${e} z ${t}`,completed:"Dokon\u010Deno",copied:"Zkop\xEDrov\xE1no",copy:"Kop\xEDrovat",createOption:e=>`Vytvo\u0159it "${e}"`,currentlyPlaying:"pr\xE1v\u011B se p\u0159ehr\xE1v\xE1",currentValue:"Sou\u010Dasn\xE1 hodnota",date:"Datum",datePickerKeyboardHelp:"Pomoc\xED \u0161ipek zm\u011B\u0148te hodnoty; stisknut\xEDm Alt+\u0160ipka dol\u016F otev\u0159ete kalend\xE1\u0159.",day:"Den",dayPeriod:"dop./odp.",decrement:"Sn\xED\u017Eit",deleteColumn:"Odstranit sloupec",deleteRow:"Odstranit \u0159\xE1dek",deleteTable:"Odstranit tabulku",deselectAllRows:"Zru\u0161it v\xFDb\u011Br v\u0161ech \u0159\xE1dk\u016F",disabled:"Zak\xE1z\xE1no",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Upravit vlo\u017Een\xFD obsah",editImage:"Upravit obr\xE1zek",editLink:"Upravit odkaz",embed:"Vlo\u017Een\xFD obsah",embedPlaceholder:"Vlo\u017Ete URL nebo k\xF3d pro vlo\u017Een\xED",embedRemoved:"Vlo\u017Een\xFD obsah odstran\u011Bn",embedUrl:"URL vlo\u017Een\xE9ho obsahu",empty:"Pr\xE1zdn\xE9",endDate:"Datum ukon\u010Den\xED",enterAtLeastNumCharacters:e=>e===1?"Zadejte alespo\u0148 1 znak":e>=2&&e<=4?`Zadejte alespo\u0148 ${e} znaky`:`Zadejte alespo\u0148 ${e} znak\u016F`,enterFullscreen:"P\u0159ej\xEDt na celou obrazovku",enterUpToNumCharacters:e=>e===1?"Zadejte nejv\xFD\u0161e 1 znak":e>=2&&e<=4?`Zadejte nejv\xFD\u0161e ${e} znaky`:`Zadejte nejv\xFD\u0161e ${e} znak\u016F`,error:"Chyba",exitFullscreen:"Ukon\u010Dit celou obrazovku",expandRow:"Rozbalit \u0159\xE1dek",filterByColumn:e=>`Filtrovat podle: ${e}`,filterFrom:"Od",filterMax:"Max",filterMin:"Min",filterTo:"Do",firstPage:"Prvn\xED str\xE1nka",formatMenu:"Dal\u0161\xED form\xE1tov\xE1n\xED",formatting:"Form\xE1tov\xE1n\xED",goToSlide:(e,t)=>`P\u0159ej\xEDt na slide ${e} z ${t}`,heading:"Nadpis",headingLevel:e=>`Nadpis ${e}`,hideColumn:"Skr\xFDt sloupec",hidePassword:"Skr\xFDt heslo",highlight:"Zv\xFDraznit",highlightColor:"Barva zv\xFDrazn\u011Bn\xED",horizontalRule:"Vodorovn\xE1 \u010D\xE1ra",hour:"Hodina",image:"Obr\xE1zek",imageRemoved:"Obr\xE1zek odstran\u011Bn",imageUrl:"URL obr\xE1zku",incompleteDate:"Zadejte platn\xE9 datum.",increment:"Zv\xFD\u0161it",indent:"Zv\u011Bt\u0161it odsazen\xED",insertColumnAfter:"Vlo\u017Eit sloupec za",insertColumnBefore:"Vlo\u017Eit sloupec p\u0159ed",insertEmbed:"P\u0159idat vlo\u017Een\xFD obsah",insertImage:"Vlo\u017Eit obr\xE1zek",insertLink:"Vlo\u017Eit odkaz",insertRowAbove:"Vlo\u017Eit \u0159\xE1dek nad",insertRowBelow:"Vlo\u017Eit \u0159\xE1dek pod",insertTable:"Vlo\u017Eit tabulku",insertTableOfSize:(e,t)=>`Vlo\u017Eit tabulku ${e} \xD7 ${t}`,italic:"Kurz\xEDva",jumpBackwardX:e=>e===1?"P\u0159ej\xEDt o 1 str\xE1nku zp\u011Bt":e>=2&&e<=4?`P\u0159ej\xEDt o ${e} str\xE1nky zp\u011Bt`:`P\u0159ej\xEDt o ${e} str\xE1nek zp\u011Bt`,jumpForwardX:e=>e===1?"P\u0159ej\xEDt o 1 str\xE1nku vp\u0159ed":e>=2&&e<=4?`P\u0159ej\xEDt o ${e} str\xE1nky vp\u0159ed`:`P\u0159ej\xEDt o ${e} str\xE1nek vp\u0159ed`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Posledn\xED str\xE1nka",lightbox:"Lightbox",link:"Odkaz",linkRemoved:"Odkaz odstran\u011Bn",linkUrl:"URL odkazu",lists:"Seznamy",loading:"Nahr\xE1v\xE1 se",locked:"Uzam\u010Deno",mediaLoadError:"M\xE9dia se nepoda\u0159ilo na\u010D\xEDst",mergeCells:"Slou\u010Dit bu\u0148ky",minute:"Minuta",month:"M\u011Bs\xEDc",moreOptions:"Dal\u0161\xED mo\u017Enosti",moveColumnAfter:"P\u0159esunout sloupec na dal\u0161\xED pozici",moveColumnBefore:"P\u0159esunout sloupec na p\u0159edchoz\xED pozici",moveRowDown:"P\u0159esunout \u0159\xE1dek dol\u016F",moveRowUp:"P\u0159esunout \u0159\xE1dek nahoru",mute:"Ztlumit",nextDecade:"Dal\u0161\xED desetilet\xED",nextMonth:"Dal\u0161\xED m\u011Bs\xEDc",nextPage:"Dal\u0161\xED str\xE1nka",nextSlide:"Dal\u0161\xED slide",nextVideo:"Dal\u0161\xED video",nextYear:"Dal\u0161\xED rok",noData:"\u017D\xE1dn\xE1 data",noOptions:"\u017D\xE1dn\xE9 mo\u017Enosti",noResults:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED v\xFDsledky",noSuggestions:"\u017D\xE1dn\xE9 n\xE1vrhy",notCompleted:"Nedokon\u010Deno",now:"Nyn\xED",numCharacters:e=>e===1?"1 znak":e>=2&&e<=4?`${e} znaky`:`${e} znak\u016F`,numCharactersRemaining:e=>e===1?"1 zb\xFDvaj\xEDc\xED znak":e>=2&&e<=4?`${e} zb\xFDvaj\xEDc\xED znaky`:`${e} zb\xFDvaj\xEDc\xEDch znak\u016F`,numOptionsAvailable:e=>e===0?"Nejsou k dispozici \u017E\xE1dn\xE9 mo\u017Enosti":e===1?"K dispozici je 1 mo\u017Enost":e>=2&&e<=4?`K dispozici jsou ${e} mo\u017Enosti`:`K dispozici je ${e} mo\u017Enost\xED`,numOptionsSelected:e=>e===0?"Nejsou vybr\xE1ny \u017E\xE1dn\xE9 mo\u017Enosti":e===1?"Je vybr\xE1na jedna mo\u017Enost":`Po\u010Det vybran\xFDch mo\u017Enost\xED: ${e}`,numRowsCopied:e=>e===1?"Byl zkop\xEDrov\xE1n 1 \u0159\xE1dek":e>=2&&e<=4?`Byly zkop\xEDrov\xE1ny ${e} \u0159\xE1dky`:`Bylo zkop\xEDrov\xE1no ${e} \u0159\xE1dk\u016F`,numRowsSelected:e=>e===1?"Je vybr\xE1n 1 \u0159\xE1dek":e>=2&&e<=4?`Jsou vybr\xE1ny ${e} \u0159\xE1dky`:`Je vybr\xE1no ${e} \u0159\xE1dk\u016F`,openInNewTab:"Otev\u0159\xEDt na nov\xE9 kart\u011B",openLink:"Otev\u0159\xEDt odkaz",optionPosition:(e,t,a)=>`${e}, ${t} z ${a}`,optionsLoadError:"Mo\u017Enosti se nepoda\u0159ilo na\u010D\xEDst",orderedList:"\u010C\xEDslovan\xFD seznam",outdent:"Zmen\u0161it odsazen\xED",pageXOfY:(e,t)=>`Str\xE1nka ${e} z ${t}`,pagination:"Str\xE1nkov\xE1n\xED",paragraph:"Odstavec",pasteAsPlainText:"Vlo\u017Eit jako prost\xFD text",pause:"Pozastavit",pauseAnimation:"Pozastavit animaci",pictureInPicture:"Obraz v obraze",pinLeft:"P\u0159ipnout vlevo",pinRight:"P\u0159ipnout vpravo",play:"P\u0159ehr\xE1t",playAnimation:"P\u0159ehr\xE1t animaci",playbackSpeed:"Rychlost p\u0159ehr\xE1v\xE1n\xED",playlist:"Playlist",pm:"odp.",previousDecade:"P\u0159edchoz\xED desetilet\xED",previousMonth:"P\u0159edchoz\xED m\u011Bs\xEDc",previousPage:"P\u0159edchoz\xED str\xE1nka",previousSlide:"P\u0159edchoz\xED slide",previousVideo:"P\u0159edchoz\xED video",previousYear:"P\u0159edchoz\xED rok",progress:"Pr\u016Fb\u011Bh",rangeTooLong:e=>e===1?"Vyberte rozsah nejv\xFD\u0161e 1 den":e>=2&&e<=4?`Vyberte rozsah nejv\xFD\u0161e ${e} dny`:`Vyberte rozsah nejv\xFD\u0161e ${e} dn\u016F`,rangeTooShort:e=>e===1?"Vyberte rozsah dlouh\xFD alespo\u0148 1 den":e>=2&&e<=4?`Vyberte rozsah dlouh\xFD alespo\u0148 ${e} dny`:`Vyberte rozsah dlouh\xFD alespo\u0148 ${e} dn\u016F`,readonly:"Jen pro \u010Dten\xED",redo:"Znovu",remove:"Odstranit",removeLink:"Odebrat odkaz",resetColumns:"Obnovit sloupce",resize:"Zm\u011Bnit velikost",resizeColumn:"Zm\u011Bnit \u0161\xED\u0159ku sloupce",row:"\u0158\xE1dek",rowsAndColumns:(e,t)=>`\u0158\xE1dky: ${e}, sloupce: ${t}`,rowsPerPage:"\u0158\xE1dk\u016F na str\xE1nku",scrollableRegion:"Posunovateln\xE1 oblast",scrollToEnd:"Scrollovat na konec",scrollToStart:"Scrollovat na za\u010D\xE1tek",search:"Hledat",second:"Sekunda",seek:"P\u0159ej\xEDt",seekProgress:(e,t)=>`${e} z ${t}`,selectAColorFromTheScreen:"Vybrat barvu z obrazovky",selectAllRows:"Vybrat v\u0161echny \u0159\xE1dky",selectCell:"Vybrat bu\u0148ku",selected:"Vybr\xE1no",selectedDateLabel:e=>`Vybr\xE1no: ${e}`,selectedRangeLabel:e=>`Vybran\xFD rozsah: ${e}`,selectGroup:"Vybrat skupinu",selectionCleared:"V\xFDb\u011Br zru\u0161en",selectRow:"Vybrat \u0159\xE1dek",selectTable:"Vybrat tabulku",showingNofMRows:(e,t)=>`Zobrazeno ${e} z ${t} \u0159\xE1dk\u016F`,showingXtoYofZ:(e,t,a)=>`${e}\u2013${t} z ${a}`,showPassword:"Zobrazit heslo",slideNum:e=>`Slide ${e}`,sortAscending:"Se\u0159adit vzestupn\u011B",sortColumn:"Se\u0159adit sloupec",sortDescending:"Se\u0159adit sestupn\u011B",splitCell:"Rozd\u011Blit bu\u0148ku",startDate:"Datum zah\xE1jen\xED",steps:"Kroky",stepXOfY:(e,t)=>`Krok ${e} z ${t}`,strikethrough:"P\u0159e\u0161krtnut\xE9",subscript:"Doln\xED index",suggestions:"N\xE1vrhy",suggestionsAvailable:e=>e===1?"K dispozici je 1 n\xE1vrh":e>=2&&e<=4?`K dispozici jsou ${e} n\xE1vrhy`:`K dispozici je ${e} n\xE1vrh\u016F`,suggestionsLoadError:"N\xE1vrhy se nepoda\u0159ilo na\u010D\xEDst",superscript:"Horn\xED index",tableInserted:"Tabulka vlo\u017Eena",tableOptions:"Mo\u017Enosti tabulky",tableSize:"Velikost tabulky",tagAdded:e=>`${e} p\u0159id\xE1no`,tagAlreadyAdded:e=>`\u0160t\xEDtek ${e} ji\u017E existuje`,tagInputKeyboardHelp:"Stisknut\xEDm Backspace nebo Delete tento \u0161t\xEDtek odeberete.",tagRemoved:e=>`${e} odebr\xE1no`,textColor:"Barva textu",textStyle:"Styl textu",time:"\u010Cas",timeInputKeyboardHelp:"Pomoc\xED \u0161ipek zm\u011B\u0148te hodnoty; stisknut\xEDm Alt+\u0160ipka dol\u016F otev\u0159ete v\xFDb\u011Br \u010Dasu.",title:"N\xE1zev",today:"Dnes",toggleColorFormat:"P\u0159epnout form\xE1t barvy",toggleHeaderColumn:"Sloupec z\xE1hlav\xED",toggleHeaderRow:"\u0158\xE1dek z\xE1hlav\xED",tooFewTags:e=>e===1?"P\u0159idejte alespo\u0148 1 \u0161t\xEDtek":e>=2&&e<=4?`P\u0159idejte alespo\u0148 ${e} \u0161t\xEDtky`:`P\u0159idejte alespo\u0148 ${e} \u0161t\xEDtk\u016F`,tooManyTags:e=>e===1?"P\u0159idejte nejv\xFD\u0161e 1 \u0161t\xEDtek":e>=2&&e<=4?`P\u0159idejte nejv\xFD\u0161e ${e} \u0161t\xEDtky`:`P\u0159idejte nejv\xFD\u0161e ${e} \u0161t\xEDtk\u016F`,underline:"Podtr\u017Een\xE9",undo:"Zp\u011Bt",unmute:"Zapnout zvuk",unpin:"Odepnout",unpinColumn:"Odepnout sloupec",url:"URL",videoPlayer:"P\u0159ehr\xE1va\u010D videa",volume:"Hlasitost",wrapTextEnd:"Obr\xE1zek na konci, text obt\xE9k\xE1",wrapTextStart:"Obr\xE1zek na za\u010D\xE1tku, text obt\xE9k\xE1",year:"Rok",zoomIn:"P\u0159ibl\xED\u017Eit",zoomOut:"Odd\xE1lit"};Pa(Yd);var ga=()=>({checkValidity(e){let t=e.input,a={message:"",isValid:!0,invalidKeys:[]};if(!t)return a;let o=!0;if("checkValidity"in t&&(o=t.checkValidity()),o)return a;if(a.isValid=!1,"validationMessage"in t&&(a.message=t.validationMessage),!("validity"in t))return a.invalidKeys.push("customError"),a;for(let i in t.validity){if(i==="valid")continue;let r=i;t.validity[r]&&a.invalidKeys.push(r)}return a}});var Zo=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};var Ko=globalThis,Go=Ko.ShadowRoot&&(Ko.ShadyCSS===void 0||Ko.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Qr=Symbol(),yn=new WeakMap,bo=class{constructor(t,a,o){if(this._$cssResult$=!0,o!==Qr)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=a}get styleSheet(){let t=this.o,a=this.t;if(Go&&t===void 0){let o=a!==void 0&&a.length===1;o&&(t=yn.get(a)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),o&&yn.set(a,t))}return t}toString(){return this.cssText}},wn=e=>new bo(typeof e=="string"?e:e+"",void 0,Qr),me=(e,...t)=>{let a=e.length===1?e[0]:t.reduce((o,i,r)=>o+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+e[r+1],e[0]);return new bo(a,e,Qr)},xn=(e,t)=>{if(Go)e.adoptedStyleSheets=t.map(a=>a instanceof CSSStyleSheet?a:a.styleSheet);else for(let a of t){let o=document.createElement("style"),i=Ko.litNonce;i!==void 0&&o.setAttribute("nonce",i),o.textContent=a.cssText,e.appendChild(o)}},ei=Go?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let a="";for(let o of t.cssRules)a+=o.cssText;return wn(a)})(e):e;var{is:Xd,defineProperty:Jd,getOwnPropertyDescriptor:Qd,getOwnPropertyNames:eu,getOwnPropertySymbols:tu,getPrototypeOf:au}=Object,Yo=globalThis,kn=Yo.trustedTypes,ou=kn?kn.emptyScript:"",ru=Yo.reactiveElementPolyfillSupport,yo=(e,t)=>e,wo={toAttribute(e,t){switch(t){case Boolean:e=e?ou:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let a=e;switch(t){case Boolean:a=e!==null;break;case Number:a=e===null?null:Number(e);break;case Object:case Array:try{a=JSON.parse(e)}catch{a=null}}return a}},Xo=(e,t)=>!Xd(e,t),Cn={attribute:!0,type:String,converter:wo,reflect:!1,useDefault:!1,hasChanged:Xo};Symbol.metadata??=Symbol("metadata"),Yo.litPropertyMetadata??=new WeakMap;var oa=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,a=Cn){if(a.state&&(a.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((a=Object.create(a)).wrapped=!0),this.elementProperties.set(t,a),!a.noAccessor){let o=Symbol(),i=this.getPropertyDescriptor(t,o,a);i!==void 0&&Jd(this.prototype,t,i)}}static getPropertyDescriptor(t,a,o){let{get:i,set:r}=Qd(this.prototype,t)??{get(){return this[a]},set(n){this[a]=n}};return{get:i,set(n){let c=i?.call(this);r?.call(this,n),this.requestUpdate(t,c,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Cn}static _$Ei(){if(this.hasOwnProperty(yo("elementProperties")))return;let t=au(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(yo("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(yo("properties"))){let a=this.properties,o=[...eu(a),...tu(a)];for(let i of o)this.createProperty(i,a[i])}let t=this[Symbol.metadata];if(t!==null){let a=litPropertyMetadata.get(t);if(a!==void 0)for(let[o,i]of a)this.elementProperties.set(o,i)}this._$Eh=new Map;for(let[a,o]of this.elementProperties){let i=this._$Eu(a,o);i!==void 0&&this._$Eh.set(i,a)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let a=[];if(Array.isArray(t)){let o=new Set(t.flat(1/0).reverse());for(let i of o)a.unshift(ei(i))}else t!==void 0&&a.push(ei(t));return a}static _$Eu(t,a){let o=a.attribute;return o===!1?void 0:typeof o=="string"?o:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,a=this.constructor.elementProperties;for(let o of a.keys())this.hasOwnProperty(o)&&(t.set(o,this[o]),delete this[o]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return xn(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,a,o){this._$AK(t,o)}_$ET(t,a){let o=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,o);if(i!==void 0&&o.reflect===!0){let r=(o.converter?.toAttribute!==void 0?o.converter:wo).toAttribute(a,o.type);this._$Em=t,r==null?this.removeAttribute(i):this.setAttribute(i,r),this._$Em=null}}_$AK(t,a){let o=this.constructor,i=o._$Eh.get(t);if(i!==void 0&&this._$Em!==i){let r=o.getPropertyOptions(i),n=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:wo;this._$Em=i;let c=n.fromAttribute(a,r.type);this[i]=c??this._$Ej?.get(i)??c,this._$Em=null}}requestUpdate(t,a,o,i=!1,r){if(t!==void 0){let n=this.constructor;if(i===!1&&(r=this[t]),o??=n.getPropertyOptions(t),!((o.hasChanged??Xo)(r,a)||o.useDefault&&o.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,o))))return;this.C(t,a,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,a,{useDefault:o,reflect:i,wrapped:r},n){o&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??a??this[t]),r!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||o||(a=void 0),this._$AL.set(t,a)),i===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(a){Promise.reject(a)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,r]of this._$Ep)this[i]=r;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[i,r]of o){let{wrapped:n}=r,c=this[i];n!==!0||this._$AL.has(i)||c===void 0||this.C(i,void 0,r,c)}}let t=!1,a=this._$AL;try{t=this.shouldUpdate(a),t?(this.willUpdate(a),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(a)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(a)}willUpdate(t){}_$AE(t){this._$EO?.forEach(a=>a.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(a=>this._$ET(a,this[a])),this._$EM()}updated(t){}firstUpdated(t){}};oa.elementStyles=[],oa.shadowRootOptions={mode:"open"},oa[yo("elementProperties")]=new Map,oa[yo("finalized")]=new Map,ru?.({ReactiveElement:oa}),(Yo.reactiveElementVersions??=[]).push("2.1.2");var ai=globalThis,zn=e=>e,Jo=ai.trustedTypes,Sn=Jo?Jo.createPolicy("lit-html",{createHTML:e=>e}):void 0,oi="$lit$",ra=`lit$${Math.random().toFixed(9).slice(2)}$`,ri="?"+ra,iu=`<${ri}>`,Ia=document,ko=()=>Ia.createComment(""),Co=e=>e===null||typeof e!="object"&&typeof e!="function",ii=Array.isArray,Mn=e=>ii(e)||typeof e?.[Symbol.iterator]=="function",ti=`[ 	
\f\r]`,xo=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,$n=/-->/g,Ln=/>/g,Ra=RegExp(`>|${ti}(?:([^\\s"'>=/]+)(${ti}*=${ti}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),An=/'/g,En=/"/g,Dn=/^(?:script|style|textarea|title)$/i,ni=e=>(t,...a)=>({_$litType$:e,strings:t,values:a}),de=ni(1),Pn=ni(2),Rn=ni(3),ht=Symbol.for("lit-noChange"),Ye=Symbol.for("lit-nothing"),Tn=new WeakMap,Fa=Ia.createTreeWalker(Ia,129);function Fn(e,t){if(!ii(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Sn!==void 0?Sn.createHTML(t):t}var In=(e,t)=>{let a=e.length-1,o=[],i,r=t===2?"<svg>":t===3?"<math>":"",n=xo;for(let c=0;c<a;c++){let d=e[c],m,s,b=-1,v=0;for(;v<d.length&&(n.lastIndex=v,s=n.exec(d),s!==null);)v=n.lastIndex,n===xo?s[1]==="!--"?n=$n:s[1]!==void 0?n=Ln:s[2]!==void 0?(Dn.test(s[2])&&(i=RegExp("</"+s[2],"g")),n=Ra):s[3]!==void 0&&(n=Ra):n===Ra?s[0]===">"?(n=i??xo,b=-1):s[1]===void 0?b=-2:(b=n.lastIndex-s[2].length,m=s[1],n=s[3]===void 0?Ra:s[3]==='"'?En:An):n===En||n===An?n=Ra:n===$n||n===Ln?n=xo:(n=Ra,i=void 0);let w=n===Ra&&e[c+1].startsWith("/>")?" ":"";r+=n===xo?d+iu:b>=0?(o.push(m),d.slice(0,b)+oi+d.slice(b)+ra+w):d+ra+(b===-2?c:w)}return[Fn(e,r+(e[a]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},zo=class e{constructor({strings:t,_$litType$:a},o){let i;this.parts=[];let r=0,n=0,c=t.length-1,d=this.parts,[m,s]=In(t,a);if(this.el=e.createElement(m,o),Fa.currentNode=this.el.content,a===2||a===3){let b=this.el.content.firstChild;b.replaceWith(...b.childNodes)}for(;(i=Fa.nextNode())!==null&&d.length<c;){if(i.nodeType===1){if(i.hasAttributes())for(let b of i.getAttributeNames())if(b.endsWith(oi)){let v=s[n++],w=i.getAttribute(b).split(ra),C=/([.?@])?(.*)/.exec(v);d.push({type:1,index:r,name:C[2],strings:w,ctor:C[1]==="."?er:C[1]==="?"?tr:C[1]==="@"?ar:Oa}),i.removeAttribute(b)}else b.startsWith(ra)&&(d.push({type:6,index:r}),i.removeAttribute(b));if(Dn.test(i.tagName)){let b=i.textContent.split(ra),v=b.length-1;if(v>0){i.textContent=Jo?Jo.emptyScript:"";for(let w=0;w<v;w++)i.append(b[w],ko()),Fa.nextNode(),d.push({type:2,index:++r});i.append(b[v],ko())}}}else if(i.nodeType===8)if(i.data===ri)d.push({type:2,index:r});else{let b=-1;for(;(b=i.data.indexOf(ra,b+1))!==-1;)d.push({type:7,index:r}),b+=ra.length-1}r++}}static createElement(t,a){let o=Ia.createElement("template");return o.innerHTML=t,o}};function _a(e,t,a=e,o){if(t===ht)return t;let i=o!==void 0?a._$Co?.[o]:a._$Cl,r=Co(t)?void 0:t._$litDirective$;return i?.constructor!==r&&(i?._$AO?.(!1),r===void 0?i=void 0:(i=new r(e),i._$AT(e,a,o)),o!==void 0?(a._$Co??=[])[o]=i:a._$Cl=i),i!==void 0&&(t=_a(e,i._$AS(e,t.values),i,o)),t}var Qo=class{constructor(t,a){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=a}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:a},parts:o}=this._$AD,i=(t?.creationScope??Ia).importNode(a,!0);Fa.currentNode=i;let r=Fa.nextNode(),n=0,c=0,d=o[0];for(;d!==void 0;){if(n===d.index){let m;d.type===2?m=new no(r,r.nextSibling,this,t):d.type===1?m=new d.ctor(r,d.name,d.strings,this,t):d.type===6&&(m=new or(r,this,t)),this._$AV.push(m),d=o[++c]}n!==d?.index&&(r=Fa.nextNode(),n++)}return Fa.currentNode=Ia,i}p(t){let a=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(t,o,a),a+=o.strings.length-2):o._$AI(t[a])),a++}},no=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,a,o,i){this.type=2,this._$AH=Ye,this._$AN=void 0,this._$AA=t,this._$AB=a,this._$AM=o,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,a=this._$AM;return a!==void 0&&t?.nodeType===11&&(t=a.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,a=this){t=_a(this,t,a),Co(t)?t===Ye||t==null||t===""?(this._$AH!==Ye&&this._$AR(),this._$AH=Ye):t!==this._$AH&&t!==ht&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Mn(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Ye&&Co(this._$AH)?this._$AA.nextSibling.data=t:this.T(Ia.createTextNode(t)),this._$AH=t}$(t){let{values:a,_$litType$:o}=t,i=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=zo.createElement(Fn(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===i)this._$AH.p(a);else{let r=new Qo(i,this),n=r.u(this.options);r.p(a),this.T(n),this._$AH=r}}_$AC(t){let a=Tn.get(t.strings);return a===void 0&&Tn.set(t.strings,a=new zo(t)),a}k(t){ii(this._$AH)||(this._$AH=[],this._$AR());let a=this._$AH,o,i=0;for(let r of t)i===a.length?a.push(o=new e(this.O(ko()),this.O(ko()),this,this.options)):o=a[i],o._$AI(r),i++;i<a.length&&(this._$AR(o&&o._$AB.nextSibling,i),a.length=i)}_$AR(t=this._$AA.nextSibling,a){for(this._$AP?.(!1,!0,a);t!==this._$AB;){let o=zn(t).nextSibling;zn(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Oa=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,a,o,i,r){this.type=1,this._$AH=Ye,this._$AN=void 0,this.element=t,this.name=a,this._$AM=i,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=Ye}_$AI(t,a=this,o,i){let r=this.strings,n=!1;if(r===void 0)t=_a(this,t,a,0),n=!Co(t)||t!==this._$AH&&t!==ht,n&&(this._$AH=t);else{let c=t,d,m;for(t=r[0],d=0;d<r.length-1;d++)m=_a(this,c[o+d],a,d),m===ht&&(m=this._$AH[d]),n||=!Co(m)||m!==this._$AH[d],m===Ye?t=Ye:t!==Ye&&(t+=(m??"")+r[d+1]),this._$AH[d]=m}n&&!i&&this.j(t)}j(t){t===Ye?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},er=class extends Oa{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===Ye?void 0:t}},tr=class extends Oa{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==Ye)}},ar=class extends Oa{constructor(t,a,o,i,r){super(t,a,o,i,r),this.type=5}_$AI(t,a=this){if((t=_a(this,t,a,0)??Ye)===ht)return;let o=this._$AH,i=t===Ye&&o!==Ye||t.capture!==o.capture||t.once!==o.once||t.passive!==o.passive,r=t!==Ye&&(o===Ye||i);i&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},or=class{constructor(t,a,o){this.element=t,this.type=6,this._$AN=void 0,this._$AM=a,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(t){_a(this,t)}},_n={M:oi,P:ra,A:ri,C:1,L:In,R:Qo,D:Mn,V:_a,I:no,H:Oa,N:tr,U:ar,B:er,F:or},nu=ai.litHtmlPolyfillSupport;nu?.(zo,no),(ai.litHtmlVersions??=[]).push("3.3.3");var On=(e,t,a)=>{let o=a?.renderBefore??t,i=o._$litPart$;if(i===void 0){let r=a?.renderBefore??null;o._$litPart$=i=new no(t.insertBefore(ko(),r),r,void 0,a??{})}return i._$AI(e),i};var si=globalThis,va=class extends oa{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let a=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=On(a,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ht}};va._$litElement$=!0,va.finalized=!0,si.litElementHydrateSupport?.({LitElement:va});var su=si.litElementPolyfillSupport;su?.({LitElement:va});(si.litElementVersions??=[]).push("4.2.2");var ye=e=>(t,a)=>{a!==void 0?a.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)};var lu={attribute:!0,type:String,converter:wo,reflect:!1,hasChanged:Xo},cu=(e=lu,t,a)=>{let{kind:o,metadata:i}=a,r=globalThis.litPropertyMetadata.get(i);if(r===void 0&&globalThis.litPropertyMetadata.set(i,r=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(a.name,e),o==="accessor"){let{name:n}=a;return{set(c){let d=t.get.call(this);t.set.call(this,c),this.requestUpdate(n,d,e,!0,c)},init(c){return c!==void 0&&this.C(n,void 0,e,c),c}}}if(o==="setter"){let{name:n}=a;return function(c){let d=this[n];t.call(this,c),this.requestUpdate(n,d,e,!0,c)}}throw Error("Unsupported decorator location: "+o)};function z(e){return(t,a)=>typeof a=="object"?cu(e,t,a):((o,i,r)=>{let n=i.hasOwnProperty(r);return i.constructor.createProperty(r,o),n?Object.getOwnPropertyDescriptor(i,r):void 0})(e,t,a)}function _e(e){return z({...e,state:!0,attribute:!1})}var ja=(e,t,a)=>(a.configurable=!0,a.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,a),a);function xe(e,t){return(a,o,i)=>{let r=n=>n.renderRoot?.querySelector(e)??null;if(t){let{get:n,set:c}=typeof o=="object"?a:i??(()=>{let d=Symbol();return{get(){return this[d]},set(m){this[d]=m}}})();return ja(a,o,{get(){let d=n.call(this);return d===void 0&&(d=r(this),(d!==null||this.hasUpdated)&&c.call(this,d)),d}})}return ja(a,o,{get(){return r(this)}})}}var du=me`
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
`,uu=/;\s+$/;function pu(e){return e.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function jn(e){let{property:t,value:a,element:o}=e;if(a){let i=o.getAttribute("style")||"";i&&(i.match(uu)||(i+=";"),i+=" ");let r=`${t}: ${a}`;return i.includes(r)?void 0:`${i}${r};`}return null}var rr,Ce=class extends va{constructor(){super(),fn(this,rr,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,a)=>{if(this.internals?.states)try{a?this.internals.states.add(t):this.internals.states.delete(t)}catch(o){if(String(o).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw o}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let e=this.constructor;for(let[t,a]of e.elementProperties)a.default==="inherit"&&a.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${a.initial}`,!0)}static get styles(){let e=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[du,...e]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(e,t,a){mn(this,rr)||(this.constructor.elementProperties.forEach((o,i)=>{o.reflect&&this[i]!=null&&this.initialReflectedProperties.set(i,this[i])}),gn(this,rr,!0)),super.attributeChangedCallback(e,t,a)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,a)=>{e.has(a)&&this[a]==null&&(this[a]=t)})}firstUpdated(e){super.firstUpdated(e),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(e){try{super.update(e)}catch(t){if(this.didSSR&&!this.hasUpdated){let a=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});a.error=t,this.dispatchEvent(a)}throw t}}setStyle(e,t){if(!this.style){let a=jn({property:pu(e),value:t,element:this});a&&this.setAttribute("style",a);return}this.style[e]=t}setStyleProperty(e,t){if(!this.style){let a=jn({property:e,value:t,element:this});a&&this.setAttribute("style",a);return}this.style.setProperty(e,t)}relayNativeEvent(e,t){e.stopImmediatePropagation(),this.dispatchEvent(new e.constructor(e.type,{...e,...t}))}};rr=new WeakMap;h([z()],Ce.prototype,"dir",2);h([z()],Ce.prototype,"lang",2);h([z({type:Boolean,reflect:!0,attribute:"did-ssr"})],Ce.prototype,"didSSR",2);var hu=()=>({observedAttributes:["custom-error"],checkValidity(e){let t={message:"",isValid:!0,invalidKeys:[]};return e.customError&&(t.message=e.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),Be=class extends Ce{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=e=>{e.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Zo))},this.handleInteraction=e=>{let t=this.emittedEvents;t.includes(e.type)||t.push(e.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[hu()]}static get observedAttributes(){let e=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let a of t.observedAttributes)e.add(a);return[...e]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(e=>{this.addEventListener?.(e,this.handleInteraction)})}firstUpdated(...e){super.firstUpdated(...e),this.updateValidity()}willUpdate(e){if(!!1&&e.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),e.has("value")||e.has("disabled")||e.has("defaultValue")){let t=this.value;this.updateFormValue(t)}e.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(e),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(e){if(Array.isArray(e)){if(this.name){let t=new FormData;for(let a of e)t.append(this.name,a);this.setValue(t,t)}}else this.setValue(e,e)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(e){e?this.setAttribute("form",e):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...e){let t=e[0],a=e[1],o=e[2];o||(o=this.validationTarget),this.internals.setValidity(t,a,o||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let e=!!this.required,t=this.internals.validity.valid,a=this.hasInteracted;this.customStates.set("required",e),this.customStates.set("optional",!e),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&a),this.customStates.set("user-valid",t&&a)}setCustomValidity(e){if(!e){this.customError=null,this.setValidity({});return}this.customError=e,this.setValidity({customError:!0},e,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(e){this.disabled=e,this.updateValidity()}formStateRestoreCallback(e,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=e,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...e){let[t,a]=e;this.internals.setFormValue(t,a)}get allValidators(){let e=this.constructor.validators||[],t=this.validators||[];return[...e,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let e=this.allValidators;if(!e?.length)return;let t={customError:!!this.customError},a=this.validationTarget||this.input||void 0,o="";for(let i of e){let{isValid:r,message:n,invalidKeys:c}=i.checkValidity(this);r||(o||(o=n),c?.length>=0&&c.forEach(d=>t[d]=!0))}o||(o=this.validationMessage),this.setValidity(t,o,a)}};Be.formAssociated=!0;h([z({reflect:!0})],Be.prototype,"name",2);h([z({type:Boolean})],Be.prototype,"disabled",2);h([z({state:!0,attribute:!1})],Be.prototype,"valueHasChanged",2);h([z({state:!0,attribute:!1})],Be.prototype,"hasInteracted",2);h([z({attribute:"custom-error",reflect:!0})],Be.prototype,"customError",2);h([z({attribute:!1,state:!0,type:Object})],Be.prototype,"validity",1);var Nn={small:"s",medium:"m",large:"l"},Bn=new Set;function nt(e,t){t in Nn&&!Bn.has(`${e}:${t}`)&&(Bn.add(`${e}:${t}`),console.warn(`[${e}] size="${t}" is deprecated. Use size="${Nn[t]}" instead. The long-form value will be removed in the next major version.`))}var st=class{constructor(e,...t){this.slotNames=[],this.handleSlotChange=a=>{let o=a.target;(this.slotNames.includes("[default]")&&!o.name||o.name&&this.slotNames.includes(o.name))&&this.host.requestUpdate()},(this.host=e).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(e=>{if(e.nodeType===Node.TEXT_NODE&&e.textContent.trim()!=="")return!0;if(e.nodeType===Node.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(e){return this.host.querySelector?.(`:scope > [slot="${e}"]`)!==null}test(e,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:e==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){let e=this.host.shadowRoot;e&&"addEventListener"in e&&e.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let e=this.host.shadowRoot;e&&"removeEventListener"in e&&e.removeEventListener("slotchange",this.handleSlotChange)}};var Qe=me`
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
`;var qn=me`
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
`;var ba=me`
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
`;function ve(e,t){let a={waitUntilFirstUpdate:!1,...t};return(o,i)=>{let{update:r}=o,n=Array.isArray(e)?e:[e];o.update=function(c){n.forEach(d=>{let m=d;if(c.has(m)){let s=c.get(m),b=this[m];s!==b&&(!a.waitUntilFirstUpdate||this.hasUpdated)&&this[i](s,b)}}),r.call(this,c)}}}var Un={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(e,t,a)=>`${e} moved to position ${t} of ${a}`,columns:"Columns",compactPageXOfY:(e,t)=>`${e} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:e=>`Create "${e}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:e=>`Enter at least ${e} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:e=>`Enter up to ${e} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:e=>`Filter by ${e}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,heading:"Heading",headingLevel:e=>`Heading ${e}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(e,t)=>`Insert ${e} by ${t} table`,italic:"Italic",jumpBackwardX:e=>`Jump back ${e} pages`,jumpForwardX:e=>`Jump forward ${e} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:e=>e===1?"1 character":`${e} characters`,numCharactersRemaining:e=>e===1?"1 character remaining":`${e} characters remaining`,numOptionsAvailable:e=>e===0?"No options available":e===1?"1 option available":`${e} options available`,numOptionsSelected:e=>e===0?"No options selected":e===1?"1 option selected":`${e} options selected`,numRowsCopied:e=>e===1?"1 row copied":`${e} rows copied`,numRowsSelected:e=>e===1?"1 row selected":`${e} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(e,t,a)=>`${e}, ${t} of ${a}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(e,t)=>`Page ${e} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:e=>e===1?"Select a range no longer than 1 day":`Select a range no longer than ${e} days`,rangeTooShort:e=>e===1?"Select a range at least 1 day long":`Select a range at least ${e} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(e,t)=>`${e} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(e,t)=>`${e} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:e=>`Selected: ${e}`,selectedRangeLabel:e=>`Selected range: ${e}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(e,t)=>`Showing ${e} of ${t} rows`,showingXtoYofZ:(e,t,a)=>`${e}\u2013${t} of ${a}`,showPassword:"Show password",slideNum:e=>`Slide ${e}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(e,t)=>`Step ${e} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:e=>e===1?"1 suggestion available":`${e} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:e=>`${e} added`,tagAlreadyAdded:e=>`${e} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:e=>`${e} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:e=>e===1?"Add at least 1 tag":`Add at least ${e} tags`,tooManyTags:e=>e===1?"Add no more than 1 tag":`Add no more than ${e} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Pa(Un);var Hn=Un;var He=class extends Wo{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Pa(Hn);var _t={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},so=e=>(...t)=>({_$litDirective$:e,values:t}),ya=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,a,o){this._$Ct=t,this._$AM=a,this._$Ci=o}_$AS(t,a){return this.update(t,a)}update(t,a){return this.render(...a)}};var $e=so(class extends ya{constructor(e){if(super(e),e.type!==_t.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(let o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}let a=e.element.classList;for(let o of this.st)o in t||(a.remove(o),this.st.delete(o));for(let o in t){let i=!!t[o];i===this.st.has(o)||this.nt?.has(o)||(i?(a.add(o),this.st.add(o)):(a.remove(o),this.st.delete(o)))}return ht}});var ke=e=>e??Ye;var Wn=Symbol.for(""),mu=e=>{if(e?.r===Wn)return e?._$litStatic$};var li=(e,...t)=>({_$litStatic$:t.reduce((a,o,i)=>a+(r=>{if(r._$litStatic$!==void 0)return r._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(o)+e[i+1],e[0]),r:Wn}),Vn=new Map,ci=e=>(t,...a)=>{let o=a.length,i,r,n=[],c=[],d,m=0,s=!1;for(;m<o;){for(d=t[m];m<o&&(r=a[m],(i=mu(r))!==void 0);)d+=i+t[++m],s=!0;m!==o&&c.push(r),n.push(d),m++}if(m===o&&n.push(t[o]),s){let b=n.join("$$lit$$");(t=Vn.get(b))===void 0&&(n.raw=n,Vn.set(b,t=n)),a=c}return e(t,...a)},ir=ci(de),hf=ci(Pn),mf=ci(Rn);var Fe=class extends Be{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new st(this,"[default]","start","end"),this.localize=new He(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,ga()]}handleSizeChange(){nt(this.localName,this.size)}constructLightDOMButton(){let e=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&e.setAttribute(t.name,t.value);return e.type=this.type,e.style.position="absolute !important",e.style.width="0 !important",e.style.height="0 !important",e.style.clipPath="inset(50%) !important",e.style.overflow="hidden !important",e.style.whiteSpace="nowrap !important",this.name&&(e.name=this.name),e.value=this.value||"",e}handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let a=!1,o=()=>{if(a||(a=!0,window.removeEventListener("click",i),e.defaultPrevented))return;let r=this.constructLightDOMButton();this.parentElement?.append(r),r.click(),r.remove()},i=r=>{r===e&&o()};window.addEventListener("click",i),setTimeout(o)}handleInvalid(){this.dispatchEvent(new Zo)}handleLabelSlotChange(){let e=this.labelSlot.assignedNodes({flatten:!0}),t=!1,a=!1,o=!1,i=!1;[...e].forEach(r=>{if(r.nodeType===Node.ELEMENT_NODE){let n=r;n.localName==="wa-icon"?(a=!0,t||(t=n.label!==void 0)):i=!0}else r.nodeType===Node.TEXT_NODE&&(r.textContent?.trim()||"").length>0&&(o=!0)}),this.isIconButton=a&&!o&&!i,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...e){}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=this.isLink(),t=e?li`a`:li`button`;return ir`
      <${t}
        part="base button"
        class=${$e({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${ke(e?void 0:this.disabled)}
        type=${ke(e?void 0:this.type)}
        title=${this.title}
        name=${ke(e?void 0:this.name)}
        value=${ke(e?void 0:this.value)}
        href=${ke(e?this.href:void 0)}
        target=${ke(e?this.target:void 0)}
        download=${ke(e?this.download:void 0)}
        rel=${ke(e&&this.rel?this.rel:void 0)}
        role=${ke(e?void 0:"button")}
        aria-disabled=${ke(e&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?ir`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?ir`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};Fe.shadowRootOptions={...Be.shadowRootOptions,delegatesFocus:!0};Fe.css=[qn,ba,Qe];h([xe(".button")],Fe.prototype,"button",2);h([xe("slot:not([name])")],Fe.prototype,"labelSlot",2);h([_e()],Fe.prototype,"invalid",2);h([_e()],Fe.prototype,"isIconButton",2);h([z()],Fe.prototype,"title",2);h([z({reflect:!0})],Fe.prototype,"variant",2);h([z({reflect:!0})],Fe.prototype,"appearance",2);h([z({reflect:!0})],Fe.prototype,"size",2);h([ve("size")],Fe.prototype,"handleSizeChange",1);h([z({attribute:"with-caret",type:Boolean,reflect:!0})],Fe.prototype,"withCaret",2);h([z({attribute:"with-start",type:Boolean})],Fe.prototype,"withStart",2);h([z({attribute:"with-end",type:Boolean})],Fe.prototype,"withEnd",2);h([z({type:Boolean})],Fe.prototype,"disabled",2);h([z({type:Boolean,reflect:!0})],Fe.prototype,"loading",2);h([z({type:Boolean,reflect:!0})],Fe.prototype,"pill",2);h([z()],Fe.prototype,"type",2);h([z({reflect:!0})],Fe.prototype,"name",2);h([z({reflect:!0})],Fe.prototype,"value",2);h([z({reflect:!0})],Fe.prototype,"href",2);h([z()],Fe.prototype,"target",2);h([z()],Fe.prototype,"rel",2);h([z()],Fe.prototype,"download",2);h([z({attribute:"formaction"})],Fe.prototype,"formAction",2);h([z({attribute:"formenctype"})],Fe.prototype,"formEnctype",2);h([z({attribute:"formmethod"})],Fe.prototype,"formMethod",2);h([z({attribute:"formnovalidate",type:Boolean})],Fe.prototype,"formNoValidate",2);h([z({attribute:"formtarget"})],Fe.prototype,"formTarget",2);h([ve("disabled",{waitUntilFirstUpdate:!0})],Fe.prototype,"handleDisabledChange",1);h([ve("href")],Fe.prototype,"handleHrefChange",1);h([ve("loading",{waitUntilFirstUpdate:!0})],Fe.prototype,"handleLoadingChange",1);Fe=h([ye("wa-button")],Fe);Fe.disableWarning?.("change-in-update");var Zn=me`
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
`;var nr=class extends Ce{constructor(){super(...arguments),this.localize=new He(this)}render(){return de`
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
    `}};nr.css=Zn;nr=h([ye("wa-spinner")],nr);var Kn=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};var Gn=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};var Yn=me`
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
`;var di="",ui="";function Na(){return di||(di=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),di}function sr(){return ui||(ui=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),ui}var fu="",pi="";function Xn(){return fu.replace(/\/$/,"")}function gu(e){pi=e}function Jn(){if(!pi){let e=document.querySelector("[data-fa-kit-code]");e&&gu(e.getAttribute("data-fa-kit-code")||"")}return pi}var Qn="7.3.0";function hi(e,t,a){let o="solid";return t==="chisel"&&(o="chisel-regular"),t==="etch"&&(o="etch-solid"),t==="graphite"&&(o="graphite-thin"),t==="jelly"&&(o="jelly-regular",a==="duo-regular"&&(o="jelly-duo-regular"),a==="fill-regular"&&(o="jelly-fill-regular")),t==="jelly-duo"&&(o="jelly-duo-regular"),t==="jelly-fill"&&(o="jelly-fill-regular"),t==="notdog"&&(a==="solid"&&(o="notdog-solid"),a==="duo-solid"&&(o="notdog-duo-solid")),t==="notdog-duo"&&(o="notdog-duo-solid"),t==="slab"&&((a==="solid"||a==="regular")&&(o="slab-regular"),a==="press-regular"&&(o="slab-press-regular")),t==="slab-press"&&(o="slab-press-regular"),t==="slab-duo"&&(o="slab-duo-regular"),t==="slab-press-duo"&&(o="slab-press-duo-regular"),t==="thumbprint"&&(o="thumbprint-light"),t==="utility"&&(o="utility-semibold"),t==="utility-duo"&&(o="utility-duo-semibold"),t==="utility-fill"&&(o="utility-fill-semibold"),t==="whiteboard"&&(o="whiteboard-semibold"),t==="mosaic"&&(o="mosaic-solid"),t==="pixel"&&(o="pixel-regular"),t==="vellum"&&(o="vellum-solid"),t==="classic"&&(a==="thin"&&(o="thin"),a==="light"&&(o="light"),a==="regular"&&(o="regular"),a==="solid"&&(o="solid")),t==="duotone"&&(a==="thin"&&(o="duotone-thin"),a==="light"&&(o="duotone-light"),a==="regular"&&(o="duotone-regular"),a==="solid"&&(o="duotone")),t==="sharp"&&(a==="thin"&&(o="sharp-thin"),a==="light"&&(o="sharp-light"),a==="regular"&&(o="sharp-regular"),a==="solid"&&(o="sharp-solid")),t==="sharp-duotone"&&(a==="thin"&&(o="sharp-duotone-thin"),a==="light"&&(o="sharp-duotone-light"),a==="regular"&&(o="sharp-duotone-regular"),a==="solid"&&(o="sharp-duotone-solid")),t==="brands"&&(o="brands"),o}function vu(e,t,a){let o=hi(e,t,a),i=Xn();if(i)return`${i}/${o}/${e}.svg`;let r=Jn();return r.length>0?`https://ka-p.fontawesome.com/releases/v${Qn}/svgs/${o}/${e}.svg?token=${encodeURIComponent(r)}`:`https://ka-f.fontawesome.com/releases/v${Qn}/svgs/${o}/${e}.svg`}var bu={name:"default",resolver:(e,t,a)=>vu(e,t||Na(),a||sr()),mutator:(e,t)=>{if(e.hasAttribute("fill")||e.setAttribute("fill","currentColor"),t&&!e.hasAttribute("data-duotone-initialized")){let a=t.family||Na(),{variant:o}=t;if(a==="duotone"||a==="sharp-duotone"||a==="notdog-duo"||a==="notdog"&&o==="duo-solid"||a==="jelly-duo"||a==="jelly"&&o==="duo-regular"||a==="utility-duo"||a==="slab-duo"||a==="slab-press-duo"||a==="thumbprint"){let i=[...e.querySelectorAll("path")],r=i.find(c=>!c.hasAttribute("opacity")),n=i.find(c=>c.hasAttribute("opacity"));if(!r||!n)return;if(r.setAttribute("data-duotone-primary",""),n.setAttribute("data-duotone-secondary",""),t.swapOpacity&&r&&n){let c=n.getAttribute("opacity")||"0.4";r.style.setProperty("--path-opacity",c),n.style.setProperty("--path-opacity","1")}e.setAttribute("data-duotone-initialized","")}}}},es=bu;var ts={};function yu(e){return`data:image/svg+xml,${encodeURIComponent(e)}`}var lr={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},as=new Map,wu={name:"system",resolver:(e,t="classic",a="solid")=>{let o=c=>{let d=c?.[a]?.[e]??(lr[a]??lr.solid)[e]??lr.regular[e]??lr.regular["circle-question"];return d?yu(d):""},i=hi(e,Na(),sr()),r=ts[i];if(!r)return o();let n=as.get(i);return n||(n=r().then(c=>c.default,()=>{}),as.set(i,n)),n.then(o)},mutator:e=>{e.hasAttribute("fill")||e.setAttribute("fill","currentColor")}},os=wu;var xu=[es,os],rs=new Set;function is(e){rs.add(e)}function ns(e){rs.delete(e)}function cr(e){return xu.find(t=>t.name===e)}var{I:hg}=_n;var ss=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t;var ls=e=>e.strings===void 0;var ku={},cs=(e,t=ku)=>e._$AH=t;var So=Symbol(),dr=Symbol(),mi,fi=new Map,lt=class extends Ce{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(e,t)=>{let a;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=de`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,await this.updateComplete;let o=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(o,this),this.svg}try{if(a=await fetch(e,{mode:"cors"}),!a.ok)return a.status===410?So:dr}catch{return dr}try{let o=document.createElement("div");o.innerHTML=await a.text();let i=o.firstElementChild;if(i?.tagName?.toLowerCase()!=="svg")return So;mi||(mi=new DOMParser);let n=mi.parseFromString(i.outerHTML,"text/html").body.querySelector("svg");return n?(n.part.add("svg"),document.adoptNode(n)):So}catch{return So}}}connectedCallback(){super.connectedCallback(),is(this)}firstUpdated(e){super.firstUpdated(e),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),ns(this)}async getIconSource(){let e=cr(this.library),t=this.family||Na();if(this.name&&e){let a=this.canvas==="auto"||this.autoWidth,o;try{o=await e.resolver(this.name,t,this.variant,a)}catch{o=void 0}return{url:o,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:e,fromLibrary:t}=await this.getIconSource(),a=t?cr(this.library):void 0;if(!e){this.svg=null;return}let o=fi.get(e);o||(o=this.resolveIcon(e,a),fi.set(e,o));let i=await o;i===dr&&fi.delete(e);let r=await this.getIconSource();if(e===r.url){if(ss(i)){this.svg=i;return}switch(i){case dr:case So:this.svg=null,this.dispatchEvent(new Kn);break;default:this.svg=i.cloneNode(!0),a?.mutator?.(this.svg,this),this.dispatchEvent(new Gn)}}}willUpdate(e){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(e)}updated(e){super.updated(e);let t=cr(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let a=this.shadowRoot?.querySelector("svg");a&&t?.mutator?.(a,this)}render(){return this.hasUpdated?this.svg:de`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};lt.css=Yn;h([_e()],lt.prototype,"svg",2);h([z({reflect:!0})],lt.prototype,"name",2);h([z({reflect:!0})],lt.prototype,"family",2);h([z({reflect:!0})],lt.prototype,"variant",2);h([z({reflect:!0})],lt.prototype,"canvas",2);h([z({attribute:"auto-width",type:Boolean,reflect:!0})],lt.prototype,"autoWidth",2);h([z({attribute:"swap-opacity",type:Boolean,reflect:!0})],lt.prototype,"swapOpacity",2);h([z()],lt.prototype,"src",2);h([z()],lt.prototype,"label",2);h([z({reflect:!0})],lt.prototype,"library",2);h([z({type:Number,reflect:!0})],lt.prototype,"rotate",2);h([z({type:String,reflect:!0})],lt.prototype,"flip",2);h([z({type:String,reflect:!0})],lt.prototype,"animation",2);h([ve("label")],lt.prototype,"handleLabelChange",1);h([ve(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],lt.prototype,"setIcon",1);lt=h([ye("wa-icon")],lt);var ds=me`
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
`;var qt=class extends Ce{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(e){ur(e.target)?.classList.add("button-focus")}handleBlur(e){ur(e.target)?.classList.remove("button-focus")}handleMouseOver(e){ur(e.target)?.classList.add("button-hover")}handleMouseOut(e){ur(e.target)?.classList.remove("button-hover")}render(){return de`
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
    `}};qt.css=[ds];h([xe("slot")],qt.prototype,"defaultSlot",2);h([_e()],qt.prototype,"disableRole",2);h([_e()],qt.prototype,"hasOutlined",2);h([z()],qt.prototype,"label",2);h([z({reflect:!0})],qt.prototype,"orientation",2);h([ve(["label","disableRole"])],qt.prototype,"handleLabelChange",1);qt=h([ye("wa-button-group")],qt);function ur(e){let t="wa-button, wa-radio-button";return e.closest(t)??e.querySelector(t)}var us=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};function ps(e,t){let a=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key==="Enter"&&!a&&setTimeout(()=>{!e.defaultPrevented&&!e.isComposing&&$u(t)})}var Cu=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),zu=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),Su=e=>{let t=e?.localName;if(!t||!!!Cu.get(t))return!1;if(t!=="input"&&t!=="wa-input")return!0;let o=e.type;return!!zu.get(o)};function $u(e){let t=null;if("form"in e&&(t=e.form),!t&&"getForm"in e&&(t=e.getForm()),!t)return;let a=Array.from(t.elements),o=a.find(i=>i.type==="submit");if(o){if(o.matches(":disabled"))return;["input","button"].includes(o.localName)?t.requestSubmit(o):o.click();return}a.filter(Su).length===1&&t.requestSubmit(null)}var hs=me`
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
`;var At=me`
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
`;var ia=so(class extends ya{constructor(e){if(super(e),e.type!==_t.PROPERTY&&e.type!==_t.ATTRIBUTE&&e.type!==_t.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ls(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===ht||t===Ye)return t;let a=e.element,o=e.name;if(e.type===_t.PROPERTY){if(t===a[o])return ht}else if(e.type===_t.BOOLEAN_ATTRIBUTE){if(!!t===a.hasAttribute(o))return ht}else if(e.type===_t.ATTRIBUTE&&a.getAttribute(o)===t+"")return ht;return cs(e),t}});var Ae=class extends Be{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new st(this,"hint","label"),this.localize=new He(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,ga()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}updateFormValue(e){if(e==null){this.setValue("",null);return}super.updateFormValue(e)}handleSizeChange(){nt(this.localName,this.size)}handleChange(e){this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleClearClick(e){e.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new us),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(e){ps(e,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(e){if(super.updated(e),e.has("value")||e.has("defaultValue")||e.has("type")){let a=["number","date","time","datetime-local"];this.input&&a.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}e.size===1&&e.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,a="none"){this.input.setSelectionRange(e,t,a)}setRangeText(e,t,a,o="preserve"){let i=t??this.input.selectionStart,r=a??this.input.selectionEnd;this.input.setRangeText(e,i,r,o),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),a=this.label?!0:!!e,o=this.hint?!0:!!t,i=this.withClear&&!this.disabled&&!this.readonly,r=(!this.didSSR||this.hasUpdated)&&i&&(typeof this.value=="number"||this.value&&this.value.length>0);return de`
      <label
        part="form-control-label label"
        class=${$e({label:!0,"has-label":a})}
        for="input"
        aria-hidden=${a?"false":"true"}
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
          name=${ke(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${ke(this.placeholder)}
          minlength=${ke(this.minlength)}
          maxlength=${ke(this.maxlength)}
          min=${ke(this.min)}
          max=${ke(this.max)}
          step=${ke(this.step)}
          .value=${ia(this.value??"")}
          autocapitalize=${ke(this.autocapitalize)}
          autocomplete=${ke(this.autocomplete)}
          autocorrect=${this.autocorrect?"on":"off"}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${ke(this.pattern)}
          enterkeyhint=${ke(this.enterkeyhint)}
          inputmode=${ke(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        ${r?de`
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
        ${this.passwordToggle&&!this.disabled?de`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible?"hidePassword":"showPassword")}
                @click=${this.handlePasswordToggle}
              >
                ${this.passwordVisible?de`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `:de`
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
        class=${$e({"has-slotted":o})}
        aria-hidden=${o?"false":"true"}
        >${this.hint}</slot
      >
    `}};Ae.css=[Qe,At,hs];Ae.shadowRootOptions={...Be.shadowRootOptions,delegatesFocus:!0};h([xe("input")],Ae.prototype,"input",2);h([z()],Ae.prototype,"title",2);h([z({reflect:!0})],Ae.prototype,"type",2);h([_e()],Ae.prototype,"value",1);h([z({attribute:"value",reflect:!0})],Ae.prototype,"defaultValue",2);h([z({reflect:!0})],Ae.prototype,"size",2);h([ve("size")],Ae.prototype,"handleSizeChange",1);h([z({reflect:!0})],Ae.prototype,"appearance",2);h([z({type:Boolean,reflect:!0})],Ae.prototype,"pill",2);h([z()],Ae.prototype,"label",2);h([z({attribute:"hint"})],Ae.prototype,"hint",2);h([z({attribute:"with-clear",type:Boolean})],Ae.prototype,"withClear",2);h([z()],Ae.prototype,"placeholder",2);h([z({type:Boolean,reflect:!0})],Ae.prototype,"readonly",2);h([z({attribute:"password-toggle",type:Boolean})],Ae.prototype,"passwordToggle",2);h([z({attribute:"password-visible",type:Boolean})],Ae.prototype,"passwordVisible",2);h([z({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],Ae.prototype,"withoutSpinButtons",2);h([z({type:Boolean,reflect:!0})],Ae.prototype,"required",2);h([z()],Ae.prototype,"pattern",2);h([z({type:Number})],Ae.prototype,"minlength",2);h([z({type:Number})],Ae.prototype,"maxlength",2);h([z()],Ae.prototype,"min",2);h([z()],Ae.prototype,"max",2);h([z()],Ae.prototype,"step",2);h([z()],Ae.prototype,"autocapitalize",2);h([z({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="off"),toAttribute:e=>e?"on":"off"}})],Ae.prototype,"autocorrect",2);h([z()],Ae.prototype,"autocomplete",2);h([z({type:Boolean})],Ae.prototype,"autofocus",2);h([z()],Ae.prototype,"enterkeyhint",2);h([z({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],Ae.prototype,"spellcheck",2);h([z()],Ae.prototype,"inputmode",2);h([z({attribute:"with-label",type:Boolean})],Ae.prototype,"withLabel",2);h([z({attribute:"with-hint",type:Boolean})],Ae.prototype,"withHint",2);h([ve("step",{waitUntilFirstUpdate:!0})],Ae.prototype,"handleStepChange",1);Ae=h([ye("wa-input")],Ae);Ae.disableWarning?.("change-in-update");var ms=me`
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
`;var fs=me`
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
`;var Me=class extends Be{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new st(this,"hint","label"),this.localize=new He(this),this.announcedCountText="",this.title="",this.name=null,this._value=null,this.defaultValue=this.getAttribute("value")??"",this.size="m",this.appearance="outlined",this.label="",this.hint="",this.placeholder="",this.rows=4,this.resize="vertical",this.disabled=!1,this.readonly=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1,this.withCount=!1,this.lastObservedWidth=0}static get validators(){return[...super.validators,ga()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){this._value!==e&&(this.valueHasChanged=!0,this._value=e)}handleSizeChange(){nt(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{if(this.setTextareaDimensions(),this.updateResizeObserver(),this.didSSR&&this.input&&this.value!==this.input.value){let e=this.input.value;this.value=e}})}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.countAnnounceTimeout),this.resizeObserver?.disconnect(),this.resizeObserver=void 0}updateFormValue(e){if(e==null){this.setValue("",null);return}super.updateFormValue(e)}updateResizeObserver(){let e=this.resize!=="none";this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=void 0),e&&this.input&&(this.resize==="auto"?(this.resizeObserver=new ResizeObserver(t=>{let a=t[0]?.contentRect.width??0;a!==this.lastObservedWidth&&(this.lastObservedWidth=a,requestAnimationFrame(()=>this.setTextareaDimensions()))}),this.resizeObserver.observe(this)):(this.resizeObserver=new ResizeObserver(()=>this.setTextareaDimensions()),this.resizeObserver.observe(this.input)))}handleBlur(){this.checkValidity()}handleChange(e){this.valueHasChanged=!0,this.value=this.input.value,this.setTextareaDimensions(),this.checkValidity(),this.relayNativeEvent(e,{bubbles:!0,composed:!0})}handleInput(e){this.valueHasChanged=!0,this.value=this.input.value,this.relayNativeEvent(e,{bubbles:!0,composed:!0}),this.scheduleCountAnnouncement()}scheduleCountAnnouncement(){clearTimeout(this.countAnnounceTimeout),this.countAnnounceTimeout=setTimeout(()=>{let e=(this.value??"").length;this.announcedCountText=this.maxlength!=null?this.localize.term("numCharactersRemaining",this.maxlength-e):this.localize.term("numCharacters",e)},1e3)}setTextareaDimensions(){if(this.resize==="none"){this.wrapper.style.width="",this.wrapper.style.height="";return}if(this.resize==="auto"){this.sizeAdjuster.style.height=`${this.input.clientHeight}px`,this.input.style.height="auto";let e=this.input.scrollHeight;this.input.style.height=`${e}px`,this.sizeAdjuster.style.height=`${e}px`,this.wrapper.style.width="",this.wrapper.style.height="";return}if(this.input.style.width){let e=Number(this.input.style.width.split(/px/)[0])+2;this.wrapper.style.width=`${e}px`}if(this.input.style.height){let e=Number(this.input.style.height.split(/px/)[0])+2;this.wrapper.style.height=`${e}px`}}handleRowsChange(){this.setTextareaDimensions()}async handleValueChange(){await this.updateComplete,this.checkValidity(),this.setTextareaDimensions()}updated(e){e.has("resize")&&(this.setTextareaDimensions(),this.updateResizeObserver()),super.updated(e),e.has("value")&&this.customStates.set("blank",!this.value)}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(e){if(e){typeof e.top=="number"&&(this.input.scrollTop=e.top),typeof e.left=="number"&&(this.input.scrollLeft=e.left);return}return{top:this.input.scrollTop,left:this.input.scrollLeft}}setSelectionRange(e,t,a="none"){this.input.setSelectionRange(e,t,a)}setRangeText(e,t,a,o="preserve"){let i=t??this.input.selectionStart,r=a??this.input.selectionEnd;this.input.setRangeText(e,i,r,o),this.value!==this.input.value&&(this.value=this.input.value,this.setTextareaDimensions())}formResetCallback(){this._value=null,this.input&&(this.input.value=this.value||""),super.formResetCallback()}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),a=this.label?!0:!!e,o=this.hint?!0:!!t,i=(this.value??"").length,r=this.maxlength!=null?this.localize.term("numCharactersRemaining",this.maxlength-i):this.localize.term("numCharacters",i);return de`
      <label
        part="form-control-label label"
        class=${$e({label:!0,"has-label":a})}
        for="input"
        aria-hidden=${a?"false":"true"}
      >
        <slot name="label">${this.label}</slot>
      </label>

      <div part="base textarea-wrapper" class="textarea">
        <textarea
          part="textarea"
          id="input"
          class="control"
          title=${this.title}
          name=${ke(this.name)}
          .value=${ia(this.value)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${ke(this.placeholder)}
          rows=${ke(this.rows)}
          minlength=${ke(this.minlength)}
          maxlength=${ke(this.maxlength)}
          autocapitalize=${ke(this.autocapitalize)}
          autocorrect=${ke(this.autocorrect)}
          ?autofocus=${this.autofocus}
          spellcheck=${ke(this.spellcheck)}
          enterkeyhint=${ke(this.enterkeyhint)}
          inputmode=${ke(this.inputmode)}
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
        class=${$e({footer:!0,"has-count":this.withCount,"has-slotted":o})}
      >
        <slot id="hint" name="hint" class="hint" aria-hidden=${o?"false":"true"}>${this.hint}</slot>

        ${this.withCount?de`
              <div part="count" class="count" aria-hidden="true">${r}</div>
              <div class="wa-visually-hidden-force" aria-live="polite">${this.announcedCountText}</div>
            `:""}
      </div>
    `}};Me.css=[ms,At,Qe,fs];h([_e()],Me.prototype,"announcedCountText",2);h([xe(".control")],Me.prototype,"input",2);h([xe('[part~="textarea-wrapper"]')],Me.prototype,"wrapper",2);h([xe('[part~="textarea-wrapper"]')],Me.prototype,"base",2);h([xe(".size-adjuster")],Me.prototype,"sizeAdjuster",2);h([z()],Me.prototype,"title",2);h([z({reflect:!0})],Me.prototype,"name",2);h([_e()],Me.prototype,"value",1);h([z({attribute:"value",reflect:!0})],Me.prototype,"defaultValue",2);h([z({reflect:!0})],Me.prototype,"size",2);h([ve("size")],Me.prototype,"handleSizeChange",1);h([z({reflect:!0})],Me.prototype,"appearance",2);h([z()],Me.prototype,"label",2);h([z({attribute:"hint"})],Me.prototype,"hint",2);h([z()],Me.prototype,"placeholder",2);h([z({type:Number})],Me.prototype,"rows",2);h([z({reflect:!0})],Me.prototype,"resize",2);h([z({type:Boolean})],Me.prototype,"disabled",2);h([z({type:Boolean,reflect:!0})],Me.prototype,"readonly",2);h([z({type:Boolean,reflect:!0})],Me.prototype,"required",2);h([z({type:Number})],Me.prototype,"minlength",2);h([z({type:Number})],Me.prototype,"maxlength",2);h([z()],Me.prototype,"autocapitalize",2);h([z({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="off"),toAttribute:e=>e?"on":"off"}})],Me.prototype,"autocorrect",2);h([z()],Me.prototype,"autocomplete",2);h([z({type:Boolean})],Me.prototype,"autofocus",2);h([z()],Me.prototype,"enterkeyhint",2);h([z({type:Boolean,converter:{fromAttribute:e=>!(!e||e==="false"),toAttribute:e=>e?"true":"false"}})],Me.prototype,"spellcheck",2);h([z()],Me.prototype,"inputmode",2);h([z({attribute:"with-label",type:Boolean})],Me.prototype,"withLabel",2);h([z({attribute:"with-hint",type:Boolean})],Me.prototype,"withHint",2);h([z({attribute:"with-count",type:Boolean,reflect:!0})],Me.prototype,"withCount",2);h([ve("rows",{waitUntilFirstUpdate:!0})],Me.prototype,"handleRowsChange",1);h([ve("value",{waitUntilFirstUpdate:!0})],Me.prototype,"handleValueChange",1);Me=h([ye("wa-textarea")],Me);Me.disableWarning?.("change-in-update");var pr=(e={})=>{let{validationElement:t,validationProperty:a}=e;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),a||(a="value");let o={observedAttributes:["required"],message:t?.validationMessage,checkValidity(i){let r={message:"",isValid:!0,invalidKeys:[]};return(i.required??i.hasAttribute("required"))&&!i[a]&&(r.message=typeof o.message=="function"?o.message(i):o.message||"",r.isValid=!1,r.invalidKeys.push("valueMissing")),r}};return o};var gs=me`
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
`;var et=class extends Be{constructor(){super(...arguments),this.hasSlotController=new st(this,"hint"),this.title="",this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this.indeterminate=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint=""}static get validators(){let e=[pr({validationProperty:"checked",validationElement:Object.assign(document.createElement("input"),{type:"checkbox",required:!0})})];return[...super.validators,...e]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){nt(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.indeterminate=!1,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}connectedCallback(){if(super.connectedCallback(),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultCheckedChange()});return}this.handleDefaultCheckedChange()}handleDefaultCheckedChange(){this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked,this.input.indeterminate=this.indeterminate),this.customStates.set("checked",this.checked),this.customStates.set("indeterminate",this.indeterminate),this.updateValidity()}handleDisabledChange(){this.customStates.set("disabled",this.disabled)}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}render(){let e=this.hasSlotController.test("hint"),t=this.hint?!0:!!e,a=!this.checked&&this.indeterminate,o=a?"minus":"check",i=a?"indeterminate":"checked",r=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,n=this.didSSR&&!this.hasUpdated?null:ia(this.checked);return de`
      <label part="base checkbox">
        <span part="control">
          <input
            class="input"
            type="checkbox"
            title=${this.title}
            name=${ke(this.name)}
            value=${ke(this.value)}
            .indeterminate=${ia(this.indeterminate)}
            .checked=${ke(n)}
            ?checked=${r}
            ?disabled=${this.disabled}
            ?required=${this.required}
            aria-checked=${this.indeterminate?"mixed":this.checked?"true":"false"}
            aria-describedby="hint"
            @click=${this.handleClick}
          />

          <wa-icon part="${i}-icon icon" library="system" name=${o}></wa-icon>
        </span>

        <slot part="label"></slot>
      </label>

      <slot
        id="hint"
        part="hint"
        name="hint"
        aria-hidden=${t?"false":"true"}
        class="${$e({"has-slotted":t})}"
      >
        ${this.hint}
      </slot>
    `}};et.css=[At,Qe,gs];et.shadowRootOptions={...Be.shadowRootOptions,delegatesFocus:!0};h([xe('input[type="checkbox"]')],et.prototype,"input",2);h([z()],et.prototype,"title",2);h([z({reflect:!0})],et.prototype,"value",1);h([z({reflect:!0})],et.prototype,"size",2);h([ve("size")],et.prototype,"handleSizeChange",1);h([z({type:Boolean})],et.prototype,"disabled",2);h([z({type:Boolean,reflect:!0})],et.prototype,"indeterminate",2);h([z({type:Boolean,attribute:!1})],et.prototype,"checked",1);h([z({type:Boolean,reflect:!0,attribute:"checked"})],et.prototype,"defaultChecked",2);h([z({type:Boolean,reflect:!0})],et.prototype,"required",2);h([z()],et.prototype,"hint",2);h([ve(["checked","defaultChecked"])],et.prototype,"handleDefaultCheckedChange",1);h([ve(["checked","indeterminate"])],et.prototype,"handleStateChange",1);h([ve("disabled")],et.prototype,"handleDisabledChange",1);et=h([ye("wa-checkbox")],et);et.disableWarning?.("change-in-update");var vs=me`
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
`;var bs="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var ys=(e=21)=>{let t="",a=crypto.getRandomValues(new Uint8Array(e|=0));for(;e--;)t+=bs[a[e]&63];return t};function gi(e,t,a){let o=i=>Object.is(i,-0)?0:i;return e<t?o(t):e>a?o(a):o(e)}function wa(e=""){return`${e}${ys()}`}var it=class extends Be{constructor(){super(),this.hasSlotController=new st(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=e=>{let t=e.target.closest("wa-radio");if(!t||t.disabled||t.forceDisabled||this.disabled)return;let a=this.value;this.value=t.value,t.checked=!0;let o=this.getAllRadios();for(let i of o)t!==i&&(i.checked=!1,i.setAttribute("tabindex","-1"));this.value!==a&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){let e=[pr({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:wa("__wa-radio")})})];return[...super.validators,...e]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(e){typeof e=="number"&&(e=String(e)),this.valueHasChanged=!0,this._value=e}handleSizeChange(){nt(this.localName,this.size)}get validationTarget(){if(!1)return;let e=this.querySelector(":is(wa-radio):not([disabled])");if(e)return e}updated(e){(e.has("disabled")||e.has("size")||e.has("value")||e.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...e){this._value=null,super.formResetCallback(...e),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){let e=this.getAllRadios();if(e.forEach((t,a)=>{this.size&&t.setAttribute("size",this.size),t.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),t.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),t.toggleAttribute("data-wa-radio-first",a===0),t.toggleAttribute("data-wa-radio-inner",a!==0&&a!==e.length-1),t.toggleAttribute("data-wa-radio-last",a===e.length-1),t.forceDisabled=this.disabled}),await Promise.all(e.map(async t=>{await t.updateComplete,t.value===this.value?t.checked=!0:t.checked=!1})),this.disabled)e.forEach(t=>{t.tabIndex=-1});else{let t=e.filter(o=>!o.disabled),a=t.find(o=>o.checked);t.length>0&&(a?t.forEach(o=>{o.tabIndex=o.checked?0:-1}):t.forEach((o,i)=>{o.tabIndex=i===0?0:-1})),e.filter(o=>o.disabled).forEach(o=>{o.tabIndex=-1})}}handleKeyDown(e){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(e.key)||this.disabled)return;let t=this.getAllRadios().filter(c=>!c.disabled);if(t.length<=0)return;e.preventDefault();let a=this.value,o=t.find(c=>c.checked)??t[0],i=e.key===" "?0:["ArrowUp","ArrowLeft"].includes(e.key)?-1:1,r=t.indexOf(o)+i;r||(r=0),r<0&&(r=t.length-1),r>t.length-1&&(r=0);let n=t.some(c=>c.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(c=>{c.checked=!1,n||c.setAttribute("tabindex","-1")}),this.value=t[r].value,t[r].checked=!0,n?t[r].shadowRoot.querySelector("button").focus():(t[r].setAttribute("tabindex","0"),t[r].focus()),this.value!==a&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),e.preventDefault()}focus(e){if(this.disabled)return;let t=this.getAllRadios(),a=t.find(r=>r.checked&&!r.disabled),o=t.find(r=>!r.disabled),i=a||o;i&&i.focus(e)}render(){let e=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),a=this.label?!0:!!e,o=this.hint?!0:!!t;return de`
      <fieldset
        part="form-control"
        class=${$e({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":a})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${$e({label:!0,"has-label":a})}
          aria-hidden=${a?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <slot part="form-control-input" @slotchange=${this.syncRadioElements}></slot>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${$e({"has-slotted":o})}
          aria-hidden=${o?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};it.css=[Qe,At,vs];it.shadowRootOptions={...Be.shadowRootOptions,delegatesFocus:!0};h([xe("slot:not([name])")],it.prototype,"defaultSlot",2);h([z()],it.prototype,"label",2);h([z({attribute:"hint"})],it.prototype,"hint",2);h([z({reflect:!0})],it.prototype,"name",2);h([z({type:Boolean})],it.prototype,"disabled",2);h([z({reflect:!0})],it.prototype,"orientation",2);h([_e()],it.prototype,"value",1);h([z({attribute:"value",reflect:!0})],it.prototype,"defaultValue",2);h([z({reflect:!0})],it.prototype,"size",2);h([ve("size")],it.prototype,"handleSizeChange",1);h([z({type:Boolean,reflect:!0})],it.prototype,"required",2);h([z({type:Boolean,attribute:"with-label"})],it.prototype,"withLabel",2);h([z({type:Boolean,attribute:"with-hint"})],it.prototype,"withHint",2);it=h([ye("wa-radio-group")],it);it.disableWarning?.("change-in-update");var ws=me`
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
`;var Et=class extends Be{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){nt(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(e){if(super.updated(e),e.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),e.has("disabled")||e.has("forceDisabled")){let t=this.disabled||this.forceDisabled;this.customStates.set("disabled",t),this.setAttribute("aria-disabled",t?"true":"false"),t?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return de`
      <span part="control" class="control">
        ${this.checked?de`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};Et.css=[At,Qe,ws];h([_e()],Et.prototype,"checked",2);h([_e()],Et.prototype,"forceDisabled",2);h([z({reflect:!0})],Et.prototype,"value",2);h([z({reflect:!0})],Et.prototype,"appearance",2);h([z({reflect:!0})],Et.prototype,"size",2);h([ve("size")],Et.prototype,"handleSizeChange",1);h([z({type:Boolean})],Et.prototype,"disabled",2);Et=h([ye("wa-radio")],Et);Et.disableWarning?.("change-in-update");var xs=me`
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
`;var tt=class extends Be{constructor(){super(...arguments),this.hasSlotController=new st(this,"hint"),this.localize=new He(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,ga()]}get value(){return this._value??"on"}set value(e){this._value=e}handleSizeChange(){nt(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(e){this._checked=!!e,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(e){let t=this.localize.dir()==="rtl";if(e.key==="ArrowLeft"){if(e.preventDefault(),this.checked===t)return;this.checked=t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(e.key==="ArrowRight"){if(e.preventDefault(),this.checked===!t)return;this.checked=!t,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(e){super.willUpdate(e),(e.has("value")||e.has("checked")||e.has("defaultChecked")||e.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}setValue(e,t){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(e??"on",t)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let e=this.hasSlotController.test("hint","withHint"),t=this.hint?!0:!!e,a=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,o=this.didSSR&&!this.hasUpdated?null:ia(this.checked);return de`
      <label
        part="base switch"
        class=${$e({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${ke(this.name)}
          value=${ke(this.value)}
          .checked=${ke(o)}
          ?checked=${a}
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
        class=${$e({"has-slotted":t})}
        aria-hidden=${t?"false":"true"}
        >${this.hint}</slot
      >
    `}};tt.shadowRootOptions={...Be.shadowRootOptions,delegatesFocus:!0};tt.css=[At,Qe,xs];h([xe('input[type="checkbox"]')],tt.prototype,"input",2);h([z()],tt.prototype,"title",2);h([z({reflect:!0})],tt.prototype,"name",2);h([z({reflect:!0})],tt.prototype,"value",1);h([z({reflect:!0})],tt.prototype,"size",2);h([ve("size")],tt.prototype,"handleSizeChange",1);h([z({type:Boolean})],tt.prototype,"disabled",2);h([z({type:Boolean,attribute:!1})],tt.prototype,"checked",1);h([z({type:Boolean,attribute:"checked",reflect:!0})],tt.prototype,"defaultChecked",2);h([z({type:Boolean,reflect:!0})],tt.prototype,"required",2);h([z({attribute:"hint"})],tt.prototype,"hint",2);h([z({attribute:"with-hint",type:Boolean})],tt.prototype,"withHint",2);h([ve(["checked","defaultChecked"])],tt.prototype,"handleStateChange",1);h([ve("disabled",{waitUntilFirstUpdate:!0})],tt.prototype,"handleDisabledChange",1);tt=h([ye("wa-switch")],tt);tt.disableWarning?.("change-in-update");var ks=class{constructor(e,t){this.element=e,this.callback=t}start(...e){if(!!1){this.observer??(this.observer=new ResizeObserver(()=>this.check())),this.observer.observe(this.element);for(let t of e)this.observer.observe(t);this.initialCheckHandle??(this.initialCheckHandle=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()}))}}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}};function Lu(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function Cs(e,t){let a=t.getBoundingClientRect();return e.clientX>=a.left&&e.clientX<=a.right&&e.clientY>=a.top&&e.clientY<=a.bottom}var vi=new Set;function Au(){let e=document.documentElement.clientWidth;return Math.abs(window.innerWidth-e)}function Eu(){let e=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(e)||!e?0:e}function hr(e){if(vi.add(e),!document.documentElement.classList.contains("wa-scroll-lock")){let t=Au()+Eu(),a=getComputedStyle(document.documentElement).scrollbarGutter;(!a||a==="auto")&&(a="stable"),t<2&&(a=""),document.documentElement.style.setProperty("--wa-scroll-lock-gutter",a),document.documentElement.classList.add("wa-scroll-lock"),document.documentElement.style.setProperty("--wa-scroll-lock-size",`${t}px`)}}function mr(e){vi.delete(e),vi.size===0&&(document.documentElement.classList.remove("wa-scroll-lock"),document.documentElement.style.removeProperty("--wa-scroll-lock-size"))}function fr(e,t,a="vertical",o="smooth"){let i=Lu(e,t),r=i.top+t.scrollTop,n=i.left+t.scrollLeft,c=t.scrollLeft,d=t.scrollLeft+t.offsetWidth,m=t.scrollTop,s=t.scrollTop+t.offsetHeight;(a==="horizontal"||a==="both")&&(n<c?t.scrollTo({left:n,behavior:o}):n+e.clientWidth>d&&t.scrollTo({left:n-t.offsetWidth+e.clientWidth,behavior:o})),(a==="vertical"||a==="both")&&(r<m?t.scrollTo({top:r,behavior:o}):r+e.clientHeight>s&&t.scrollTo({top:r-t.offsetHeight+e.clientHeight,behavior:o}))}function zs(e){return e.split(" ").map(t=>t.trim()).filter(t=>t!=="")}var Ss=me`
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
`;var Ut=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};var Ht=class extends Event{constructor(e){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};var Vt=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};var Wt=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};var Ba=[];function lo(e){na(e),Ba.push(e)}function na(e){for(let t=Ba.length-1;t>=0;t--)if(Ba[t]===e){Ba.splice(t,1);break}}function qa(e){return Ba.length>0&&Ba[Ba.length-1]===e}async function xa(e,t,a){return e.animate(t,a).finished.catch(()=>{})}async function yt(e,t){e.getAnimations(),e.classList.add(t),await new Promise(o=>requestAnimationFrame(()=>o()));let a=[];for(let o of e.getAnimations())o instanceof CSSAnimation&&o.effect?.getComputedTiming().endTime!==1/0&&a.push(o.finished);await Promise.allSettled(a),e.classList.remove(t)}function co(e){return e=e.toString().toLowerCase(),e.indexOf("ms")>-1?parseFloat(e)||0:e.indexOf("s")>-1?(parseFloat(e)||0)*1e3:parseFloat(e)||0}function $s(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}var Tt=class extends Ce{constructor(){super(...arguments),this.localize=new He(this),this.hasSlotController=new st(this,"footer","header-actions","label"),this.renderedWatcher=new ks(this,e=>this.handleRenderedChange(e)),this.open=!1,this.label="",this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=e=>{e.key==="Escape"&&this.open&&qa(this)&&(e.preventDefault(),e.stopPropagation(),this.requestClose(this.dialog))}}firstUpdated(e){super.firstUpdated(e),this.open&&(this.addOpenListeners(),this.dialog.showModal(),hr(this),this.renderedWatcher.start(this.dialog))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),mr(this),this.removeOpenListeners()}async requestClose(e){let t=new Ht({source:e});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,yt(this.dialog,"pulse");return}this.removeOpenListeners(),await yt(this.dialog,"hide"),this.open=!1,this.dialog.close(),mr(this),this.renderedWatcher.stop();let a=this.originalTrigger;typeof a?.focus=="function"&&setTimeout(()=>a.focus()),this.dispatchEvent(new Vt)}addOpenListeners(){document.addEventListener("keydown",this.handleDocumentKeyDown),lo(this)}removeOpenListeners(){document.removeEventListener("keydown",this.handleDocumentKeyDown),na(this)}handleDialogCancel(e){e.preventDefault(),!this.dialog.classList.contains("hide")&&e.target===this.dialog&&qa(this)&&this.requestClose(this.dialog)}handleDialogClick(e){let a=e.target.closest('[data-dialog="close"]');a&&(e.stopPropagation(),this.requestClose(a))}async handleDialogPointerDown(e){e.target===this.dialog&&!Cs(e,this.dialog)&&(this.lightDismiss?this.requestClose(this.dialog):await yt(this.dialog,"pulse"))}handleRenderedChange(e){if(!this.open){this.renderedWatcher.stop();return}!e&&this.dialog.open?(this.removeOpenListeners(),this.dialog.close(),mr(this)):e&&!this.dialog.open&&(this.addOpenListeners(),this.dialog.showModal(),hr(this))}handleOpenChange(){this.open&&!this.dialog.open?this.show():!this.open&&this.dialog.open?(this.open=!0,this.requestClose(this.dialog)):this.open||this.renderedWatcher.stop()}async show(){let e=new Ut;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.dialog.showModal(),hr(this),this.renderedWatcher.start(this.dialog),requestAnimationFrame(()=>{let t=this.querySelector("[autofocus]");t&&typeof t.focus=="function"?t.focus():this.dialog.focus()}),await yt(this.dialog,"show"),this.dispatchEvent(new Wt)}render(){let e=!this.withoutHeader,t=this.hasSlotController.test("footer","withFooter"),a=this.label.length>0||this.hasSlotController.test("label","withLabel");return de`
      <dialog
        part="dialog"
        aria-labelledby=${ke(e&&a?"title":void 0)}
        aria-label=${ke(!e&&this.label?this.label:void 0)}
        class=${$e({dialog:!0,open:this.open})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${e?de`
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
                    @click="${o=>this.requestClose(o.target)}"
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
    `}};Tt.css=Ss;h([xe(".dialog")],Tt.prototype,"dialog",2);h([z({type:Boolean,reflect:!0})],Tt.prototype,"open",2);h([z({reflect:!0})],Tt.prototype,"label",2);h([z({attribute:"without-header",type:Boolean,reflect:!0})],Tt.prototype,"withoutHeader",2);h([z({attribute:"light-dismiss",type:Boolean})],Tt.prototype,"lightDismiss",2);h([z({attribute:"with-footer",type:Boolean})],Tt.prototype,"withFooter",2);h([z({attribute:"with-label",type:Boolean})],Tt.prototype,"withLabel",2);h([ve("open",{waitUntilFirstUpdate:!0})],Tt.prototype,"handleOpenChange",1);Tt=h([ye("wa-dialog")],Tt);document.addEventListener("click",e=>{let t=e.target.closest("[data-dialog]");if(t instanceof Element){let[a,o]=zs(t.getAttribute("data-dialog")||"");if(a==="open"&&o?.length){let r=t.getRootNode().getElementById(o);r?.localName==="wa-dialog"?r.open=!0:console.warn(`A dialog with an ID of "${o}" could not be found in this document.`)}}}),document.addEventListener("pointerdown",()=>{});var Ls=me`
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
`;var As=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};var Es=me`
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
`;var Zt=Math.min,Ot=Math.max,Lo=Math.round,Ao=Math.floor,Kt=e=>({x:e,y:e}),Tu={left:"right",right:"left",bottom:"top",top:"bottom"};function bi(e,t,a){return Ot(e,Zt(t,a))}function Ua(e,t){return typeof e=="function"?e(t):e}function ka(e){return e.split("-")[0]}function Ha(e){return e.split("-")[1]}function yi(e){return e==="x"?"y":"x"}function vr(e){return e==="y"?"height":"width"}function Gt(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function br(e){return yi(Gt(e))}function Ds(e,t,a){a===void 0&&(a=!1);let o=Ha(e),i=br(e),r=vr(i),n=i==="x"?o===(a?"end":"start")?"right":"left":o==="start"?"bottom":"top";return t.reference[r]>t.floating[r]&&(n=$o(n)),[n,$o(n)]}function Ps(e){let t=$o(e);return[gr(e),t,gr(t)]}function gr(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}var Ts=["left","right"],Ms=["right","left"],Mu=["top","bottom"],Du=["bottom","top"];function Pu(e,t,a){switch(e){case"top":case"bottom":return a?t?Ms:Ts:t?Ts:Ms;case"left":case"right":return t?Mu:Du;default:return[]}}function Rs(e,t,a,o){let i=Ha(e),r=Pu(ka(e),a==="start",o);return i&&(r=r.map(n=>n+"-"+i),t&&(r=r.concat(r.map(gr)))),r}function $o(e){let t=ka(e);return Tu[t]+e.slice(t.length)}function Ru(e){var t,a,o,i;return{top:(t=e.top)!=null?t:0,right:(a=e.right)!=null?a:0,bottom:(o=e.bottom)!=null?o:0,left:(i=e.left)!=null?i:0}}function wi(e){return typeof e!="number"?Ru(e):{top:e,right:e,bottom:e,left:e}}function Va(e){let{x:t,y:a,width:o,height:i}=e;return{width:o,height:i,top:a,left:t,right:t+o,bottom:a+i,x:t,y:a}}function Fs(e,t,a){let{reference:o,floating:i}=e,r=Gt(t),n=br(t),c=vr(n),d=ka(t),m=r==="y",s=o.x+o.width/2-i.width/2,b=o.y+o.height/2-i.height/2,v=o[c]/2-i[c]/2,w;switch(d){case"top":w={x:s,y:o.y-i.height};break;case"bottom":w={x:s,y:o.y+o.height};break;case"right":w={x:o.x+o.width,y:b};break;case"left":w={x:o.x-i.width,y:b};break;default:w={x:o.x,y:o.y}}let C=Ha(t);return C&&(w[n]+=v*(C==="end"?1:-1)*(a&&m?-1:1)),w}async function Is(e,t){var a;t===void 0&&(t={});let{x:o,y:i,platform:r,rects:n,elements:c,strategy:d}=e,{boundary:m="clippingAncestors",rootBoundary:s="viewport",elementContext:b="floating",altBoundary:v=!1,padding:w=0}=Ua(t,e),C=wi(w),y=c[v?b==="floating"?"reference":"floating":b],$=Va(await r.getClippingRect({element:(a=await(r.isElement==null?void 0:r.isElement(y)))==null||a?y:y.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(c.floating)),boundary:m,rootBoundary:s,strategy:d})),T=b==="floating"?{x:o,y:i,width:n.floating.width,height:n.floating.height}:n.reference,u=await(r.getOffsetParent==null?void 0:r.getOffsetParent(c.floating)),A=await(r.isElement==null?void 0:r.isElement(u))&&await(r.getScale==null?void 0:r.getScale(u))||{x:1,y:1},R=Va(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:c,rect:T,offsetParent:u,strategy:d}):T);return{top:($.top-R.top+C.top)/A.y,bottom:(R.bottom-$.bottom+C.bottom)/A.y,left:($.left-R.left+C.left)/A.x,right:(R.right-$.right+C.right)/A.x}}var Fu=50,_s=async(e,t,a)=>{let{placement:o="bottom",strategy:i="absolute",middleware:r=[],platform:n}=a,c=n.detectOverflow?n:{...n,detectOverflow:Is},d=await(n.isRTL==null?void 0:n.isRTL(t)),m=await n.getElementRects({reference:e,floating:t,strategy:i}),{x:s,y:b}=Fs(m,o,d),v=o,w=0,C={};for(let L=0;L<r.length;L++){let y=r[L];if(!y)continue;let{name:$,fn:T}=y,{x:u,y:A,data:R,reset:B}=await T({x:s,y:b,initialPlacement:o,placement:v,strategy:i,middlewareData:C,rects:m,platform:c,elements:{reference:e,floating:t}});s=u??s,b=A??b,C[$]={...C[$],...R},B&&w<Fu&&(w++,typeof B=="object"&&(B.placement&&(v=B.placement),B.rects&&(m=B.rects===!0?await n.getElementRects({reference:e,floating:t,strategy:i}):B.rects),{x:s,y:b}=Fs(m,v,d)),L=-1)}return{x:s,y:b,placement:v,strategy:i,middlewareData:C}},Os=e=>({name:"arrow",options:e,async fn(t){let{x:a,y:o,placement:i,rects:r,platform:n,elements:c,middlewareData:d}=t,{element:m,padding:s=0}=Ua(e,t)||{};if(m==null)return{};let b=wi(s),v={x:a,y:o},w=br(i),C=vr(w),L=await n.getDimensions(m),y=w==="y",$=y?"top":"left",T=y?"bottom":"right",u=y?"clientHeight":"clientWidth",A=r.reference[C]+r.reference[w]-v[w]-r.floating[C],R=v[w]-r.reference[w],B=await(n.getOffsetParent==null?void 0:n.getOffsetParent(m)),N=B?B[u]:0;(!N||!await(n.isElement==null?void 0:n.isElement(B)))&&(N=c.floating[u]||r.floating[C]);let re=A/2-R/2,te=N/2-L[C]/2-1,J=Zt(b[$],te),V=Zt(b[T],te),W=N-L[C]-V,K=N/2-L[C]/2+re,q=bi(J,K,W),ae=!d.arrow&&Ha(i)!=null&&K!==q&&r.reference[C]/2-(K<J?J:V)-L[C]/2<0,se=ae?K<J?K-J:K-W:0;return{[w]:v[w]+se,data:{[w]:q,centerOffset:K-q-se,...ae&&{alignmentOffset:se}},reset:ae}}});var js=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var a,o;let{placement:i,middlewareData:r,rects:n,initialPlacement:c,platform:d,elements:m}=t,{mainAxis:s=!0,crossAxis:b=!0,fallbackPlacements:v,fallbackStrategy:w="bestFit",fallbackAxisSideDirection:C="none",flipAlignment:L=!0,...y}=Ua(e,t);if((a=r.arrow)!=null&&a.alignmentOffset)return{};let $=ka(i),T=Gt(c),u=ka(c)===c,A=await(d.isRTL==null?void 0:d.isRTL(m.floating)),R=v||(u||!L?[$o(c)]:Ps(c)),B=C!=="none";!v&&B&&R.push(...Rs(c,L,C,A));let N=[c,...R],re=await d.detectOverflow(t,y),te=[],J=((o=r.flip)==null?void 0:o.overflows)||[];if(s&&te.push(re[$]),b){let q=Ds(i,n,A);te.push(re[q[0]],re[q[1]])}if(J=[...J,{placement:i,overflows:te}],!te.every(q=>q<=0)){var V,W;let q=(((V=r.flip)==null?void 0:V.index)||0)+1,ae=N[q];if(ae&&(!(b==="alignment"?T!==Gt(ae):!1)||J.every(ge=>Gt(ge.placement)===T?ge.overflows[0]>0:!0)))return{data:{index:q,overflows:J},reset:{placement:ae}};let se=(W=J.filter(X=>X.overflows[0]<=0).sort((X,ge)=>X.overflows[1]-ge.overflows[1])[0])==null?void 0:W.placement;if(!se)switch(w){case"bestFit":{var K;let X=(K=J.filter(ge=>{if(B){let Te=Gt(ge.placement);return Te===T||Te==="y"}return!0}).map(ge=>[ge.placement,ge.overflows.filter(Te=>Te>0).reduce((Te,Re)=>Te+Re,0)]).sort((ge,Te)=>ge[1]-Te[1])[0])==null?void 0:K[0];X&&(se=X);break}case"initialPlacement":se=c;break}if(i!==se)return{reset:{placement:se}}}return{}}}};var Iu=new Set(["left","top"]);async function _u(e,t){let{placement:a,platform:o,elements:i}=e,r=await(o.isRTL==null?void 0:o.isRTL(i.floating)),n=ka(a),c=Ha(a),d=Gt(a)==="y",m=Iu.has(n)?-1:1,s=r&&d?-1:1,b=Ua(t,e),{mainAxis:v,crossAxis:w,alignmentAxis:C}=typeof b=="number"?{mainAxis:b,crossAxis:0,alignmentAxis:null}:{mainAxis:b.mainAxis||0,crossAxis:b.crossAxis||0,alignmentAxis:b.alignmentAxis};return c&&typeof C=="number"&&(w=c==="end"?C*-1:C),d?{x:w*s,y:v*m}:{x:v*m,y:w*s}}var Ns=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var a,o;let{x:i,y:r,placement:n,middlewareData:c}=t,d=await _u(t,e);return n===((a=c.offset)==null?void 0:a.placement)&&(o=c.arrow)!=null&&o.alignmentOffset?{}:{x:i+d.x,y:r+d.y,data:{...d,placement:n}}}}},Bs=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:a,y:o,placement:i,platform:r}=t,{mainAxis:n=!0,crossAxis:c=!1,limiter:d={fn:T=>{let{x:u,y:A}=T;return{x:u,y:A}}},...m}=Ua(e,t),s={x:a,y:o},b=await r.detectOverflow(t,m),v=Gt(i),w=yi(v),C=s[w],L=s[v],y=(T,u)=>bi(u+b[T==="y"?"top":"left"],u,u-b[T==="y"?"bottom":"right"]);n&&(C=y(w,C)),c&&(L=y(v,L));let $=d.fn({...t,[w]:C,[v]:L});return{...$,data:{x:$.x-a,y:$.y-o,enabled:{[w]:n,[v]:c}}}}}};var qs=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:a,rects:o,platform:i,elements:r}=t,{apply:n=()=>{},...c}=Ua(e,t),d=await i.detectOverflow(t,c),m=ka(a),s=Ha(a),b=Gt(a)==="y",{width:v,height:w}=o.floating,C,L;m==="top"||m==="bottom"?(C=m,L=s===(await(i.isRTL==null?void 0:i.isRTL(r.floating))?"start":"end")?"left":"right"):(L=m,C=s==="end"?"top":"bottom");let y=w-d.top-d.bottom,$=v-d.left-d.right,T=Zt(w-d[C],y),u=Zt(v-d[L],$),A=t.middlewareData.shift,R=!A,B=T,N=u;A!=null&&A.enabled.x&&(N=$),A!=null&&A.enabled.y&&(B=y),R&&!s&&(b?N=v-2*Ot(d.left,d.right):B=w-2*Ot(d.top,d.bottom)),await n({...t,availableWidth:N,availableHeight:B});let re=await i.getDimensions(r.floating);return v!==re.width||w!==re.height?{reset:{rects:!0}}:{}}}};function yr(){return typeof window<"u"}function Za(e){return Hs(e)?(e.nodeName||"").toLowerCase():"#document"}function ft(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Yt(e){var t;return(t=(Hs(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Hs(e){return yr()?e instanceof Node||e instanceof ft(e).Node:!1}function jt(e){return yr()?e instanceof Element||e instanceof ft(e).Element:!1}function la(e){return yr()?e instanceof HTMLElement||e instanceof ft(e).HTMLElement:!1}function Us(e){return!yr()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof ft(e).ShadowRoot}function Eo(e){let{overflow:t,overflowX:a,overflowY:o,display:i}=Nt(e);return/auto|scroll|overlay|hidden|clip/.test(t+o+a)&&i!=="inline"&&i!=="contents"}function Vs(e){return/^(table|td|th)$/.test(Za(e))}function To(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}var Ou=/transform|translate|scale|rotate|perspective|filter/,ju=/paint|layout|strict|content/,Wa=e=>!!e&&e!=="none",xi;function uo(e){let t=jt(e)?Nt(e):e;return Wa(t.transform)||Wa(t.translate)||Wa(t.scale)||Wa(t.rotate)||Wa(t.perspective)||!wr()&&(Wa(t.backdropFilter)||Wa(t.filter))||Ou.test(t.willChange||"")||ju.test(t.contain||"")}function Ws(e){let t=Ca(e);for(;la(t)&&!po(t);){if(uo(t))return t;if(To(t))return null;t=Ca(t)}return null}function wr(){return xi==null&&(xi=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),xi}function po(e){return/^(html|body|#document)$/.test(Za(e))}function Nt(e){return ft(e).getComputedStyle(e)}function Mo(e){return jt(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Ca(e){if(Za(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Us(e)&&e.host||Yt(e);return Us(t)?t.host:t}function Zs(e){let t=Ca(e);return po(t)?(e.ownerDocument||e).body:la(t)&&Eo(t)?t:Zs(t)}function sa(e,t,a){var o;t===void 0&&(t=[]),a===void 0&&(a=!0);let i=Zs(e),r=i===((o=e.ownerDocument)==null?void 0:o.body),n=ft(i);if(r){let c=xr(n);return t.concat(n,n.visualViewport||[],Eo(i)?i:[],c&&a?sa(c):[])}else return t.concat(i,sa(i,[],a))}function xr(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Ys(e){let t=Nt(e),a=parseFloat(t.width)||0,o=parseFloat(t.height)||0,i=la(e),r=i?e.offsetWidth:a,n=i?e.offsetHeight:o,c=Lo(a)!==r||Lo(o)!==n;return c&&(a=r,o=n),{width:a,height:o,$:c}}function Ci(e){return jt(e)?e:e.contextElement}function ho(e){let t=Ci(e);if(!la(t))return Kt(1);let a=t.getBoundingClientRect(),{width:o,height:i,$:r}=Ys(t),n=(r?Lo(a.width):a.width)/o,c=(r?Lo(a.height):a.height)/i;return(!n||!Number.isFinite(n))&&(n=1),(!c||!Number.isFinite(c))&&(c=1),{x:n,y:c}}var Nu=Kt(0);function Xs(e){let t=ft(e);return!wr()||!t.visualViewport?Nu:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Bu(e,t,a){return t===void 0&&(t=!1),!!a&&t&&a===ft(e)}function Ka(e,t,a,o){t===void 0&&(t=!1),a===void 0&&(a=!1);let i=e.getBoundingClientRect(),r=Ci(e),n=Kt(1);t&&(o?jt(o)&&(n=ho(o)):n=ho(e));let c=Bu(r,a,o)?Xs(r):Kt(0),d=(i.left+c.x)/n.x,m=(i.top+c.y)/n.y,s=i.width/n.x,b=i.height/n.y;if(r&&o){let v=ft(r),w=jt(o)?ft(o):o,C=v,L=xr(C);for(;L&&w!==C;){let y=ho(L),$=L.getBoundingClientRect(),T=Nt(L),u=$.left+(L.clientLeft+parseFloat(T.paddingLeft))*y.x,A=$.top+(L.clientTop+parseFloat(T.paddingTop))*y.y;d*=y.x,m*=y.y,s*=y.x,b*=y.y,d+=u,m+=A,C=ft(L),L=xr(C)}}return Va({width:s,height:b,x:d,y:m})}function kr(e,t){let a=Mo(e).scrollLeft;return t?t.left+a:Ka(Yt(e)).left+a}function Js(e,t){let a=e.getBoundingClientRect(),o=a.left+t.scrollLeft-kr(e,a),i=a.top+t.scrollTop;return{x:o,y:i}}function qu(e){let{elements:t,rect:a,offsetParent:o,strategy:i}=e,r=i==="fixed",n=Yt(o),c=t?To(t.floating):!1;if(o===n||c&&r)return a;let d={scrollLeft:0,scrollTop:0},m=Kt(1),s=Kt(0),b=la(o);if((b||!r)&&((Za(o)!=="body"||Eo(n))&&(d=Mo(o)),b)){let w=Ka(o);m=ho(o),s.x=w.x+o.clientLeft,s.y=w.y+o.clientTop}let v=n&&!b&&!r?Js(n,d):Kt(0);return{width:a.width*m.x,height:a.height*m.y,x:a.x*m.x-d.scrollLeft*m.x+s.x+v.x,y:a.y*m.y-d.scrollTop*m.y+s.y+v.y}}function Uu(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function Hu(e){let t=Mo(e),a=e.ownerDocument.body,o=Ot(e.scrollWidth,e.clientWidth,a.scrollWidth,a.clientWidth),i=Ot(e.scrollHeight,e.clientHeight,a.scrollHeight,a.clientHeight),r=-t.scrollLeft+kr(e),n=-t.scrollTop;return Nt(a).direction==="rtl"&&(r+=Ot(e.clientWidth,a.clientWidth)-o),{width:o,height:i,x:r,y:n}}var Vu=25;function Wu(e,t,a){a===void 0&&(a="viewport");let o=a==="layoutViewport",i=ft(e),r=Yt(e),n=i.visualViewport,c=r.clientWidth,d=r.clientHeight,m=0,s=0;if(n){let v=!wr()||t==="fixed";o?v||(m=-n.offsetLeft,s=-n.offsetTop):(c=n.width,d=n.height,v&&(m=n.offsetLeft,s=n.offsetTop))}if(kr(r)<=0){let v=r.ownerDocument,w=v.body,C=getComputedStyle(w),L=v.compatMode==="CSS1Compat"&&parseFloat(C.marginLeft)+parseFloat(C.marginRight)||0,y=Math.abs(r.clientWidth-w.clientWidth-L),$=getComputedStyle(r).scrollbarGutter==="stable both-edges"?y/2:y;$<=Vu&&(c-=$)}return{width:c,height:d,x:m,y:s}}function Zu(e,t){let a=Ka(e,!0,t==="fixed"),o=a.top+e.clientTop,i=a.left+e.clientLeft,r=ho(e),n=e.clientWidth*r.x,c=e.clientHeight*r.y,d=i*r.x,m=o*r.y;return{width:n,height:c,x:d,y:m}}function Ks(e,t,a){let o;if(t==="viewport"||t==="layoutViewport")o=Wu(e,a,t);else if(t==="document")o=Hu(Yt(e));else if(jt(t))o=Zu(t,a);else{let i=Xs(e);o={x:t.x-i.x,y:t.y-i.y,width:t.width,height:t.height}}return Va(o)}function Ku(e,t){let a=t.get(e);if(a)return a;let o=sa(e,[],!1).filter(c=>jt(c)&&Za(c)!=="body"),i=null,r=Nt(e).position==="fixed",n=r?Ca(e):e;for(;jt(n)&&!po(n);){let c=Nt(n),d=uo(n),m=i?i.position:r?"fixed":"";!d&&(m==="fixed"||m==="absolute"&&c.position==="static")?o=o.filter(b=>b!==n):i=c,n=Ca(n)}return t.set(e,o),o}function Gu(e){let{element:t,boundary:a,rootBoundary:o,strategy:i}=e,n=[...a==="clippingAncestors"?To(t)?[]:Ku(t,this._c):[].concat(a),o],c=Ks(t,n[0],i),d=c.top,m=c.right,s=c.bottom,b=c.left;for(let v=1;v<n.length;v++){let w=Ks(t,n[v],i);d=Ot(w.top,d),m=Zt(w.right,m),s=Zt(w.bottom,s),b=Ot(w.left,b)}return{width:m-b,height:s-d,x:b,y:d}}function Yu(e){let{width:t,height:a}=Ys(e);return{width:t,height:a}}function Xu(e,t,a){let o=la(t),i=Yt(t),r=a==="fixed",n=Ka(e,!0,r,t),c={scrollLeft:0,scrollTop:0},d=Kt(0);if((o||!r)&&((Za(t)!=="body"||Eo(i))&&(c=Mo(t)),o)){let v=Ka(t,!0,r,t);d.x=v.x+t.clientLeft,d.y=v.y+t.clientTop}!o&&i&&(d.x=kr(i));let m=i&&!o&&!r?Js(i,c):Kt(0),s=n.left+c.scrollLeft-d.x-m.x,b=n.top+c.scrollTop-d.y-m.y;return{x:s,y:b,width:n.width,height:n.height}}function ki(e){return Nt(e).position==="static"}function Gs(e,t){if(!la(e)||Nt(e).position==="fixed")return null;if(t)return t(e);let a=e.offsetParent;return Yt(e)===a&&(a=a.ownerDocument.body),a}function Qs(e,t){let a=ft(e);if(To(e))return a;if(!la(e)){let i=Ca(e);for(;i&&!po(i);){if(jt(i)&&!ki(i))return i;i=Ca(i)}return a}let o=Gs(e,t);for(;o&&Vs(o)&&ki(o);)o=Gs(o,t);return o&&po(o)&&ki(o)&&!uo(o)?a:o||Ws(e)||a}var Ju=async function(e){let t=this.getOffsetParent||Qs,a=this.getDimensions,o=await a(e.floating);return{reference:Xu(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function Qu(e){return Nt(e).direction==="rtl"}var Do={convertOffsetParentRelativeRectToViewportRelativeRect:qu,getDocumentElement:Yt,getClippingRect:Gu,getOffsetParent:Qs,getElementRects:Ju,getClientRects:Uu,getDimensions:Yu,getScale:ho,isElement:jt,isRTL:Qu};function el(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function ep(e,t,a){let o=null,i,r=Yt(e);function n(){var s;clearTimeout(i),(s=o)==null||s.disconnect(),o=null}function c(s,b){s===void 0&&(s=!1),b===void 0&&(b=1),n();let v=e.getBoundingClientRect(),{left:w,top:C,width:L,height:y}=v;if(s||t(),!L||!y)return;let $=Ao(C),T=Ao(r.clientWidth-(w+L)),u=Ao(r.clientHeight-(C+y)),A=Ao(w),B={rootMargin:-$+"px "+-T+"px "+-u+"px "+-A+"px",threshold:Ot(0,Zt(1,b))||1},N=!0;function re(te){let J=te[0].intersectionRatio;if(!el(v,e.getBoundingClientRect()))return c();if(J!==b){if(!N)return c();J?c(!1,J):i=setTimeout(()=>{c(!1,1e-7)},1e3)}N=!1}try{o=new IntersectionObserver(re,{...B,root:r.ownerDocument})}catch{o=new IntersectionObserver(re,B)}o.observe(e)}let d=ft(e),m=()=>c(a);return d.addEventListener("resize",m),c(!0),()=>{d.removeEventListener("resize",m),n()}}function tl(e,t,a,o){o===void 0&&(o={});let{ancestorScroll:i=!0,ancestorResize:r=!0,elementResize:n=typeof ResizeObserver=="function",layoutShift:c=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,m=Ci(e),s=i||r?[...m?sa(m):[],...t?sa(t):[]]:[];s.forEach($=>{i&&$.addEventListener("scroll",a),r&&$.addEventListener("resize",a)});let b=m&&c?ep(m,a,r):null,v=-1,w=null;n&&(w=new ResizeObserver($=>{let[T]=$;T&&T.target===m&&w&&t&&(w.unobserve(t),cancelAnimationFrame(v),v=requestAnimationFrame(()=>{var u;(u=w)==null||u.observe(t)})),a()}),m&&!d&&w.observe(m),t&&w.observe(t));let C,L=d?Ka(e):null;d&&y();function y(){let $=Ka(e);L&&!el(L,$)&&a(),L=$,C=requestAnimationFrame(y)}return a(),()=>{var $;s.forEach(T=>{i&&T.removeEventListener("scroll",a),r&&T.removeEventListener("resize",a)}),b?.(),($=w)==null||$.disconnect(),w=null,d&&cancelAnimationFrame(C)}}var al=Ns;var ol=Bs,rl=js,zi=qs;var il=Os;var nl=(e,t,a)=>{let o=new Map,i=a??{},r={...Do,...i.platform,_c:o};return _s(e,t,{...i,platform:r})};function sl(e){return tp(e)}function Si(e){return e.assignedSlot?e.assignedSlot:e.parentNode instanceof ShadowRoot?e.parentNode.host:e.parentNode}function tp(e){for(let t=e;t;t=Si(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Si(e);t;t=Si(t)){if(!(t instanceof Element))continue;let a=getComputedStyle(t);if(a.display!=="contents"&&(a.position!=="static"||uo(a)||t.tagName==="BODY"))return t}return null}function ll(e){return e!==null&&typeof e=="object"&&"getBoundingClientRect"in e&&("contextElement"in e?e instanceof Element:!0)}var ap=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),Oe=class extends Ce{constructor(){super(...arguments),this.localize=new He(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),a=this.placement.includes("top")||this.placement.includes("bottom"),o=0,i=0,r=0,n=0,c=0,d=0,m=0,s=0;a?e.top<t.top?(o=e.left,i=e.bottom,r=e.right,n=e.bottom,c=t.left,d=t.top,m=t.right,s=t.top):(o=t.left,i=t.bottom,r=t.right,n=t.bottom,c=e.left,d=e.top,m=e.right,s=e.top):e.left<t.left?(o=e.right,i=e.top,r=t.left,n=t.top,c=e.right,d=e.bottom,m=t.left,s=t.bottom):(o=t.right,i=t.top,r=e.left,n=e.top,c=t.right,d=t.bottom,m=e.left,s=e.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${o}px`),this.style.setProperty("--hover-bridge-top-left-y",`${i}px`),this.style.setProperty("--hover-bridge-top-right-x",`${r}px`),this.style.setProperty("--hover-bridge-top-right-y",`${n}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${m}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${s}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=ap,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),e.has("active")&&(this.active?this.start():this.stop()),e.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchor instanceof Element||ll(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let e=tl(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){e();return}this.cleanup=e}async stop(){return new Promise(e=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let e=[al({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?e.push(zi({apply:({rects:o})=>{let i=this.sync==="width"||this.sync==="both",r=this.sync==="height"||this.sync==="both";this.popup.style.width=i?`${o.reference.width}px`:"",this.popup.style.height=r?`${o.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!ll(this.anchor)&&this.boundary==="scroll"&&(t=sa(this.anchorEl).filter(o=>o instanceof Element)),this.flip&&e.push(rl({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&e.push(ol({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?e.push(zi({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:o,availableHeight:i})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${i}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${o}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&e.push(il({element:this.arrowEl,padding:this.arrowPadding}));let a=this.SUPPORTS_POPOVER?o=>Do.getOffsetParent(o,sl):Do.getOffsetParent;nl(this.anchorEl,this.popup,{placement:this.placement,middleware:e,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Do,getOffsetParent:a}}).then(({x:o,y:i,middlewareData:r,placement:n})=>{let c=this.localize.dir()==="rtl",d={top:"bottom",right:"left",bottom:"top",left:"right"}[n.split("-")[0]];if(this.setAttribute("data-current-placement",n),Object.assign(this.popup.style,{left:`${o}px`,top:`${i}px`}),this.arrow){let m=r.arrow.x,s=r.arrow.y,b="",v="",w="",C="";if(this.arrowPlacement==="start"){let L=typeof m=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";b=typeof s=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",v=c?L:"",C=c?"":L}else if(this.arrowPlacement==="end"){let L=typeof m=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";v=c?"":L,C=c?L:"",w=typeof s=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(C=typeof m=="number"?"calc(50% - var(--arrow-size-diagonal))":"",b=typeof s=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(C=typeof m=="number"?`${m}px`:"",b=typeof s=="number"?`${s}px`:"");Object.assign(this.arrowEl.style,{top:b,right:v,bottom:w,left:C,[d]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new As)}render(){return de`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${$e({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${$e({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?de`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};Oe.css=Es;h([xe(".popup")],Oe.prototype,"popup",2);h([xe(".arrow")],Oe.prototype,"arrowEl",2);h([z({attribute:!1,type:Boolean})],Oe.prototype,"SUPPORTS_POPOVER",2);h([z()],Oe.prototype,"anchor",2);h([z({type:Boolean,reflect:!0})],Oe.prototype,"active",2);h([z({reflect:!0})],Oe.prototype,"placement",2);h([z()],Oe.prototype,"boundary",2);h([z({type:Number})],Oe.prototype,"distance",2);h([z({type:Number})],Oe.prototype,"skidding",2);h([z({type:Boolean})],Oe.prototype,"arrow",2);h([z({attribute:"arrow-placement"})],Oe.prototype,"arrowPlacement",2);h([z({attribute:"arrow-padding",type:Number})],Oe.prototype,"arrowPadding",2);h([z({type:Boolean})],Oe.prototype,"flip",2);h([z({attribute:"flip-fallback-placements",converter:{fromAttribute:e=>e.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:e=>e.join(" ")}})],Oe.prototype,"flipFallbackPlacements",2);h([z({attribute:"flip-fallback-strategy"})],Oe.prototype,"flipFallbackStrategy",2);h([z({type:Object})],Oe.prototype,"flipBoundary",2);h([z({attribute:"flip-padding",type:Number})],Oe.prototype,"flipPadding",2);h([z({type:Boolean})],Oe.prototype,"shift",2);h([z({type:Object})],Oe.prototype,"shiftBoundary",2);h([z({attribute:"shift-padding",type:Number})],Oe.prototype,"shiftPadding",2);h([z({attribute:"auto-size"})],Oe.prototype,"autoSize",2);h([z()],Oe.prototype,"sync",2);h([z({type:Object})],Oe.prototype,"autoSizeBoundary",2);h([z({attribute:"auto-size-padding",type:Number})],Oe.prototype,"autoSizePadding",2);h([z({attribute:"hover-bridge",type:Boolean})],Oe.prototype,"hoverBridge",2);Oe=h([ye("wa-popup")],Oe);function Mt(e,t){return new Promise(a=>{function o(i){i.target===e&&(e.removeEventListener(t,o),a())}e.addEventListener(t,o)})}function cl(e,t){for(;t;){if(t===e)return!0;t instanceof Element&&t.assignedSlot?t=t.assignedSlot:t.parentNode?t=t.parentNode:t instanceof ShadowRoot?t=t.host:t=null}return!1}var Ke=class extends Ce{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=e=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||e.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=e=>{e.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=e=>{this.hasTrigger("manual")||e.key==="Escape"&&this.open&&qa(this)&&(e.preventDefault(),e.stopPropagation(),this.hide())},this.handleDocumentClick=e=>{this.hasTrigger("manual")||this.anchor&&e.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=e=>{let t=e.relatedTarget,a=!!(t&&this.anchor&&cl(this.anchor,t)),o=!!(t&&cl(this,t));a||o||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=wa("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),na(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(e){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(e)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(e){return this.trigger.split(" ").includes(e)}addToAriaLabelledBy(e,t){let o=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);o.includes(t)||(o.push(t),e.setAttribute("aria-labelledby",o.join(" ")))}removeFromAriaLabelledBy(e,t){let i=(e.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(r=>r!==t);i.length>0?e.setAttribute("aria-labelledby",i.join(" ")):e.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let e=new Ut;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),lo(this)),this.body.hidden=!1,this.popup.active=!0,await yt(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Wt)}else{let e=new Ht;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),na(this),await yt(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Vt)}}handleForChange(){let e=this.getRootNode?.();if(!e)return;let t=this.for?e.getElementById?.(this.for):null,a=this.anchor;if(t===a)return;this.dismissedByPress=!1;let{signal:o}=this.eventController;t&&(this.addToAriaLabelledBy(t,this.id),t.addEventListener("blur",this.handleBlur,{capture:!0,signal:o}),t.addEventListener("focus",this.handleFocus,{capture:!0,signal:o}),t.addEventListener("click",this.handleClick,{signal:o}),t.addEventListener("pointerdown",this.handlePointerDown,{signal:o}),t.addEventListener("mouseover",this.handleMouseOver,{signal:o}),t.addEventListener("mouseout",this.handleMouseOut,{signal:o})),a&&(this.removeFromAriaLabelledBy(a,this.id),a.removeEventListener("blur",this.handleBlur,{capture:!0}),a.removeEventListener("focus",this.handleFocus,{capture:!0}),a.removeEventListener("click",this.handleClick),a.removeEventListener("pointerdown",this.handlePointerDown),a.removeEventListener("mouseover",this.handleMouseOver),a.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=t}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,Mt(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Mt(this,"wa-after-hide")}render(){return de`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${$e({tooltip:!0,"tooltip-open":this.open})}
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
    `}};Ke.css=Ls;Ke.dependencies={"wa-popup":Oe};h([xe("slot:not([name])")],Ke.prototype,"defaultSlot",2);h([xe(".body")],Ke.prototype,"body",2);h([xe("wa-popup")],Ke.prototype,"popup",2);h([z()],Ke.prototype,"placement",2);h([z({type:Boolean,reflect:!0})],Ke.prototype,"disabled",2);h([z({type:Number})],Ke.prototype,"distance",2);h([z({type:Boolean,reflect:!0})],Ke.prototype,"open",2);h([z({type:Number})],Ke.prototype,"skidding",2);h([z({attribute:"show-delay",type:Number})],Ke.prototype,"showDelay",2);h([z({attribute:"hide-delay",type:Number})],Ke.prototype,"hideDelay",2);h([z()],Ke.prototype,"trigger",2);h([z({attribute:"without-arrow",type:Boolean,reflect:!0})],Ke.prototype,"withoutArrow",2);h([z()],Ke.prototype,"for",2);h([_e()],Ke.prototype,"anchor",2);h([ve("open",{waitUntilFirstUpdate:!0})],Ke.prototype,"handleOpenChange",1);h([ve("for")],Ke.prototype,"handleForChange",1);h([ve(["distance","placement","skidding"])],Ke.prototype,"handleOptionsChange",1);h([ve("disabled")],Ke.prototype,"handleDisabledChange",1);Ke=h([ye("wa-tooltip")],Ke);var dl=me`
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
`;var $i=new Set,ct=class extends Ce{constructor(){super(...arguments),this.anchor=null,this.placement="top",this.open=!1,this.distance=8,this.skidding=0,this.for=null,this.withoutArrow=!1,this.eventController=new AbortController,this.pressStartedInside=!1,this.handleAnchorClick=()=>{this.open=!this.open},this.handleBodyClick=e=>{e.target.closest('[data-popover="close"]')&&(e.stopPropagation(),this.open=!1,this.focusAnchor())},this.handleDocumentKeyDown=e=>{e.key==="Escape"&&this.open&&qa(this)&&(e.preventDefault(),e.stopPropagation(),this.open=!1,this.focusAnchor())},this.handleDocumentPointerDown=e=>{this.pressStartedInside=e.composedPath().includes(this)},this.handleDocumentClick=e=>{let t=this.pressStartedInside;this.pressStartedInside=!1,!t&&(this.anchor instanceof Element&&e.composedPath().includes(this.anchor)||e.composedPath().includes(this)||(this.open=!1))}}connectedCallback(){super.connectedCallback(),this.id||(this.id=wa("wa-popover-")),this.eventController.signal.aborted&&(this.eventController=new AbortController),this.for&&this.anchor&&(this.anchor=null,this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0}),na(this),this.eventController.abort(),this.anchor instanceof Element&&this.removeTriggerAria(this.anchor)}firstUpdated(e){super.firstUpdated(e),this.open&&(this.dialog.show(),this.popup.active=!0,this.popup.reposition())}updated(e){e.has("open")&&this.customStates.set("open",this.open),(e.has("open")||e.has("anchor"))&&this.anchor instanceof Element&&this.syncTriggerAria(this.anchor)}getTriggerAriaTarget(e){return e.localName==="wa-button"?e.shadowRoot?.querySelector('[part~="button"]')??e:e}async syncTriggerAria(e){if(e.localName==="wa-button"&&(await customElements.whenDefined("wa-button"),await e.updateComplete),e!==this.anchor||!this.isConnected)return;let t=this.getTriggerAriaTarget(e);t.setAttribute("aria-haspopup","dialog"),t.setAttribute("aria-expanded",this.open?"true":"false")}removeTriggerAria(e){let t=this.getTriggerAriaTarget(e);t.removeAttribute("aria-haspopup"),t.removeAttribute("aria-expanded")}focusAnchor(){(this.anchor instanceof HTMLElement||this.anchor instanceof SVGElement)&&this.anchor.focus({preventScroll:!0})}async handleOpenChange(){if(this.open){let e=new Ut;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1;return}$i.forEach(t=>t.open=!1),document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0,signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),this.dialog.setAttribute("open",""),this.popup.active=!0,$i.add(this),lo(this),requestAnimationFrame(()=>{let t=this.querySelector("[autofocus]");t&&typeof t.focus=="function"?t.focus({preventScroll:!0}):this.dialog.focus({preventScroll:!0})}),await yt(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Wt)}else{let e=new Ht;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0}),document.removeEventListener("click",this.handleDocumentClick),this.pressStartedInside=!1,$i.delete(this),na(this),await yt(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.dialog.close(),this.dispatchEvent(new Vt)}}handleForChange(){let e=this.getRootNode();if(!e)return;let t=this.for?e.getElementById(this.for):null,a=this.anchor;if(t===a)return;let{signal:o}=this.eventController;t&&t.addEventListener("click",this.handleAnchorClick,{signal:o}),a instanceof Element&&(a.removeEventListener("click",this.handleAnchorClick),this.removeTriggerAria(a)),this.anchor=t,this.for&&!t&&console.warn(`A popover was assigned to an element with an ID of "${this.for}" but the element could not be found.`,this)}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}async show(){if(!this.open)return this.open=!0,Mt(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,Mt(this,"wa-after-hide")}render(){return de`
      <dialog part="dialog" class="dialog">
        <wa-popup
          part="popup"
          exportparts="
            popup:popup__popup,
            arrow:popup__arrow
          "
          class=${$e({popover:!0,"popover-open":this.open})}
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
    `}};ct.css=dl;ct.dependencies={"wa-popup":Oe};h([xe("dialog")],ct.prototype,"dialog",2);h([xe(".body")],ct.prototype,"body",2);h([xe("wa-popup")],ct.prototype,"popup",2);h([_e()],ct.prototype,"anchor",2);h([z()],ct.prototype,"placement",2);h([z({type:Boolean,reflect:!0})],ct.prototype,"open",2);h([z({type:Number})],ct.prototype,"distance",2);h([z({type:Number})],ct.prototype,"skidding",2);h([z()],ct.prototype,"for",2);h([z({attribute:"without-arrow",type:Boolean,reflect:!0})],ct.prototype,"withoutArrow",2);h([ve("open",{waitUntilFirstUpdate:!0})],ct.prototype,"handleOpenChange",1);h([ve("for")],ct.prototype,"handleForChange",1);h([ve(["distance","placement","skidding"])],ct.prototype,"handleOptionsChange",1);ct=h([ye("wa-popover")],ct);var ul=me`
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
`;var za=class extends Ce{constructor(){super(...arguments),this.variant="brand",this.appearance="accent",this.pill=!1,this.attention="none"}render(){return de`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}};za.css=[ba,ul];h([z({reflect:!0})],za.prototype,"variant",2);h([z({reflect:!0})],za.prototype,"appearance",2);h([z({type:Boolean,reflect:!0})],za.prototype,"pill",2);h([z({reflect:!0})],za.prototype,"attention",2);za=h([ye("wa-badge")],za);var pl=me`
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
`;var Dt=class extends Ce{constructor(){super(...arguments),this.hasSlotController=new st(this,"footer","header","media","header-actions","footer-actions","actions"),this.appearance="outlined",this.withHeader=!1,this.withMedia=!1,this.withFooter=!1,this.withHeaderActions=!1,this.withFooterActions=!1,this.orientation="vertical"}willUpdate(e){this.withHeader=this.hasSlotController.test("header","withHeader"),this.withMedia=this.hasSlotController.test("media","withMedia"),this.withFooter=this.hasSlotController.test("footer","withFooter"),super.willUpdate(e)}render(){if(this.orientation==="horizontal")return de`
        <slot name="media" part="media" class="media"></slot>
        <div part="body" class="body"><slot></slot></div>
        <slot name="actions" part="actions" class="actions"></slot>
      `;let e=this.hasSlotController.test("header-actions","withHeaderActions"),t=this.hasSlotController.test("footer-actions","withFooterActions");return de`
      <slot name="media" part="media" class="media"></slot>

      <div
        part="header"
        class=${$e({header:!0,"has-actions":e})}
      >
        <slot name="header"></slot>
        <slot name="header-actions"></slot>
      </div>

      <div part="body" class="body"><slot></slot></div>

      <div
        part="footer"
        class=${$e({footer:!0,"has-actions":t})}
      >
        <slot name="footer"></slot>
        <slot name="footer-actions"></slot>
      </div>
    `}};Dt.css=[Qe,pl];h([z({reflect:!0})],Dt.prototype,"appearance",2);h([z({attribute:"with-header",type:Boolean,reflect:!0})],Dt.prototype,"withHeader",2);h([z({attribute:"with-media",type:Boolean,reflect:!0})],Dt.prototype,"withMedia",2);h([z({attribute:"with-footer",type:Boolean,reflect:!0})],Dt.prototype,"withFooter",2);h([z({attribute:"with-header-actions",type:Boolean,reflect:!0})],Dt.prototype,"withHeaderActions",2);h([z({attribute:"with-footer-actions",type:Boolean,reflect:!0})],Dt.prototype,"withFooterActions",2);h([z({reflect:!0})],Dt.prototype,"orientation",2);Dt=h([ye("wa-card")],Dt);Dt.disableWarning?.("change-in-update");var hl=me`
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
`;var mt=class extends Ce{constructor(){super(...arguments),this.localize=new He(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(t=>{for(let a of t)a.type==="attributes"&&a.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(e){e.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(e){e.composedPath().some(o=>{if(!(o instanceof HTMLElement))return!1;let i=o.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(i)?!0:o instanceof Be?!("disabled"in o)||!o.disabled:!1})||(e.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.open?this.hide():this.show()),(e.key==="ArrowUp"||e.key==="ArrowLeft")&&(e.preventDefault(),this.hide()),(e.key==="ArrowDown"||e.key==="ArrowRight")&&(e.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(a=>{a!==this&&a.open&&(a.open=!1)})}async handleOpenChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.open){this.details.open=!0;let t=new Ut;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let a=co(getComputedStyle(this.body).getPropertyValue("--show-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await xa(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:a,easing:o}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Wt)}else{let t=new Ht;if(this.dispatchEvent(t),t.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let a=co(getComputedStyle(this.body).getPropertyValue("--hide-duration")),o=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await xa(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:a,easing:o}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Vt)}}async show(){if(!(this.open||this.disabled))return this.open=!0,Mt(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,Mt(this,"wa-after-hide")}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return de`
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
          class=${$e({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};mt.css=hl;h([xe("details")],mt.prototype,"details",2);h([xe("summary")],mt.prototype,"header",2);h([xe(".body")],mt.prototype,"body",2);h([xe(".expand-icon-slot")],mt.prototype,"expandIconSlot",2);h([_e()],mt.prototype,"isAnimating",2);h([z({type:Boolean,reflect:!0})],mt.prototype,"open",2);h([z()],mt.prototype,"summary",2);h([z({reflect:!0})],mt.prototype,"name",2);h([z({type:Boolean,reflect:!0})],mt.prototype,"disabled",2);h([z({reflect:!0})],mt.prototype,"appearance",2);h([z({attribute:"icon-placement",reflect:!0})],mt.prototype,"iconPlacement",2);h([ve("open",{waitUntilFirstUpdate:!0})],mt.prototype,"handleOpenChange",1);mt=h([ye("wa-details")],mt);var ml=class extends Event{constructor(e){super("wa-after-collapse",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};var fl=class extends Event{constructor(e){super("wa-after-expand",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};var gl=class extends Event{constructor(e){super("wa-collapse",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};var vl=class extends Event{constructor(e){super("wa-expand",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=e}};var bl=me`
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
`;var Pt=class extends Ce{constructor(){super(...arguments),this.mode="multiple",this.iconPlacement="end",this.headingLevel="3",this.appearance="outlined"}getAllItems(){return this.defaultSlot.assignedElements({flatten:!0}).filter(e=>e.tagName.toLowerCase()==="wa-accordion-item")}getFocusableItems(){return this.getAllItems().filter(e=>!e.disabled)}ownsItem(e){return e.closest("wa-accordion")===this}handleSlotChange(){if(this.didSSR){let e=[];if(this.getAllItems().forEach(t=>{t.didSSR&&!t.hasUpdated&&e.push(t.updateComplete)}),e.length>0){Promise.allSettled(e).then(()=>{this.handleSlotChange()});return}}this.syncIconPlacement(),this.syncHeadingLevel(),this.syncAppearance()}handleKeyDown(e){let t=this.getFocusableItems();if(!t.length)return;let o=e.composedPath().find(n=>n instanceof Element&&n.tagName.toLowerCase()==="wa-accordion-item");if(!o||!this.ownsItem(o))return;let i=t.findIndex(n=>n===o),r=i;switch(e.key){case"ArrowDown":e.preventDefault(),r=(i+1)%t.length;break;case"ArrowUp":e.preventDefault(),r=(i-1+t.length)%t.length;break;case"Home":e.preventDefault(),r=0;break;case"End":e.preventDefault(),r=t.length-1;break;default:return}t[r].focus()}syncIconPlacement(){this.getAllItems().forEach(e=>e.iconPlacement=this.iconPlacement)}syncHeadingLevel(){this.getAllItems().forEach(e=>e.headingLevel=this.headingLevel)}syncAppearance(){this.getAllItems().forEach(e=>e.appearance=this.appearance)}async handleItemTrigger(e){let{item:t}=e.detail;if(this.ownsItem(t)&&(e.stopPropagation(),!t.disabled))if(t.expanded){if(this.mode==="single")return;let a=new gl({item:t});if(this.dispatchEvent(a),a.defaultPrevented)return;await t.collapse(),this.dispatchEvent(new ml({item:t}))}else{(this.mode==="single"||this.mode==="single-collapsible")&&this.getAllItems().filter(o=>o!==t&&o.expanded).forEach(o=>o.collapse());let a=new vl({item:t});if(this.dispatchEvent(a),a.defaultPrevented)return;await t.expand(),this.dispatchEvent(new fl({item:t}))}}expandAll(){this.mode==="single"||this.mode==="single-collapsible"||this.getAllItems().filter(e=>!e.disabled&&!e.expanded).forEach(e=>e.expand())}collapseAll(){this.getAllItems().filter(e=>e.expanded).forEach(e=>e.collapse())}render(){return de`
      <slot
        @slotchange=${this.handleSlotChange}
        @wa-accordion-item-trigger=${this.handleItemTrigger}
        @keydown=${this.handleKeyDown}
      ></slot>
    `}};Pt.css=bl;h([xe("slot")],Pt.prototype,"defaultSlot",2);h([z({reflect:!0})],Pt.prototype,"mode",2);h([z({attribute:"icon-placement",reflect:!0})],Pt.prototype,"iconPlacement",2);h([z({attribute:"heading-level",reflect:!0})],Pt.prototype,"headingLevel",2);h([z({reflect:!0})],Pt.prototype,"appearance",2);h([ve("iconPlacement",{waitUntilFirstUpdate:!0})],Pt.prototype,"syncIconPlacement",1);h([ve("headingLevel",{waitUntilFirstUpdate:!0})],Pt.prototype,"syncHeadingLevel",1);h([ve("appearance",{waitUntilFirstUpdate:!0})],Pt.prototype,"syncAppearance",1);Pt=h([ye("wa-accordion")],Pt);var yl=class extends Event{constructor(){super("wa-accordion-item-collapsed",{bubbles:!1,cancelable:!1,composed:!1})}};var wl=class extends Event{constructor(){super("wa-accordion-item-expanded",{bubbles:!1,cancelable:!1,composed:!1})}};var xl=class extends Event{constructor(e){super("wa-accordion-item-trigger",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};var kl=me`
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
`;var wt=class extends Ce{constructor(){super(...arguments),this.animationGeneration=0,this.localize=new He(this),this.isAnimating=!1,this.label="",this.expanded=!1,this.disabled=!1,this.headingLevel="3",this.iconPlacement="end",this.appearance="outlined"}firstUpdated(e){super.firstUpdated(e),this.body.style.height=this.expanded?"auto":"0"}updated(){this.customStates.set("animating",this.isAnimating)}handleTriggerClick(){this.disabled||this.dispatchEvent(new xl({item:this}))}handleTriggerKeyDown(e){(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.handleTriggerClick())}async handleExpandedChange(){this.animationGeneration++;let e=this.animationGeneration;if(this.expanded){this.isAnimating=!0;let t=co(getComputedStyle(this.body).getPropertyValue("--show-duration")||"200ms"),a=getComputedStyle(this.body).getPropertyValue("--easing")||"ease";if(await xa(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:t,easing:a}),this.animationGeneration!==e)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new wl)}else{this.isAnimating=!0;let t=co(getComputedStyle(this.body).getPropertyValue("--hide-duration")||"200ms"),a=getComputedStyle(this.body).getPropertyValue("--easing")||"ease";if(await xa(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:t,easing:a}),this.animationGeneration!==e)return;this.body.style.height="0",this.isAnimating=!1,this.dispatchEvent(new yl)}}async expand(){if(!(this.expanded||this.disabled))return this.expanded=!0,Mt(this,"wa-accordion-item-expanded")}async collapse(){if(!(!this.expanded||this.disabled))return this.expanded=!1,Mt(this,"wa-accordion-item-collapsed")}async toggle(){return this.expanded?this.collapse():this.expand()}focus(e){this.triggerButton?.focus(e)}renderHeadingWrapper(e){let t=parseInt(this.headingLevel,10);switch(t>=1&&t<=6?t:3){case 1:return de`<h1 part="heading">${e}</h1>`;case 2:return de`<h2 part="heading">${e}</h2>`;case 4:return de`<h4 part="heading">${e}</h4>`;case 5:return de`<h5 part="heading">${e}</h5>`;case 6:return de`<h6 part="heading">${e}</h6>`;default:return de`<h3 part="heading">${e}</h3>`}}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl",t=de`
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
    `;return de`
      <div part="base accordion-item">
        ${this.headingLevel==="none"?t:this.renderHeadingWrapper(t)}
        <div
          part="panel"
          id="panel"
          class=${$e({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="trigger"
        >
          <slot part="content" class="content"></slot>
        </div>
      </div>
    `}};wt.css=kl;h([xe(".body")],wt.prototype,"body",2);h([xe('[part~="button"]')],wt.prototype,"triggerButton",2);h([_e()],wt.prototype,"isAnimating",2);h([z()],wt.prototype,"label",2);h([z({type:Boolean,reflect:!0})],wt.prototype,"expanded",2);h([z({type:Boolean,reflect:!0})],wt.prototype,"disabled",2);h([z({attribute:"heading-level",reflect:!0})],wt.prototype,"headingLevel",2);h([z({attribute:"icon-placement",reflect:!0})],wt.prototype,"iconPlacement",2);h([z({reflect:!0})],wt.prototype,"appearance",2);h([ve("expanded",{waitUntilFirstUpdate:!0})],wt.prototype,"handleExpandedChange",1);wt=h([ye("wa-accordion-item")],wt);var Cl=me`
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
`;var Po=null,Cr=0;function op(){if(Cr+=1,Po||typeof document>"u")return;let e=document.createElement("div");e.id=wa("wa-toast-live-region-"),e.setAttribute("data-wa-toast-live-region",""),e.style.cssText=`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    white-space: nowrap;
    clip-path: inset(50%);
    pointer-events: none;
    top: 0;
    left: 0;
  `,document.body.append(e),Po=e}function rp(){Cr=Math.max(0,Cr-1),!(Cr>0)&&(Po?.remove(),Po=null)}function ip(e,t){if(typeof document>"u")return;let a=Po;if(!a)return;let o=e.trim();if(!o)return;let i=document.createElement("div");i.setAttribute("role",t==="danger"?"alert":"status"),i.setAttribute("aria-live",t==="danger"?"assertive":"polite"),i.setAttribute("aria-atomic","true"),a.append(i),requestAnimationFrame(()=>{requestAnimationFrame(()=>{i.textContent=o})}),setTimeout(()=>i.remove(),1e3)}var mo=class extends Ce{constructor(){super(...arguments),this.activatedToastItems=new WeakSet,this.positionCache=new Map,this.placement="top-end",this.handleDocumentKeyDown=async e=>{if(await new Promise(t=>setTimeout(t)),e.key==="Escape"&&!e.defaultPrevented){let t=this.getToastItems();t.length>0&&(e.preventDefault(),t[t.length-1]?.hide())}},this.handleAfterHide=async e=>{let t=e.target;t.parentElement===this&&(this.capturePositions(),t.remove(),await this.animatePositions()),this.getToastItems().length===0&&this.hideStack()}}connectedCallback(){super.connectedCallback(),this.popover="manual",op(),document.addEventListener("keydown",this.handleDocumentKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener?.("keydown",this.handleDocumentKeyDown),rp()}handleSlotChange(){let e=this.getToastItems(),t=[];e.forEach(a=>{this.activatedToastItems.has(a)||t.push(a)}),t.length>0&&(this.capturePositions(),t.forEach(a=>{this.activatedToastItems.add(a),this.showStack(),a.startTimer(),this.announceToastItem(a)}),requestAnimationFrame(()=>this.animatePositions()))}announceToastItem(e){ip(e.textContent??"",e.variant)}getToastItems(){return[...this.querySelectorAll(":scope > wa-toast-item")]}capturePositions(){this.positionCache.clear();for(let e of this.getToastItems())this.positionCache.set(e,e.getBoundingClientRect())}async animatePositions(){if($s()){this.positionCache.clear();return}let e=[];for(let t of this.getToastItems()){let a=this.positionCache.get(t);if(!a)continue;let o=t.getBoundingClientRect(),i=a.top-o.top;if(Math.abs(i)>1){let r=xa(t,[{transform:`translateY(${i}px)`},{transform:"translateY(0)"}],{duration:200,easing:"cubic-bezier(0.2, 0, 0, 1)"});e.push(r)}}this.positionCache.clear(),await Promise.all(e)}showStack(){this.matches(":popover-open")||(this.showPopover(),this.customStates.set("visible",!0))}hideStack(){this.matches(":popover-open")&&(this.hidePopover(),this.customStates.set("visible",!1))}async create(e,t){let a={allowHtml:!1,duration:5e3,variant:"neutral",size:"m",...t},o=document.createElement("wa-toast-item");if(o.variant=a.variant,o.size=a.size,o.duration=a.duration,a.allowHtml?o.innerHTML=e:o.textContent=e,a.icon){let i=document.createElement("wa-icon");i.setAttribute("slot","icon"),typeof a.icon=="string"?i.setAttribute("name",a.icon):(i.setAttribute("name",a.icon.name),a.icon.library&&i.setAttribute("library",a.icon.library),a.icon.family&&i.setAttribute("family",a.icon.family),a.icon.variant&&i.setAttribute("variant",a.icon.variant)),o.prepend(i)}return this.activatedToastItems.add(o),this.capturePositions(),this.showStack(),this.prepend(o),await o.updateComplete,this.animatePositions(),o.startTimer(),this.announceToastItem(o),o}render(){return de`
      <div part="stack" class="stack" @wa-after-hide=${this.handleAfterHide}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};mo.css=Cl;h([xe(".stack")],mo.prototype,"stack",2);h([z({reflect:!0})],mo.prototype,"placement",2);mo=h([ye("wa-toast")],mo);var zl=me`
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
`;var Bt=class extends Ce{constructor(){super(...arguments),this.hasSlotController=new st(this,"icon"),this.localize=new He(this),this.animationFrame=null,this.startTime=null,this.isHovering=!1,this.isFocused=!1,this.timeLeft=100,this.variant="neutral",this.size="m",this.duration=5e3,this.withIcon=!1,this.tick=()=>{if(!this.startTime)return;let e=performance.now()-this.startTime,t=Math.min(e/this.duration,1);this.timeLeft=100*(1-t),t<1?this.animationFrame=requestAnimationFrame(this.tick):this.hide()},this.handlePointerEnter=e=>{(e.pointerType==="mouse"||e.pointerType==="pen")&&(this.isHovering=!0,this.pauseTimer())},this.handlePointerLeave=()=>{this.isHovering&&(this.isHovering=!1,this.resumeTimer())},this.handleFocusIn=()=>{this.isFocused=!0,this.pauseTimer()},this.handleFocusOut=()=>{this.isFocused=!1,this.resumeTimer()}}handleSizeChange(){nt(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener("pointerenter",this.handlePointerEnter),this.addEventListener("pointerleave",this.handlePointerLeave)}disconnectedCallback(){super.disconnectedCallback(),this.stopTimer(),this.removeEventListener("pointerenter",this.handlePointerEnter),this.removeEventListener("pointerleave",this.handlePointerLeave)}async startTimer(){let e=new Ut;this.dispatchEvent(e),!e.defaultPrevented&&(await this.updateComplete,await yt(this.toastItemElement,"show"),this.dispatchEvent(new Wt),this.duration>0&&Number.isFinite(this.duration)&&(this.startTime=performance.now(),this.timeLeft=100,this.tick()))}stopTimer(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}async hide(){this.stopTimer();let e=new Ht;this.dispatchEvent(e),!e.defaultPrevented&&(await yt(this.toastItemElement,"hide"),this.dispatchEvent(new Vt),this.remove())}handleCloseClick(){this.hide()}pauseTimer(){this.stopTimer(),this.timeLeft=100}resumeTimer(){!this.isHovering&&!this.isFocused&&this.duration>0&&(this.startTime=performance.now(),this.tick())}render(){let e=this.hasUpdated?this.hasSlotController.test("icon"):this.withIcon,t=this.duration>0;return de`
      <div
        part="toast-item"
        class=${$e({"toast-item":!0,"toast-item--has-icon":e,"toast-item--has-duration":t})}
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
    `}};Bt.css=[zl,ba,Qe];h([xe(".toast-item")],Bt.prototype,"toastItemElement",2);h([_e()],Bt.prototype,"timeLeft",2);h([z({reflect:!0})],Bt.prototype,"variant",2);h([z({reflect:!0})],Bt.prototype,"size",2);h([ve("size")],Bt.prototype,"handleSizeChange",1);h([z({type:Number})],Bt.prototype,"duration",2);h([z({attribute:"with-icon",type:Boolean})],Bt.prototype,"withIcon",2);Bt=h([ye("wa-toast-item")],Bt);var Sl=me`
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
`;var $l="important",np=" !"+$l,Li=so(class extends ya{constructor(e){if(super(e),e.type!==_t.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,a)=>{let o=e[a];return o==null?t:t+`${a=a.includes("-")?a:a.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){let{style:a}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let o of this.ft)t[o]==null&&(this.ft.delete(o),o.includes("-")?a.removeProperty(o):a[o]=null);for(let o in t){let i=t[o];if(i!=null){this.ft.add(o);let r=typeof i=="string"&&i.endsWith(np);o.includes("-")||r?a.setProperty(o,r?i.slice(0,-11):i,r?$l:""):a[o]=i}}return ht}});var Sa=class extends Ce{constructor(){super(...arguments),this.localize=new He(this),this.value=0,this.label=""}updated(e){if(super.updated(e),e.has("value")){let t=parseFloat(getComputedStyle(this.indicator).getPropertyValue("r")),a=2*Math.PI*t,o=a-this.value/100*a;this.indicatorOffset=`${o}px`}}render(){return de`
      <div
        part="base progress-ring"
        class="progress-ring"
        role="progressbar"
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-describedby="label"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${this.value}"
        style=${Li({"--percentage":this.value/100})}
      >
        <svg class="image">
          <circle part="track" class="track"></circle>
          <circle
            part="indicator"
            class="indicator"
            style=${Li({"stroke-dashoffset":this.indicatorOffset})}
          ></circle>
        </svg>

        <slot id="label" part="label" class="label"></slot>
      </div>
    `}};Sa.css=Sl;h([xe(".indicator")],Sa.prototype,"indicator",2);h([_e()],Sa.prototype,"indicatorOffset",2);h([z({type:Number,reflect:!0})],Sa.prototype,"value",2);h([z()],Sa.prototype,"label",2);Sa=h([ye("wa-progress-ring")],Sa);Sa.disableWarning?.("change-in-update");var Ll=me`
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
`;var $a=class extends Ce{constructor(){super(...arguments),this.variant="brand",this.size="m"}handleSizeChange(){nt(this.localName,this.size)}render(){return de`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}};$a.css=[Ll,ba,Qe];h([z({reflect:!0})],$a.prototype,"variant",2);h([z({reflect:!0})],$a.prototype,"appearance",2);h([z({reflect:!0})],$a.prototype,"size",2);h([ve("size")],$a.prototype,"handleSizeChange",1);$a=h([ye("wa-callout")],$a);var Al=me`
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
`;var Ga=class extends Ce{constructor(){super(...arguments),this.localize=new He(this),this.value=0,this.indeterminate=!1,this.label=""}willUpdate(e){this.style==null&&this.setStyleProperty("--percentage",`${gi(this.value,0,100)}%`),super.willUpdate(e)}updated(e){e.has("value")&&requestAnimationFrame(()=>{this.style.setProperty("--percentage",`${gi(this.value,0,100)}%`)}),super.updated(e)}render(){return de`
      <div
        part="base progress-bar"
        class="progress-bar"
        role="progressbar"
        title=${ke(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?"0":this.value}
      >
        <div part="indicator" class="indicator">
          ${this.indeterminate?"":de` <slot part="label" class="label"></slot> `}
        </div>
      </div>
    `}};Ga.css=Al;h([z({type:Number,reflect:!0})],Ga.prototype,"value",2);h([z({type:Boolean,reflect:!0})],Ga.prototype,"indeterminate",2);h([z()],Ga.prototype,"label",2);Ga=h([ye("wa-progress-bar")],Ga);var El=me`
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
`;var Ro=class extends Ce{constructor(){super(...arguments),this.effect="none"}render(){return de` <div part="indicator" class="indicator"></div> `}};Ro.css=El;h([z({reflect:!0})],Ro.prototype,"effect",2);Ro=h([ye("wa-skeleton")],Ro);var Tl=class extends Event{constructor(e){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};var Ml=class extends Event{constructor(e){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=e}};var Dl=me`
  :host {
    --indicator-color: var(--wa-color-brand-fill-loud);
    --track-color: var(--wa-color-neutral-fill-normal);
    --track-width: 0.125rem;

    /* Private */
    --safe-track-width: max(0.5px, round(var(--track-width), 0.5px));

    display: block;
  }

  .tab-group {
    display: flex;
    border-radius: 0;
  }

  .tabs {
    display: flex;
    position: relative;
  }

  .indicator {
    position: absolute;
  }

  .tab-group-has-scroll-controls .nav-container {
    position: relative;
    padding: 0 1.5em;
  }

  .body {
    display: block;
  }

  .scroll-button {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    bottom: 0;
    width: 1.5em;
  }

  .scroll-button-start {
    inset-inline-start: 0;
  }

  .scroll-button-end {
    inset-inline-end: 0;
  }

  /*
    * Top
    */

  .tab-group-top {
    flex-direction: column;
  }

  .tab-group-top .nav-container {
    order: 1;
  }

  .tab-group-top .nav {
    display: flex;
    overflow-x: auto;

    /* Hide scrollbar in Firefox */
    scrollbar-width: none;
  }

  /* Hide scrollbar in Chrome/Safari */
  .tab-group-top .nav::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .tab-group-top .tabs {
    flex: 1 1 auto;
    position: relative;
    flex-direction: row;
    border-bottom: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-top .indicator {
    bottom: calc(-1 * var(--safe-track-width));
    border-bottom: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-top .body {
    order: 2;
  }

  .tab-group-top ::slotted(wa-tab[active]) {
    border-block-end: solid var(--safe-track-width) var(--indicator-color);
    margin-block-end: calc(-1 * var(--safe-track-width));
  }

  .tab-group-top .body slot::slotted(wa-tab-panel) {
    --padding: var(--wa-space-xl) 0;
  }

  /*
    * Bottom
    */

  .tab-group-bottom {
    flex-direction: column;
  }

  .tab-group-bottom .nav-container {
    order: 2;
  }

  .tab-group-bottom .nav {
    display: flex;
    overflow-x: auto;

    /* Hide scrollbar in Firefox */
    scrollbar-width: none;
  }

  /* Hide scrollbar in Chrome/Safari */
  .tab-group-bottom .nav::-webkit-scrollbar {
    width: 0;
    height: 0;
  }

  .tab-group-bottom .tabs {
    flex: 1 1 auto;
    position: relative;
    flex-direction: row;
    border-top: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-bottom .indicator {
    top: calc(-1 * var(--safe-track-width));
    border-top: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-bottom .body {
    order: 1;
  }

  .tab-group-bottom ::slotted(wa-tab[active]) {
    border-block-start: solid var(--safe-track-width) var(--indicator-color);
    margin-block-start: calc(-1 * var(--safe-track-width));
  }

  .tab-group-bottom .body slot::slotted(wa-tab-panel) {
    --padding: var(--wa-space-xl) 0;
  }

  /*
    * Start
    */

  .tab-group-start {
    flex-direction: row;
  }

  .tab-group-start .nav-container {
    order: 1;
  }

  .tab-group-start .tabs {
    flex: 0 0 auto;
    flex-direction: column;
    border-inline-end: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-start .indicator {
    inset-inline-end: calc(-1 * var(--safe-track-width));
    border-right: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-start .body {
    flex: 1 1 auto;
    order: 2;
  }

  .tab-group-start ::slotted(wa-tab[active]) {
    border-inline-end: solid var(--safe-track-width) var(--indicator-color);
    margin-inline-end: calc(-1 * var(--safe-track-width));
  }

  .tab-group-start .body slot::slotted(wa-tab-panel) {
    --padding: 0 var(--wa-space-xl);
  }

  /*
    * End
    */

  .tab-group-end {
    flex-direction: row;
  }

  .tab-group-end .nav-container {
    order: 2;
  }

  .tab-group-end .tabs {
    flex: 0 0 auto;
    flex-direction: column;
    border-left: solid var(--safe-track-width) var(--track-color);
  }

  .tab-group-end .indicator {
    inset-inline-start: calc(-1 * var(--safe-track-width));
    border-inline-start: solid var(--safe-track-width) var(--indicator-color);
  }

  .tab-group-end .body {
    flex: 1 1 auto;
    order: 1;
  }

  .tab-group-end ::slotted(wa-tab[active]) {
    border-inline-start: solid var(--safe-track-width) var(--indicator-color);
    margin-inline-start: calc(-1 * var(--safe-track-width));
  }

  .tab-group-end .body slot::slotted(wa-tab-panel) {
    --padding: 0 var(--wa-space-xl);
  }
`;var xt=class extends Ce{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new He(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(e=>{e.some(a=>!["aria-labelledby","aria-controls"].includes(a.attributeName))&&setTimeout(()=>this.setAriaLabels());let t=e.filter(a=>a.target.closest("wa-tab-group")===this);if(t.some(a=>a.attributeName==="disabled"))this.syncTabsAndPanels();else if(t.some(a=>a.attributeName==="active")){let o=t.filter(i=>i.attributeName==="active"&&i.target.tagName.toLowerCase()==="wa-tab").map(i=>i.target).find(i=>i.active);o&&o.closest("wa-tab-group")===this&&this.setActiveTab(o)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let e=this.getActiveTab()??this.tabs[0];this.active&&(e=this.tabs.find(a=>a.panel===this.active)??e),e&&this.setActiveTab(e,{emitEvents:!1,scroll:!1}),new IntersectionObserver((a,o)=>{a[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&fr(this.activeTab,this.nav,"horizontal","auto"),o.unobserve(a[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(e=>e.active)}handleClick(e){let a=e.target.closest("wa-tab");a?.closest("wa-tab-group")===this&&a!==null&&this.setActiveTab(a,{scrollBehavior:"smooth"})}handleKeyDown(e){let a=e.target.closest("wa-tab");if(a?.closest("wa-tab-group")===this){if(["Enter"," "].includes(e.key)){a!==null&&(this.setActiveTab(a,{scrollBehavior:"smooth"}),e.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(e.key)){let i=this.tabs.find(c=>c.matches(":focus")),r=this.localize.dir()==="rtl",n=null;if(i?.tagName.toLowerCase()==="wa-tab"){if(e.key==="Home")n=this.focusableTabs[0];else if(e.key==="End")n=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&e.key==="ArrowUp"){let c=this.tabs.findIndex(d=>d===i);n=this.findNextFocusableTab(c,"backward")}else if(["top","bottom"].includes(this.placement)&&e.key===(r?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&e.key==="ArrowDown"){let c=this.tabs.findIndex(d=>d===i);n=this.findNextFocusableTab(c,"forward")}if(!n)return;n.tabIndex=0,n.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(n,{scrollBehavior:"smooth"}):this.tabs.forEach(c=>{c.tabIndex=c===n?0:-1}),["top","bottom"].includes(this.placement)&&fr(n,this.nav,"horizontal"),e.preventDefault()}}}}findNextFocusableTab(e,t){let a=null,o=t==="forward"?1:-1,i=e+o;for(;e<this.tabs.length;){if(a=this.tabs[i]||null,a===null){t==="forward"?a=this.focusableTabs[0]:a=this.focusableTabs[this.focusableTabs.length-1];break}if(!a.disabled)break;i+=o}return a}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(e,t){if(t={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...t},e.closest("wa-tab-group")===this&&e!==this.activeTab&&!e.disabled){let a=this.activeTab;this.active=e.panel,this.activeTab=e,this.tabs.forEach(o=>{o.active=o===this.activeTab,o.tabIndex=o===this.activeTab?0:-1}),this.panels.forEach(o=>o.active=o.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!t.scroll&&fr(this.activeTab,this.nav,"horizontal",t.scrollBehavior),t.emitEvents&&(a&&this.dispatchEvent(new Tl({name:a.panel})),this.dispatchEvent(new Ml({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(e=>{let t=this.panels.find(a=>a.name===e.panel);t&&(e.setAttribute("aria-controls",t.getAttribute("id")),t.setAttribute("aria-labelledby",e.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(e=>!e.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let e=this.tabs.find(t=>t.panel===this.active);e&&this.setActiveTab(e,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let e=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return de`
      <div
        part="base tab-group"
        class=${$e({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?de`
                <wa-button
                  part="scroll-button scroll-button-start"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  class="scroll-button scroll-button-start"
                  appearance="plain"
                  @click=${this.handleScrollToStart}
                >
                  <wa-icon
                    name=${e?"chevron-right":"chevron-left"}
                    library="system"
                    variant="solid"
                    label=${this.localize.term("scrollToStart")}
                  ></wa-icon>
                </wa-button>
              `:""}

          <!-- We have a focus listener because in Firefox (and soon to be Chrome) overflow containers are focusable. -->
          <div class="nav" @focus=${()=>this.activeTab?.focus({preventScroll:!0})}>
            <div part="tabs" class="tabs" role="tablist">
              <slot name="nav" @slotchange=${this.syncTabsAndPanels}></slot>
            </div>
          </div>

          ${this.hasScrollControls?de`
                <wa-button
                  part="scroll-button scroll-button-end"
                  class="scroll-button scroll-button-end"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  appearance="plain"
                  @click=${this.handleScrollToEnd}
                >
                  <wa-icon
                    name=${e?"chevron-left":"chevron-right"}
                    library="system"
                    variant="solid"
                    label=${this.localize.term("scrollToEnd")}
                  ></wa-icon>
                </wa-button>
              `:""}
        </div>

        <div part="body" class="body"><slot @slotchange=${this.syncTabsAndPanels}></slot></div>
      </div>
    `}};xt.css=Dl;h([xe(".tab-group")],xt.prototype,"tabGroup",2);h([xe(".body slot")],xt.prototype,"defaultSlot",2);h([xe(".nav")],xt.prototype,"nav",2);h([_e()],xt.prototype,"hasScrollControls",2);h([z({reflect:!0})],xt.prototype,"active",2);h([z()],xt.prototype,"placement",2);h([z()],xt.prototype,"activation",2);h([z({attribute:"without-scroll-controls",type:Boolean})],xt.prototype,"withoutScrollControls",2);h([ve("active")],xt.prototype,"updateActiveTab",1);h([ve("withoutScrollControls",{waitUntilFirstUpdate:!0})],xt.prototype,"updateScrollControls",1);xt=h([ye("wa-tab-group")],xt);var Pl=me`
  :host {
    --padding: 0;

    display: none;
  }

  :host([active]) {
    display: block;
  }

  .tab-panel {
    display: block;
    padding: var(--padding);
  }
`;var sp=0,La=class extends Ce{constructor(){super(...arguments),this.attrId=++sp,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return de`
      <div
        part="base tab-panel"
        class=${$e({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};La.css=Pl;h([z({reflect:!0})],La.prototype,"name",2);h([z({type:Boolean,reflect:!0})],La.prototype,"active",2);h([z({reflect:!0})],La.prototype,"role",2);h([ve("active")],La.prototype,"handleActiveChange",1);La=h([ye("wa-tab-panel")],La);var Rl=me`
  :host {
    display: inline-block;
    color: var(--wa-color-neutral-on-quiet);
    font-weight: var(--wa-font-weight-action);
  }

  .tab {
    display: inline-flex;
    align-items: center;
    font: inherit;
    padding: 1em 1.5em;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
    cursor: pointer;
    transition: color var(--wa-transition-fast) var(--wa-transition-easing);

    ::slotted(wa-icon:first-child) {
      margin-inline-end: 0.5em;
    }

    ::slotted(wa-icon:last-child) {
      margin-inline-start: 0.5em;
    }
  }

  @media (hover: hover) {
    :host(:hover:not([disabled])) .tab {
      color: currentColor;
    }
  }

  :host(:focus) {
    outline: transparent;
  }

  :host(:focus-visible) .tab {
    outline: var(--wa-focus-ring);
    outline-offset: calc(-1 * var(--wa-border-width-l) - var(--wa-focus-ring-offset));
  }

  :host([active]:not([disabled])) {
    color: var(--wa-color-brand-on-quiet);
  }

  :host([disabled]) .tab {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (forced-colors: active) {
    :host([active]:not([disabled])) {
      outline: solid 1px transparent;
      outline-offset: -3px;
    }
  }
`;var lp=0,$t=class extends Ce{constructor(){super(...arguments),this.attrId=++lp,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,de`
      <div
        part="base tab"
        class=${$e({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};$t.css=Rl;h([xe(".tab")],$t.prototype,"tab",2);h([z({reflect:!0})],$t.prototype,"panel",2);h([z({type:Boolean,reflect:!0})],$t.prototype,"active",2);h([z({type:Boolean,reflect:!0})],$t.prototype,"disabled",2);h([z({type:Number,reflect:!0})],$t.prototype,"tabIndex",2);h([z({reflect:!0})],$t.prototype,"slot",2);h([z({reflect:!0})],$t.prototype,"role",2);h([ve("active")],$t.prototype,"handleActiveChange",1);h([ve("disabled")],$t.prototype,"handleDisabledChange",1);$t=h([ye("wa-tab")],$t);var Fl=0,Il=e=>e.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().trim(),cp=(e,t)=>Il(e.label).includes(Il(t)),zr=class extends HTMLElement{configure({options:t,value:a,label:o,disabled:i=!1,placeholder:r="\u2014",compact:n=!1,id:c,name:d,triggerLabel:m,renderOption:s,menuWidth:b,align:v="start",menuClass:w="",search:C=null,onChange:L=()=>{}}){return this.options=t.map(y=>({...y,value:String(y.value),label:String(y.label)})),this.triggerLabel=m,this.menuWidth=b,this.align=v,this.onChange=L,this.placeholder=r,this._value="",this.classList.add("app-select"),this.classList.toggle("compact",n),this.button=document.createElement("button"),this.button.type="button",this.button.id=c||`select-${++Fl}`,this.button.setAttribute("role","combobox"),this.button.setAttribute("aria-label",o),this.button.setAttribute("aria-haspopup","listbox"),this.button.setAttribute("aria-expanded","false"),this.text=document.createElement("span"),this.button.append(this.text),this.button.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'),this.menu=document.createElement("div"),this.menu.className="app-select-menu",w&&this.menu.classList.add(w),this.menu.id=`select-menu-${++Fl}`,this.menu.setAttribute("role","listbox"),this.menu.setAttribute("aria-label",o),"showPopover"in this.menu&&(this.menu.setAttribute("popover","manual"),this.menu.addEventListener("toggle",()=>{this.open&&!this.menu.matches(":popover-open")&&this.close()})),this.button.setAttribute("aria-controls",this.menu.id),this.list=this.menu,C&&(this.menu.removeAttribute("role"),this.menu.removeAttribute("aria-label"),this.search=document.createElement("input"),this.search.type="search",this.search.className="app-select-search",this.search.placeholder=C.label,this.search.setAttribute("aria-label",C.label),this.list=document.createElement("div"),this.list.id=this.menu.id+"-options",this.list.setAttribute("role","listbox"),this.list.setAttribute("aria-label",o),this.search.setAttribute("role","combobox"),this.search.setAttribute("aria-expanded","true"),this.search.setAttribute("aria-autocomplete","list"),this.search.setAttribute("aria-controls",this.list.id),this.button.setAttribute("aria-controls",this.list.id),this.empty=document.createElement("p"),this.empty.className="app-select-empty",this.empty.textContent=C.empty,this.empty.setAttribute("role","status"),this.menu.append(this.search,this.list,this.empty),this.searchMatches=C.matches??cp,this.search.addEventListener("input",()=>this.filter(this.searchMatches)),this.search.addEventListener("keydown",y=>{if(y.key==="Tab"){this.close(),this.button.focus();return}if(["Escape","Enter","ArrowDown","ArrowUp"].includes(y.key)){if(y.preventDefault(),y.stopPropagation(),y.key==="Escape"){this.close(),this.button.focus();return}if(y.key==="Enter"){this.choose(this.active);return}this.move(y.key)}})),this.items=this.options.map((y,$)=>{let T=document.createElement("div");return T.id=`${this.menu.id}-${$}`,T.dataset.value=y.value,T.setAttribute("role","option"),s?T.append(s(y)):T.textContent=y.label,T.addEventListener("pointermove",()=>{this.menu.removeAttribute("data-keyboard-active"),this.activate($,!1)}),T.addEventListener("click",()=>this.choose($)),this.list.append(T),T}),this.menu.addEventListener("mousedown",y=>{y.target!==this.search&&y.preventDefault()}),this.append(this.button),d&&(this.input=document.createElement("input"),this.input.type="hidden",this.input.name=d,this.append(this.input)),this.value=a===void 0&&r==="\u2014"?this.options[0]?.value:a,this.disabled=i,this.button.addEventListener("click",()=>this.open?this.close():this.show()),this.button.addEventListener("keydown",y=>{if(!this.disabled){if(y.key==="Tab"){this.close();return}if(y.key==="Escape"){this.open&&(y.preventDefault(),y.stopPropagation(),this.close());return}if(this.search&&!this.open&&y.key.length===1&&y.key!==" "&&!y.ctrlKey&&!y.metaKey&&!y.altKey){y.preventDefault(),this.show(),this.search.value=y.key,this.filter(this.searchMatches);return}if(["Enter"," ","ArrowDown","ArrowUp","Home","End"].includes(y.key)){if(y.preventDefault(),this.open){if(["Enter"," "].includes(y.key)){this.choose(this.active);return}}else if(this.show(),this.search||["Enter"," "].includes(y.key))return;this.move(y.key)}}}),this.outside=y=>{!y.composedPath().includes(this)&&!y.composedPath().includes(this.menu)&&this.close()},this.position=()=>this.place(),this.dialogClose=()=>this.close(),this}connectedCallback(){this.menu&&(this.ownerDialog=this.closest("dialog"),(this.ownerDialog||document.body).append(this.menu),this.ownerDialog?.addEventListener("close",this.dialogClose),document.addEventListener("pointerdown",this.outside),window.addEventListener("resize",this.position),window.addEventListener("scroll",this.position,!0))}disconnectedCallback(){this.close(),this.menu?.remove(),this.ownerDialog?.removeEventListener("close",this.dialogClose),document.removeEventListener("pointerdown",this.outside),window.removeEventListener("resize",this.position),window.removeEventListener("scroll",this.position,!0)}get value(){return this._value}set value(t){this._value=this.options.find(a=>a.value===String(t))?.value??"",this.text.textContent=this.triggerLabel??this.options.find(a=>a.value===this._value)?.label??this.placeholder,this.button.value=this._value,this.input&&(this.input.value=this._value),this.items.forEach((a,o)=>a.setAttribute("aria-selected",String(this.options[o].value===this._value))),this.open&&this.activate(Math.max(0,this.options.findIndex(a=>a.value===this._value)))}get disabled(){return this.button.disabled}set disabled(t){this.button.disabled=!!t,this.input&&(this.input.disabled=!!t),t&&this.close()}show(){if(!(this.disabled||!this.items.length&&!this.search||this.open)){if(this.open=!0,this.menu.hidden=!1,this.menu.dataset.open="",this.button.setAttribute("aria-expanded","true"),this.menu.showPopover?.(),this.menu.hasAttribute("popover")&&!this.menu.matches(":popover-open")){this.close();return}this.place(),this.open&&(this.search?(this.search.value="",this.filter(this.searchMatches),this.search.focus()):(this.activate(Math.max(0,this.options.findIndex(t=>t.value===this.value))),this.button.focus()))}}close(){this.menu&&(this.open=!1,this.menu.hasAttribute("popover")&&this.menu.matches(":popover-open")&&this.menu.hidePopover(),this.menu.hidden=!0,delete this.menu.dataset.open,this.menu.removeAttribute("data-keyboard-active"),this.button.setAttribute("aria-expanded","false"),this.button.removeAttribute("aria-activedescendant"))}filter(t){this.items.forEach((o,i)=>{o.hidden=!t(this.options[i],this.search.value)});let a=this.items.findIndex(o=>!o.hidden);this.empty.hidden=a>=0,this.menu.scrollTop=0,this.activate(a,!1),this.place()}move(t){this.menu.setAttribute("data-keyboard-active","");let a=this.items.flatMap((r,n)=>r.hidden?[]:[n]),o=a.indexOf(this.active),i=t==="Home"?0:t==="End"?a.length-1:o+(t==="ArrowDown"?1:-1);this.activate(a[Math.max(0,Math.min(a.length-1,i))])}activate(t,a=!0){if(!this.open)return;this.active=t,this.items.forEach((r,n)=>r.classList.toggle("is-active",n===t));let o=this.search||this.button,i=this.items[t];i?o.setAttribute("aria-activedescendant",i.id):o.removeAttribute("aria-activedescendant"),i&&a&&i.scrollIntoView({block:"nearest"})}choose(t){if(this.disabled||!this.open||!this.options[t]||this.items[t].hidden)return;let a=this.options[t].value,o=a!==this.value;this.value=a,this.close(),this.button.focus(),o&&this.onChange(a)}place(){if(!this.open)return;let t=this.button.getBoundingClientRect(),a=6,o=8,i=document.documentElement.clientWidth,r=window.innerHeight;if(t.bottom<0||t.top>r||t.right<0||t.left>i){this.close();return}this.menu.style.width=`${Math.min(Math.max(this.menuWidth||t.width,160),i-2*o)}px`;let n=r-t.bottom-a-o,c=t.top-a-o,d=n<Math.min(this.menu.scrollHeight+2,280)&&c>n;this.menu.style.maxHeight=`${Math.max(0,Math.min(280,d?c:n))}px`,this.menu.style.left=`${Math.max(o,Math.min(this.align==="end"?t.right-this.menu.getBoundingClientRect().width:t.left,i-this.menu.getBoundingClientRect().width-o))}px`,this.menu.style.top=`${d?Math.max(o,t.top-a-this.menu.getBoundingClientRect().height):t.bottom+a}px`,this.menu.dataset.direction=d?"up":"down"}};customElements.define("ht-select",zr);function Ve(e){return new zr().configure(e)}var dp={cycle:'<path d="M20 7v5h-5M4 17v-5h5M6 7a7 7 0 0 1 12-1l2 3M4 15l2 3a7 7 0 0 0 12-1"/>',"trending-down":'<path d="m3 5 7 7 4-4 7 10M15 18h6v-6"/>',activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',recovery:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15h2M14 15h2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',pause:'<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',running:'<circle cx="15" cy="4" r="2"/><path d="m12 8 4 4 4 1M5 11l5-3 3 5-4 4-1 5M13 13l3 4h5M3 19h4"/>',cycling:'<circle cx="5" cy="17" r="4"/><circle cx="19" cy="17" r="4"/><circle cx="15" cy="3" r="2"/><path d="m12 7-4 5 5 2v7M12 7l4 5h4"/>'},Ai=(e,t)=>`<svg data-icon="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${t}</svg>`,Fo=Object.fromEntries(Object.entries(dp).map(([e,t])=>[e,Ai(e,t)]));var xS={training:Fo.activity,rest:Ai("tree-palm",'<path d="M12 8c-1 5-1 9 1 13M5 21h14M12 8C8 3 3 4 2 9c4-3 7-3 10-1M12 8c4-5 9-4 10 1-4-3-7-3-10-1M12 8c-4-5-1-7 2-6 2 1 2 3-2 6M12 8c-5-1-7 3-6 6 1-3 3-5 6-6M12 8c5-1 7 3 6 6-1-3-3-5-6-6"/>'),unknown:Ai("circle-help",'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1-1.5 2M12 16h.01"/>')};var at=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${e}</svg>`,Pe={login:at('<path d="M14 4h6v16h-6M3 12h12m-4-4 4 4-4 4"/>'),logout:at('<path d="M10 4H4v16h6m-1-8h12m-4-4 4 4-4 4"/>'),compare:at('<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h8a4 4 0 0 1 4 4v2m-3-3 3 3 3-3M17 18H9a4 4 0 0 1-4-4v-2m-3 3 3-3 3 3"/>'),repeat:at('<path d="M4 11V7a2 2 0 0 1 2-2h13m-3-3 3 3-3 3m4 5v4a2 2 0 0 1-2 2H5m3 3-3-3 3-3"/>'),layers:at('<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>'),timer:at('<circle cx="12" cy="14" r="7"/><path d="M9 3h6m-3 8v3l2 2"/>'),chevron:at('<path d="m6 9 6 6 6-6"/>'),analytics:at('<path d="M3 3v18h18M7 17V12m5 5V7m5 10V4"/>'),delete:at('<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>'),edit:at('<path d="m15 5 4 4M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z"/>'),add:at('<path d="M12 5v14m-7-7h14"/>'),search:at('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>'),import:at('<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>'),overview:at('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'),administration:at('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16m-12 4h4"/>'),workouts:Fo.activity,periods:at('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M7 15h10M7 18h6"/>'),light:at('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>'),dark:at('<path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/>'),system:at('<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),strength:at('<path d="M6 5v14M3 8v8M18 5v14M21 8v8M6 12h12"/>')},_l=e=>Pe[e]||Fo[e]||Fo.activity;function je(e){if(!/^\d{4}-\d{2}-\d{2}$/.test(e))throw new RangeError("Invalid calendar date");let[t,a,o]=e.split("-").map(Number);if(t<1)throw new RangeError("Invalid calendar date");let i=new Date(0);if(i.setUTCFullYear(t,a-1,o),i.setUTCHours(12,0,0,0),i.getUTCFullYear()!==t||i.getUTCMonth()!==a-1||i.getUTCDate()!==o)throw new RangeError("Invalid calendar date");return i}function Ei(e){let t=new Intl.DateTimeFormat(e,{weekday:"short",year:"numeric",month:e==="cs-CZ"?"numeric":"short",day:"numeric",timeZone:"UTC"});return a=>t.format(je(a))}var Rt=(e,t)=>Ei(t)(e),Ol=(e,t,a={})=>new Intl.NumberFormat(t,a).format(e);var Ti=(e,t)=>Math.round((je(t)-je(e))/864e5)+1;function kt(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`}function Xe(e,t){let a=je(e);return a.setUTCDate(a.getUTCDate()+t),a.toISOString().slice(0,10)}var Ya=e=>(e.getUTCDay()+6)%7;function Je(e,{locale:t="en-US",unavailable:a="\u2014",seconds:o="s",clock:i=!1}={}){if(typeof e!="number"||!Number.isFinite(e)||e<0||e>Number.MAX_SAFE_INTEGER)return a;let r=Math.round(e),n=t.toLowerCase().startsWith("cs")?"hod":"h";if(!i&&r<60)return new Intl.NumberFormat(t,{maximumFractionDigits:0}).format(r)+" "+o;let c=String(r%60).padStart(2,"0");return r<3600?`${Math.floor(r/60)}:${c} min`:`${Math.floor(r/3600)}:${String(Math.floor(r/60)%60).padStart(2,"0")}:${c} ${n}`}function Io(e,t){let a=document.createElement("button");return a.type="button",a.className="icon-action",a.dataset.archiveCalendar=t,a.setAttribute("aria-label",e),a.setAttribute("aria-haspopup","dialog"),a.innerHTML=Pe.periods,a.outerHTML}function Xt(e,t,a=document.querySelector("#calendar"),{start:o,end:i,min:r,max:n}={}){let c=t.language,d=C=>t.t(C),m=kt(),s=m;try{je(e.value),s=e.value}catch{}let b=je(s);b.setUTCDate(1);let v=C=>C.toISOString().slice(0,10);function w(C){a.replaceChildren();let L=document.createElement("div");L.className="calendar-head";let y=document.createElement("strong");y.id="calendar-title",y.textContent=new Intl.DateTimeFormat(c,{month:"long",year:"numeric",timeZone:"UTC"}).format(b);let $=(A,R,B)=>{let N=document.createElement("button");return N.type="button",N.textContent=R,N.setAttribute("aria-label",d(A)),N.onclick=B,N};L.append($("previousMonth","\u2190",()=>{b.setUTCMonth(b.getUTCMonth()-1),w()}),y,$("nextMonth","\u2192",()=>{b.setUTCMonth(b.getUTCMonth()+1),w()}),$("close","\xD7",()=>a.close()));let T=document.createElement("div");T.className="calendar-grid";for(let A=0;A<7;A++){let R=document.createElement("span");R.textContent=new Intl.DateTimeFormat(c,{weekday:"short",timeZone:"UTC"}).format(je(Xe("2026-11-09",A))),T.append(R)}for(let A=0;A<Ya(b);A++)T.append(document.createElement("span"));let u=new Date(Date.UTC(b.getUTCFullYear(),b.getUTCMonth()+1,0)).getUTCDate();for(let A=1;A<=u;A++){let R=new Date(b);R.setUTCDate(A);let B=v(R),N=document.createElement("button");N.type="button",N.textContent=String(A),N.dataset.date=B,N.setAttribute("aria-label",Rt(B,c)),N.setAttribute("aria-pressed",String(B===s)),B===m&&N.setAttribute("aria-current","date"),o&&i&&B>=o&&B<=i&&(N.dataset.range=B===o||B===i?"boundary":"interior"),N.disabled=!!(r&&B<r||n&&B>n),N.onclick=()=>{e.value=B,e.dispatchEvent(new Event("input",{bubbles:!0})),a.close()},N.onkeydown=re=>{let J={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[re.key];if(re.key==="Home"&&(J=-Ya(R)),re.key==="End"&&(J=6-Ya(R)),J===void 0)return;re.preventDefault();let V=Xe(B,J);r&&V<r||n&&V>n||(s=V,b=je(s),b.setUTCDate(1),w(s))},T.append(N)}a.append(L,T),C&&a.querySelector(`[data-date="${C}"]`)?.focus()}w(),a.showModal(),a.querySelector(`[data-date="${s}"]`)?.focus(),a.onclose=()=>e.focus()}function Mi(e,{filters:t,label:a,clearLabel:o,removeLabel:i,onClear:r,onRemove:n,fallback:c}){let d=e.contains(document.activeElement)?document.activeElement.dataset.clear:void 0,m=document.createDocumentFragment();if(e.classList.add("active-filters"),t.length){let s=document.createElement("span");s.className="active-filters-label",s.textContent=a,m.append(s)}for(let{id:s,label:b}of t){let v=document.createElement("span");v.className="active-filter-chip";let w=document.createElement("span");w.textContent=b;let C=jl("active-filter-remove",s);C.setAttribute("aria-label",i(b)),C.onclick=()=>n(s),v.append(w,C),m.append(v)}if(t.length){let s=jl("active-filters-clear","all");s.append(o),s.onclick=r,m.append(s)}e.replaceChildren(m),d&&c&&(e.querySelector(`[data-clear="${CSS.escape(d)}"]`)||e.querySelector("button")||c).focus()}function jl(e,t){let a=document.createElement("button");a.type="button",a.className=e,a.dataset.clear=t;let o=document.createElement("span");return o.setAttribute("aria-hidden","true"),o.textContent="\xD7",a.append(o),a}var Sr=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Di({id:e,label:t,value:a="",placeholder:o=""}){return`<label class="field history-search"><span>${Sr(t)}</span>
  <span class="search-field history-input">${Pe.search}<input id="${Sr(e)}" type="search"
  value="${Sr(a)}" placeholder="${Sr(o)}"></span></label>`}var Pi=globalThis.htAppearance,_o=document.documentElement;_o.dataset.htDesignSystem="";function Bl(){let e=_o.dataset.theme==="dark";_o.classList.toggle("wa-dark",e),_o.classList.toggle("wa-light",!e)}Bl();new MutationObserver(Bl).observe(_o,{attributes:!0,attributeFilter:["data-theme"]});var ue=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Nl=Object.freeze({primary:'variant="brand" appearance="accent"',secondary:'variant="neutral" appearance="accent"',subtle:'variant="neutral" appearance="plain"',destructive:'variant="danger" appearance="accent"'});function Ee(e,t="secondary",a={}){if(!Object.hasOwn(Nl,t))throw new TypeError("Unknown action intent");let{id:o,href:i,icon:r,leadingIcon:n,trailingIcon:c,type:d="button",disabled:m=!1,loading:s=!1}=a;return`<wa-button ${Nl[t]} data-intent="${t}" ${o?`id="${ue(o)}"`:""}
    ${i?`href="${ue(i)}"`:`type="${d==="submit"?"submit":"button"}"`} ${m?"disabled":""} ${s?"loading":""}
    ${r?`data-icon-only label="${ue(e)}" aria-label="${ue(e)}"`:""}>${n?`<span slot="start" aria-hidden="true">${n}</span>`:""}${r?`${r}<span class="ht-action-label">${ue(e)}</span>`:ue(e)}${c?`<span slot="end" aria-hidden="true">${c}</span>`:""}</wa-button>`}function Oo(e,{cancel:t,confirm:a,fallback:o,onConfirm:i,onError:r,signal:n}){let c,d=!1,m=(s,b,v)=>s.addEventListener(b,v,{signal:n});return m(e,"wa-hide",s=>{d&&s.target===e&&s.preventDefault()}),m(e,"wa-after-show",s=>{s.target===e&&t.focus()}),m(e,"wa-after-hide",s=>{s.target===e&&(c?.isConnected?c:o)?.focus()}),m(t,"click",()=>{d||(e.open=!1)}),m(a,"click",async()=>{if(!d){d=a.loading=t.disabled=!0;try{await i(),d=!1,e.open=!1}catch(s){r?.(s)}finally{d=a.loading=t.disabled=!1}}}),s=>{c=s,e.open=!0}}var up=new Set(["neutral","info","positive","warning","negative"]),pp=new Set(["strength","running","recovery","analytics"]);function Ri(e,{tone:t="neutral",variant:a="solid",activity:o},i,r){let n=i==="activity"?`data-accent="${pp.has(o)?o:"strength"}"`:`data-tone="${up.has(t)?t:"neutral"}"`;return`<span class="ht-indicator ${r}" data-role="${i}" ${n}
    data-variant="${a==="on-expressive"?a:"solid"}">${ue(e)}</span>`}function Jt(e,t={}){return Ri(e,t,"status","ht-status")}function Xa(e,t){return Ri(e,t,"activity","ht-activity-badge")}function Ze({label:e,value:t,unit:a,context:o,delta:i,emphasis:r}){return`<div class="ht-metric" ${r?`data-emphasis="${ue(r)}"`:""}>
    <dt class="ht-label">${ue(e)}</dt>
    <dd class="ht-metric-reading"><span class="ht-metric-value">${ue(t)}</span>${a?`<span class="ht-label">${ue(a)}</span>`:""}</dd>
    ${o?`<dd class="ht-label">${ue(o)}</dd>`:""}
    ${i?`<dd class="ht-metric-delta">${Ri(i.label,i,"delta","ht-delta-value")}${i.context?`<span class="ht-label">${ue(i.context)}</span>`:""}</dd>`:""}
  </div>`}var Fi=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
  stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,hp=Fi('<path d="M4 6h16M4 12h16M4 18h16"/>'),mp=Fi('<path d="M20 13c0 4-2.8 6.1-7.3 7.9a2 2 0 0 1-1.4 0C6.8 19.1 4 17 4 13V6l8-3 8 3z"/><circle cx="12" cy="10" r="2"/><path d="M8.5 16v-.5A2.5 2.5 0 0 1 11 13h2a2.5 2.5 0 0 1 2.5 2.5v.5"/>'),fp=Fi('<path d="m9 3-.8 2.5-2.4 1.4-2.5-.5-2 3.4 1.8 2v2.4l-1.8 2 2 3.4 2.5-.5 2.4 1.4.8 2.5h4l.8-2.5 2.4-1.4 2.5.5 2-3.4-1.8-2v-2.4l1.8-2-2-3.4-2.5.5-2.4-1.4L13 3z" transform="translate(1 -1)"/><circle cx="12" cy="12" r="3"/>');function ql({href:e,label:t,icon:a},o){return`<a href="${ue(e)}"${e===o?' aria-current="page"':""}>
    <span aria-hidden="true">${a||""}</span>${ue(t)}</a>`}function Ul(e,t=""){return`<header class="page-header"><h1 class="ht-page-title">${ue(e)}</h1>${t}</header>`}function Hl(e,{brand:t,navigation:a,modules:o,secondary:i=[],active:r,menu:n,settings:c,date:d,build:m}){let s=ue,b=m?.sha?`<details class="build"><summary>${s(m.version)}</summary><code>${s(m.sha)}</code></details>`:"";e.innerHTML=`
    <div class="shell-brand"><span class="mark" aria-hidden="true">HT</span><strong>${s(t)}</strong></div>
    <nav class="shell-navigation" aria-label="${s(a)}">${o.map(C=>ql(C,r)).join("")}</nav>
    <details class="shell-auxiliary">
      <summary aria-label="${s(n)}">${hp}</summary>
      <div class="shell-auxiliary-panel">
        ${i.map(C=>ql({...C,icon:mp},r)).join("")}
        <section class="shell-settings">
          <h2>${fp}${s(c)}</h2>
          <div class="preferences"></div>
          <div class="shell-settings-info"><time>${s(d)}</time>${b}<div class="shell-access-status"></div></div>
        </section>
        <div class="account"></div>
      </div>
    </details>`;let v=e.querySelector(".shell-auxiliary"),w=v.querySelector("summary");return v.addEventListener("keydown",C=>{C.key==="Escape"&&v.open&&!C.defaultPrevented&&(v.open=!1,w.focus())}),{disclosure:v,trigger:w,preferences:e.querySelector(".preferences"),account:e.querySelector(".account"),accessStatus:e.querySelector(".shell-access-status")}}var $r=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Qt(e){return`<button class="strength-back" type="button">\u2190 ${$r(e)}</button>`}function jo(e,t,a){return`<nav class="admin-navigation" aria-label="${$r(e)}">
    ${t.map(({href:o,label:i,icon:r})=>`<a href="${$r(o)}" ${o===a?'aria-current="page"':""}>
      ${r??""}<span>${$r(i)}</span></a>`).join("")}
  </nav>`}var Ne=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Vl=["new","verified","possible","excluded","unresolved"];function Ii(e,t,a,{selective:o=!1,calendar:i,deleteWorkout:r,deleteLabel:n}={}){let c=(p,f)=>t.t("administration:garmin.discovery."+p,f),d=(p,f)=>Ne(c(p,f)),m="/api/garmin/",s=["date","activity","sport","duration","status","action"],b=new Intl.DateTimeFormat(t.language,{dateStyle:"medium",timeStyle:"short",timeZone:"UTC"}),v=new Intl.DateTimeFormat(t.language,{dateStyle:"medium",timeStyle:"short"}),w=new Intl.NumberFormat(t.language);e.innerHTML=`<section class="admin-section" aria-labelledby="garmin-sync-heading">
  <div class="admin-section-heading"><h2 id="garmin-sync-heading">${d("synchronization")}</h2>
   <button type="button" class="primary" data-sync-now ${o?"hidden":""}>${d("syncNow")}</button></div>
  <dl class="admin-facts" data-sync-facts></dl>
  <p data-sync-status role="status"></p>
  <details class="admin-settings"><summary>${d("settings")}</summary>
  <form>
   <div class="admin-toolbar">
    <label class="field"><span>${d("startDate")}</span>
     <span class="date-input"><input id="garmin-start-date" required maxlength="10" pattern="[0-9]{4}-[0-9]{2}-[0-9]{2}" autocomplete="off" placeholder="${Ne(t.t("dateHint"))}" aria-describedby="garmin-date-label garmin-date-help">
     <button type="button" class="icon-action" data-garmin-calendar aria-label="${Ne(t.t("calendar"))}" aria-haspopup="dialog">${Pe.periods}</button></span>
     <small id="garmin-date-label"></small>
    </label>
    ${o?`<label class="field"><span>${Ne(t.t("endDate"))}</span>
      <span class="date-input"><input id="garmin-end-date" maxlength="10" pattern="[0-9]{4}-[0-9]{2}-[0-9]{2}"
        autocomplete="off" placeholder="${Ne(t.t("dateHint"))}">
        <button type="button" class="icon-action" data-end-calendar aria-label="${Ne(t.t("chooseDate",{field:t.t("endDate")}))}" aria-haspopup="dialog">${Pe.periods}</button></span></label>`:""}
    <button type="submit">${d("save")}</button>
   </div>
   <p id="garmin-date-help">${d("dateHelp")}</p>
   <fieldset><legend>${d("sports")}</legend><div data-sports></div></fieldset>
  </form>
  <div class="admin-toolbar garmin-sync-settings">
   <label><input type="checkbox" data-auto> ${d("autoSync")}</label>
   <label class="field"><span>${d("interval")}</span><input type="number" min="1" max="168" step="1" data-hours></label>
   <button type="button" data-schedule>${d("saveSchedule")}</button>
   <button type="button" data-pause>${d("pause")}</button>
  </div>
  </details></section>
  <section class="admin-section" aria-labelledby="garmin-discovery-heading">
  <h2 id="garmin-discovery-heading">${d("heading")}</h2>
  <dialog data-review-dialog aria-labelledby="garmin-review-heading">
   <form method="dialog">
    <h3 id="garmin-review-heading">${d("review")}</h3>
    <p data-review-empty>${d("noCandidates")}</p>
    <div class="field" data-review-field><span>${d("chooseWorkout")}</span><div data-candidates></div></div>
    <div class="dialog-actions">
     <button type="submit" value="cancel">${Ne(t.t("cancel"))}</button>
     <button type="submit" value="confirm">${d("confirmAssociation")}</button>
    </div>
   </form>
  </dialog>
  <div class="admin-toolbar">
   <button type="button" data-discover>${d("find")}</button>
   <button type="button" data-sync-selected>${d("syncSelected",{count:0})}</button>
   <div class="field" data-status-filter><span>${d("statusFilter")}</span></div>
   <button type="button" data-retry hidden>${Ne(t.t("retry"))}</button>
  </div>
  <p role="status" data-summary></p>
  <p role="alert" class="error"></p>
  <ul class="garmin-counts" aria-label="${d("counts")}" hidden></ul>
  <p data-empty hidden></p>
  <div class="garmin-table-wrap" role="region" aria-label="${d("table")}" tabindex="0" hidden>
   <table class="garmin-table admin-table">
    <thead><tr>${s.map(p=>`<th scope="col">${d("columns."+p)}</th>`).join("")}</tr></thead>
    <tbody></tbody>
   </table>
  </div>
  <nav class="admin-toolbar" aria-label="${d("table")}" hidden>
   <button type="button" data-page="-1">${d("previous")}</button>
   <span data-page-label></span>
   <button type="button" data-page="1">${d("next")}</button>
  </nav></section>`;let C=p=>e.querySelector(p),L=C("form"),y=C("#garmin-start-date"),$=C("[data-sports]"),T=C("#garmin-end-date"),u=Ve({label:c("statusFilter"),value:"all",menuWidth:250,options:[...["all",...Vl].map(p=>({value:p,label:c("labels."+p)})),{value:"review",label:c("review")},{value:"failed",label:c("syncFailed")}],onChange:()=>_(null,void 0,{target:1})});C("[data-status-filter]").append(u);let A=new Set,R=[C("[data-auto]"),C("[data-hours]")],B=C("[data-review-dialog]"),N,re,te,J=!1,V,W=1,K=!1,q=!1,ae=!1,se,X="",ge=p=>p==="running"||p==="strength_training"?c("sportNames."+p):p?.replaceAll("_"," ")||c("unknown"),Te=()=>[...$.querySelectorAll("input")],Re=()=>Te().filter(p=>p.checked).map(p=>p.value),be=()=>!!(V&&(y.value!==(V.settings.startDate||kt())||o&&T.value!==(V.settings.endDate||"")||[...Re()].sort().join(",")!==[...V.settings.sports].sort().join(",")));function Y(){try{C("#garmin-date-label").textContent=Rt(y.value,t.language)}catch{C("#garmin-date-label").textContent=y.value?t.t("validation:invalidDate"):""}}function we(){let p=V?.rows||[];for(let G of e.querySelectorAll("button,input"))G.disabled=K||!V;u.disabled=K||!V,te&&(te.disabled=K||!V);let f=C("[data-retry]");f.hidden=!!V||K,f.disabled=K;for(let G of e.querySelectorAll("[data-page]"))G.disabled=K||(G.dataset.page==="-1"?W<=1:W>=(V?.pages||1));C("[data-discover]").disabled=K||!V?.settings.startDate||!ae||be();let S=C("[data-sync-now]"),k=C("[data-sync-selected]");S.disabled=K||!!(N?.queued||N?.progress)||!ae||!V?.settings.startDate||be(),k.disabled=S.disabled||!A.size;for(let G of e.querySelectorAll("[data-sync-one],[data-pick]"))G.disabled=S.disabled;k.textContent=c("syncSelected",{count:A.size}),C("[data-pause]").hidden=!N?.schedule.enabled,C("[data-schedule]").disabled=K||!ae||!V?.settings.startDate;let E=N?.progress||N?.summary,I=N?.completed?v.format(new Date(N.completed*1e3)):"",j=N?.schedule.enabled?d("scheduleEvery",{hours:N.schedule.hours}):d("scheduleDisabled"),H=E?.error,M=H?["administration:garmin.discovery.errors.","administration:garmin.errors."].map(G=>G+H).find(G=>t.exists(G)):null,x=V?.settings,D=[["syncState",N?.queued||N?.progress?d("syncWorking"):d("syncIdle")],["lastCompleted",I?Ne(I):d("noSync")],["startDate",x?.startDate?Ne(Rt(x.startDate,t.language)):""],["sports",x?.sports.map(G=>Ne(ge(G))).join(", ")],["scheduleLabel",j]];C("[data-sync-facts]").innerHTML=V?D.map(([G,ee])=>`<div><dt>${d(G)}</dt><dd>${ee||Ne(t.t("administration:unavailable"))}</dd></div>`).join(""):"",C("[data-sync-status]").textContent=[E?d("syncSummary",E):"",H?M?t.t(M):d("syncError"):""].filter(Boolean).join(" \xB7 "),C("[data-summary]").textContent=K?c(q?"downloading":"working"):X;let F="administration:garmin.discovery.errors."+se,Z="administration:garmin.errors."+se;C(".error").textContent=se?t.t(t.exists(F)?F:t.exists(Z)?Z:"administration:garmin.errors.server"):"";let ce=C(".garmin-counts");ce.hidden=!V||!V.ready&&!Object.values(V.counts).some(Boolean),V&&(ce.innerHTML=[`<li><strong>${Ne(w.format(V.discovered))}</strong> ${d("discovered")}</li>`,...Vl.map(G=>`<li><strong>${Ne(w.format(V.counts[G]))}</strong> ${d("labels."+G)}</li>`)].join(""));let oe=C("[data-empty]");oe.hidden=!V||!!(p.length&&V.ready),oe.textContent=c(V?.ready?"empty":ae?V?.settings.startDate?"findHelp":"needsDate":"needsConnection"),C(".garmin-table-wrap").hidden=!p.length,C("nav").hidden=!V||V.pages<=1,V&&(C("[data-page-label]").textContent=c("page",{page:w.format(W),pages:w.format(V.pages)}))}function Se(p,f){let S=f||!V?p.settings.sports:Re();(f||!V)&&(y.value=p.settings.startDate||kt(),T&&(T.value=p.settings.endDate||"")),V=p,W=p.page,Y(),$.innerHTML=p.sports.map(k=>`<label><input type="checkbox" value="${Ne(k)}" ${S.includes(k)?"checked":""}> ${Ne(ge(k))}</label>`).join(""),C("tbody").innerHTML=p.rows.map(k=>{let E=k.sync?.outcome==="failed",I=E?d("syncFailed"):k.reason?d("reasons."+k.reason):d("labels."+k.status),j=E?"error":k.status,H="";k.outsidePreview?H=d("outside"):k.matchCount&&(H=d("evidence",{count:k.matchCount}));let M=k.reason==="user"?"restore":"exclude",x=k.startLocal?b.format(new Date(k.startLocal+"Z")):c("unknown"),D=["new","possible"].includes(k.status)&&k.sync?.code!=="deletedWorkout",F=(k.sync?.outcome==="review"||o&&k.status==="unresolved")&&k.sync?.code!=="deletedWorkout"&&!["excluded","verified"].includes(k.status);(!D||F)&&A.delete(k.id);let Z=["administration:garmin.discovery.errors.","administration:garmin.errors.","administration:errors."].map(G=>G+k.sync?.code).find(G=>t.exists(G)),ce=k.sync?.outcome==="failed"?"retrySync":k.status==="possible"?"verifyFit":"importFit",oe=ge(k.subtype||k.activityType||k.sport);return`<tr><td>${Ne(x)}</td><td>${Ne(k.name||c("unnamed"))}</td>
    <td>${Ne(oe)}</td>
    <td>${Ne(Je(k.duration,{locale:t.language}))}</td>
    <td><span class="admin-badge" data-status="${j}">${I}</span>${k.sync?.code==="deletedWorkout"?`<small>${d("reasons.deleted")}</small>`:k.sync?.outcome==="review"&&F?`<small>${d("review")}</small>`:k.sync?.outcome==="failed"&&D?`<small>${Z?Ne(t.t(Z)):d("syncFailed")}</small>`:""}${H?`<small>${H}</small>`:""}</td>
    <td><div class="garmin-row-actions">
    ${D&&!F?`<label class="garmin-select"><input type="checkbox" data-pick="${Ne(k.id)}" aria-label="${d("selectActivity",{name:k.name||c("unnamed")})}" ${A.has(k.id)?"checked":""}></label>`:""}
    <details class="admin-actions"><summary aria-label="${Ne(t.t("administration:actionsFor",{name:k.name||c("unnamed")}))}">\u22EF</summary><div>
    ${D&&!F?`<button type="button" data-sync-one="${Ne(k.id)}">${d(ce)}</button>`:""}
    ${F?`<button type="button" data-review="${Ne(k.id)}">${d("review")}</button>`:""}
    ${k.outsidePreview?"":`<button type="button" data-download="${Ne(k.id)}">${d("download")}</button>`}
    ${r&&k.workoutId?`<button type="button" class="danger" data-delete-workout="${Ne(k.workoutId)}">${Ne(n)}</button>`:""}
    <button type="button" data-exclusion="${Ne(k.id)}" data-excluded="${M==="exclude"}">${d(M)}</button></div></details></div></td></tr>`}).join("")}async function _(p,f,{reset:S=!1,target:k=W,currentStatus:E}={}){if(!(K||J)){K=!0,se=null,X="",we();try{if(p&&await a(m+p,f),J)return;let I=E||await a(m+"sync-status");if(J)return;(!N||p==="schedule")&&(R[0].checked=I.schedule.enabled,R[1].value=I.schedule.hours),N=I;let j=await a(m+"preview?"+new URLSearchParams({status:u.value,page:k}));p==="settings"&&(X=c("saved"),A.clear()),p==="sync"&&A.clear(),e.isConnected&&Se(j,S)}catch(I){se=I.message}finally{K=!1,e.isConnected&&we()}}}async function U(p){if(K)return;let f=p.dataset.download;K=!0,q=!0,se=null,X="",we();try{let S=await a(m+"download",{id:f},{download:!0}),k=S.headers.get("Content-Disposition")?.match(/^attachment; filename="(garmin-activity-[0-9]+\.(?:zip|fit))"$/)?.[1];if(!k)throw Error("invalidFitDownload");let E;try{E=await S.blob()}catch{throw Error("network")}let I=URL.createObjectURL(E),j=document.createElement("a");j.href=I,j.download=k,document.body.append(j),j.click(),j.remove(),setTimeout(()=>URL.revokeObjectURL(I),3e4)}catch(S){se=S.message}finally{K=!1,q=!1,e.isConnected&&(we(),p.focus())}}function ie(p){window.confirm(p?d("confirmSelected",{count:p.length}):c("confirmNow"))&&_("sync",p?{ids:p,background:!0}:{background:!0},{target:1})}C("[data-sync-now]").onclick=()=>ie(null),C("[data-sync-selected]").onclick=()=>ie([...A]),C("[data-schedule]").onclick=()=>_("schedule",{enabled:R[0].checked,hours:Number(R[1].value)}),C("[data-pause]").onclick=()=>_("schedule",{enabled:!1,hours:N.schedule.hours}),C("tbody").onchange=p=>{let f=p.target.closest("[data-pick]");f&&(f.checked&&A.size<20?A.add(f.dataset.pick):(f.checked=!1,A.delete(f.dataset.pick)),we())};async function P(p){if(!K){K=!0,se=null,we();try{let{candidates:f}=await a(m+"review",{id:p});if(!e.isConnected)return;re=p,te=f.length?Ve({label:c("chooseWorkout"),options:f.map(S=>({value:S.id,label:[S.name||S.id,S.started,S.duration==null?"":Je(S.duration,{locale:t.language})].filter(Boolean).join(" \xB7 ")}))}):null,C("[data-candidates]").replaceChildren(...te?[te]:[]),C("[data-review-field]").hidden=!f.length,C("[data-review-empty]").hidden=!!f.length,B.querySelector("[value=confirm]").hidden=!f.length,B.returnValue="",B.showModal()}catch(f){se=f.message}finally{K=!1,e.isConnected&&(we(),B.open&&(te?.button||B.querySelector("[value=cancel]")).focus())}}}B.onclose=()=>{B.returnValue==="confirm"&&_("review",{id:re,workoutId:te.value,confirm:!0})};let l=p=>{if(J||!V||K||B.open)return;let f=p.detail,S=f.completed!==N?.completed||f.dataRevision!==N?.dataRevision||N?.queued&&!f.queued;N=f,S?_(null,void 0,{currentStatus:f}):we()};window.addEventListener("ht:garmin-status",l),C("[data-garmin-calendar]").onclick=()=>Xt(y,t,i),T&&(C("[data-end-calendar]").onclick=()=>Xt(T,t,i),T.oninput=we),y.oninput=()=>{Y(),we()},$.onchange=we,L.onsubmit=p=>{p.preventDefault(),_("settings",{startDate:y.value,sports:Re(),...o?{endDate:T.value}:{}},{reset:!0,target:1})},C("[data-discover]").onclick=()=>_("discover",{},{target:1}),C("[data-retry]").onclick=()=>_(),C("nav").onclick=p=>{let f=p.target.closest("[data-page]");f&&_(null,void 0,{target:W+Number(f.dataset.page)})},C("tbody").onclick=async p=>{let f=p.target.closest("[data-delete-workout]");if(f){await r(f.dataset.deleteWorkout,f);return}let S=p.target.closest("[data-sync-one]");if(S){ie([S.dataset.syncOne]);return}let k=p.target.closest("[data-review]");if(k){await P(k.dataset.review);return}let E=p.target.closest("[data-download]");if(E){await U(E);return}let I=p.target.closest("[data-exclusion]");if(!I)return;let j=I.dataset.exclusion;await _("exclusion",{id:j,excluded:I.dataset.excluded==="true"}),e.isConnected&&(C(`[data-exclusion="${CSS.escape(j)}"]`)||u).focus()},_();let g=(p,f)=>{J||(ae=p?.configured===!0,f&&!K?_():we())};return g.dispose=()=>{J=!0,window.removeEventListener("ht:garmin-status",l),B.returnValue="",B.close()},g}var Wl=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Zl(e,t,a,o,i,r,n){let c="/api/garmin/",d=Wl(o.t("cancel"));e.innerHTML=`<section class="admin-garmin" aria-labelledby="garmin-heading">
  <h2 id="garmin-heading">${a("garmin.connection")}</h2>
  <dl class="workout-metadata" hidden>
   <div><dt>${a("garmin.status")}</dt><dd data-status></dd></div>
   <div><dt>${a("garmin.keyStatus")}</dt><dd data-key-status></dd></div>
   <div><dt>${a("garmin.lastSuccess")}</dt><dd data-last-success></dd></div>
  </dl>
  <form autocomplete="off" hidden>
   <p>${a("garmin.keyHelp")} <a href="https://connect.garmin.com/app/settings/personalApiToken" target="_blank" rel="noopener noreferrer">${a("garmin.keySettings")}</a></p>
   <div class="admin-toolbar">
    <label class="field"><span>${a("garmin.keyLabel")}</span><input type="password" autocomplete="off" spellcheck="false" maxlength="4096"></label>
    <button class="primary" type="submit">${a("garmin.verify")}</button>
    <button type="button" data-cancel>${d}</button>
   </div>
  </form>
  <button type="button" class="primary" data-configure hidden>${a("garmin.configure")}</button>
  <div class="admin-toolbar" data-actions hidden>
   <button type="button" data-test>${a("garmin.test")}</button>
   <button type="button" data-replace>${a("garmin.replace")}</button>
   <button type="button" class="danger" data-remove>${a("garmin.remove")}</button>
  </div>
  <button type="button" data-retry hidden>${Wl(o.t("retry"))}</button>
  <div role="status" data-progress></div>
  <div role="alert" class="error"></div>
  <dialog aria-labelledby="garmin-remove-title">
   <form method="dialog">
    <h2 id="garmin-remove-title">${a("garmin.remove")}</h2>
    <p>${a("garmin.confirmRemove")}</p>
    <div class="dialog-actions">
     <button value="cancel" autofocus>${d}</button>
     <button class="danger" value="confirm">${a("garmin.remove")}</button>
    </div>
   </form>
  </dialog></section>
  <div class="garmin-discovery"></div>`;let m=J=>e.querySelector(J),s=m("form"),b=m("input"),v=m("dialog"),w=Ii(m(".garmin-discovery"),o,i,n),C=m("[data-configure]"),L=m("[data-retry]"),y=m("[data-replace]"),$=m("[data-test]"),T,u=!1,A=!1,R;function B(){let J=!!T?.configured;m("dl").hidden=!T;let V=T?.connected?"connected":T?.testError?"disconnected":J?"unverified":"notConfigured";m("[data-status]").textContent=t("garmin."+V),m("[data-key-status]").textContent=t("garmin."+(J?"configured":"notConfigured")),m("[data-last-success]").textContent=T?.lastSuccessfulTest?r.format(new Date(T.lastSuccessfulTest)):t("unavailable"),s.hidden=!u,C.hidden=!T||J||u,m("[data-actions]").hidden=!J||u,L.hidden=!!T||A,m("[data-progress]").textContent=A?t("garmin.working"):"";let W=R||T?.testError,K="garmin.errors."+W;m(".error").textContent=W?t(o.exists("administration:"+K)?K:"garmin.errors.server"):"";for(let q of e.querySelectorAll(".admin-garmin :is(button,input)"))q.disabled=A}async function N(J,V){if(A)return!1;v.open&&v.close(),R=null,A=!0,B();let W=!1;try{T=await i(c+J,V),J==="configure"&&(u=!1),w(T,J==="configure"||J==="remove"),W=!0}catch(K){if(R=K.message,J==="test")try{T=await i(c+"status")}catch{}}finally{A=!1,e.isConnected&&B()}return W}s.onsubmit=async J=>{J.preventDefault();let V=N("configure",{apiKey:b.value});b.value="";let W=await V;e.isConnected&&(W?$:b).focus()},m("[data-cancel]").onclick=()=>{b.value="",u=!1,R=null,B(),(T?.configured?y:C).focus()},C.onclick=y.onclick=()=>{u=!0,R=null,B(),b.focus()},$.onclick=async()=>{await N("test",{}),e.isConnected&&$.focus()};let re=m("[data-remove]");re.onclick=()=>{v.returnValue="",v.showModal()},v.onclose=async()=>{if(v.returnValue!=="confirm")return;let J=await N("remove",{confirm:!0});e.isConnected&&(J?C:re).focus()},L.onclick=()=>N("status"),m("[data-progress]").textContent=t("garmin.working"),N("status");let te=()=>{w.dispose(),v.returnValue="",v.close()};return te.refresh=()=>w(T,!0),te}function Kl(e,{changed:t,status:a,interval:o=1e4}={}){let i,r,n,c=0;function d(){if(r)return r;let s=c,b=Promise.resolve().then(()=>e("/api/garmin/sync-status")).then(v=>(s!==c||(v.dataRevision&&v.dataRevision!==i&&(i=v.dataRevision,t?.()),a?.(v)),v)).finally(()=>{r===b&&(r=void 0)});return r=b}let m=()=>{d().catch(()=>{})};return{check:d,async start(){n||(n=setInterval(m,o)),await d().catch(()=>{})},stop(){clearInterval(n),n=void 0,c++,r=void 0,i=void 0}}}var Aa=["familyId","executionVariantId","gripOrientationId","gripWidthId"];function gt(e,t){return e?.[t?.startsWith("cs")?"cs":"en"]}function Ja(e,t,a){return a(e==="variant"?"setDetail.variants."+t:"exerciseEditor."+{equipment:"equipmentTypes",subtype:"subtypes"}[e]+"."+t)}function No(e,t,a){let o=e.interpretation;return gt(o?.labels?.familyId,a)||o?.familyId||e.name||t("unidentified")}var gp=["executionVariantId","equipment","subtype","variant","gripOrientationId","gripWidthId","setup"],_i=" \xB7 ";function vp(e){return typeof e=="string"&&!["","unknown","unspecified"].includes(e.trim().toLowerCase())}function Oi(e,t,a){return e?gp.flatMap(o=>{let i=e[o];if(!vp(i))return[];let r=o==="setup"?i:Aa.includes(o)?gt(e.labels?.[o],a):Ja(o,i,t);return typeof r=="string"&&r.trim()?[{field:o,display:r,name:t("exerciseAttributes."+o+".name"),description:t("exerciseAttributes."+o+".description")}]:[]}):[]}function bp(e,t,a){return Oi(e,t,a).map(o=>o.display).join(_i)}function ca(e,t,a){return[No(e,t,a),bp(e.interpretation,t,a)].filter(Boolean).join(" \xB7 ")}var Gl=e=>e.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().trim();function Yl(e,t){return{label:e,empty:t,matches:(a,o)=>Gl(a.terms??a.label).includes(Gl(o))}}var Ft=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Xl=e=>e.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().trim();function ji(e,t,a){let o=(q,ae)=>t.t("administration:exerciseCatalog."+q,ae),i=q=>t.t("workouts:"+q),r=q=>Ft(o(q)),n=t.language,c=new Intl.Collator(n),d=["equipment","subtype","variant"];e.className="exercise-dictionaries",e.innerHTML=`<nav class="dictionary-nav" aria-label="${r("dictionary")}">
   ${[["editable",Aa],["reference",d]].map(([q,ae])=>`
    <div class="dictionary-nav-group" role="group" aria-labelledby="dictionary-${q}"><h2 id="dictionary-${q}">${r(q)}</h2><div class="dictionary-nav-items">${ae.map(se=>`<button type="button" data-kind="${se}" aria-pressed="false">${r(se)}</button>`).join("")}</div></div>`).join("")}
  </nav>
  <section class="dictionary-content" aria-labelledby="selected-dictionary">
   <div class="admin-section-heading"><h2 id="selected-dictionary"></h2><span data-readonly class="admin-badge" hidden>${r("readOnly")}</span></div>
   <div class="admin-toolbar admin-filters">
    <div class="field" data-dictionary-picker><span>${r("dictionary")}</span></div>
    <label class="field">${r("search")}<input type="search"></label>
    <div class="field" data-dictionary-filter><span>${r("status")}</span></div>
    <button class="primary" data-add-entry>${r("create")}</button>
   </div>
   <p role="status" data-dictionary-message></p>
   <div role="alert" data-dictionary-error></div>
   <div class="admin-table-wrap"><table class="admin-table">
    <thead data-dictionary-head></thead><tbody data-dictionary-list></tbody>
   </table></div>
  </section>
  <dialog class="ht-editor-dialog" id="dictionary-editor" aria-labelledby="dictionary-editor-title"></dialog>`;let m=e.querySelector("input"),s=e.querySelector("[data-add-entry]"),b=e.querySelector("[data-dictionary-list]"),v=e.querySelector("[data-dictionary-message]"),w=e.querySelector("[data-dictionary-error]"),C=e.querySelector("dialog"),L=Ve({label:o("status"),options:["active","archived","all"].map(q=>({value:q,label:o(q)})),onChange:te});e.querySelector("[data-dictionary-filter]").append(L);let y=e.querySelector(".dictionary-nav"),$,T=!1,u=Ve({label:o("dictionary"),value:"familyId",options:[...Aa,...d].map(q=>({value:q,label:o(q)})),renderOption:q=>{let ae=document.createElement("span");if(ae.className="dictionary-option",ae.textContent=q.label,d.includes(q.value)){let se=document.createElement("small");se.className="admin-badge",se.textContent=o("readOnly"),ae.append(se)}return ae},onChange:re});e.querySelector("[data-dictionary-picker]").append(u);let A=()=>Aa.includes(u.value),R=()=>$.dictionaries[u.value],B=(q,...ae)=>ae.some(se=>Xl(se).includes(q)),N=q=>o(t.exists("administration:exerciseCatalog.errors."+q.message)?"errors."+q.message:"errors.other");function re(){m.value="",L.value="active",w.textContent="",te()}y.onclick=q=>{let ae=q.target.closest("[data-kind]");!ae||T||ae.dataset.kind===u.value||(u.value=ae.dataset.kind,re())};function te(){if(!e.isConnected)return;let q=A();s.hidden=!q,s.disabled=T||!$,e.querySelector("[data-dictionary-filter]").hidden=!q,e.querySelector("[data-readonly]").hidden=q,e.querySelector("#selected-dictionary").textContent=o(u.value);for(let X of y.querySelectorAll("button"))X.setAttribute("aria-pressed",String(X.dataset.kind===u.value)),X.disabled=T;if(!$)return;let ae=Xl(m.value),se=q?R().filter(X=>B(ae,X.id,X.en,X.cs)&&(L.value==="all"||X.archived===(L.value==="archived"))).sort((X,ge)=>X.archived-ge.archived||c.compare(gt(X,n),gt(ge,n))):$.references[u.value].map(X=>({id:X,label:Ja(u.value,X,i)})).filter(X=>B(ae,X.id,X.label));v.textContent=se.length?t.t("administration:count",{count:se.length}):o("empty"),e.querySelector("[data-dictionary-head]").innerHTML=`<tr>${(q?[n.startsWith("cs")?"cs":"en",n.startsWith("cs")?"en":"cs","status","actions"]:["name"]).map(X=>`<th scope="col">${r(X)}</th>`).join("")}</tr>`,b.innerHTML=se.map(X=>`<tr>
   <th scope="row">${Ft(X.label||gt(X,n))}</th>
   ${q?`<td lang="${n.startsWith("cs")?"en":"cs"}">${Ft(n.startsWith("cs")?X.en:X.cs)}</td>
    <td><span class="admin-badge" data-status="${X.archived?"archived":"processed"}">${r(X.archived?"archived":"active")}</span></td>
    <td><div class="dictionary-actions">
     <button type="button" class="admin-icon" data-edit="${Ft(X.id)}" title="${r("edit")}" aria-label="${Ft(o("editNamed",{name:gt(X,n)}))}">${Pe.edit}</button>
     <details class="admin-actions"><summary aria-label="${Ft(t.t("administration:actionsFor",{name:gt(X,n)}))}">\u22EF</summary>
      <div><button type="button" data-toggle="${Ft(X.id)}" aria-label="${Ft(o(X.archived?"restoreNamed":"archiveNamed",{name:gt(X,n)}))}">${r(X.archived?"restore":"archive")}</button></div>
     </details>
    </div></td>`:""}</tr>`).join("");for(let X of b.querySelectorAll("button"))X.disabled=T}async function J(){v.textContent=o("loading");try{$=await a("/api/exercise-dictionaries"),te()}catch(q){v.textContent="",w.textContent=N(q)}}async function V(q,ae){$=await a("/api/exercise-dictionaries/save",{kind:q,...ae})}async function W(q){let ae=u.value;T=!0,u.disabled=!0,w.textContent="",te();try{await V(ae,{...q,archived:!q.archived})}catch(se){w.textContent=N(se)}finally{T=!1,u.disabled=!1,te(),s.focus()}}function K(q){let ae=u.value;C.innerHTML=`<form><div class="dialog-header"><h2 id="dictionary-editor-title">${r(q?"edit":"create")}</h2></div>
   <div class="form-grid">
    <label class="field full">${r("identifier")}<input name="id" maxlength="64" required ${q?"readonly":""} value="${Ft(q?.id)}"></label>
    <label class="field">${r("en")}<input name="en" maxlength="120" lang="en" required value="${Ft(q?.en)}"></label>
    <label class="field">${r("cs")}<input name="cs" maxlength="120" lang="cs" required value="${Ft(q?.cs)}"></label>
   </div>
   <p class="error" role="alert"></p>
   <div class="dialog-actions"><button type="button" data-cancel>${Ft(t.t("cancel"))}</button>
    <button type="submit" class="primary">${r("save")}</button></div></form>`;let se=C.querySelector("form"),X=se.querySelector("[type=submit]"),ge=se.querySelector("[data-cancel]");ge.onclick=()=>C.close(),se.onsubmit=async Te=>{Te.preventDefault();let Re=Object.fromEntries(new FormData(se));X.disabled=ge.disabled=!0,C.oncancel=be=>be.preventDefault();try{await V(ae,{...q,...Re}),C.close(),w.textContent="",te(),(Array.from(b.querySelectorAll("[data-edit]")).find(be=>be.dataset.edit===Re.id)||s).focus()}catch(be){se.querySelector("[role=alert]").textContent=N(be)}finally{C.oncancel=null,X.disabled=ge.disabled=!1}},C.showModal(),se.elements[q?"en":"id"].focus()}return m.oninput=te,s.onclick=()=>K(),b.onclick=q=>{let ae=q.target.closest("button");if(!ae||T)return;let se=R().find(X=>X.id===(ae.dataset.edit||ae.dataset.toggle));ae.dataset.edit?K(se):W(se)},te(),J(),()=>C.close()}async function yp(e,t,a=!1,o=!1){let i={sourceId:t.id,...t.originalId?{originalId:t.originalId}:{},...o&&t.activity_id?{expectedActivityId:t.activity_id,...a?{}:{reprocess:!0}}:{}};return e("/api/workouts/process-archived",i)}var Lt=null;async function Jl(e,t,a=!1,o=()=>!0){if(Lt?.running||!t.length)return;let i=Lt={automatic:a,total:t.length,done:0,running:!0,errors:[]},r=()=>window.dispatchEvent(new Event("ht:fit-progress"));r();try{for(let n of t){if(!o())break;try{await yp(e,n,a,!0)}catch(c){i.errors.push({name:n.displayName||n.name,code:c.message})}i.done++,r(),await new Promise(c=>setTimeout(c,0))}}finally{i.running=!1,r()}}async function Ql(e,t,a=()=>{}){let o=[];for(let i of e){try{o.push({name:i.name,...await t(i)})}catch(r){if(r.message==="unauthorized")throw r;o.push({name:i.name,key:"importError",code:r.message})}a(o)}return o}function Ea(e){let t=Xe(e,-Ya(je(e))),o=je(Xe(t,3)).getUTCFullYear(),i=wp(`${o}-01-04`);return{start:t,end:Xe(t,6),number:1+Math.round((je(t)-je(i))/6048e5),year:o}}function wp(e){return Xe(e,-Ya(je(e)))}var ec=e=>e.originalWorkoutName||e.name||e.sourceFitName||e.rawName||"",Qa=e=>e.subSport==="strengthTraining"||e.type==="strength"?"strength":e.sport||(e.type==="run"?"running":e.type||"unknown");function Lr(e,t){let a="workouts:sport."+t;return e.exists(a)?e.t(a):t.replace(/([a-z])([A-Z])/g,"$1 $2")}var dt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),tc=e=>String(e??"").normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase().replace(/(\d)\.\s+(?=\d)/g,"$1.").replace(/\s+/g," ").trim(),ac="Europe/Prague",xp=new Intl.DateTimeFormat("en-CA",{year:"numeric",month:"2-digit",day:"2-digit",timeZone:ac}),kp=["cs-CZ","en-US","en-GB"].flatMap(e=>[!1,!0].map(t=>new Intl.DateTimeFormat(e,{year:"numeric",month:t?"2-digit":"numeric",day:t?"2-digit":"numeric",timeZone:"UTC"})));function Cp(e){let t=Object.fromEntries(xp.formatToParts(e).map(({type:a,value:o})=>[a,o]));return`${t.year}-${t.month}-${t.day}`}function Ni(e){if(!e)return[];let t=je(e);return[e,...kp.map(a=>a.format(t)),...["cs-CZ","en-US"].flatMap(a=>[Rt(e,a),new Intl.DateTimeFormat(a,{dateStyle:"long",timeZone:"UTC"}).format(t)])]}function Ar(e,t,a,o,{directActions:i=!1,archiveAdapter:r}={}){let n=(O,ne)=>t.t("administration:"+O,ne),c=(O,ne)=>dt(n(O,ne)),d=["manual","garmin","both","unknown"],m={manual:"import",garmin:"repeat",both:"layers",unknown:"administration"},s=["processed","archived","partial","error","outdated","missing"],b={source:["allSources",...d],activity:["allTypes","strength","running","other"],processing:["allStatuses",...s],sort:["workoutNewest","workoutOldest","importNewest","importOldest","byName"]},v=O=>`<fieldset class="admin-range"><legend>${c(O)}</legend>
  ${[["From","from"],["To","through"]].map(([ne,pe])=>{let Q=O+ne;return`<div class="field"><label for="archive-${Q}">${c(pe)}</label>
    <div class="date-input">
     <input id="archive-${Q}" name="${Q}" maxlength="10" pattern="[0-9]{4}-[0-9]{2}-[0-9]{2}"
      placeholder="${dt(t.t("dateHint"))}" autocomplete="off" aria-describedby="archive-${Q}-message">
     ${Io(n("chooseRangeDate",{range:n(O),boundary:n(pe)}),Q)}
    </div><small id="archive-${Q}-message" role="status" hidden></small></div>`}).join("")}</fieldset>`,w=new Set,C,L,y,$=!1,T=0;e.innerHTML=`<ul class="admin-summary"></ul>
  <form class="admin-filters">
   <div class="admin-toolbar">
    <label class="field">${c("search")}<input type="search" name="search"></label>
    ${Object.keys(b).map(O=>`<div class="field" data-archive-filter="${O}"><span>${c(O)}</span></div>`).join("")}
   </div>
   <div class="admin-toolbar">
    <details class="admin-date-filters"><summary>${c("dateRanges")}</summary>
     <div class="admin-toolbar">${v("date")}${v("imported")}</div></details>
    <button type="reset">${c("resetFilters")}</button>
   </div>
  </form>
  <div class="admin-toolbar admin-bulk">
   <label title="${c("pageSelection")}"><input type="checkbox" id="admin-select-visible"> ${c("selectVisible")}</label>
   <button class="primary" id="admin-selected"></button>
   <button id="admin-all" title="${c("reprocessHelp")}">${c("reprocessAll")}</button>
   <small class="admin-selection-help" hidden>${c("pageSelection")}</small>
  </div>
  <div class="admin-progress" role="status"></div>
  <p class="admin-message" role="status"></p><p class="admin-result-count" role="status"></p>
  <div class="admin-table-wrap"><table class="admin-table admin-files">
   <thead><tr>${["selection","date","filename","activity","source","processing","actions"].map(O=>`<th scope="col">${O==="selection"?`<span>${c(O)}</span>`:c(O)}</th>`).join("")}</tr></thead>
   <tbody></tbody></table></div>
  <nav class="admin-toolbar admin-pagination" aria-label="${c("files")}" hidden>
   <button data-step="-1">${c("previous")}</button><span data-page></span><button data-step="1">${c("next")}</button>
  </nav>
  <dialog id="admin-file-dialog" aria-labelledby="admin-file-title"></dialog>
  <dialog id="admin-delete-dialog" aria-labelledby="admin-delete-title"></dialog>`;let u=O=>e.querySelector(O),A=u(".admin-filters"),{search:R,dateFrom:B,dateTo:N,importedFrom:re,importedTo:te}=A.elements,J=u("#admin-select-visible"),V=(O,ne)=>n(O==="activity"?"types."+ne:O==="source"&&d.includes(ne)?"sources."+ne:ne),W=Object.fromEntries(Object.entries(b).map(([O,ne])=>{let pe=Ve({label:n(O),id:"archive-"+O,options:ne.map(Q=>({value:Q,label:V(O,Q)})),onChange:D});return u(`[data-archive-filter="${O}"]`).append(pe),[O,pe]})),K=[B,N,re,te],q={};for(let O of K){let ne=u(`[data-archive-calendar="${O.name}"]`);ne.onclick=()=>Xt(O,t,r?.calendar)}let ae=u(".admin-pagination"),se=u("#admin-file-dialog"),X=25,ge=1,Te=u("#admin-selected"),Re=u("#admin-all"),be=u("tbody"),Y=u("#admin-delete-dialog"),we=new Intl.Collator(t.language,{numeric:!0,sensitivity:"base"}),Se=new Intl.DateTimeFormat(t.language,{dateStyle:"medium",timeStyle:"short",timeZone:ac}),_=new Intl.NumberFormat(t.language),U=(O,ne)=>`<div><dt>${c(O)}</dt><dd>${ne||c("unavailable")}</dd></div>`,ie=O=>c(t.exists("administration:errors."+O)?"errors."+O:"errors.other"),P=O=>O.size==null?"missing":O.activity_id&&O.parser_version!==C.parserVersion?"outdated":O.status,l=()=>C?.files||[],g=O=>O.acquisitionSources?.length===2?"both":O.acquisitionSources?.[0]||"unknown",p=(O,ne,pe)=>`<span class="admin-badge" data-${O}="${ne}">${pe}</span>`,f=O=>p("source",g(O),Pe[m[g(O)]]+c("sources."+g(O))),S=O=>["strength","running"].includes(Qa(O))?Qa(O):"other",k=(O,ne,pe)=>!ne&&!pe||!!(O&&(!ne||O>=ne)&&(!pe||O<=pe)),E=O=>O.fit_id&&O.size!=null,I=[];function j(){let O=tc(R.value),ne=(De,Ie)=>Ie.imported-De.imported||De.id.localeCompare(Ie.id),{source:pe,activity:Q,processing:Le,sort:le}=W,Ge=De=>{let Ie=r&&De.workouts?.length?De.workouts:null;return Ie?Ie.some(We=>(Q.value==="allTypes"||We.kind===Q.value)&&k(We.local_date,q.dateFrom,q.dateTo)):(Q.value==="allTypes"||S(De)===Q.value)&&k(De.workout_date,q.dateFrom,q.dateTo)};return l().filter(De=>(!O||De.terms.some(Ie=>Ie.includes(O)))&&(pe.value==="allSources"||g(De)===pe.value)&&Ge(De)&&(Le.value==="allStatuses"||P(De)===Le.value)&&k(De.importDay,q.importedFrom,q.importedTo)).sort((De,Ie)=>{if(le.value==="byName")return we.compare(De.name,Ie.name)||ne(De,Ie);if(le.value==="importNewest")return ne(De,Ie);if(le.value==="importOldest")return De.imported-Ie.imported||De.id.localeCompare(Ie.id);if(!!De.workout_date!=!!Ie.workout_date)return De.workout_date?-1:1;let We=(De.workout_date||"").localeCompare(Ie.workout_date||"");return(le.value==="workoutOldest"?We:-We)||ne(De,Ie)})}function H(){let O=I.filter(E),ne=O.filter(Q=>w.has(Q.id)).length,pe=$||!!Lt?.running;J.checked=!!O.length&&ne===O.length,J.indeterminate=ne>0&&ne<O.length,J.disabled=!O.length||pe,Te.textContent=n("reprocessSelected",{count:w.size}),Te.disabled=!w.size||pe,u(".admin-selection-help").hidden=!w.size,Re.disabled=!l().some(E)||pe;for(let Q of be.querySelectorAll("button,input"))Q.disabled=pe;u(".admin-progress").innerHTML=Lt?`${c(Lt.automatic?"upgradeProgress":Lt.running?"batchProgress":"batchDone",{done:Lt.done,total:Lt.total,failed:Lt.errors.length})}
   ${Lt.errors.length?`<ul>${Lt.errors.map(Q=>`<li>${Q.name?dt(Q.name)+" \xB7 ":""}${ie(Q.code)}</li>`).join("")}</ul>`:""}`:""}function M(){let O=j(),ne=Math.max(1,Math.ceil(O.length/X));ge=Math.min(ge,ne),I=O.slice((ge-1)*X,ge*X);let pe=new Set(I.map(le=>le.id));for(let le of w)pe.has(le)||w.delete(le);let Q=Object.fromEntries(d.map(le=>[le,0])),Le=0;for(let le of l())Q[g(le)]++,["error","outdated","missing","partial"].includes(P(le))&&Le++;u(".admin-summary").innerHTML=C?[["total",l().length],...d.map(le=>["sources."+le,Q[le]]),["attention",Le]].map(([le,Ge])=>`<li><strong>${_.format(Ge)}</strong> ${c(le)}</li>`).join(""):"",u(".admin-message").textContent=y?n(y):"",u(".admin-result-count").textContent=n(L||(C?O.length?"count":"empty":"loading"),{count:O.length}),u(".admin-table-wrap").hidden=!I.length,ae.hidden=ne<=1,ae.querySelector("[data-page]").textContent=n("page",{page:ge,pages:ne}),ae.querySelector('[data-step="-1"]').disabled=ge===1,ae.querySelector('[data-step="1"]').disabled=ge===ne,be.innerHTML=I.map(le=>{let Ge=dt(le.name),De=r&&le.workouts?.length?le.workouts.map(We=>dt(We.label||t.t("workouts:unnamed"))).join(" \xB7 "):le.activity_id?`<a href="#workouts/activity/${encodeURIComponent(le.activity_id)}" data-detail>${dt(le.workout_name||le.activity_name||t.t("workouts:unnamed"))}</a>`:c(le.error?"unlinkedError":"unlinked"),Ie=r?(le.workouts||[]).map(We=>`<button type="button" class="danger"
     data-delete-workout="${dt(We.id)}">${dt(r.workoutLabel(We.label))}</button>`).join(""):"";return`<tr class="admin-item">
    <td>${E(le)?`<label class="admin-check"><input type="checkbox" data-id="${le.id}" aria-label="${c("selectRow",{name:le.name})}" ${w.has(le.id)?"checked":""}></label>`:""}</td>
    <td>${(r&&le.workouts?.length?[...new Set(le.workouts.map(We=>We.local_date).filter(Boolean))]:[le.workout_date].filter(Boolean)).map(We=>dt(Rt(We,t.language))).join(" \xB7 ")||c("unavailable")}</td>
    <th scope="row" class="admin-filename">${le.size==null?Ge:`<a href="${r?.download(le.id)||"/api/files/"+le.id}" download="${Ge}">${Ge}</a>`}
    ${r?`<small>${c("imported")} \xB7 <time>${dt(Se.format(le.imported*1e3))}</time></small>`:""}</th>
    <td>${De}</td><td>${f(le)}</td><td>${p("status",P(le),c(P(le)))}</td>
    <td>${i?`<div class="row-actions">
     <button type="button" class="icon-action" data-file="${le.id}" aria-label="${c("technical")} \xB7 ${Ge}">${Pe.administration}</button>
     <button type="button" class="icon-action danger" data-delete="${le.id}" aria-label="${c("deleteNamed",{name:le.name})}">${Pe.delete}</button>
    </div>`:`<details class="admin-actions"><summary aria-label="${c("actionsFor",{name:le.name})}" title="${c("actions")}">\u22EF</summary>
     <div><button type="button" data-file="${le.id}">${c("technical")}</button>
     <button type="button" class="danger" data-delete="${le.id}" aria-label="${c("deleteNamed",{name:le.name})}">${c("deleteFile")}</button>${Ie}</div>
    </details>`}</td></tr>`}).join(""),H()}async function x(){let O=++T;try{let ne=await a("/api/workouts/originals");if(O!==T)return;C=ne,C.files.forEach(Q=>{Q.importDay=Cp(new Date(Q.imported*1e3)),Q.terms=[Q.name,Q.workout_name,Q.activity_name,Q.activity_id&&Lr(t,Qa(Q)),Q.sport,...Ni(Q.workout_date),...Ni(Q.importDay),Se.format(Q.imported*1e3),...r?(Q.workouts||[]).flatMap(Le=>[Le.label,Le.kind,Le.sport,...Ni(Le.local_date)]):[]].map(tc)});let pe=new Set(l().filter(E).map(Q=>Q.id));for(let Q of w)pe.has(Q)||w.delete(Q);L=null}catch{if(O!==T)return;L="loadError"}e.isConnected&&M()}function D(){ge=1,w.clear(),y=null,M()}function F(O){let ne=!1;if(O.value)try{je(O.value)}catch{ne=!0}q[O.name]=ne?"":O.value;let pe=u("#"+O.id+"-message");pe.textContent=ne?t.t("validation:invalidDate"):"",pe.hidden=!ne,O.setCustomValidity(pe.textContent),O.setAttribute("aria-invalid",String(ne))}A.oninput=O=>{K.includes(O.target)&&F(O.target),D()},A.onsubmit=O=>O.preventDefault(),A.onreset=()=>queueMicrotask(()=>{for(let[O,ne]of Object.entries(W))ne.close(),ne.value=b[O][0];K.forEach(F),D()}),ae.onclick=O=>{let ne=O.target.closest("[data-step]");ne&&(ge+=Number(ne.dataset.step),w.clear(),M(),(ne.disabled?ae.querySelector("button:not(:disabled)"):ne)?.focus())},J.onchange=()=>{for(let O of I.filter(E))J.checked?w.add(O.id):w.delete(O.id);for(let O of be.querySelectorAll("[data-id]"))O.checked=w.has(O.dataset.id);H()},be.onchange=O=>{let ne=O.target.dataset.id;ne&&(O.target.checked?w.add(ne):w.delete(ne),H())},be.onclick=O=>{let ne=O.target.closest("[data-detail]");ne&&!O.metaKey&&!O.ctrlKey&&!O.shiftKey&&!O.altKey&&(O.preventDefault(),o(ne.hash));let pe=O.target.closest("[data-delete-workout]");pe&&r.deleteWorkout(pe.dataset.deleteWorkout,pe);let Q=O.target.closest("[data-delete]");Q&&oe(Q);let Le=O.target.closest("[data-file]");Le&&ce(l().find(le=>le.id===Le.dataset.file))};let Z=O=>{y=null;let ne=O.filter(E).map(pe=>({id:pe.fit_id,name:pe.fit_name,displayName:pe.name,originalId:pe.id,activity_id:pe.activity_id}));return Jl(a,[...new Map(ne.map(pe=>[pe.id,pe])).values()])};Re.onclick=()=>Z(l()),Te.onclick=()=>Z(l().filter(O=>w.has(O.id)));function ce(O){se.innerHTML=`<form method="dialog"><h2 id="admin-file-title">${dt(O.name)}</h2>
   <dl class="workout-metadata">
    ${U("imported",dt(Se.format(O.imported*1e3)))}
    ${U("size",O.size==null?c("missing"):c("bytes",{size:_.format(O.size)}))}
    ${U("source",f(O))}${U("parser",dt(O.parser_version))}
    ${O.error?U("errorLabel",ie(O.error)):""}
    ${O.activity_id?"":U("activity",c("unlinked"))}
    ${U("checksum",dt(O.digest))}
   </dl><div class="dialog-actions"><button>${dt(t.t("close"))}</button></div></form>`,se.showModal()}async function oe(O){let ne=O.dataset.delete;if(!$){$=!0,y=null,H();try{let pe=await a("/api/workouts/delete-original",{id:ne,preview:!0});if(!e.isConnected)return;let Q=r?dt(r.sourceImpact(pe)):pe.deletesActivity?c("deleteActivity",{activity:pe.activity||t.t("workouts:unnamed")}):pe.remainingSource?c("keepActivity",{activity:pe.activity||t.t("workouts:unnamed"),source:pe.remainingSource}):c("noActivity");Y.innerHTML=`<form method="dialog"><h2 id="admin-delete-title">${c("deleteFile")}</h2>
    <p>${c("confirmFile",{name:pe.name})}</p><p>${Q}</p><p>${c("irreversible")}</p>
    <p class="error" role="alert"></p><div class="dialog-actions"><button value="cancel"${i?"":" autofocus"}>${dt(t.t("cancel"))}</button>
    <button type="submit" class="danger" value="confirm">${c("deleteFile")}</button></div></form>`;let Le=Y.querySelector("form"),le=Le.querySelector("[value=confirm]");Y.onclose=()=>{$=!1,H(),O.isConnected&&O.focus()},Le.onsubmit=async Ge=>{if(Ge.submitter===le){Ge.preventDefault(),le.disabled=!0,Y.oncancel=De=>De.preventDefault(),Le.querySelector("[value=cancel]").disabled=!0;try{let De=await a("/api/workouts/delete-original",{id:ne,token:pe.token,confirm:!0});w.delete(ne),y=De.cleanupPending?"cleanupPending":"deleted",Y.close(),await x()}catch(De){Le.querySelector(".error").textContent=n(De.message==="sourceChanged"?"sourceChanged":"deleteError"),Le.querySelector("[value=cancel]").disabled=!1,le.disabled=De.message==="sourceChanged"}finally{Y.oncancel=null}}},Y.showModal()}catch{y="deleteError",M()}finally{Y.open||($=!1,H())}}}function G(){H(),Lt.running||x()}window.addEventListener("ht:fit-progress",G),x(),H();let ee=()=>{T++,window.removeEventListener("ht:fit-progress",G),se.close(),Y.close()};return ee.refresh=x,ee}function oc(e,t,a){let o=(w,C)=>t.t(w,C),i=w=>ue(o(w)),r={queued:"info",running:"info",done:"positive",failed:"negative"},n=w=>o("importCode."+w,{defaultValue:o("importError")});e.innerHTML=`<h2>${i("importJobs")}</h2><p role="status"></p><div class="job-list"></div>`;let c=e.querySelector("[role=status]"),d=e.querySelector(".job-list"),m,s;async function b(){try{let{jobs:w}=await a("imports");if(!e.isConnected)return;c.textContent=w.length?"":o("noImportJobs");let C=JSON.stringify(w);if(C===m)return;m=C;let L=document.activeElement?.id;d.innerHTML=w.map(y=>{let{imported:$=0,duplicate:T=0,failed:u=0,pending:A=0}=y.counts,R=Object.values(y.counts).reduce((te,J)=>te+J,0),B=y.name??`${o("garminConnection")} (${y.start_date} \u2013 ${y.end_date})`,N=y.errors.map(te=>`<li>${ue(te.name)} \xB7 ${ue(n(te.code))}</li>`).join(""),re=y.status==="failed"&&y.error!=="syncNeedsDiscovery"||y.status==="done"&&u>y.reviewCount;return`<wa-card><strong>${ue(B)}</strong>
          <p>${Jt(o("job."+y.status),{tone:y.status==="done"&&u?"warning":r[y.status]})} \xB7 ${R-A}/${R} \xB7
            ${ue(o("importCounts",{added:$,duplicate:T,failed:u}))}</p>
          ${y.status==="running"?`<progress aria-label="${i("progress")}" ${R?`value="${R-A}" max="${R}"`:""}></progress>`:""}
          ${y.error?`<p role="alert">${ue(n(y.error))}</p>`:""}
          ${N?`<ul>${N}</ul>`:""}
          ${re?Ee(o("retry"),"secondary",{id:"retry-"+y.id}):""}</wa-card>`}).join("");for(let y of w){let $=d.querySelector("#retry-"+y.id);$&&($.id===L&&$.focus(),$.onclick=async()=>{$.disabled=!0;try{await a("imports/retry",{jobId:y.id}),await b()}catch(T){c.textContent=n(T.message),$.disabled=!1}})}}catch(w){c.textContent=n(w.message)}}c.textContent=o("loading");async function v(){await b(),e.isConnected&&(s=setTimeout(v,1500))}return v(),()=>clearTimeout(s)}function Er(e,t,a,o){let i=(b,v)=>t.t(b,v),r=document.createElement("wa-dialog");r.setAttribute("label",i("deleteWorkout")),r.innerHTML=`<p data-impact></p><p>${ue(i("workoutDeletionPermanent"))}</p>
   <label data-exclusion hidden><input type="checkbox"> ${ue(i("excludeAfterDeletion"))}</label>
   <p role="alert" hidden></p>
   <div slot="footer" class="dialog-actions">
    ${Ee(i("cancel"),"secondary",{id:"cancel-workout-deletion"})}
    ${Ee(i("deleteWorkout"),"destructive",{id:"confirm-workout-deletion"})}</div>`,e.append(r);let n=r.querySelector("[role=alert]"),c=r.querySelector("[data-exclusion]"),d,m=!1,s=Oo(r,{fallback:e.querySelector(".admin-navigation [aria-current]"),cancel:r.querySelector("#cancel-workout-deletion"),confirm:r.querySelector("#confirm-workout-deletion"),onConfirm:async()=>{await a("imports/workout-delete",{id:d.id,token:d.token,confirm:!0,excluded:!c.hidden&&c.querySelector("input").checked}),m=!0},onError:b=>{n.hidden=!1,n.textContent=i("importCode."+b.message,{defaultValue:i("importError")})}});return r.addEventListener("wa-after-hide",()=>{m&&(m=!1,o())}),async(b,v)=>{try{d=await a("imports/workout-delete",{id:b,preview:!0}),n.hidden=!0,r.querySelector("[data-impact]").textContent=i("deleteWorkoutImpact",{name:d.label||i("workouts:unnamed"),sets:d.sets}),c.hidden=!d.external_id,c.querySelector("input").checked=!!d.excluded,s(v)}catch(w){let C=e.querySelector("[data-deletion-error]");C.textContent=i("importCode."+w.message,{defaultValue:i("importError")})}}}function rc(e,t,a,{calendarId:o="calendar"}={}){let i=ue,r=(T,u)=>t.t(T,u),n=(T,u)=>r("administration:"+T,u),c=[{href:"#garmin",label:r("garminConnection"),icon:Pe.repeat},{href:"#imported-files",label:n("files"),icon:Pe.import},{href:"#import-results",label:r("importJobs"),icon:Pe.administration},{href:"#exercise-catalog",label:n("exerciseCatalog.title"),icon:Pe.layers}],d=c.find(T=>T.href===location.hash)?.href||c[0].href;e.classList.add("administration"),e.innerHTML=`${Ul(r("adminTitle"))}
   ${jo(r("adminTitle"),c,d)}
   <p role="alert" data-deletion-error></p><div data-admin-page></div>
   <dialog id="${i(o)}" aria-labelledby="calendar-title"></dialog>`;let m=e.querySelector("[data-admin-page]"),s=e.querySelector(".admin-navigation"),b=(T,u,A)=>{let R=T.replace("/api/garmin/","");return R==="configure"&&(u={key:u.apiKey}),R==="remove"&&(R="disconnect"),a("imports/"+R,u,void 0,A)},v=Kl(b,{interval:1500,status:T=>window.dispatchEvent(new CustomEvent("ht:garmin-status",{detail:T}))}),w,C=Er(e,t,a,()=>{window.dispatchEvent(new Event("ht:data-changed")),w?.refresh?.()});async function L(T,u){if(T==="/api/workouts/originals")return a("imports/originals");if(T==="/api/workouts/delete-original")return a("imports/original-delete",u);let{jobId:A}=await a("imports/reprocess",{id:u.originalId});for(;;){let R=await a("imports/job?"+new URLSearchParams({id:A}));if(R.status==="done"||R.status==="failed"){if(R.error||R.errors.length)throw Error(R.error||R.errors[0].code);return R}await new Promise(B=>setTimeout(B,750))}}function y(){w?.();let T=document.createElement("div");m.replaceChildren(T);for(let u of s.querySelectorAll("a"))u.hash===d?u.setAttribute("aria-current","page"):u.removeAttribute("aria-current");d==="#garmin"?w=Zl(T,n,(u,A)=>i(n(u,A)),t,b,new Intl.DateTimeFormat(t.language,{dateStyle:"medium",timeStyle:"short"}),{selective:!0,calendar:e.querySelector("dialog"),deleteWorkout:C,deleteLabel:r("deleteWorkout")}):d==="#imported-files"?w=Ar(T,t,L,()=>{},{archiveAdapter:{calendar:e.querySelector("dialog"),download:u=>"/api/v3/imports/original-download?"+new URLSearchParams({id:u}),deleteWorkout:C,workoutLabel:u=>r("deleteNamedWorkout",{name:u||r("workouts:unnamed")}),sourceImpact:u=>r(u.retainsEvidence?"sourceKeepsEvidence":"sourceRemovesFile")}}):d==="#exercise-catalog"?w=ji(T,t,(u,A)=>a(u.slice(5),A)):w=oc(T,t,a)}s.onclick=T=>{let u=T.target.closest("a");!u||T.metaKey||T.ctrlKey||T.shiftKey||T.altKey||(T.preventDefault(),d=u.hash,location.pathname==="/administration"&&history.pushState(null,"",d),y())};function $(T){for(let u of e.querySelectorAll(".admin-actions[open]")){if(T.type==="keydown"){if(T.key!=="Escape"||!u.contains(T.target))continue;T.preventDefault(),u.querySelector("summary").focus()}else if(u.contains(T.target))continue;u.open=!1}}return document.addEventListener("click",$),document.addEventListener("keydown",$),y(),v.start(),()=>{document.removeEventListener("click",$),document.removeEventListener("keydown",$),v.stop(),w?.()}}function ic(e){let{readings:t,...a}=e,o=[a.run,a.working,...a.intervals,...a.loose,...a.intervals.flatMap(i=>i.laps)];for(let i of o)i.fields=new Map(t[i.id]);return a.working.intervals=a.working.intervals.map(i=>a.intervals.find(r=>r.id===i)).filter(Boolean),a}var Ma=e=>typeof e=="number"&&Number.isFinite(e)?e:null,ut=e=>Ma(e)!=null&&e>=0?e:null,ot=e=>Ma(e)>0?e:null,ea=e=>{let t=e instanceof Date?+e:typeof e=="string"?Date.parse(e):NaN;return Number.isFinite(t)?t/1e3:null},nc={intervalWarmup:"warmup",intervalActive:"active",intervalCooldown:"cooldown",intervalRest:"rest",intervalRecovery:"recovery",intervalOther:"other"},sc={warmup:"warmup",active:"active",interval:"active",cooldown:"cooldown",rest:"rest",recover:"recovery"},It=1.5,lc=2,zp=5,fo=(e,t)=>ot(e)&&ot(t)?1e3*e/t:null;function qi(e,t){return ut(e)!=null&&e<255?(e+(ut(t)!=null&&t<1?t:0))*2:null}var Bo=e=>ot(e)&&e<255?e:null,Dr=e=>e<65535?ut(e):null,Sp=e=>ut(e.enhancedSpeed)??ut(e.speed)??ut(e.speedMps),eo={hr:{label:"heartRate",unit:"bpm",read:e=>Bo(e.heartRate)},pace:{label:"runPace",unit:"runPaceUnit",read:e=>fo(1,Sp(e))},respiration:{label:"respiration",unit:"breaths",read:e=>ot(e.enhancedRespirationRate)??ot(e.respirationRate)},cadence:{label:"runCadence",unit:"runCadenceUnit",read:e=>qi(e.cadence,e.fractionalCadence)},power:{label:"runPower",unit:"W",read:e=>Dr(e.power)},step:{label:"runStepLength",unit:"cm",read:e=>ot(e.stepLength)&&e.stepLength/10},oscillation:{label:"runOscillation",unit:"cm",read:e=>ot(e.verticalOscillation)&&e.verticalOscillation/10},ratio:{label:"runRatio",unit:"%",read:e=>ot(e.verticalRatio)},contact:{label:"runContact",unit:"ms",read:e=>ot(e.stanceTime)},altitude:{label:"runAltitude",unit:"m",read:e=>Ma(e.enhancedAltitude)??Ma(e.altitude)}};function Ui(e){let t=ut(e.totalTimerTime),a=ut(e.totalDistance);return{duration:t,distance:a,pace:fo(t,a),hr:Bo(e.avgHeartRate)}}function Hi(e,t=!1){let a=ea(e.startTime),o=ot(e.totalElapsedTime),i=t?ea(e.endTime):a!=null&&o!=null?a+o:null;return{start:a,end:i>a&&a!=null?i:null}}function Pr(e){let t=r=>e.every(n=>n[r]!=null)?e.reduce((n,c)=>n+c[r],0):null,a=t("duration"),o=t("distance"),i=a>0&&e.every(r=>r.hr!=null)?e.reduce((r,n)=>r+n.hr*n.duration,0)/a:null;return{duration:a,distance:o,pace:fo(a,o),hr:i}}var Tr=e=>Number.isInteger(e)&&e>=0&&e<65535,vt=e=>e.start!=null&&e.end!=null;var Ta=(e,t)=>Math.abs(e-t)<=It,Bi=e=>Object.hasOwn(sc,e)?sc[e]:"other";function $p(e,t,a,o=[]){let i=new Map;for(let u of a)Tr(u.messageIndex)&&i.set(u.messageIndex,i.has(u.messageIndex)?null:u);let r=e.map((u,A)=>{let R=i.get(u.wktStepIndex);return{id:"lap-"+A,order:A+1,source:u,...Ui(u),...Hi(u),step:R&&!String(R.durationType).startsWith("repeat")?R:null}}),n=t.flatMap((u,A)=>Object.hasOwn(nc,u.splitType)?[{id:"split-"+A,kind:nc[u.splitType],source:u,...Ui(u),...Hi(u,!0)}]:[]),c=n.filter(u=>vt(u)&&u.duration!==0).sort((u,A)=>u.start-A.start),d=c.filter((u,A)=>!(c[A-1]?.end>u.start+It||c[A+1]?.start<u.end-It)),m=new Map;for(let u of r){let A=u.source.messageIndex;Tr(A)&&m.set(A,m.has(A)?null:u)}let s=new Map,b=new Map;for(let u of n){let{firstLapIndex:A,numLaps:R}=u.source;if(A==null&&R==null)continue;let B=Tr(A),re=B&&Number.isInteger(R)&&R>0&&R<=65535-A?A+R:null;if(b.set(u,{first:A,end:re}),!B)continue;let te=re??A+1;for(let J of m.keys())J>=A&&J<te&&s.set(J,(s.get(J)??0)+1)}let v=new Map(r.filter(u=>vt(u)&&!s.has(u.source.messageIndex)).map(u=>[u,d.filter(A=>!b.has(A)&&u.start>=A.start-It&&u.end<=A.end+It&&u.start<A.end&&u.end>A.start)])),w=new Set,C=(u,A)=>u.order-A.order;for(let u of d){let A=b.get(u),R;if(A){let{first:q,end:ae}=A;R=ae==null||ae-q>m.size?[]:Array.from({length:ae-q},(X,ge)=>m.get(q+ge)),R.length&&R.every((X,ge)=>X&&vt(X)&&s.get(q+ge)===1&&X.start>=u.start-It&&X.end<=u.end+lc&&X.start<u.end&&X.end>u.start&&(!ge||X.start>=R[ge-1].start&&X.start>=R[ge-1].end-It))&&Ta(R[0].start,u.start)&&Math.abs(R.at(-1).end-u.end)<=lc||(R=[])}else R=r.filter(q=>v.get(q)?.length===1&&v.get(q)[0]===u);let B=R.every(q=>!q.step||Bi(q.step.intensity)==="other"||Bi(q.step.intensity)===u.kind),N=new Set(R.map(q=>q.source.wktStepIndex).filter(Tr)),{duration:re,distance:te}=Pr(R),J=(u.duration==null||re==null||Ta(re,u.duration))&&(u.distance==null||te==null||Math.abs(te-u.distance)<=Math.max(2,u.distance*.005)),V=A!=null||R.every((q,ae)=>ae===0||q.order===R[ae-1].order+1);u.laps=B&&N.size<=1&&J&&V?R:[];for(let q of u.laps)w.add(q);let W=u.laps[0],K=u.laps.at(-1);W&&Ta(W.start,u.start)&&(u.start=W.start),K&&(A||Ta(K.end,u.end)||Ta(re,u.duration))&&(u.end=K.end)}for(let u=1;u<r.length;u++){let A=r[u-1],R=r[u];vt(A)&&R.start>A.start&&R.start<A.end&&Ta(R.start,A.end)&&(A.end=R.start)}for(let u=1;u<d.length;u++){let A=d[u-1],R=d[u];R.start>A.start&&R.start<A.end&&Ta(R.start,A.end)&&(A.end=R.start)}let L=[...d],y=[],$=null;for(let u of r){if(w.has(u)||s.has(u.source.messageIndex)||!u.step||!vt(u)||d.some(N=>u.start<N.end-It&&u.end>N.start+It)){$=null,w.has(u)||y.push(u);continue}let A=$?.laps.at(-1),R=A?.step===u.step&&A.source.lapTrigger==="distance";R&&["time","open"].includes(u.step.durationType)&&Ta(A.end,u.start)&&!o.some(N=>N>=Math.min(A.end,u.start)&&N<=Math.max(A.end,u.start))?($.laps.push(u),$.end=u.end):($={id:"interval-"+u.order,kind:Bi(u.step.intensity),start:u.start,end:u.end,laps:[u],uncertainStart:R},L.push($))}return{intervals:L.filter(u=>u.source||!u.uncertainStart&&["time","manual","sessionEnd"].includes(u.laps.at(-1).source.lapTrigger)?!0:(y.push(...u.laps),!1)).sort((u,A)=>u.start-A.start).map(u=>u.source?u:{...u,...Pr(u.laps)}),loose:y.sort(C)}}function hc(e){let t=(e.eventMesgs||[]).filter(i=>i.event==="timer"&&ea(i.timestamp)!=null).sort((i,r)=>ea(i.timestamp)-ea(r.timestamp)),a=[],o=null;for(let i of t){let r=ea(i.timestamp);["stop","stopAll","stopDisable","stopDisableAll"].includes(i.eventType)&&(o??=r),i.eventType==="start"&&o!=null&&(a.push([o,r]),o=null)}return o!=null&&a.push([o,1/0]),a}function Lp(e,t=e.lapMesgs||[],a=e.workoutStepMesgs||[],o=hc(e)){return $p(t,e.splitMesgs||[],a,o.flat().filter(Number.isFinite))}function mc(e,{trend:t=!1}={}){let a=e.decodedMessages||{};return Ap(a,e,{trend:t})}function Ap(e,t,{trend:a=!1}={}){let o=e.sessionMesgs?.[0]||{},i=Ma(t.timerDurationSec)??Ma(o.totalTimerTime),r=Ma(t.distanceKm)==null?Ma(o.totalDistance):t.distanceKm*1e3,n={id:"activity",source:o,duration:ut(i),distance:ut(r),pace:fo(i,r),hr:Bo(t.hrAvg??o.avgHeartRate),...Hi(o)};n.start==null&&(n.start=ea(t.startTime));let c=ot(o.totalElapsedTime)??ot(t.elapsedDurationSec)??(ot(t.elapsedMin)&&t.elapsedMin*60);n.end==null&&n.start!=null&&c!=null&&(n.end=n.start+c);let d=hc(e),m=Lp(e,void 0,void 0,d),s=new Map,b=a?[["respiration",eo.respiration]]:Object.entries(eo),v=a&&t.trendRespirationSamples?t.trendRespirationSamples.map(([y,$,T])=>({timestamp:y,enhancedRespirationRate:$,respirationRate:T})):e.recordMesgs??[];for(let y of v){let $=ea(y.timestamp);if($==null)continue;s.has($)||s.set($,{t:$,values:{},conflicts:new Set});let T=s.get($);for(let[u,A]of b){let R=A.read(y);R==null||T.conflicts.has(u)||(T.values[u]!=null&&T.values[u]!==R?(delete T.values[u],T.conflicts.add(u)):T.values[u]=R)}}let w=[...s.values()].sort((y,$)=>y.t-$.t),C={run:n,...m,samples:w,pauses:d,available:Object.keys(eo).filter(y=>w.some($=>$.values[y]!=null)),calories:ut(t.calories),maxHr:Bo(t.maxHr),respiration:ot(t.respAvg)},L=e.splitSummaryMesgs||[];return C.working=Tp(C,L),a||(C.movement=Mp(n,e.splitMesgs||[],L,d)),C.scopes={whole:uc(n,C,"whole"),working:C.working,intervals:m.intervals.map(y=>uc(y,C,"interval"))},a&&(delete C.samples,delete C.available),C}function cc(e,t){let a=0,o=e.length;for(;a<o;){let i=Math.floor((a+o)/2);e[i].t<t?a=i+1:o=i}return a}function dc(e,t,a,o){let i=[],r=null,n=null,c=0,d=0;if(!vt(e)||e.end<=e.start)return{segments:i,coverage:0};let m=cc(t,e.start),s=cc(t,e.end);for(let b=m;b<s;b++){let v=t[b],w=v.values[o],C=!1;for(;a[d]?.[1]<=v.t;)n!=null&&a[d][1]>n&&(C=!0),d++;let L=a[d];if(w==null||L&&v.t>=L[0]){n=null,r=null;continue}n!=null&&v.t-n<=zp&&!C?c+=v.t-n:(r=[],i.push(r)),r.push({t:v.t,value:w}),n=v.t}return{segments:i,coverage:c/(e.end-e.start)}}function Ep(e,t){if(!e)return[];let a=e===t.run,o=e.source||{},i=o.totalElapsedTime,r=a?o:{},n=qi(o.avgCadence,o.avgFractionalCadence);return[["elapsed",i],["calories",a?t.calories:o.totalCalories,"kcal"],["maximumHR",a?t.maxHr:o.maxHeartRate,"bpm"],["averageRespiration",a?t.respiration:o.enhancedAvgRespirationRate??o.avgRespirationRate,"breaths"],["runAverageSpeed",o.enhancedAvgSpeed??o.avgSpeed,"m/s"],["runMaximumSpeed",o.enhancedMaxSpeed??o.maxSpeed,"m/s"],["runAveragePower",Dr(o.avgPower),"W"],["runMaximumPower",Dr(o.maxPower),"W"],["runNormalizedPower",Dr(o.normalizedPower),"W"],["runGradePace",fo(1,o.avgGradeAdjustedSpeed),"pace"],["runCadence",n,"runCadenceUnit"],["runMaximumCadence",qi(o.maxCadence,o.maxFractionalCadence),"runCadenceUnit"],["runAscent",o.totalAscent,"m"],["runDescent",o.totalDescent,"m"],["runAltitude",o.enhancedAvgAltitude??o.avgAltitude,"m"],["runStepLength",ot(o.avgStepLength)&&o.avgStepLength/10,"cm"],["runOscillation",ot(o.avgVerticalOscillation)&&o.avgVerticalOscillation/10,"cm"],["runRatio",ot(o.avgVerticalRatio),"%"],["runContact",ot(o.avgStanceTime),"ms"],["runTrainingEffect",r.totalTrainingEffect,""],["runAnaerobicEffect",r.totalAnaerobicTrainingEffect,""],["runLoad",r.trainingLoadPeak,""],["runTemperature",o.avgTemperature,"\xB0C"],["runMinTemperature",o.minTemperature,"\xB0C"],["runMaxTemperature",o.maxTemperature,"\xB0C"],["runMinAltitude",o.enhancedMinAltitude??o.minAltitude,"m"],["runMaxAltitude",o.enhancedMaxAltitude??o.maxAltitude,"m"],["runLapTrigger",o.lapTrigger||null]].filter(([,d])=>d!=null&&(typeof d!="number"||Number.isFinite(d)))}var qo=["duration","runDistance","runAveragePace","averageHR"],fc={hr:"averageHR",pace:"runAveragePace",respiration:"averageRespiration",cadence:"runCadence",power:"runAveragePower",step:"runStepLength",oscillation:"runOscillation",ratio:"runRatio",contact:"runContact",altitude:"runAltitude"};function ua(e,t){return e?e.fields?e.fields:new Map([["duration",e.duration,"time"],["runDistance",e.distance,"distance"],["runAveragePace",e.pace,"pace"],["averageHR",e.hr,"bpm"],...Ep(e,t).filter(([a])=>a!=="runLapTrigger")].filter(([,a])=>Number.isFinite(a)).map(([a,o,i])=>[a,{value:o,unit:a==="elapsed"?"time":i??"",provenance:a==="runAveragePace"?"timerDistance":a==="averageHR"&&e.laps&&!e.source?"lapTime":"native"}])):new Map}function uc(e,t,a){return{id:e.id,type:a,available:!0,item:e,start:e.start,end:e.end,duration:e.duration,distance:e.distance,windows:vt(e)?[e]:[],intervals:a==="interval"?[e]:t.intervals,count:a==="interval"?1:t.intervals.length,fields:ua(e,t),validation:"recorded"}}var da=(e,t)=>e.length&&e.every(a=>ut(t(a))!=null)?e.reduce((a,o)=>a+t(o),0):null,Vi=(e,t)=>Math.abs(e-t)<=Math.max(.05,Math.abs(t)*1e-4),Wi=(e,t)=>Math.abs(e-t)<=.5,pc=.9;function Zi(e,t,a){if(!e)return{segments:[],coverage:0};if(!e.windows)return dc(e,t.samples,t.pauses,a);let o=e.windows.flatMap(r=>dc(r,t.samples,t.pauses,a).segments),i=o.reduce((r,n)=>r+n.at(-1).t-n[0].t,0);return{segments:o,coverage:e.duration>0?Math.min(1,i/e.duration):0,covered:i}}function Tp(e,t){let{run:a}=e,o=e.intervals.filter(u=>u.kind==="active"),i=vt(a)?o.map(u=>({start:Math.max(a.start,u.start),end:Math.min(a.end,u.end)})):[],r=o.length>0&&vt(a)&&o.every((u,A)=>vt(u)&&u.start>=a.start-It&&u.end<=a.end+It&&i[A].end>i[A].start&&(!A||u.start>=o[A-1].end)),n=da(o,u=>{let A=u.duration??(u.laps.length?Pr(u.laps).duration:null);return vt(u)&&A!=null&&A<=u.end-u.start+It?A:null}),c=da(o,u=>u.distance??(u.laps.length?Pr(u.laps).distance:null)),d=t.filter(u=>u.splitType==="intervalActive"),m=d[0],s=!r||n==null||c==null?"incomplete":d.length?d.length===1&&m.numSplits===o.length&&ut(m.totalTimerTime)!=null&&ut(m.totalDistance)!=null&&Wi(n,m.totalTimerTime)&&Vi(c,m.totalDistance)?"valid":"contradictory":"missing",b={id:"working",type:"working",available:r,intervals:o,windows:r?i:[],count:o.length,duration:n,distance:c,reason:r?null:o.length?"incompleteTiming":"noActiveIntervals",start:a.start,end:a.end,validation:s,source:s==="valid"?m:null,fields:new Map};if(!r)return b;let v=b.fields,w=(u,A,R,B="intervalTotals",N={})=>{Number.isFinite(A)&&v.set(u,{value:A,unit:R,provenance:B,...N})},C=da(o,u=>u.source?.totalElapsedTime??da(u.laps,A=>A.source.totalElapsedTime));if(b.source)for(let[u,A]of ua({source:b.source,hr:Bo(m.avgHeartRate)},e))u!=="averageRespiration"&&v.set(u,{...A,provenance:"nativeWorking"});v.has("runAverageSpeed")&&v.set("runNativeAverageSpeed",v.get("runAverageSpeed")),v.delete("runAverageSpeed"),w("duration",n,"time"),w("runDistance",c,"distance"),w("runWorkingElapsed",C,"time"),w("runAveragePace",fo(n,c),"pace","timerDistance",{duration:n,distance:c}),w("runAverageSpeed",ot(n)&&ot(c)?c/n:null,"m/s","timerDistance",{duration:n,distance:c});for(let[u,A,R]of[["runAscent","totalAscent","m"],["runDescent","totalDescent","m"],["calories","totalCalories","kcal"]])v.has(u)||w(u,da(o,B=>B.source?.[A]??da(B.laps,N=>N.source[A])),R,"nativeAdditive");for(let u of["maximumHR","runMaximumPower","runMaximumSpeed","runMaximumCadence","runMaxTemperature","runMinTemperature"]){if(v.has(u))continue;let A=o.map(R=>ua(R,e).get(u));A.every(Boolean)&&w(u,(u==="runMinTemperature"?Math.min:Math.max)(...A.map(B=>B.value)),A[0].unit,"nativeExtremum")}let L=Zi(b,e,"respiration"),y=0;for(let u of L.segments)for(let A=1;A<u.length;A++){let R=u[A-1],B=u[A];y+=(B.t-R.t)*(R.value+B.value)/2}let{covered:$,coverage:T}=L;return b.respiration={expected:n,covered:$,coverage:T,minimum:pc,status:n?$?T<pc?"lowCoverage":"valid":"missingSamples":"missingDuration"},b.respiration.status==="valid"&&w("averageRespiration",y/$,"breaths","sampleTime",b.respiration),b}var Mr={rwdRun:"running",rwdWalk:"walking",rwdStand:"standing"};function Mp(e,t,a,o){let i=t.filter(L=>Object.hasOwn(Mr,L.splitType)).map(L=>{let y=ea(L.startTime),$=ea(L.endTime),{duration:T,distance:u}=Ui(L),A=y==null||!vt(e)?null:Math.max(e.start,y),R=$==null||!vt(e)?null:Math.min(e.end,$+1);return{source:L,kind:Mr[L.splitType],recordedStart:y,recordedEnd:$,start:A,end:R,duration:T,distance:u,elapsed:ut(L.totalElapsedTime),validation:T===0?"zeroTimer":A!=null&&R>A&&$>=y&&(T==null||T<=$+2-y)?"recorded":"unresolved"}}),r=i.filter(L=>L.validation==="recorded").map(L=>({...L})).sort((L,y)=>L.start-y.start||L.end-y.end);for(let L=1;L<r.length;L++){let y=r[L-1],$=r[L];$.start>y.start&&$.end>y.end&&y.end-$.start<=1&&y.end>$.start&&(y.end=$.start)}let n=vt(e)?[...new Set([e.start,e.end,...r.flatMap(L=>[L.start,L.end]),...o.flat().filter(L=>L>e.start&&L<e.end)])].sort((L,y)=>L-y):[],c=[];if(r.length)for(let L=1;L<n.length;L++){let y=n[L-1],$=n[L],T=new Set(r.filter(B=>B.start<$&&B.end>y).map(B=>B.kind)),u=o.some(([B,N])=>B<$&&N>y)?"paused":T.size===1?[...T][0]:"unknown",A=T.size>1&&u==="unknown",R=c.at(-1);R?.kind===u&&R.ambiguous===A?R.end=$:c.push({start:y,end:$,kind:u,ambiguous:A})}let d=a.filter(L=>Object.hasOwn(Mr,L.splitType)),m=[],s=-1/0,b=!1;for(let L of r)L.start<s&&(b=!0),s=Math.max(s,L.end);for(let[L,y]of Object.entries(Mr)){let $=d.filter(B=>B.splitType===L),T=i.filter(B=>B.kind===y);if(!$.length)continue;let u=$[0],A=da(T,B=>B.duration),R=da(T.filter(B=>B.duration!==0||B.distance!=null),B=>B.distance);if($.length!==1||A==null||ut(u.totalTimerTime)==null||T.some(B=>B.validation==="unresolved")||u.numSplits!==T.length||!Wi(A,u.totalTimerTime)||u.totalDistance!=null&&(R==null||!Vi(R,u.totalDistance))){b=!0;continue}m.push({kind:y,duration:u.totalTimerTime,distance:ut(u.totalDistance),source:u})}let v=m.reduce((L,y)=>L+y.duration,0),w=da(m,L=>L.distance);m.length&&(e.duration==null||v>e.duration+.5||w!=null&&e.distance!=null&&(w>e.distance+Math.max(.05,e.distance*1e-4)||Wi(v,e.duration)&&!Vi(w,e.distance)))&&(b=!0);let C=e.duration!=null&&m.length?Math.max(0,e.duration-v):null;return{segments:i,bands:c,totals:b?[]:m,unknown:b?null:C,denominator:e.duration,validation:b?"inconsistent":m.length?C>.5?"partial":"valid":r.length?"missingSummary":"absent"}}function gc(e,t){return!t||!vt(t)?[]:(t.windows??[t]).flatMap(a=>e.movement.bands.flatMap(o=>{let i=Math.max(a.start,o.start),r=Math.min(a.end,o.end);return r>i?[{...o,start:i,end:r}]:[]}))}function vc({run:e,intervals:t},a){let o=0,i=new Map([[e,a("entireWorkout")]]),r=new Map,n=new Map;for(let{kind:c}of t)r.set(c,(r.get(c)??0)+1);for(let c of t){let{kind:d}=c,m=(n.get(d)??0)+1;n.set(d,m);let s=d==="active"||d==="other"?"":a("runKinds."+d),b=d==="active"||d==="other"?a("runInterval",{number:++o}):r.get(d)>1?s+" "+m:s;i.set(c,b)}return c=>c?.type==="working"?a("runWorking"):i.get(c)??a("runLap",{number:c.order})}var Dp=new Set(["breaths","runPaceUnit","runCadenceUnit"]);function bc(e,t){let a=e("unavailable"),o=new Intl.NumberFormat(t,{maximumFractionDigits:1}),i=new Intl.NumberFormat(t,{maximumFractionDigits:2,style:"unit",unit:"kilometer"}),r=new Intl.NumberFormat(t,{maximumFractionDigits:1,style:"unit",unit:"meter"}),n=v=>v==null?a:v<100?r.format(v):i.format(v/1e3),c=(v,w)=>Number.isFinite(v)?o.format(v)+" "+w:a,d=v=>Je(v,{locale:t,unavailable:a,seconds:e("seconds")}),m=v=>v==null?a:o.format(Math.floor(Math.round(v)/60))+":"+String(Math.round(v)%60).padStart(2,"0"),s=v=>Dp.has(v)?e(v):v;return{missing:a,format:o,distance:n,value:c,seconds:d,pace:m,unitLabel:s,reading:(v,w)=>v==null?a:w==="time"?d(v):w==="distance"?n(v):w==="pace"?m(v)+" "+e("runPaceUnit"):w?c(v,s(w)):o.format(v)}}var fe=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function yc(e,t){let a=e?.respiration;return!a||a.status==="valid"?"":a.status==="lowCoverage"?t("runRespirationLowCoverage",{percent:Math.round(a.coverage*100)}):t("runRespirationUnavailable")}var Rr=(e,t)=>t("runMovementKinds."+e);function wc(e,t){let a=[...new Set(e)];return a.length?`<ul class="run-movement-legend" aria-label="${fe(t("runMovement"))}">
  ${a.map(o=>`<li><span class="run-movement-${o}" aria-hidden="true"></span>${fe(Rr(o,t))}</li>`).join("")}</ul>`:""}function xc(e,t,a,o=""){let{totals:i,unknown:r,denominator:n,validation:c}=e.movement,d=o?`<strong>${fe(o)}</strong>`:"";if(!i.length||!(n>0))return c==="absent"&&!o?"":`<div>${d}
  <p class="response-quality">${fe(t(c==="inconsistent"?"runMovementConflict":"runMovementUnavailable"))}</p></div>`;let m=[...i.filter(s=>s.duration>0),...r>.5?[{kind:"unknown",duration:r}]:[]];return`<div class="run-distribution-row">${d}<small> ${fe(t("runMovementTimer",{duration:a.seconds(n)}))}</small>
  <div class="run-distribution-track" aria-hidden="true">${m.map(s=>`<span class="run-movement-${s.kind}"
  style="width:${100*s.duration/n}%"></span>`).join("")}</div>
  <ul class="run-movement-legend">${m.map(s=>`<li><span class="run-movement-${s.kind}" aria-hidden="true"></span>
  ${fe(Rr(s.kind,t)+" "+a.seconds(s.duration))}</li>`).join("")}</ul></div>`}function kc(e,t,a,o,i,r,n=""){let c=gc(e,t),d=c.map(m=>Rr(m.kind,i)+" "+r.seconds(m.start-t.start)+"\u2013"+r.seconds(m.end-t.start));return{parts:c,html:c.length?`<g class="run-movement-band" role="group"
  aria-label="${fe([n,i("runMovement"),...d].filter(Boolean).join(" \xB7 "))}">
  ${c.map((m,s)=>`<rect class="run-movement-${m.kind}" x="${a(m.start)}" y="${o}"
   width="${Math.max(0,a(m.end)-a(m.start))}" height="7"><title>${fe(d[s])}</title></rect>`).join("")}</g>`:""}}function Cc(e,t,a){let o=e.find(i=>t>=i.start&&t<i.end);return o?Rr(o.kind,a):""}var Pp=[["performance",["runGradePace","runAveragePower","runMaximumPower","runNormalizedPower","runAverageSpeed","runMaximumSpeed","calories"]],["physiology",["maximumHR","averageRespiration"]],["dynamics",["runCadence","runMaximumCadence","runStepLength","runContact","runOscillation","runRatio"]],["terrain",["runAscent","runDescent","runAltitude","runMinAltitude","runMaxAltitude","runTemperature","runMinTemperature","runMaxTemperature"]],["movement",[]],["training",["runTrainingEffect","runAnaerobicEffect","runLoad"]]];function zc(e,t,a=!1){let o=new Set(e);for(let r of[...qo,"runNativeAverageSpeed"])o.delete(r);let i=Pp.flatMap(([r,n])=>{if(r==="movement")return t&&a?[["movement",[]]]:[];let c=n.filter(d=>o.delete(d));return c.length&&(r!=="training"||t)?[[r,c]]:[]});return o.size&&i.push(["recorded",[...o]]),i}function Sc(e,t,a,o,i){e.innerHTML=t.map(([r,n])=>`<details class="response-method run-metric-group" data-group="${r}" ${o.has(r)?"open":""}>
  <summary>${fe(a("runMetricGroups."+r))}</summary>${i(n,r)}</details>`).join("");for(let r of e.querySelectorAll("details"))r.ontoggle=()=>{r.isConnected&&(r.open?o.add(r.dataset.group):o.delete(r.dataset.group))}}function $c(e,t,a,o,i,r,n,c=[]){let d=a.flatMap(y=>y.children??[]),m=new Map([...t,...a,...d,...c].map(y=>[y.id,y])),s=(y,$,T="")=>y.length?`<div class="run-scope-row" role="group" aria-label="${fe($)}"
  ${T?`data-scope-items="${T}"`:""}>
  ${y.map(u=>`<button type="button" data-scope="${fe(u.id)}" aria-pressed="false">
   ${T?'<span class="run-scope-mark" aria-hidden="true"></span>':""}${fe(u.label)}</button>`).join("")}</div>`:"",b=s(c,r("runRecordedLaps"),"laps");e.innerHTML=m.size>1?`<fieldset class="run-scope-fieldset"><legend>${fe(r("runScope"))}</legend>
  ${s(t,r("runScopeAggregates"))}${s(a,r("runWorkoutIntervals"),"intervals")}
  <div class="run-nested-laps"></div>
  ${b?a.length?`<details class="response-method run-unassigned-laps"><summary>${fe(r("runUnassigned"))} (${c.length})</summary>${b}</details>`:`<p class="run-scope-dimension-label">${fe(r("runRecordedLaps"))} (${c.length})</p>${b}`:""}</fieldset>`:"";let v=e.querySelector(".run-nested-laps"),w,C=m.get(o.scope)??i;o.scope=C.id;function L(){let y=C.parent??C,$=y.children??[];v&&w!==y.id&&(w=y.id,v.innerHTML=$.length?`<p class="run-scope-dimension-label">${fe(r("runRecordedLaps"))} \xB7 ${fe(y.label)}</p>
    ${s($,r("runRecordedLaps"),"laps")}
    <button class="run-lap-return" type="button" data-scope-return="${fe(y.id)}">${fe(r("runEntireInterval"))}</button>`:"");let T=v?.querySelector("[data-scope-return]");T&&(T.hidden=!C.parent);let u=e.querySelector(".run-unassigned-laps");u&&c.includes(C)&&(u.open=!0);for(let A of e.querySelectorAll("[data-scope]")){let R=A.dataset.scope,B=R===C.id,N=!!C.parent&&R===y.id;A.setAttribute("aria-pressed",String(B)),A.classList.toggle("run-scope-parent",N);let re=A.querySelector(".run-scope-mark");if(!re)continue;let te=B||N?"selected":C.includes?.(m.get(R))??"excluded";A.dataset.inclusion=te,re.textContent=te==="selected"?"":te==="excluded"?"\u2013":te==="included"?"\u2713":"\u25D0";let J=N?r("runLapParent"):te==="selected"?"":r("runScopeMembership."+te);J?A.setAttribute("aria-label",m.get(R).label+" \xB7 "+J):A.removeAttribute("aria-label")}n(C)}return e.onclick=y=>{let $=y.target.closest("[data-scope-return]")?.dataset.scopeReturn,T=$??y.target.closest("[data-scope]")?.dataset.scope;!T||T===C.id||(C=m.get(T),o.scope=C.id,L(),$&&[...e.querySelectorAll("[data-scope]")].find(u=>u.dataset.scope===T)?.focus({preventScroll:!0}))},{update:L,get selected(){return C}}}function Lc(e,t,a){let o=t("runLap",{number:e.order});return e.distance==null?o:o+" \xB7 "+a.distance(e.distance)}function Ac(e,t){let a=e?.laps??[];if(a.length!==1)return a;let[o]=a,i=ua(e,t);return o.source.lapTrigger||o.start!==e.start||o.end!==e.end||[...ua(o,t)].some(([n,c])=>i.get(n)?.value!==c.value)?a:[]}function Ec(e,t,a,o,i,r=""){if(!e?.laps?.length||e.start==null||e.end==null)return"";let n=e.laps.flatMap(c=>{if(c.start==null||c.end==null)return[];let d=Math.max(e.start,c.start),m=Math.min(e.end,c.end);if(m<=d)return[];let s=t(d),b=t(m)-s,v=o("runLap",{number:c.order}),w=[r,v,i.seconds(d-e.start)+"\u2013"+i.seconds(m-e.start)].filter(Boolean).join(" \xB7 ");return[`<g data-recorded-lap="${fe(c.id)}" data-start="${d-e.start}" data-end="${m-e.start}">
   <rect class="active run-lap-segment" x="${s}" y="${a}" width="${b}" height="9"><title>${fe(w)}</title></rect>
   ${b>40?`<text class="run-lap-band-label" x="${s+b/2}" y="${a+7.4}" text-anchor="middle">${fe(v)}</text>`:""}</g>`]});return n.length?`<g class="run-lap-band" role="group" aria-label="${fe([r,o("runRecordedLaps")].filter(Boolean).join(" \xB7 "))}">${n.join("")}</g>`:""}var Rp=[["physiology",["hr","respiration"]],["performance",["pace","power"]],["dynamics",["cadence","step","contact","oscillation","ratio"]],["terrain",["altitude"]]];function Tc(e,t,a,o,i){let r=new Set(t),n=r.has(a.metric)?a.metric:r.has("hr")?"hr":t[0];n&&(a.metric=n),e.innerHTML=n?`<label class="run-metric-picker"><span>${fe(o("chartMode"))}</span>
  <select class="run-mode-select">${Rp.map(([d,m])=>{let s=m.filter(b=>r.has(b)).map(b=>`<option value="${b}" ${b===n?"selected":""}>${fe(o(eo[b].label))}</option>`).join("");return s?`<optgroup label="${fe(o("runMetricGroups."+d))}">${s}</optgroup>`:""}).join("")}</select></label>`:"";let c=e.querySelector("select");c&&(c.onchange=()=>{a.metric=c.value,i()})}function Mc(e,t,{w:a,locale:o,back:i,remove:r,recordHTML:n,state:c={},projection:d=null}){let m=d??mc(t),{run:s,intervals:b,loose:v,available:w}=m,C=vc(m,a),L=bc(a,o),{format:y,missing:$,seconds:T,pace:u,unitLabel:A}=L,R=new Intl.DateTimeFormat(o,{dateStyle:"long",timeStyle:"short",timeZone:"Europe/Prague"}),B=new Intl.DateTimeFormat(o,{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone:"Europe/Prague"}),N=s.start==null?t.date||$:R.format(s.start*1e3),re=t.device??((t.decodedMessages?.deviceInfoMesgs||[]).find(_=>_.deviceIndex===0||_.deviceIndex==="creator")||t.decodedMessages?.fileIdMesgs?.[0]),te=re?.productName||(typeof re?.garminProduct=="string"?re.garminProduct:null)||[re?.manufacturer,re?.product].filter(_=>_!=null).join(" "),J=t.subSport||s.source.subSport,V=t.originalWorkoutName||(t.name==="B\u011Bh"?a("sport.running"):t.name);e.innerHTML=`<article class="strength-detail running-detail running-unified" tabindex="-1">
  ${Qt(a("back"))}
  <header class="strength-header"><div><div class="eyebrow">${fe(a("runCompleted"))}</div>
  <h1 id="run-title">${fe(V||a("unnamed"))}</h1>
  <p>${fe([N,a("sport.running"),J&&a("runSubSports."+J,{defaultValue:J}),te].filter(Boolean).join(" \xB7 "))}</p></div>
  ${r?`<details class="activity-actions"><summary aria-label="${fe(a("actions"))}">\u2022\u2022\u2022</summary>
  <button class="danger strength-delete" type="button">${fe(a("deleteActivity"))}</button></details>`:""}</header>
  <div class="run-global-scope"></div>
  <section class="run-performance-values" aria-label="${fe(a("runScopeSummary"))}"></section>
  <div class="strength-panels">
   <section class="strength-exercise-panel run-detail-metrics" aria-labelledby="run-metrics-title">
    <div class="run-panel-heading"><h2 id="run-metrics-title">${fe(a("runWorkoutMetrics"))}</h2></div>
    <div class="run-metric-groups"></div>
    <div class="run-context"></div>
   </section>
   <section class="strength-response run-chart-panel" id="running-response" aria-labelledby="running-response-title">
    <div class="run-panel-heading"><h2 id="running-response-title">${fe(a("runResponse"))}</h2><div class="run-chart-metric"></div></div>
    <div class="run-chart-stat"></div><div class="response-chart"></div>
   </section>
  </div>
  <details class="strength-record"><summary>${fe(a(r?"source":"recordInfo"))}</summary>
  ${n}<dl class="workout-metadata"><dt>${fe(a("activityId"))}</dt><dd>${fe(t.id)}</dd></dl>
  ${r?`<button id="workout-delete" class="danger strength-delete" type="button">${fe(a("deleteActivity"))}</button>`:""}</details>
 </article>`,e.querySelector(".strength-back").onclick=i;for(let _ of e.querySelectorAll(".strength-delete"))_.onclick=r;let W={id:"whole",item:s,label:a("runWhole"),includes:()=>"included"},K=m.working,q={id:"working",item:K,label:a("runWorking"),includes({item:_,isLap:U}){return U?_.start!=null&&_.end!=null&&K.intervals.some((ie,P)=>ie.laps.includes(_)&&_.start>=K.windows[P].start&&_.end<=K.windows[P].end)?"included":null:K.intervals.includes(_)?"included":null}},ae=_=>({id:_.id,item:_,label:Lc(_,a,L),isLap:!0}),se=b.map(_=>{let U={id:_.id,item:_,label:C(_)};return U.children=Ac(_,m).map(ie=>({...ae(ie),parent:U})),U}),X=v.map(ae),ge=K.available?[W,q]:[W],Te=new Set,Re=$c(e.querySelector(".run-global-scope"),ge,se,c,W,a,Y,X);Tc(e.querySelector(".run-chart-metric"),w,c,a,we),Re.update(),e.querySelector("article").focus({preventScroll:!0});function be(_,U,ie=!1){let P=ua(_,m);return U.filter(l=>ie||P.has(l)).map(l=>{let g=P.get(l),p=g?.provenance==="sampleTime"?a("runDerivedCoverage",{percent:y.format(g.coverage*100)}):"";return`<div data-metric="${l}"><dt>${fe(a(l))}</dt><dd>${fe(g?L.reading(g.value,g.unit):$)}
    ${p?`<small class="run-metric-provenance">${fe(p)}</small>`:""}</dd></div>`}).join("")}function Y(_){let{item:U}=_;e.querySelector(".run-performance-values").innerHTML=`<dl class="strength-summary run-primary-summary">${be(U,qo,!0)}</dl>`;let ie=_===W?xc(m,a,L):"",P=zc(ua(U,m).keys(),_===W,!!ie),l=_.isLap&&U.source?.lapTrigger;l&&!P.some(([p])=>p==="recorded")&&P.push(["recorded",[]]),Sc(e.querySelector(".run-metric-groups"),P,a,Te,(p,f)=>{if(f==="movement")return ie;let S=f==="recorded"&&l?`<div><dt>${fe(a("runLapTrigger"))}</dt>
    <dd>${fe(a("runTriggers."+l,{defaultValue:l}))}</dd></div>`:"";return`<dl class="workout-metadata">${be(U,p)}${S}</dl>`});let g=yc(U,a);e.querySelector(".run-context").innerHTML=`${g?`<p class="response-quality">${fe(g)}</p>`:""}
   ${U.laps&&!U.source?`<p class="response-quality">${fe(a("runLapEstimate"))}</p>`:""}`,we()}function we(){let{item:_}=Re.selected,U=c.metric;e.querySelector("article").dataset.responseMode=U==="hr"?"hr":"resp";let ie=fc[U],P=ie&&!qo.includes(ie)?be(_,[ie]):"";e.querySelector(".run-chart-stat").innerHTML=P?`<dl class="workout-metadata">${P}</dl>`:"";let l=e.querySelector(".response-chart");U?Se(l,_,U):l.innerHTML=`<p class="response-quality" role="status">${fe(a("runNoSamples"))}</p>`}function Se(_,U,ie){let{segments:P,coverage:l}=Zi(U,m,ie),g=P.flat();if(!g.length){_.innerHTML=`<p class="physiology-empty" role="status">${fe(a(U.end==null?"runNoTiming":"runNoSamples"))}</p>`;return}let p=eo[ie],f=A(p.unit),S=Q=>ie==="pace"?u(Q):y.format(Q),k=1/0,E=-1/0;for(let Q of g)k=Math.min(k,Q.value),E=Math.max(E,Q.value);let I=Math.max((E-k)*.08,.15);k-=I,E+=I;let j=Math.max(480,_.clientWidth),H=48,M=j-32,x=U.end-U.start,D=Q=>H+(Q-U.start)/x*(M-H),F=Q=>175-(Q-k)/(E-k)*140,Z=Ec(U,D,187,a,L),ce=Z?14:0,oe=kc(m,U,D,188+ce,a,L);_.innerHTML=`<div class="chart-scroll" role="region" tabindex="0" aria-label="${fe(a("chartTimeline"))}">
   <svg style="min-width:${j}px" viewBox="0 0 ${j} ${(oe.parts.length?229:218)+ce}" role="img" aria-labelledby="run-chart-title" aria-describedby="run-chart-help">
   <title id="run-chart-title">${fe(a(p.label)+" \xB7 "+C(U))}</title>
   ${(U.windows??[U]).map(Q=>`<rect class="active-band" x="${D(Q.start)}" y="25" width="${D(Q.end)-D(Q.start)}" height="155"/>`).join("")}
   ${Z}${oe.html}
   ${[E,(k+E)/2,k].map(Q=>`<path class="chart-axis" d="M${H} ${F(Q)}H${M}"/><text x="40" y="${F(Q)+4}" text-anchor="end">${fe(S(Q))}</text>`).join("")}
   <path class="chart-axis" d="M${H} 25 V180 H${M}"/><text x="${H}" y="16">${fe(f)}</text>
   ${[0,.25,.5,.75,1].map(Q=>`<text x="${H+Q*(M-H)}" y="${(oe.parts.length?216:202)+ce}" text-anchor="middle">${fe(T(x*Q))}</text>`).join("")}
   ${P.map(Q=>Q.length===1?`<circle class="response-point" cx="${D(Q[0].t)}" cy="${F(Q[0].value)}" r="2.5"/>`:`<path class="response-line" d="${Q.map((Le,le)=>`${le?"L":"M"}${D(Le.t).toFixed(2)},${F(Le.value).toFixed(2)}`).join(" ")}"/>`).join("")}
   <circle class="response-point run-cursor" r="4" visibility="hidden"/></svg></div>
   <input class="run-chart-slider" type="range" min="0" max="${g.length-1}" step="1" value="0" aria-label="${fe(a("runSample"))}" aria-describedby="run-chart-help">
   ${Z?`<p class="run-lap-legend">${fe(a("runRecordedLaps"))}</p>`:""}
   ${wc(oe.parts.map(Q=>Q.kind),a)}
   <output class="chart-reading" aria-live="polite"></output><p class="response-quality" id="run-chart-help">${fe(a("runChartHelp"))}</p>
   <p class="response-quality">${fe(a("coverage",{percent:Math.round(l*100)}))}</p>`;let G=_.querySelector("svg"),ee=_.querySelector(".run-cursor"),O=_.querySelector("input"),ne=_.querySelector("output");function pe(Q){let Le=g[Q],le=[B.format(Le.t*1e3),S(Le.value)+" "+f,Cc(oe.parts,Le.t,a)].filter(Boolean).join(" \xB7 ");ee.setAttribute("cx",D(Le.t)),ee.setAttribute("cy",F(Le.value)),ee.setAttribute("visibility","visible"),O.value=Q,O.setAttribute("aria-valuetext",le),ne.textContent!==le&&(ne.textContent=le)}O.onfocus=O.oninput=()=>pe(Number(O.value)),G.onpointermove=G.onclick=Q=>{let Le=G.getBoundingClientRect(),le=U.start+((Q.clientX-Le.left)*j/Le.width-H)/(M-H)*x,Ge=0,De=g.length-1;for(;Ge<De;){let Ie=Math.floor((Ge+De)/2);g[Ie].t<le?Ge=Ie+1:De=Ie}pe(Ge&&le-g[Ge-1].t<g[Ge].t-le?Ge-1:Ge)}}}var Fr=e=>typeof e=="number"&&Number.isFinite(e)?e:null,Dc=(e,t)=>Fr(e)===null||Fr(t)===null?null:t-e;function Pc(e,{locale:t="en-US",reps:a="reps",seconds:o="s",missing:i="?",kg:r="kg"}={}){let n=m=>Fr(m)==null?i:new Intl.NumberFormat(t,{maximumFractionDigits:2}).format(m),c=e.measurement==="time"||e.measurement==null&&e.reps==null&&e.duration!=null,d=e.weight!=null&&e.weight!==0?n(e.weight)+" "+r:null;return c?Je(e.duration,{locale:t,unavailable:i,seconds:o})+(d?" \xB7 "+d:""):d?`${d} \xD7 ${n(e.reps)}`:`${n(e.reps)} ${a}`}function Rc(e,t=600,a="en-US"){if(e.start==null||e.end==null||e.end<=e.start)return[];let o=[...new Set([e.start,e.end,...[...e.sets,...e.rests].flatMap(n=>[n.start,n.end]).filter(n=>n!=null&&n>=e.start&&n<=e.end)])].sort((n,c)=>n-c),i=[],r=new Set;return o.map(n=>{let c=Math.round(n-e.start),d=48+(n-e.start)/(e.end-e.start)*(t-80);if(r.has(c))return{t:n,x:d,second:c,label:null,lane:0};r.add(c);let m=Je(n-e.start,{clock:!0,locale:a}),s=m.length*6+8,b=Math.max(0,Math.min(t-s,d-s/2)),v=i.findIndex(w=>b>=w+6);return v<0&&(v=i.length),i[v]=b+s,{t:n,second:c,label:m,x:d,labelX:b+s/2,lane:v,width:s}})}var Ir=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Fc(e,{w:t,locale:a,describe:o}){return`<span class="exercise-sets">${e.map((i,r)=>{let n=i.pillText??_r(i,t,a),c=o?.(i,r)??t("setLabel",{number:r+1})+": "+n;return`<span class="set-pill" data-set-index="${r}"${i.id?` data-set="${Ir(i.id)}"`:""} title="${Ir(o?c:n)}" aria-label="${Ir(c)}">${Ir(n)}</span>`}).join("")}</span>`}function _r(e,t,a){return(e.dumbbellCount===2&&e.weight>0?"2\xD7":"")+Pc(e,{locale:a,reps:t("reps"),seconds:t("seconds"),kg:e.weightUnit??"kg"})}var Uo=(e,t,a)=>_r(e,t,a)+(e.weight===0?" \xB7 0 "+(e.weightUnit??"kg"):"");var Ic=0,rt;function pa(){rt&&(clearTimeout(rt.timer),rt.tooltip.matches(":popover-open")&&rt.tooltip.hidePopover(),rt=void 0)}function _c(e,t){let a=e.getBoundingClientRect(),o=t.getBoundingClientRect(),{clientWidth:i,clientHeight:r}=document.documentElement,n=8,c=a.top-o.height-n,d=c>=n?c:a.bottom+n,m=(a.left+a.right-o.width)/2;t.style.left=Math.max(n,Math.min(m,i-o.width-n))+"px",t.style.top=Math.max(n,Math.min(d,r-o.height-n))+"px"}function Ki(e,t,a,o=!1){rt?.trigger===e&&!o||(pa(),rt={trigger:e,tooltip:t,pinned:o,timer:setTimeout(()=>{if(!e.isConnected){pa();return}t.showPopover(),_c(e,t)},a)})}function Fp(){document.addEventListener("pointerdown",t=>{rt&&!rt.trigger.contains(t.target)&&!rt.tooltip.contains(t.target)&&pa()},!0),document.addEventListener("keydown",t=>{t.key!=="Escape"||!rt||(rt.trigger.isConnected&&(t.preventDefault(),t.stopPropagation()),pa())},!0);let e=()=>{if(!rt)return;let{trigger:t,tooltip:a}=rt,{top:o,bottom:i,left:r,right:n}=t.getBoundingClientRect(),{clientWidth:c,clientHeight:d}=document.documentElement;!t.isConnected||i<=0||o>=d||n<=0||r>=c?pa():a.matches(":popover-open")&&_c(t,a)};window.addEventListener("scroll",e,{capture:!0,passive:!0}),window.addEventListener("resize",e,{passive:!0})}function Or(e,t,a,o="exercise-equipment"){let i=Oi(e,t,a);if(!i.length)return null;Ic===0&&Fp();let r=document.createElement("span");return r.className=o,i.forEach(({field:n,display:c,name:d,description:m},s)=>{let b=document.createElement("button"),v=document.createElement("span"),w=document.createElement("strong");b.type="button",b.className="exercise-attribute",b.dataset.attribute=n,b.textContent=c,v.id="exercise-attribute-tip-"+ ++Ic,v.className="exercise-attribute-tooltip",v.setAttribute("role","tooltip"),v.setAttribute("popover","manual"),w.textContent=d,v.append(w,document.createTextNode(" "+m)),b.setAttribute("aria-describedby",v.id);let C,L=()=>clearTimeout(C),y=$=>{$.pointerType!=="touch"&&(L(),!(rt?.trigger!==b||rt.pinned||b.matches(":focus-visible"))&&(v.matches(":popover-open")?C=setTimeout(()=>{rt?.trigger===b&&pa()},150):pa()))};if(b.onpointerenter=$=>{L(),$.pointerType!=="touch"&&Ki(b,v,400)},b.onpointerleave=v.onpointerleave=y,v.onpointerenter=L,b.onfocus=()=>{b.matches(":focus-visible")&&Ki(b,v,0)},b.onblur=()=>{rt?.trigger===b&&pa()},b.onclick=$=>{$.stopPropagation(),rt?.trigger===b&&rt.pinned?pa():Ki(b,v,0,!0)},s){let $=document.createElement("span");$.setAttribute("aria-hidden","true"),$.textContent=_i,r.append($)}r.append(b,v)}),r}var Oc=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function jc(e,t,{w:a,locale:o,onSelect:i,onEdit:r,onEditSets:n,compact:c=!1}){let d=document.createElement("ol");d.className="strength-exercises"+(c?" today-exercises":""),d.setAttribute("aria-label",a("exercises"));for(let[m,s]of e.entries()){let b=document.createElement("li"),v=document.createElement(c?"div":"button");c?v.className="today-exercise":(v.type="button",v.dataset.exercise=s.id,v.setAttribute("aria-pressed",String(s.id===t))),v.innerHTML=`<span class="exercise-row"><span class="exercise-number">${m+1}.</span><strong>${Oc(No(s,a,o))}</strong>${c?"":`<span class="exercise-count">${Oc(a("sets",{count:s.sets.length}))}</span>`}</span>${Fc(s.sets,{w:a,locale:o})}`;let w=Or(s.interpretation,a,o);if(c){w&&v.querySelector(".exercise-row").append(w),b.append(v),d.append(b);continue}v.setAttribute("aria-label",[ca(s,a,o),a("sets",{count:s.sets.length})].join(" \xB7 ")),v.onclick=()=>i(s.id);let C=document.createElement("div");C.className="exercise-card",C.append(v),w&&C.append(w);let L=document.createElement("div");if(L.className="exercise-actions",r&&s.interpretation){let $=document.createElement("button");$.type="button",$.className="icon-action exercise-icon-action",$.dataset.editExercise=s.id,$.innerHTML=Pe.edit,$.title=a("exerciseEditor.title"),$.setAttribute("aria-label",$.title+" \xB7 "+ca(s,a,o)),$.onclick=()=>r(s),L.append($)}let y=v.querySelector(".exercise-sets");if(C.append(y),n&&s.interpretation)for(let[$,T]of[...y.children].entries()){let u=document.createElement("button");u.type="button",u.className="set-pill set-pill-action",u.textContent=T.textContent,u.dataset.sourceIndex=s.sets[$].index,u.setAttribute("aria-label",ca(s,a,o)+" \xB7 "+T.getAttribute("aria-label")),u.onclick=()=>n(s,s.sets[$].index),T.replaceWith(u)}C.append(L),b.append(C),d.append(b)}return d}var Ct=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);async function Nc(e,{w:t,api:a,locale:o,onSave:i,catalogHref:r="#administration/exercise-catalog"}){let n=document.querySelector("#editor"),c=e.interpretation,d=W=>t("exerciseEditor."+W),m=W=>d(["exerciseChanged","network","dictionaryArchived"].includes(W.message)?W.message:"error"),s=(W,K=W,q=!1)=>`<div class="field${q?" full":""}"><span>${Ct(d(K))}</span><div data-select="${W}"></div></div>`;n.oncancel=null,n.innerHTML=`<div class="dialog-header"><h2 id="editor-title">${Ct(d("title"))}</h2><button type="button" class="close" aria-label="${Ct(d("cancel"))}">\xD7</button></div>
  <dl class="workout-metadata exercise-source">
   <div><dt>${Ct(d("garminName"))}</dt><dd>${Ct(e.name||t("unidentified"))}</dd></div>
   <div><dt>${Ct(d("status"))}</dt><dd>${Ct(d("statuses."+c.status))}</dd></div>
  </dl>
  <p id="exercise-editor-error" role="alert" class="exercise-editor-error"></p>
  <form class="exercise-editor" hidden>
   <div class="form-grid">
    ${s("familyId","family",!0)}
    ${s("equipment")}${s("subtype")}
    ${s("executionVariantId")}${s("gripOrientationId")}${s("gripWidthId")}
    ${s("variant")}${s("dumbbellCount")}${c.weightUnit?s("weightUnit"):""}
    <small class="field full" data-count-hint>${Ct(d("confirmCount"))}</small>
    <label class="field full"><span>${Ct(d("setup"))}</span><input name="setup" maxlength="240"></label>
   </div>
   <div class="exercise-dictionary-links">
    <a href="${Ct(r)}" target="_blank" rel="noopener">${Ct(d("openCatalog"))}</a>
    <button type="button" data-refresh-dictionaries>${Ct(d("refreshDictionaries"))}</button>
   </div>
   <div class="dialog-actions"><button type="button" data-cancel>${Ct(d("cancel"))}</button><button type="submit" class="primary">${Ct(d("save"))}</button></div>
  </form>`;let b=n.querySelector("form"),v=n.querySelector("[role=alert]"),w=b.querySelector("[type=submit]"),C=b.querySelector("[data-refresh-dictionaries]"),L=()=>n.close();n.querySelector(".close").onclick=L,b.querySelector("[data-cancel]").onclick=L,n.showModal();let y=()=>b.isConnected&&n.open,$={},T=new Set,u=new Intl.Collator(o),A={value:"",label:d("unspecified")};function R(W,K,q,ae){let se=Ve({label:d(K),options:q,compact:!0,...ae});return b.querySelector(`[data-select="${W}"]`).replaceChildren(se),$[W]=se,se}function B(){let{equipment:W,subtype:K,dumbbellCount:q}=$,ae=W.value==="machine",se=W.value==="dumbbell";K.closest(".field").hidden=!ae,ae||(K.value="",K.close()),$.weightUnit&&($.weightUnit.closest(".field").hidden=W.value==="bodyweight"),q.closest(".field").hidden=!se,b.querySelector("[data-count-hint]").hidden=!se||q.value!=="unknown"}function N(){w.disabled=C.disabled||!$.familyId?.value||T.size>0}function re(){v.textContent=T.size?d("resolveUnavailable"):""}function te(W,K){let q=W==="familyId",ae=q?"family":W,se=$[W],X=se?.value??c[W],ge=K.filter(be=>!be.archived||be.id===c[W]).map(be=>{let Y=gt(be,o);return{value:be.id,baseLabel:Y,label:Y+(be.archived?" \xB7 "+d("archived"):""),terms:[be.id,be.en,be.cs].join(" ")}}).sort((be,Y)=>u.compare(be.label,Y.label)),Te=X&&!ge.some(be=>be.value===X);if(Te){let be=gt(K.find(Y=>Y.id===X),o)??se?.options.find(Y=>Y.value===X)?.baseLabel??(X===c[W]?gt(c.labels?.[W],o):null)??X;ge.unshift({value:X,baseLabel:be,label:be+" \xB7 "+d("unavailable"),terms:be+" "+X}),T.add(W)}else T.delete(W);let Re=R(W,ae,q?ge:[A,...ge],{value:X,placeholder:d(q?"chooseFamily":"unspecified"),search:q?Yl(d("searchFamily"),d("noMatches")):null,onChange:()=>{T.has(W)&&(te(W,K),$[W].button.focus(),re()),N()}});Te&&(Re.button.setAttribute("aria-invalid","true"),Re.button.setAttribute("aria-describedby",v.id))}async function J(){C.disabled=w.disabled=!0,v.textContent="";try{let{dictionaries:W,references:K}=await a("/api/exercise-dictionaries");if(!y())return;for(let q of Aa)te(q,W[q]);return re(),K}catch(W){y()&&(v.textContent=m(W))}finally{C.disabled=!1,N()}}C.onclick=J;let V=await J();if(!(!V||!y())){for(let W of["equipment","subtype","variant"]){let K=V[W].map(q=>({value:q,label:Ja(W,q,t)}));R(W,W,W==="subtype"?[A,...K]:K,{value:c[W]??{equipment:"unknown",subtype:"",variant:"unspecified"}[W],onChange:B})}R("dumbbellCount","dumbbellCount",[{value:"unknown",label:d("unspecified")},{value:"1",label:t("setDetail.oneDumbbell")},{value:"2",label:t("setDetail.twoDumbbells")}],{value:String(c.dumbbellCount??"unknown"),onChange:B}),c.weightUnit&&R("weightUnit","weightUnit",["kg","lb"].map(W=>({value:W,label:W})),{value:c.weightUnit}),b.elements.setup.value=c.setup,B(),b.hidden=!1,$.familyId.button.focus(),b.onsubmit=async W=>{if(W.preventDefault(),w.disabled)return;let K={id:c.id,revision:c.revision,setup:b.elements.setup.value};for(let q of[...Aa,"equipment","subtype","variant"])K[q]=$[q].value||null;if($.weightUnit&&(K.weightUnit=$.weightUnit.value),K.equipment==="dumbbell"){let q=$.dumbbellCount.value;K.dumbbellCount=q==="unknown"?null:Number(q)}w.disabled=!0,C.disabled=!0,v.textContent="";try{let q=await a("/api/performed-exercises/save",K);y()&&n.close(),i(q)}catch(q){if(!y())return;v.textContent=m(q),C.disabled=!1,N()}}}}var jr=["unspecified","bilateral","oneLimb","bothLimbs"];function Bc(e,t){let a=t?.setInterpretations?.[e.index];return{...e,weight:t?.equipment==="bodyweight"?null:a?.weight??e.weight,reps:a?.reps??e.reps,variant:a?.variant??(jr.includes(t?.variant)?t.variant:"unspecified"),status:a?.status||"unresolved",dumbbellCount:t?.equipment==="dumbbell"?a?.dumbbellCount??t.dumbbellCount:null}}var ze=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function qc(e,{w:t,locale:a,api:o,activityId:i,sourceIndex:r,label:n,onSave:c,blocks:d=[],workingSet:m}){let s=document.querySelector("#editor"),b=e.interpretation,v=(Y,we)=>t("setDetail."+Y,we),w=b.equipment==="dumbbell",C=b.equipment!=="bodyweight",L=["kg","lb"].map(Y=>({value:Y,label:Y})),y=b.weightUnit!=null,$=m?.setIds?.length===2,T=y?[...jr,"alternating"]:jr,u=(Y,we)=>Y.map((Se,_)=>({value:Se,label:v(we[_])})),A=[{value:"default",label:v("useDefault")+" \u2014 "+v("variants."+(T.includes(b.variant)?b.variant:"unspecified"))},...u(T,T.map(Y=>"variants."+Y))],R=u(["default","1","2"],["unknownCount","oneDumbbell","twoDumbbells"]),B=document.activeElement;s.oncancel=null,s.onclose=()=>{B?.isConnected&&B.focus({preventScroll:!0})},s.innerHTML=`<div class="dialog-header"><h2 id="editor-title">${ze(v("edit"))} \xB7 ${ze(n)}</h2><button class="close" type="button" aria-label="${ze(v("cancel"))}">\xD7</button></div>
  <form><fieldset class="set-edit-fields">
  ${$?`<p>${ze(v("pairedWorkingSet"))} \xB7 ${ze(m.pillText)}</p><label><input type="checkbox" data-reject-pair> ${ze(v("rejectPair"))}</label>`:""}
  ${w?`<div class="field set-dumbbell-default"><span>${ze(v("dumbbellDefault"))}</span><div data-default-count></div><small>${ze(v("dumbbell"))}</small></div>`:""}
  <fieldset class="set-bulk"><legend>${ze(v("bulk"))}</legend><div data-bulk-variant></div>${C?`<input data-bulk-weight type="number" step="any" aria-label="${ze(v("weight"))}" placeholder="${ze(v("unchangedWeight"))}">`:""}${C&&y?"<div data-bulk-unit></div>":""}${w?"<div data-bulk-count></div>":""}<button type="button" data-apply>${ze(v("applyAll"))}</button></fieldset><div class="set-edit-rows"></div></fieldset><p class="set-edit-error" role="alert" hidden></p>
  <div class="dialog-actions"><button type="button" data-cancel>${ze(v("cancel"))}</button><button type="submit" class="primary">${ze(v("save"))}</button></div></form>`;let N=s.querySelector("form"),re=N.querySelector("[type=submit]"),te=N.querySelector(".set-edit-fields"),J=s.querySelector(".close"),V=N.querySelector("[data-cancel]"),W=N.querySelector("[role=alert]"),K,q=!1;w&&(K=Ve({label:v("dumbbellDefault"),value:String(b.dumbbellCount??"default"),options:R}),N.querySelector("[data-default-count]").append(K));let ae=[],se=C&&y?Ve({label:v("weightUnit"),value:b.weightUnit,options:L}):null;se&&N.querySelector("[data-bulk-unit]").append(se);function X(){let Y=0;for(let we of ae){let Se=we.isRemoved()?v("removedSet"):t("setLabel",{number:++Y});we.row.querySelector("legend").textContent=Se,we.row.querySelector("[data-set-number]").textContent=Se,we.updateRestore()}}let ge=e.sets.map((Y,we)=>{let Se=b.setInterpretations?.[Y.index],_=Y.effective??Bc(Y,b),U=!!Se?.removed,ie=!1,P=null,l=null,g=null,p=Y.measurement==="time",f=!p&&(Y.measurement==="reps"||Y.reps!=null),S=U?v("removedSet"):t("setLabel",{number:e.sets.filter(G=>!b.setInterpretations?.[G.index]?.removed).findIndex(G=>G.index===Y.index)+1}),k=document.createElement("fieldset");k.className="set-edit-row",k.dataset.sourceIndex=Y.index,k.classList.toggle("set-removed",U),k.classList.toggle("set-edit-target",Y.index===r||!!($&&m.setIds.includes(Y.index))),k.innerHTML=`<legend>${ze(S)}</legend>
   ${Y.duration!=null&&(p||!f)?`<p class="set-duration"><strong>${ze(v("duration"))} \xB7 ${ze(_r({...Y,weight:null,reps:null,measurement:"time"},t,a))}</strong></p>`:""}
   ${!p&&!f?`<p class="set-edit-source">${ze(v("uncertainMeasurement"))}</p>`:""}
   <p class="set-edit-source">${ze(v("source"))} \xB7 ${ze(Uo({...Y,weight:C?Y.weight:null},t,a))}</p>
   <div class="form-grid"><div class="field full"><span>${ze(v("variant"))}</span><div data-variant></div></div>
   ${w?`<div class="field full"><span>${ze(v("dumbbellOverride"))}</span><div data-count></div></div>`:""}
   ${C?`<label class="field"><span>${ze(v("weight"))}</span><input type="number" data-weight step="any" value="${ze(_.weight)}"></label>`:""}
   ${C&&y?"<div data-weight-unit></div>":""}
   ${f?`<label class="field"><span>${ze(v("repetitions"))}</span><input type="number" data-reps step="any" inputmode="numeric" value="${ze(_.reps)}"></label>`:""}</div>
   <p data-removed-status ${U?"":"hidden"}>${ze(v("excluded"))}</p>
   <div class="set-structural-actions"><button type="button" data-move>${ze(v("move"))}</button><button type="button" data-remove>${ze(v(U?"restoreSet":"remove"))}</button></div>
   <div data-move-fields hidden><p>${ze(v("moveFrom"))} \xB7 ${ze(n)} \xB7 <span data-set-number>${ze(S)}</span> \xB7 ${ze(Uo(_,t,a))}</p><div data-target></div><div data-other hidden></div>
   ${b.native&&Y.sourceBlockId===e.id?`<wa-radio-group data-move-scope hidden
    label="${ze(v("move"))}" hint="${ze(v("inheritAssignmentHelp"))}" value="local" orientation="vertical">
    <wa-radio value="local">${ze(v("moveLocal"))}</wa-radio>
    <wa-radio value="set">${ze(v("moveInheritSet"))}</wa-radio>
    <wa-radio value="occurrence">${ze(v("moveWholeOccurrence"))}</wa-radio>
   </wa-radio-group>`:""}</div>
   ${Y.canAdoptAssignment?`<label><input type="checkbox" data-adopt-assignment> ${ze(v("inheritAssignment"))} \xB7 ${ze(v("singleSetScope"))}</label>
    <small>${ze(v("inheritAssignmentHelp"))}</small>`:""}
   ${Y.recurring?`<label><input type="checkbox" data-withdraw-assignment> ${ze(v("withdrawAssignment"))} \xB7 ${ze(v(Y.recurring==="occurrence"?"wholeOccurrenceScope":"singleSetScope"))}</label>`:""}
   <button type="button" class="set-restore">${ze(v("restore"))}</button>`;let E=Y.nativeDefault?[{value:"default",label:v("useDefault")+" \u2014 "+v("variants."+Y.nativeDefault)},...A.slice(1)]:A,I=Ve({label:v("variant"),value:Se?.variant??"default",options:E});k.querySelector("[data-variant]").append(I);let j;w&&(j=Ve({label:v("dumbbellOverride"),value:String(Se?.dumbbellCount??"default"),options:u(["default","0","1","2"],["useDefault","unknownCount","oneDumbbell","twoDumbbells"])}),k.querySelector("[data-count]").append(j));let H=k.querySelector("[data-weight]"),M=k.querySelector("[data-reps]"),x=H&&y?Ve({label:v("weightUnit"),value:_.weightUnit,options:L}):null;x&&k.querySelector("[data-weight-unit]").append(x);let D=k.querySelector(".set-restore"),F=G=>G.value===""?null:G.valueAsNumber,Z=()=>{D.hidden=ie||(Y.canReset===void 0?!Se&&!U&&Y.sourceBlockId===e.id&&(!H||F(H)===Y.weight)&&(!M||F(M)===Y.reps):!Y.canReset)};D.onclick=()=>{ie=!0,U=!1,H&&(H.value=Y.weight??""),M&&(M.value=Y.reps??""),x&&(x.value="kg"),I.value="default",j&&(j.value="default"),k.querySelector("[data-move-fields]").hidden=!0,k.querySelector("[data-move]").disabled=!0,k.querySelector("[data-remove]").disabled=!0,k.querySelector("[data-removed-status]").hidden=!1,k.querySelector("[data-removed-status]").textContent=v("resetPending"),k.classList.remove("set-removed"),D.hidden=!0,k.disabled=!0,X()},k.querySelector("[data-remove]").onclick=()=>{U=!U,k.classList.toggle("set-removed",U),k.querySelector("[data-removed-status]").hidden=!U,k.querySelector("[data-remove]").textContent=v(U?"restoreSet":"remove"),X()};let ce=k.querySelector("[data-move-scope]");function oe(){ce&&(ce.hidden=!d.find(G=>G.id===P?.value)?.interpretation?.native,ce.hidden&&(ce.value="local"))}return k.querySelector("[data-move]").onclick=()=>{let G=k.querySelector("[data-move-fields]");if(G.hidden=!G.hidden,k.querySelector("[data-move]").textContent=v(G.hidden?"move":"cancelMove"),G.hidden){P&&(P.value=""),k.querySelector("[data-other]").hidden=!0,oe();return}P||(P=Ve({label:v("inWorkout"),value:"",options:[{value:"",label:v("keepExercise")},...d.filter(ee=>ee.id!==e.id&&ee.interpretation&&(ee.sets.length||!ee.interpretation.local)).map(ee=>({value:ee.id,label:v("occurrence",{number:ee.interpretation.position+1})+" \xB7 "+ca(ee,t,a)+(ee.sets.length?"":" \xB7 "+v("emptyExercise"))})),{value:"other",label:v("otherExercises")}],onChange:async()=>{let ee=k.querySelector("[data-other]");if(ee.hidden=P.value!=="other",oe(),!(P.value!=="other"||l)){re.disabled=!0;try{let O=await o("/api/exercise-dictionaries");if(!k.isConnected)return;let ne=O.dictionaries.familyId.filter(pe=>!pe.archived);l=Ve({label:v("otherExercises"),value:"",placeholder:t("exerciseEditor.chooseFamily"),options:ne.map(pe=>({value:pe.id,label:gt(pe,a)})),search:{label:t("exerciseEditor.searchFamily"),empty:t("exerciseEditor.noMatches"),matches:(pe,Q)=>pe.label.normalize("NFKD").toLowerCase().includes(Q.normalize("NFKD").toLowerCase())}}),g=Ve({label:t("exerciseEditor.equipment"),value:"unknown",options:O.references.equipment.map(pe=>({value:pe,label:Ja("equipment",pe,t)}))}),ee.append(l,g)}catch{W.textContent=v("error"),W.hidden=!1,P.value="",ee.hidden=!0}finally{q||(re.disabled=!1)}}}}),k.querySelector("[data-target]").append(P))},H&&(H.oninput=Z),M&&(M.oninput=Z),Z(),N.querySelector(".set-edit-rows").append(k),ae.push({row:k,variant:I,override:j,weight:H,unit:x,updateRestore:Z,isReset:()=>ie,isRemoved:()=>U}),(G=!1)=>{if(ie)return{index:Y.index,reset:!0};let ee={index:Y.index},O=I.value==="default"?null:I.value;if(k.querySelector("[data-withdraw-assignment]")?.checked&&(ee.withdrawAssignment=!0),!P?.value&&k.querySelector("[data-adopt-assignment]")?.checked&&(ee.inheritAssignment="set"),(O!==(Se?.variant??null)||G&&Se?.status==="inherited"&&O!==null)&&(ee.variant=O),H&&(F(H)!==_.weight||x&&x.value!==_.weightUnit)&&(ee.weight=F(H),x&&(ee.weightUnit=x.value)),M&&F(M)!==_.reps&&(ee.reps=F(M)),j){let ne=j.value==="default"?null:Number(j.value);(ne!==(Se?.dumbbellCount??null)||G&&Se?.status==="inherited"&&ne!==null)&&(ee.dumbbellCount=ne)}if(U!==!!Se?.removed&&(ee.removed=U),P?.value==="other"){if(!l?.value)throw new Error("chooseExercise");ee.newExercise={familyId:l.value,equipment:g.value,variant:"unspecified",setup:""}}else P?.value&&(ee.targetBlock=P.value,ce&&!ce.hidden&&ce.value!=="local"&&(ee.inheritAssignment=ce.value));return ee}});X();let Te=Ve({label:v("variant"),value:"unchanged",options:[{value:"unchanged",label:v("unchanged")},...A]});N.querySelector("[data-bulk-variant]").append(Te);let Re;w&&(Re=Ve({label:v("dumbbellOverride"),value:"unchanged",options:[{value:"unchanged",label:v("unchanged")},...u(["default","0","1","2"],["useDefault","unknownCount","oneDumbbell","twoDumbbells"])]}),N.querySelector("[data-bulk-count]").append(Re)),N.querySelector("[data-apply]").onclick=()=>{for(let Y of ae){if(Y.isReset())continue;Te.value!=="unchanged"&&(Y.variant.value=Te.value);let we=N.querySelector("[data-bulk-weight]");we?.value&&Y.weight&&(Y.weight.value=we.value,Y.unit&&(Y.unit.value=se.value)),Re&&Re.value!=="unchanged"&&Y.override&&(Y.override.value=Re.value),Y.updateRestore()}},J.onclick=V.onclick=()=>s.close(),s.oncancel=Y=>{q&&Y.preventDefault()},N.onsubmit=async Y=>{if(Y.preventDefault(),q)return;let we=_=>ge.map(U=>U(_)).filter(U=>Object.keys(U).length>1),Se;try{Se={activityId:i,id:b.id,revision:b.revision,sets:we(!1)}}catch{W.textContent=v("chooseExercise"),W.hidden=!1;return}if(K){let _=K.value==="default"?null:Number(K.value);_!==b.dumbbellCount&&(Se.dumbbellCount=_)}$&&N.querySelector("[data-reject-pair]").checked&&(Se.rejectPair=m.id),!Se.sets.length&&!Object.hasOwn(Se,"dumbbellCount")&&!Se.rejectPair&&(Se.sets=we(!0)),q=!0,re.disabled=J.disabled=V.disabled=te.disabled=!0,W.hidden=!0;try{let _=await o("/api/strength-sets/save",Se);N.isConnected&&s.open&&(await c(_),s.open&&s.close())}catch(_){let U=_.message==="invalidSetValues"?"invalid":_.message==="exerciseChanged"?"conflict":"error";W.textContent=v(U),W.hidden=!1}finally{q=!1,re.disabled=J.disabled=V.disabled=te.disabled=!1}},N.oninput=()=>{W.hidden=!0},s.showModal();let be=N.querySelector(`[data-source-index="${r}"]`);be?.querySelector("button:not(:disabled)")?.focus({preventScroll:!0}),be?.scrollIntoView({block:"nearest"})}function Uc(e){let t=document.createElement("button");return t.type="button",t.className="entire-workout",t.setAttribute("aria-pressed","true"),t.innerHTML=Pe.workouts,t.append(e),t}function Hc(e,t,a=600,o="en-US",{orientationOnly:i=!1}={}){let r=new Set(t.map(w=>w.t)),n=[...e.sets,...e.rests].filter(w=>w.start!=null&&w.end>w.start&&w.start<e.end&&w.end>e.start).map(w=>({start:Math.max(w.start,e.start),end:Math.min(w.end,e.end)})).sort((w,C)=>w.start-C.start||w.end-C.end),c=new Set;for(let w=1;w<n.length;w++){let C=n[w-1],L=n[w];Math.abs(L.start-C.end)<=1&&(C.end!==e.start&&C.end!==e.end&&C.end!==L.start&&r.delete(C.end),c.add(L.start))}let d=new Map;for(let w of t){if(!r.has(w.t))continue;let C=Math.round(w.t-e.start),L=w.t===e.start||w.t===e.end?2:c.has(w.t)?1:0;(!d.has(C)||L>d.get(C).priority)&&d.set(C,{t:w.t,priority:L})}let s=Je(e.end-e.start,{clock:!0,locale:o}).length*6+8,b=Math.max(0,Math.min(a-s,(t.at(-1)?.x??a)-s/2)),v=[];return t.map(w=>{let C={...w,label:null,lane:0},L=Math.round(w.t-e.start);if(d.get(L)?.t!==w.t)return C;let y=Je(w.t-e.start,{clock:!0,locale:o}),$=y.length*6+8,T=Math.max(0,Math.min(a-$,w.x-$/2));if(i&&w.t!==e.start&&w.t!==e.end&&(T<(v[0]??0)+6||T+$+6>b))return C;let u=v.findIndex(A=>T>=A+6);return u<0&&(u=v.length),v[u]=T+$,{...C,label:y,labelX:T+$/2,lane:u,width:$}})}var pt=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Vc(e,t,a,{mode:o,w:i,locale:r,f:n,isWhole:c,name:d}){if(!(t.start!=null&&t.end>t.start)){e.innerHTML=`<p class="physiology-empty" role="status">${pt(i(c?"noSessionTiming":t.start==null?"noTiming":"noPhysiology"))}</p>`;return}let m=a.points.filter(u=>u.value!=null),s=m.length?Math.floor(Math.min(...m.map(u=>u.value))-5):0,b=m.length?Math.ceil(Math.max(...m.map(u=>u.value))+5):10,v=Math.max(520,Math.round(e.clientWidth)),w=Hc(t,Rc(t,v,r),v,r,{orientationOnly:c}),C=235+Math.max(...w.map(u=>u.lane),0)*20,L=u=>48+(u-t.start)/(t.end-t.start)*(v-80),y=u=>175-(u-s)/(b-s)*140,$=u=>new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone:"Europe/Prague"}).format(new Date(u*1e3)),T=(u,A)=>u.filter(R=>R.start!=null&&R.end>R.start&&R.start<t.end&&R.end>t.start).map(R=>{let B=Math.max(R.start,t.start),N=Math.min(R.end,t.end);return`<rect class="${A}-band ${R.final?"final-rest-band":""}" data-start="${B}" data-end="${N}" x="${L(B)}" y="25" width="${Math.max(0,L(N)-L(B))}" height="155"><title>${pt(i(A==="active"?"activeSets":R.final?"finalRest":"recordedRest"))}: ${pt($(B))} \u2013 ${pt($(N))}</title></rect>`}).join("");e.innerHTML=`${m.length?"":`<p class="physiology-empty" role="status">${pt(i(c?"runNoSamples":"noPhysiology"))}</p>`}<div class="chart-scroll" tabindex="0" role="region" aria-label="${pt(i("chartTimeline"))}"><svg style="min-width:${v}px" viewBox="0 0 ${v} ${C}" role="img" aria-labelledby="chart-title chart-description"><title id="chart-title">${pt(i(o==="hr"?"heartRate":"respiration"))} \xB7 ${pt(d)}</title><desc id="chart-description">${pt(i(c?"sessionChartDescription":"chartDescription"))} ${pt($(t.start))} \u2013 ${pt($(t.end))}</desc>${T(t.rests,"rest")}${T(t.sets,"active")}<path class="chart-axis" d="M48 25 V180 H${v-32}"/>${(m.length?[s,b]:[]).map(u=>`<text x="40" y="${y(u)+4}" text-anchor="end">${n(u)}</text>`).join("")}<text x="48" y="16">${pt(o==="hr"?"bpm":i("breaths"))}</text>${a.segments.map(u=>`<path class="response-line" d="${u.map((A,R)=>`${R?"L":"M"}${L(A.t)},${y(A.value)}`).join(" ")}"/>`).join("")}${m.map(u=>`<circle tabindex="0" class="response-point" cx="${L(u.t)}" cy="${y(u.value)}" r="3" aria-label="${pt($(u.t)+" \xB7 "+n(u.value)+" "+(o==="hr"?"bpm":i("breaths")))}"><title>${pt($(u.t))} \xB7 ${pt(n(u.value))}</title></circle>`).join("")}${w.map(u=>`<g class="chart-boundary" data-time="${u.t}" data-lane="${u.lane}"><title>${pt($(u.t))}</title><path class="boundary-tick" d="M${u.x} 176 V${192+u.lane*20} ${u.label?"L"+u.labelX+" "+(196+u.lane*20):""}"/>${u.label?`<text x="${u.labelX}" y="${210+u.lane*20}" text-anchor="middle">${pt(u.label)}</text>`:""}</g>`).join("")}</svg></div><output class="chart-reading" aria-live="polite"></output>`;for(let u of e.querySelectorAll("circle")){let A=()=>{e.querySelector("output").textContent=u.getAttribute("aria-label")};u.onfocus=A,u.onpointerenter=A,u.onclick=A}}var Ip="hybrid-training.v3.weight-unit";function _p(){let e=localStorage.getItem(Ip);return e==="kg"||e==="lb"?e:"auto"}function Gi(e){let t=_p();return t==="auto"?e.startsWith("cs")?"kg":"lb":t}function Nr(e,t,a){return e==null?null:t==="lb"?e/a:e}function Wc(e,{w:t,locale:a,unit:o,kgPerLb:i}){let r=new Intl.NumberFormat(a,{maximumFractionDigits:2}),n=Nr(e.weightKg,o,i),c=n==null?"":(e.dumbbellCount===2?"2\xD7":"")+r.format(n)+" "+o,d=e.totalReps==null?t("unavailable"):e.repsPerLimb!=null?e.representedLimbs+"\xD7"+r.format(e.repsPerLimb):r.format(e.totalReps),m=e.limbDurationsSec,s=t("seconds"),b=y=>Je(y,{locale:a,unavailable:t("unavailable"),seconds:s}),v=b(e.activeDurationSec);if(e.activeDurationSec!=null&&m?.length===2){let[y,$]=m;if(y===$)v="2\xD7"+b(y);else{let T=b(y),u=b($),A=" "+s;v=(T.endsWith(A)&&u.endsWith(A)?T.slice(0,-A.length):T)+" + "+u}}let w=e.mode==="unilateral"&&(e.measurement==="time"?m?.length!==2:e.repsPerLimb==null),C={one_limb:"oneLimb",alternating:"alternating",sequential:"bothLimbs"}[e.execution],L=w&&C?t("setDetail.variants."+C):null;return[c,e.measurement==="time"?v:d,L].filter(Boolean).join(" \xB7 ")}function Op(e,{w:t,locale:a}){let o=e.representation==="standardized",i=Gi(a),r=e.kgPerLb,n=c=>Nr(c,i,r);return e.projection.occurrences.map(c=>{let d=c.configuration,m=d?.labels??{};return{...c,name:c.displayName,interpretation:{familyId:d?.family,equipment:d?.equipment,subtype:d?.machine_subtype,executionVariantId:d?.execution_variant,gripOrientationId:d?.grip_orientation,gripWidthId:d?.grip_width,variant:o?null:c.executionMode,setup:c.setup,labels:m},sets:o?c.workingSets.map(s=>({...s,index:s.setIds[0],pillText:Wc(s,{w:t,locale:a,unit:i,kgPerLb:r})})):c.sets.map(s=>({...s,index:s.id,weight:n(s.weightKg),weightUnit:i,duration:s.durationSec}))}})}function Zc(e,t,{w:a,locale:o,back:i,recordHTML:r,state:n={},request:c,onSave:d}){let m=t.projection,s=m.whole,b=t.representation==="standardized",v=Gi(o),w=t.kgPerLb,C=_=>Nr(_,v,w),L=Op(t,{w:a,locale:o}),y=t.editorOccurrences??[],$=new Map(y.map(_=>[_.id,_]));async function T(_,U){if(_==="/api/exercise-dictionaries")return c("exercise-dictionaries");let{id:ie,revision:P,activityId:l,...g}=U,p={...g,occurrenceId:ie,revision:P,representation:t.representation},f=_==="/api/performed-exercises/save";return f||(p.sets=g.sets.map(({index:S,targetBlock:k,...E})=>({...E,id:S,...k?{targetId:k}:{}}))),c("workouts/"+t.id+(f?"/exercise/save":"/sets/save"),p)}function u(_){let U=$.get(_.id);U&&Nc(U,{w:a,locale:o,api:T,onSave:()=>d({owner:U.id,position:U.interpretation.position}),catalogHref:"/administration#exercise-catalog"})}function A(_,U){let ie=$.get(_.id),P=_.sets.find(l=>l.index===U);ie&&qc(ie,{workingSet:P,w:a,locale:o,api:T,activityId:t.id,sourceIndex:U,label:ca(ie,a,o),onSave:()=>d({set:U,sourceOrder:ie.sets.find(l=>l.index===U)?.sourceOrder}),blocks:y})}let R=_=>No(_,a,o),B=_=>_==null?a("unavailable"):new Intl.NumberFormat(o,{maximumFractionDigits:2}).format(_),N=(_,U)=>_==null?a("unavailable"):B(_)+" "+U,re=_=>Je(_,{locale:o,unavailable:a("unavailable"),seconds:a("seconds")}),te=(_,U)=>`<div data-metric="${_}"><dt>${ue(a(_))}</dt><dd>${ue(U)}</dd></div>`,J=t.evidence.session,V=t.metrics,W=t.start_at&&Number.isFinite(Date.parse(t.start_at))?new Intl.DateTimeFormat(o,{dateStyle:"long",timeStyle:"short",timeZone:"Europe/Prague"}).format(new Date(t.start_at)):t.local_date||a("unavailable"),K=a("counts",{blocks:m.occurrences.length,sets:V.setCount,rests:m.restCount}),q=t.recordedMetrics??V,ae=a("volumeMethod",{eligible:q.recordedVolumeSetCount,total:q.setCount}),se=a("detailExternalVolumeCoverage",{known:V.externalVolumeSetCount,total:V.externalVolumeEligibleSets}),X=a("durationMethod",{active:V.activeDurationSets,total:V.performedSetCount,rests:m.restDurationCount,restTotal:m.restCount});e.innerHTML=`<article class="strength-detail" tabindex="-1">${Qt(a("back"))}
 <header class="strength-header"><div><div class="eyebrow">${ue(a("completed"))}</div><h1>${ue(t.label||a("unnamed"))}</h1>
 <p>${ue([W,a("sport.strength"),J.subSport,t.evidence.device.productName].filter(Boolean).join(" \xB7 "))}</p></div></header>
 <dl class="strength-summary">${te("duration",re(t.duration_sec))}${te("calories",N(t.calories,"kcal"))}${te("averageHR",N(t.hr_avg,"bpm"))}${te("maximumHR",N(J.maxHeartRate,"bpm"))}</dl>
 <div class="strength-panels"><section class="strength-exercise-panel" aria-labelledby="exercises-heading">
 <div class="section-heading workout-list-heading"><h2 id="exercises-heading">${ue(a("exercises"))}</h2><a class="response-shortcut" href="#exercise-response">${ue(a("viewResponse"))} \u2193</a></div>
 <div id="exercise-list"></div>${m.occurrences.length?"":`<p>${ue(a("noSets"))}</p>`}</section>
 <section id="exercise-response" class="strength-response" aria-labelledby="response-heading" tabindex="-1"></section></div>
 <section class="strength-derived"><h2>${ue(a("derived"))}</h2><dl>${te("loadVolume",N(C(q.recordedVolume),v+"\xB7"+a("reps")))}${b?te("effectiveVolume",N(C(V.externalVolume),v+"\xB7"+a("reps"))):""}${te("activeDuration",re(V.activeDuration))}${te("recordedRest",re(m.restDuration))}</dl><p>${ue(K)}</p><details class="response-method">
 <summary>${ue(a("method"))}</summary><p>${ue(b?se:ae)}</p>
 <p>${ue(X)}</p></details></section>
 <details class="strength-record"><summary>${ue(a("recordInfo"))}</summary>${r}<dl class="workout-metadata"><dt>${ue(a("activityId"))}</dt><dd>${ue(t.id)}</dd></dl></details></article>`,e.querySelector(".strength-back").onclick=i;let ge=e.querySelector(".response-shortcut"),Te=Uc(a("entireWorkout"));ge.before(Te),ge.onclick=_=>{_.preventDefault();let U=e.querySelector("#exercise-response");U.scrollIntoView({block:"start"}),U.focus({preventScroll:!0})};let Re=e.querySelector("#exercise-list"),be=m.occurrences.some(_=>_.id===n.selected)?n.selected:null,Y=n.mode??(s.response.hr.max==null&&s.response.resp.max!=null?"resp":"hr");Te.onclick=()=>we(null);function we(_){let U=Re.contains(document.activeElement);be=n.selected=_,Re.replaceChildren(jc(L,be,{w:a,locale:o,onSelect:we,onEdit:c?u:null,onEditSets:c?A:null}));let ie=y.flatMap(P=>P.sets.filter(l=>l.removed).map(l=>[P,l]));if(c&&ie.length){let P=document.createElement("details");P.className="removed-sets";let l=document.createElement("summary");l.textContent=a("setDetail.showRemoved"),P.append(l);for(let[g,p]of ie){let f=document.createElement("button");f.type="button",f.className="removed-set-action",f.textContent=ca(g,a,o)+" \xB7 "+Uo(p.effective,a,o)+" \xB7 "+a("setDetail.restoreSet"),f.onclick=()=>A(g,p.index),P.append(f)}Re.append(P)}Se(),U&&Re.querySelector("[aria-pressed=true]")?.focus({preventScroll:!0})}function Se(){let _=be===null,U=_?s:L.find(f=>f.id===be),ie=e.querySelector("#exercise-response");e.querySelector(".strength-detail").dataset.responseMode=Y,Te.setAttribute("aria-pressed",String(_));let P=_?a("entireWorkout"):R(U),{hr:l,resp:g}=U.response,p=U.response[Y];if(ie.innerHTML=`<div class="eyebrow">${ue(a("response"))}</div><h2 id="response-heading" aria-live="polite">${ue(P)}</h2><div class="response-modes" role="group" aria-label="${ue(a("chartMode"))}"><button data-mode="hr" aria-pressed="${Y==="hr"}">${ue(a("heartRate"))}</button><button data-mode="resp" aria-pressed="${Y==="resp"}">${ue(a("respiration"))}</button></div><dl class="response-metrics">${te(_?"elapsed":"blockDuration",re(l.duration))}${te(_?"chartAverageHR":"averageHR",l.average==null?a("insufficient"):B(l.average)+" bpm")}${te(_?"chartMaximumHR":"maximumHR",l.max==null?a("unavailable"):B(l.max)+" bpm")}${te(_?"chartAverageRespiration":"averageRespiration",g.average==null?a("insufficient"):B(g.average)+" "+a("breaths"))}</dl><div class="response-chart"></div><p class="chart-scroll-hint">${ue(a("chartScroll"))}</p><p class="chart-legend"><i class="response-key"></i>${ue(a(Y==="hr"?"heartRate":"respiration"))} <i class="active-key"></i>${ue(a("activeSets"))} <i class="rest-key"></i>${ue(a("recordedRest"))}</p><p class="response-quality">${ue(a("coverage",{percent:Math.round(p.coverage*100)}))}</p><details class="response-method"><summary>${ue(a("method"))}</summary><p>${ue(a(_?"sessionPhysiologyMethod":"detailExercisePhysiologyMethod"))}</p></details>`,!_){let f=Or(U.interpretation,a,o);f&&ie.querySelector("#response-heading").after(f)}for(let f of ie.querySelectorAll("[data-mode]"))f.onclick=()=>{Y=n.mode=f.dataset.mode,Se(),ie.querySelector("[data-mode][aria-pressed=true]").focus({preventScroll:!0})};Vc(ie.querySelector(".response-chart"),U,p,{mode:Y,w:a,locale:o,f:B,isWhole:_,name:P})}we(be),e.querySelector("article").focus({preventScroll:!0})}function Kc(e,t,{i18n:a,request:o,back:i,authenticated:r,overlays:n,onDelete:c}){let d=(L,y)=>a.t("workouts:"+L,y),m=(L,y)=>a.t(L,y),s=a.language,b=!0,v={};function w(L){let y=L.evidence.originalRecord??L,$=R=>Je(R,{locale:s,seconds:d("seconds"),unavailable:d("unavailable")}),T=y.start_at&&Number.isFinite(Date.parse(y.start_at))?new Intl.DateTimeFormat(s,{timeZone:"Europe/Prague",timeStyle:"short"}).format(new Date(y.start_at)):null,u=[[d("date"),y.local_date],[d("start"),T],[d("sportLabel"),m(L.kind)],[d("subSport"),L.evidence.session.subSport],[d("duration"),$(y.duration_sec)],[d("elapsed"),$(y.elapsed_sec)],[d("processing"),r&&y.interpretation?d(y.interpretation==="partial"?"partial":"recorded"):null],[m("detailSourceCount"),new Intl.NumberFormat(s).format(L.evidence.originalCount)]],A=(L.originals??[]).map(R=>`<li><a href="/api/v3/imports/original-download?id=${encodeURIComponent(R.id)}" download>${ue(R.name)}</a></li>`);return`<dl class="workout-metadata">${u.filter(([,R])=>R!=null).map(([R,B])=>`<div><dt>${ue(R)}</dt><dd>${ue(B)}</dd></div>`).join("")}</dl>
   ${A.length?`<h3>${ue(d("source"))}</h3><ul>${A.join("")}</ul>`:""}`}async function C(L){e.setAttribute("aria-busy","true"),e.innerHTML=`${Qt(d("back"))}<p role="status"><wa-spinner></wa-spinner> ${ue(m("loading"))}</p>`,e.querySelector(".strength-back").onclick=i;try{let y=await o("workouts/"+encodeURIComponent(t)+(r?"?editor=1":""));if(!b)return;let $=w(y),T={w:d,locale:s,back:i,recordHTML:$};if(y.kind==="running")Mc(e,{id:t,date:y.local_date,name:y.label,device:y.evidence.device},{...T,projection:ic(y.projection)});else if(y.kind==="strength"){if(Zc(e,y,{...T,state:v,request:r?o:null,onSave:async u=>{await C(u),window.dispatchEvent(new Event("ht:data-changed"))}}),r&&e.insertAdjacentHTML("beforeend",'<dialog class="ht-editor-dialog" id="editor" aria-labelledby="editor-title"></dialog>'),L?.owner){let u=y.editorOccurrences?.find(A=>A.id===L.owner)??y.editorOccurrences?.find(A=>A.interpretation.position===L.position);u&&e.querySelector(`[data-edit-exercise="${u.id}"]`)?.focus({preventScroll:!0})}else if(L?.set){let u=y.editorOccurrences?.flatMap(R=>R.sets)??[],A=u.find(R=>R.index===L.set)??u.find(R=>R.sourceOrder===L.sourceOrder);A&&e.querySelector(`[data-source-index="${A.index}"]`)?.focus({preventScroll:!0})}}else e.innerHTML=`${Qt(d("back"))}<article class="strength-detail" tabindex="-1">
     <h1>${ue(y.label||d("unnamed"))}</h1>${$}</article>`,e.querySelector(".strength-back").onclick=i,e.querySelector("article").focus({preventScroll:!0});if(r){let u=Er(n,a,o,c);(e.querySelector(".strength-record")??e.querySelector("article")).insertAdjacentHTML("beforeend",Ee(m("deleteWorkout"),"destructive",{id:"workout-delete"})),n.querySelector("[data-deletion-error]")||n.insertAdjacentHTML("beforeend",'<p role="alert" data-deletion-error></p>');let R=e.querySelector(".strength-header");R&&R.insertAdjacentHTML("beforeend",`<details class="activity-actions">
     <summary aria-label="${ue(d("actions"))}">\u2022\u2022\u2022</summary>
     ${Ee(m("deleteWorkout"),"destructive",{id:"workout-header-delete"})}</details>`);for(let B of e.querySelectorAll("#workout-delete,#workout-header-delete"))B.onclick=()=>u(y.id,B)}}catch(y){if(!b)return;let $=y.message==="notFound";e.innerHTML=`${Qt(d("back"))}<p role="alert">${ue(m($?"detailMissing":"detailError"))}</p>
    ${$?"":Ee(m("retry"),"secondary",{id:"detail-retry"})}`,e.querySelector(".strength-back").onclick=i;let T=e.querySelector("#detail-retry");T&&(T.onclick=()=>C())}finally{b&&e.setAttribute("aria-busy","false")}}return C(),()=>{b=!1}}var Br="2026-11-07T12:00:00Z",to=Date.parse(Br)/1e3,Ho=to+20,Xi=[{t:to,value:125},{t:to+10,value:145},{t:Ho,value:140}],jp={points:Xi,segments:[Xi],coverage:1,average:138.75,max:145},Np={points:[],segments:[],coverage:0,average:null,max:null},Ji={hr:jp,resp:Np},Bp={originalCount:1,session:{maxHeartRate:145},device:{}},Gc={local_date:Br.slice(0,10),start_at:Br,duration_sec:20,elapsed_sec:20,hr_avg:139,evidence:Bp},Yc={setCount:1,reps:10,repSetCount:1,recordedVolume:400,recordedVolumeSetCount:1,externalVolume:400,externalVolumeSetCount:1,activeDuration:20,activeDurationSets:1},Yi={id:"synthetic-set",occurrenceId:"synthetic-occurrence",start:to,end:Ho,measurement:"reps",reps:10,weightKg:40,durationSec:20,laterality:"bilateral",recording:"unknown",loadBasis:"total",recorded:{reps:10,weightKg:40,durationSec:20,startTime:Br},response:Ji},qp={id:"activity",start:to,end:Ho,source:{subSport:"treadmill"},duration:20,distance:70,pace:2e4/70,hr:139},Up=[["duration",{value:20,unit:"time"}],["runDistance",{value:70,unit:"distance"}],["runAveragePace",{value:2e4/70,unit:"pace"}],["averageHR",{value:139,unit:"bpm"}]];function Xc(e,t){if(e==="strength"||e==="standardized"){let a=e==="standardized",o=a?{family:t==="cs-CZ"?"D\u0159ep na stroji":"Machine squat",equipment:"machine",machine_subtype:"selectorized"}:null;return{...Gc,id:"synthetic-"+e,kind:"strength",representation:a?"standardized":"original",label:t==="cs-CZ"?"Uk\xE1zkov\xFD silov\xFD tr\xE9nink":"Example strength workout",metrics:Yc,projection:{whole:{start:to,end:Ho,sets:[Yi],rests:[],response:Ji},restCount:0,restDurationCount:0,restDuration:null,occurrences:[{id:Yi.occurrenceId,displayName:t==="cs-CZ"?"D\u0159ep":"Squat",start:to,end:Ho,sets:[Yi],rests:[],response:Ji,metrics:Yc,configuration:o}]}}}return{...Gc,id:"synthetic-run",kind:e,label:t==="cs-CZ"?"Uk\xE1zkov\xFD b\u011Bh":"Example run",projection:{run:qp,intervals:[],loose:[],working:{id:"working",available:!1,intervals:[]},available:["hr"],movement:{bands:[],totals:[],validation:"absent"},pauses:[],samples:Xi.map(({t:a,value:o})=>({t:a,values:{hr:o}})),readings:{activity:Up,working:[]}}}}function Jc(e,t,a,o){let i=(v,w)=>t.t(v,w);e.innerHTML=`${Ee(i("workouts:import"),"primary",{id:"workout-import"})}
    <input id="workout-files" type="file" accept=".fit,.zip" multiple hidden
      aria-label="${ue(i("workouts:import"))}">
    <div data-import-feedback hidden>
      <div role="status" aria-live="polite"></div><div class="import-results"></div>
      ${Ee(i("close"),"subtle",{id:"dismiss-import-status"})}
    </div>`;let r=e.querySelector("input"),n=e.querySelector("#workout-import"),c=e.querySelector("[data-import-feedback]"),d=e.querySelector("#dismiss-import-status"),m=e.querySelector("[role=status]"),s=e.querySelector(".import-results"),b=!1;n.onclick=()=>r.click(),d.onclick=()=>{b||(c.hidden=!0,m.textContent="",s.replaceChildren(),n.focus())},r.onchange=async()=>{if(b||!r.files.length)return;let v=[...r.files];r.value="",b=!0,n.disabled=!0,d.hidden=!0,c.hidden=!1,s.replaceChildren(),m.textContent=i("batchProgress",{done:0,total:v.length});let w=new Map;try{await Ql(v,async C=>{if(!/\.(fit|zip)$/i.test(C.name)||!C.size||C.size>64*1024*1024)throw Error("invalidUpload");let{jobId:L}=await a("imports/upload",C,{"Content-Type":"application/octet-stream","X-Upload-Name":encodeURIComponent(C.name)}),y;do y=await a("imports/job?"+new URLSearchParams({id:L})),(y.status==="queued"||y.status==="running")&&await new Promise($=>setTimeout($,750));while(y.status==="queued"||y.status==="running");return{job:y}},C=>{m.textContent=i("batchProgress",{done:C.length,total:v.length});let L=C.at(-1);w.set(C.length,L),s.innerHTML=`<ul>${[...w.values()].map(({name:y,code:$,job:T})=>{let u=T?.counts??{},A=$||T?.error?i("importCode."+($||T.error),{defaultValue:i("importError")}):i("importCounts",{added:u.imported??0,duplicate:u.duplicate??0,failed:u.failed??0}),R=T?.errors?.map(B=>`${B.name} \xB7 ${i("importCode."+B.code,{defaultValue:i("importError")})}`)??[];return`<li><strong>${ue(y)}</strong> \xB7 ${ue([A,...R].join(" \xB7 "))}</li>`}).join("")}</ul>`,L.job?.counts.imported&&e.isConnected&&o()})}catch{m.textContent=i("importCode.unauthorized")}finally{b=!1,n.disabled=!1,d.hidden=!1}}}function Qc(){let e=kt(),t=Xe(e,-7),o=[{id:"synthetic-finished",name:"sample.zip",status:"done",counts:{imported:1,duplicate:1,failed:1},reviewCount:0,errors:[{name:"bad.fit",code:"invalidFit"}]},{id:"synthetic-running",start_date:t,end_date:e,status:"running",counts:{imported:2,pending:3},reviewCount:0,errors:[]}],i=[{id:"synthetic-fit",name:"tempo.fit",size:1024,workout_date:e,imported:Date.now()/1e3,acquisitionSources:["manual","garmin"],status:"processed",activity_id:"synthetic-workout",workout_name:"Tempo Run",sport:"running",type:"run",parser_version:"sample",fit_id:"synthetic-fit",workouts:[{id:"synthetic-workout",label:"Tempo Run"}]},{id:"synthetic-zip",name:"sample.zip",size:2048,imported:Date.now()/1e3,acquisitionSources:["manual"],status:"error",error:"invalidFit",fit_id:"synthetic-zip",workouts:[]}],r={configured:!0,connected:!0,lastSuccessfulTest:new Date().toISOString()},n={startDate:t,endDate:e,sports:["running","strength_training"]},c=[{id:"101",name:"Tempo Run",sport:"running",status:"new"},{id:"102",name:"Strength",sport:"strength_training",status:"possible",matchCount:1,sync:{outcome:"review",code:"syncNeedsReview"}},{id:"103",name:"Easy Run",sport:"running",status:"verified",workoutId:"synthetic-workout"},{id:"104",name:"Recovery Run",sport:"running",status:"excluded",reason:"user"},{id:"105",name:"Run",sport:"running",status:"unresolved"}].map(b=>({duration:2400,startLocal:e+"T12:00:00",...b})),d={enabled:!1,hours:6},m=1,s={id:"synthetic-workout",label:"Tempo Run",sets:0,external_id:"103",token:"sample"};return async(b,v)=>{let[w,C]=b.split("?");if(w==="imports")return{jobs:o,connection:r,schedule:d};if(w==="imports/originals")return{files:i,parserVersion:"sample"};if(w==="imports/reprocess")return{jobId:"synthetic-finished"};if(w==="imports/workout-delete"){if(v.preview)return s;let L=c.find(y=>y.id==="103");return L.status=v.excluded?"excluded":"new",L.workoutId=void 0,i[0].workouts=[],i[0].activity_id=null,m++,{deleted:!0}}if(w==="imports/original-delete"){let L=i.findIndex(y=>y.id===v.id);return v.preview?{name:i[L].name,token:"sample",retainsEvidence:!!i[L].activity_id}:(i.splice(L,1),{deleted:!0})}if(w==="imports/status"||w==="imports/test")return r;if(w==="imports/configure")return{...r,configured:!0};if(w==="imports/disconnect")return{...r,configured:!1,connected:!1};if(w==="imports/sync-status")return{schedule:d,dataRevision:String(m),summary:{checked:5,imported:1,matched:0,verified:1,excluded:1,review:1,failed:0,deferred:1}};if(w==="imports/settings"&&Object.assign(n,v),w==="imports/schedule"&&Object.assign(d,v),w==="imports/sync")for(let L of c)v.ids.includes(L.id)&&(L.status="verified",m++);if(w==="imports/exclusion"){let L=c.find(y=>y.id===v.id);L.status=v.excluded?"excluded":"new",L.reason=v.excluded?"user":void 0,m++}if(w==="imports/review"){let L=c.find(y=>y.id===v.id);if(!v.confirm)return{candidates:[{id:"sample-strength",name:"Strength",started:e,duration:2400}]};L.status="verified",L.sync=void 0,m++}if(w==="imports/preview"){let L=new URLSearchParams(C).get("status"),y=Object.fromEntries(["new","verified","possible","excluded","unresolved"].map($=>[$,c.filter(T=>T.status===$).length]));return{settings:n,ready:!0,counts:y,discovered:c.length,sports:n.sports,page:1,pages:1,rows:c.filter($=>L==="all"||L===$.status||L===$.sync?.outcome)}}if(w==="imports/upload")return{jobId:"synthetic-finished"};if(w==="imports/job")return o[0];if(w==="imports/download")throw Error("unavailable");return{ok:!0}}}function ed(e,t){let a=Ve(t),o=document.createElement("label");return o.htmlFor=a.button.id,o.textContent=t.label,e.classList.add("history-selector"),e.replaceChildren(o,a),a}var qr=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function td({key:e,label:t,title:a=t,direction:o,inside:i="",showInactive:r=!1}){let n=o?o==="ascending"?"\u2191":"\u2193":"\u2195";return`<th scope="col" ${o?`aria-sort="${o}"`:""}>
    <button type="button" class="ghost" data-column="${qr(e)}" data-inside="${qr(i)}"
      aria-label="${qr(a)}">${qr(t)}${o||r?` <span ${o?"":'class="inactive-sort"'} aria-hidden="true">${n}</span>`:""}</button></th>`}var ad=`<span class="disclosure-indicator">${Pe.chevron}</span>`;var Ur=(e,t,a)=>e.map((o,i)=>Math.round(o*(1-a)+t[i]*a)),od=e=>e.map(t=>(t/=255,t<=.04045?t/12.92:((t+.055)/1.055)**2.4)).reduce((t,a,o)=>t+a*[.2126,.7152,.0722][o],0),Hr=(e,t)=>{let a=od(e),o=od(t);return(Math.max(a,o)+.05)/(Math.min(a,o)+.05)},Vr=e=>"#"+e.map(t=>t.toString(16).padStart(2,"0")).join("");function Hp(e){if(!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(e))throw new TypeError("Expected RGB hex color");let t=e.length===4?e.slice(1).split("").map(m=>m+m).join(""):e.slice(1),a=[0,2,4].map(m=>parseInt(t.slice(m,m+2),16)),o=[23,39,70],i=[255,255,255],r=Hr(a,o)>=Hr(a,i)?o:i,n=Ur(a,i,.12),c=Ur(a,[0,0,0],.07),d=r===o?i:[0,0,0];for(let m=0;m<80&&Hr(n,r)<4.6;m++)n=Ur(n,d,.04);for(let m=0;m<80&&Hr(c,r)<4.6;m++)c=Ur(c,d,.04);return{base:Vr(a),highlight:Vr(n),shade:Vr(c),ink:Vr(r)}}function rd(e){let t=Hp(e);return`--record-base:${t.base};--record-highlight:${t.highlight};--record-shade:${t.shade};--record-solid-ink:${t.ink}`}var ha=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Vp=new Map([["strength","--sport-strength"],["running","--sport-running"],["cycling","--sport-cycling"]]),Qi=e=>rd(getComputedStyle(document.documentElement).getPropertyValue(Vp.get(e)||"--sport-other").trim()),id=(e,t,{selectedActivityId:a,w:o,sports:i,duration:r,date:n,time:c,i18n:d,action:m})=>{let s=Qi(Qa(e)),b=`<button class="workout-card ${t?"compact":""}" style="${s}" data-workout="${ha(e.id)}" aria-pressed="${e.id===a}"><strong>${ha(ec(e)||o("unnamed"))}</strong><span>${ha(i(Qa(e)))} \xB7 ${ha(r(e))}</span>${t?"":`<span>${ha(e.date?n(e.date):o("undated"))} ${ha(c(e))}${e.type==="run"&&typeof e.distanceKm=="number"?" \xB7 "+ha(new Intl.NumberFormat(d.language,{maximumFractionDigits:2,style:"unit",unit:"kilometer"}).format(e.distanceKm)):""}</span>`}</button>`;return m?`<div class="overview-comparable" style="${s}">${b}${m}</div>`:b};function nd(e,t,a){let o=e.timerDurationSec??(e.durationMin==null?null:e.durationMin*60);return o==null?t("unavailable"):new Intl.NumberFormat(a,{maximumFractionDigits:1,style:"unit",unit:"minute"}).format(o/60)}function sd(e,{w:t,locale:a}){let o=Date.parse(e.startTime),i=[Number.isFinite(o)?new Intl.DateTimeFormat(a,{timeStyle:"short",timeZone:"Europe/Prague"}).format(o):null,e.sport==="running"&&typeof e.distanceKm=="number"?new Intl.NumberFormat(a,{maximumFractionDigits:2,style:"unit",unit:"kilometer"}).format(e.distanceKm):null,e.interpretation==="partial"?t("partialImport"):null].filter(Boolean);return`<strong>${ha(e.name||t("unnamed"))}</strong>${i.length?`<small>${ha(i.join(" \xB7 "))}</small>`:""}`}var ma={none:["date","name","sport","duration","calories","hr"],week:["date"],month:["date"],workout:["recent","name","count"],sport:["count","name","recent"],cycle:["date","count"],phase:["recent","name","count"]},Wp={none:30,week:8,month:6,workout:20,sport:12,cycle:12,phase:12},Zp=["sport","cycle","phase","identity"],qe=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Wr=e=>["name","sport"].includes(e)?"asc":"desc",Kp={date:"date",name:"history.activityName",sport:"sportLabel",duration:"history.duration",calories:"calories",hr:"averageHR"},ld=e=>e.group==="none"&&!e.contextual?e.sort:e.activitySort,Gp=e=>e.group==="none"&&!e.contextual?e.order:e.activityOrder,ao=()=>({items:[],nextOffset:null,version:"",pending:null,error:!1}),Zr=new Map;function Yp(e){let t=e?"ht.v3.workoutHistory":"ht.workoutHistory";if(Zr.has(t))return Zr.get(t);let a={};try{a=JSON.parse(localStorage.getItem(t))||{}}catch{}let o=Object.hasOwn(ma,a.group)?a.group:"none",i={range:"3m",from:"",to:"",sport:"",cycle:"",phase:"",identity:""},r={...i,q:"",group:o,sort:ma[o].includes(a.sort)&&(o!=="none"||a.contextual)?a.sort:ma[o][0],order:a.order==="asc"?"asc":"desc",activitySort:ma.none.includes(ld(a))?ld(a):"date",activityOrder:Gp(a)==="asc"?"asc":"desc",hasActivities:null,filterOpen:!1,scroll:0,focused:null,options:null,dirty:!0,main:ao(),expanded:new Map},n={storageKey:t,defaults:i,state:r};return Zr.set(t,n),n}function Xp(e){let t=kt();if(e.range==="all")return{};if(e.range==="custom")return{from:e.from,to:e.to};if(e.range==="30d")return{from:Xe(t,-29),to:t};let a=je(t),o=a.getUTCDate();a.setUTCDate(1),a.setUTCMonth(a.getUTCMonth()-parseInt(e.range,10));let i=new Date(a);return i.setUTCMonth(i.getUTCMonth()+1,0),a.setUTCDate(Math.min(o,i.getUTCDate())),{from:a.toISOString().slice(0,10),to:t}}window.addEventListener("ht:data-changed",()=>{for(let e of Zr.values())e.state.dirty=!0,e.refresh?.()});function en(e,{w:t,i18n:a,api:o,open:i,canEdit:r,showInactiveSort:n=!1,hideVisibleFilterChips:c=!1,v3:d=!1}){let m=Yp(d),{state:s,defaults:b,storageKey:v}=m,w=Zp,C=Object.keys(ma);C.includes(s.group)||(s.group="none");let L=a.language,y=(M,x)=>t("history."+M,x),$=M=>Lr(a,M),T=new Intl.DateTimeFormat(L,{day:"numeric",month:"short",year:"numeric",timeZone:"UTC"}),u=M=>M?T.format(je(M)):t("unavailable"),A=new Intl.DateTimeFormat(L,{month:"long",year:"numeric",timeZone:"UTC"}),R=(M,x)=>({value:x,label:y(M+x)}),B=new Map,N=M=>(B.has(M)||B.set(M,Qi(M)),`<span class="history-sport-icon" style="${B.get(M)}">${_l(M)}</span>`);function re(M,x){return[M.number?y("workoutNumber",{number:M.number}):"",M.sport?$(M.sport):"",M.first?y("firstRecorded",{date:u(M.first)}):"",x&&x!==M.first?y("lastRecorded",{date:u(x)}):""].filter(Boolean)}let te,J=!1;e.innerHTML=`<div class="history-controls">
  ${Di({id:"workout-search",label:t("search"),value:s.q,placeholder:y("searchPlaceholder")})}
  <div id="history-group"></div>
  <button type="button" id="history-filters" class="history-filter-toggle" aria-controls="history-filter-panel"><span>${qe(y("filters"))}</span><span id="history-filter-count" class="history-filter-count" hidden></span></button>
 </div><div id="history-filter-panel" class="history-filter-panel" hidden></div><p id="history-date-error" role="alert"></p><div id="history-chips" class="history-chips"></div>
 <div class="history-result-controls"><div id="history-group-sort" hidden></div><div id="history-mobile-sort" hidden></div></div><div id="history-results"></div><div id="history-archives"></div>`;let V=M=>e.querySelector("#"+M),W=V("workout-search"),K=V("history-results"),q=V("history-filter-panel");function ae(M,x,D,F,Z,ce,oe=!1){ed(M,{id:x,label:D,value:F,options:Z,onChange:ce,compact:oe})}function se(){let{group:M,sort:x,order:D,activitySort:F,activityOrder:Z}=s;try{localStorage.setItem(v,JSON.stringify({group:M,sort:x,order:D,activitySort:F,activityOrder:Z,contextual:!0}))}catch{}}function X(M){return M.flatMap(x=>[Wr(x),Wr(x)==="asc"?"desc":"asc"].map(D=>({value:x+"-"+D,label:y("order."+x+"."+D)})))}function ge(M,x){if(s.activitySort=M,s.activityOrder=x,se(),Te(),s.group==="none"){I();return}let D=[...s.expanded.keys()].sort((F,Z)=>+(Z===p?.inside)-+(F===p?.inside));for(let F of D)s.expanded.set(F,ao());for(let F of D)k(F)}function Te(){ae(V("history-mobile-sort"),"activity-sort",y("sortActivities"),s.activitySort+"-"+s.activityOrder,X(ma.none),M=>{ge(...M.split("-")),V("activity-sort").focus()},!0)}function Re(){let M=V("history-group-sort");if(M.hidden=s.group==="none",M.hidden){M.replaceChildren();return}ae(M,"sort-filter",y("sortGroups"),s.sort+"-"+s.order,X(ma[s.group]),x=>{[s.sort,s.order]=x.split("-"),se(),I(!1,!0)},!0)}function be(){ae(V("history-group"),"group-filter",y("groupBy"),s.group,C.map(M=>R("group.",M)),M=>{s.group=M,M!=="none"&&!ma[M].includes(s.sort)&&(s.sort=ma[M][0],s.order=Wr(s.sort)),se(),Re(),I()}),Re(),Te()}function Y(M){return s.options?.phases?.find(x=>x.id===M)?.periodId}function we(M,x){if(s[M]=x,!!d&&(M==="cycle"&&(!x||Y(s.phase)!==x)&&(s.phase=""),M==="phase"&&x)){let D=Y(x);s.cycle=s.options?.cycles?.some(F=>F.id===D)?D:""}}function Se(){if(!d)return!1;let{cycle:M,phase:x}=s;return M&&!s.options.cycles?.some(D=>D.id===M)&&we("cycle",""),s.phase&&!Y(s.phase)&&we("phase",""),s.phase&&we("phase",s.phase),M!==s.cycle||x!==s.phase}function _(M){let x=s.options||{};return M==="sport"?(x.sports||[]).map(D=>({value:D,label:$(D)})):M==="identity"?(x.identities||[]).map(D=>({value:D.id,label:[D.name||t("unnamed"),...re(D,D.date)].join(" \xB7 ")})):(x[M==="cycle"?"cycles":"phases"]||[]).filter(D=>!d||M!=="phase"||!s.cycle||D.periodId===s.cycle).map(D=>({value:D.id,label:[D.name||D.typeName||a.t("periods:training"),D.cycle,u(D.startDate)].filter(Boolean).join(" \xB7 ")}))}function U(){let M=V("history-filters");if(q.hidden=!s.filterOpen,M.setAttribute("aria-expanded",String(s.filterOpen)),M.onclick=()=>{s.filterOpen=!s.filterOpen,U()},s.filterOpen){q.innerHTML=`<div id="range-host"></div>${w.map(x=>`<div id="${x}-host"></div>`).join("")}${s.range==="custom"?["from","to"].map(x=>`<label class="field"><span>${qe(y(x))}</span><input type="date" id="history-${x}" value="${qe(s[x])}"></label>`).join(""):""}`,ae(V("range-host"),"range-filter",y("rangeLabel"),s.range,["30d","3m","6m","12m","all","custom"].map(x=>R("range.",x)),x=>{s.range=x,U(),V("range-filter").focus(),I()});for(let x of w){let D=_(x);s[x]&&!D.some(F=>F.value===s[x])&&D.push({value:s[x],label:y("unavailableFilter")}),ae(V(x+"-host"),x+"-filter",y("group."+(x==="identity"?"workout":x)),s[x],[{value:"",label:y("any")},...D],F=>{we(x,F),d&&(x==="cycle"||x==="phase")?(U(),V(x+"-filter").focus()):ie(),I()})}for(let x of["from","to"]){let D=V("history-"+x);D&&(D.onchange=()=>{s[x]=D.value,ie(),I()})}}ie()}function ie(){let M=V("history-chips");if(d){let Z=w.filter(ee=>s[ee]).map(ee=>({id:ee,label:_(ee).find(O=>O.value===s[ee])?.label||y("unavailableFilter")}));if(s.range!=="all"&&(s.range!=="custom"||s.from||s.to)){let ee=s.range==="custom"?[s.from&&y("from")+" "+u(s.from),s.to&&y("to")+" "+u(s.to)].filter(Boolean).join(" \xB7 "):y("range."+s.range);Z.unshift({id:"range",label:ee})}s.q.trim()&&Z.push({id:"q",label:t("search")+" \xB7 "+s.q.trim()});let ce=V("history-filter-count"),oe=V("history-filters");ce.hidden=!Z.length,ce.textContent=Z.length,oe.setAttribute("aria-label",Z.length?y("activeFilters",{count:Z.length}):y("filters"));let G=ee=>{ee==="all"?Object.assign(s,b,{range:"all",q:""}):ee==="range"?Object.assign(s,{range:"all",from:"",to:""}):we(ee,""),W.value=s.q,U(),I()};Mi(M,{filters:Z,label:y("activeFiltersLabel"),clearLabel:y("clearAll"),removeLabel:ee=>y("removeFilter",{value:ee}),onClear:()=>G("all"),onRemove:G,fallback:oe});return}let x=w.filter(Z=>s[Z]);s.range!==b.range&&x.unshift("range");let D=V("history-filter-count");D.hidden=!x.length,D.textContent=x.length,V("history-filters").setAttribute("aria-label",x.length?y("activeFilters",{count:x.length}):y("filters"));let F=c&&s.filterOpen?[]:x;M.innerHTML=F.map(Z=>{let ce=Z==="range"?y("range."+s.range):_(Z).find(oe=>oe.value===s[Z])?.label||y("unavailableFilter");return`<button type="button" class="history-chip" data-clear="${Z}" aria-label="${qe(y("removeFilter",{value:ce}))}">${qe(ce)} <span aria-hidden="true">\xD7</span></button>`}).join("")+(x.length||s.q?`<button type="button" data-clear="all">${qe(y("reset"))}</button>`:"");for(let Z of M.querySelectorAll("button"))Z.onclick=()=>{let ce=Z.dataset.clear;ce==="all"?(Object.assign(s,b,{q:""}),W.value=""):s[ce]=b[ce],U(),V("history-filters").focus(),I()}}function P(M){if(M.id==="~")return y("fallback."+s.group);if(s.group==="week"){let x=Ea(M.id);return y("weekLabel",{number:x.number,range:T.formatRange(je(x.start),je(x.end))})}return s.group==="month"?A.format(je(M.id)):s.group==="sport"?$(M.id):M.label||(s.group==="cycle"?a.t("periods:training"):t("unnamed"))}function l(M,x=""){let D=F=>F==null?"\u2014":Ol(F,L,{maximumFractionDigits:1});return`<table class="history-table" aria-label="${qe(y("tableLabel"))}"><thead><tr>${Object.entries(Kp).map(([F,Z])=>{let ce=s.activitySort===F,oe=s.activityOrder==="asc"?"ascending":"descending";return td({key:F,label:F==="hr"?y("shortHR"):t(Z),title:t(Z),direction:ce?oe:void 0,inside:x,showInactive:n})}).join("")}</tr></thead><tbody>${M.map(F=>`<tr class="history-row">
   <td class="history-date">${qe(u(F.date))}</td><td class="history-name">${i?`<a data-workout="${qe(F.id)}" href="${d?"/workouts/":"#workouts/activity/"}${encodeURIComponent(F.id)}"><strong>${qe(F.name||t("unnamed"))}</strong></a>`:sd(F,{w:t,locale:L})}</td>
   <td class="history-sport">${N(F.sport)}${qe($(F.sport))}</td>
   <td class="history-duration">${qe(Je(F.timerDurationSec,{locale:L,seconds:t("seconds")}))}</td>
   <td class="history-metric">${qe(D(F.calories))}</td><td class="history-metric">${qe(D(F.hrAvg))}</td>
   </tr>`).join("")}</tbody></table>`}function g(M,x=""){if(M.pending===e)return`<p class="history-status" role="status">${qe(t("loading"))}</p>`;let D=F=>`<button type="button" data-load="${qe(x)}">${qe(F)}</button>`;return M.error?`<p class="history-status" role="alert">${qe(t("loadError"))} ${D(t("retry"))}</p>`:M.nextOffset!==null?`<div class="history-status">${D(y(!x&&s.group==="none"?"load30":"more"))}</div>`:""}let p=null;function f(){let M=document.activeElement,x=M?.dataset.toggle,D=s.main,F=s.group!=="none";V("history-mobile-sort").hidden=F?!s.expanded.size:!D.items.length&&!D.pending;let Z=!D.items.length&&D.pending!==e&&!D.error;K.innerHTML=(Z?`<p class="history-status">${qe(s.hasActivities?t("noMatches"):t("noImports"))}</p>`:"")+(F?D.items.map(oe=>{let G=s.expanded.get(oe.id),ee=s.group==="workout"&&oe.id!=="~",O=ee?re(oe,oe.recordedLast):[oe.context,["sport","phase"].includes(s.group)&&oe.recent?y("lastPerformed",{date:u(oe.recent)}):null].filter(Boolean),ne=ee?`<details class="history-identity"><summary>${qe(t("identity"))}</summary><code>${qe(oe.id)}</code></details>`:"";return`<section class="history-group"><button type="button" class="disclosure" data-toggle="${qe(oe.id)}" aria-expanded="${!!G}" aria-controls="history-group-${qe(oe.id)}">
     <strong>${oe.sport?N(oe.sport):""}${qe(P(oe))}</strong><span class="history-group-meta">${qe([y("activities",{count:oe.count}),...O].join(" \xB7 "))}</span>${ad}</button>
     <div id="history-group-${qe(oe.id)}" ${G?"":"hidden"}>${G?(G.items.length||p?.inside===oe.id?l(G.items,oe.id):"")+g(G,oe.id)+ne:""}</div></section>`}).join(""):D.items.length||p?l(D.items):"")+g(D),x&&K.querySelector(`[data-toggle="${CSS.escape(x)}"]`)?.focus({preventScroll:!0});let ce=p||(M?.dataset.column?{key:M.dataset.column,inside:M.dataset.inside}:null);if(ce){let{key:oe,inside:G}=ce;K.querySelector(`[data-column="${oe}"][data-inside="${CSS.escape(G)}"]`)?.focus({preventScroll:!0}),(G?s.expanded.get(G):D)?.pending||(p=null)}}K.onclick=M=>{let x=M.target.closest("[data-column]");if(x){let oe=x.dataset.column;p={key:oe,inside:x.dataset.inside},ge(oe,s.activitySort===oe?s.activityOrder==="asc"?"desc":"asc":Wr(oe));return}let F=M.target.closest("[data-workout]")||M.target.closest(".history-row")?.querySelector("[data-workout]");if(F&&!M.shiftKey&&!M.ctrlKey&&!M.metaKey&&!M.altKey&&!window.getSelection()?.toString()){M.preventDefault(),s.scroll=window.scrollY,s.focused=F.dataset.workout,i(F.dataset.workout);return}let Z=M.target.closest("[data-toggle]");if(Z){let oe=Z.dataset.toggle;s.expanded.has(oe)?(s.expanded.delete(oe),f()):(s.expanded.set(oe,ao()),k(oe))}let ce=M.target.closest("[data-load]");ce&&k(ce.dataset.load)};function S(){V("history-archives").innerHTML=r&&J?`<p class="history-archives"><a href="#administration/imported-files">${qe(t("failedSources"))}</a></p>`:""}async function k(M="",x=!1){let D=M?s.expanded.get(M):s.main;if(!e.isConnected||!D||D.pending===e)return;let F=Xp(s),Z=F.from&&F.to&&F.from>F.to,ce=V("history-date-error");if(ce&&(ce.textContent=Z?y("invalidDates"):""),Z){K.replaceChildren();return}D.pending=e,D.error=!1,f();let oe=new URLSearchParams({...F,q:s.q,group:s.group,sort:s.group==="none"?s.activitySort:s.sort,order:s.group==="none"?s.activityOrder:s.order,activitySort:s.activitySort,activityOrder:s.activityOrder,locale:L,inside:M,offset:D.nextOffset||0,version:D.version,limit:M?10:Wp[s.group]});for(let ee of w)s[ee]&&oe.set(ee,s[ee]);(x||!s.options)&&oe.set("options","1");let G=()=>e.isConnected&&(M?s.expanded.get(M):s.main)===D;try{let ee=await o("/api/workout-history?"+oe);if(!G())return;if(s.hasActivities=ee.hasActivities,ee.options){let O=!s.options,{failed:ne,...pe}=ee.options;if(J=r&&!!ne,s.options=pe,Se()){U(),S(),await I();return}(O||x)&&U(),S()}ee.reset&&!M&&s.expanded.clear(),D.items=ee.reset?ee.items:[...D.items,...ee.items],D.nextOffset=ee.nextOffset,D.version=ee.version}catch{G()&&(D.error=!0)}finally{D.pending===e&&(D.pending=null),G()&&f()}}async function E(){try{let{options:M}=await o("/api/workout-history?options=1&limit=1");if(!e.isConnected)return;if(J=r&&!!M?.failed,d&&M?.timelineRevision>s.options?.timelineRevision){await j();return}S()}catch{}}function I(M=!1,x=!1){return clearTimeout(te),s.main=ao(),x||s.expanded.clear(),k("",M===!0)}W.oninput=()=>{s.q=W.value,ie(),clearTimeout(te),s.main=ao(),s.expanded.clear(),V("history-mobile-sort").hidden=!0,K.innerHTML=`<p class="history-status" role="status">${qe(t("loading"))}</p>`,te=setTimeout(()=>k(),180)},be(),U(),S();async function j(){if(!e.isConnected)return;s.dirty=!1,clearTimeout(te);let M=Math.max(s.main.items.length,s.main.restoreCount||0),x=[...s.expanded].map(([Z,ce])=>[Z,Math.max(ce.items.length,ce.restoreCount||0)]),D=s.main={...ao(),restoreCount:M};for(let[Z,ce]of x)s.expanded.set(Z,{...ao(),restoreCount:ce});async function F(Z,ce,oe){do await k(Z,!Z&&!oe.version);while(e.isConnected&&(Z?s.expanded.get(Z):s.main)===oe&&!oe.error&&oe.nextOffset!==null&&oe.items.length<ce)}await F("",M,D),!(!e.isConnected||s.main!==D)&&await Promise.all(x.map(([Z,ce])=>F(Z,ce,s.expanded.get(Z))))}m.refresh=j;let H=s.dirty||!s.main.version?j():null;if(!H){f(),(r||d)&&E();for(let[M,x]of s.expanded)!x.version&&x.pending!==e&&k(M)}return s.focused&&Promise.resolve(H).then(()=>requestAnimationFrame(()=>{e.isConnected&&(K.querySelector(`[data-workout="${CSS.escape(s.focused)}"]`)?.focus({preventScroll:!0}),window.scrollTo(0,s.scroll),s.focused=null)})),(M=!0)=>{s.dirty=!0,M&&e.isConnected&&j()}}var go=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function cd(e){let t=(b,v)=>e.t("analytics:"+b,v),a=(b,v)=>e.t("workouts:"+b,v),o=e.language,i=a("unavailable"),r=new Intl.NumberFormat(o,{maximumFractionDigits:2}),n=new Intl.NumberFormat(o,{maximumFractionDigits:2,signDisplay:"exceptZero"}),c=new Intl.NumberFormat(o,{style:"percent",maximumFractionDigits:1,signDisplay:"exceptZero"}),d=b=>b==null?i:r.format(b);return{a:t,w:a,locale:o,esc:go,decimal:d,quantity:(b,v)=>b==null?i:d(b)+" "+v,duration:b=>Je(b,{locale:o,unavailable:i,seconds:a("seconds")}),signed:n,percent:c}}function dd(e,t){let{a,signed:o}=t;return`<table class="analytics-table"><thead><tr>${["metric","current","reference","difference"].map(i=>`<th scope="col">${go(a(i))}</th>`).join("")}</tr></thead><tbody>${e.map(i=>{let[r,n,c,d,m,s=!0,b]=i,v=s?Dc(n,c):null,w=v==null?"\u2014":b?b(v):m==="duration"?(v<0?"\u2212":v>0?"+":"")+d(Math.abs(v)):o.format(v)+(m?" "+m:"");return`<tr><th scope="row">${go(r)}</th><td>${go(d(c,"current"))}</td><td>${go(d(n,"reference"))}</td><td class="${v?"analytics-changed":""}">${go(w)}</td></tr>`}).join("")}</tbody></table>`}var ud=[{id:"tempo",name:"Tempo Run",sport:"running",timerDurationSec:2670,hrAvg:156},{id:"deadlift",name:"Deadlift",sport:"strength",timerDurationSec:3120},{id:"ride",name:"Easy Ride",sport:"cycling",timerDurationSec:2160,hrAvg:130},{id:"recovery",name:"Recovery Run",sport:"running",timerDurationSec:1800,hrAvg:121}].map((e,t)=>({...e,date:Xe(kt(),-t)}));function tn(e){let t=new URLSearchParams(e.split("?")[1]),{group:a,inside:o,q:i,sport:r,from:n,to:c,sort:d,order:m,activitySort:s,activityOrder:b}=Object.fromEntries(t),v=new Intl.Collator(t.get("locale"));function w($,T,u){return[...$].sort((A,R)=>{let B={duration:"timerDurationSec",hr:"hrAvg"}[T]||T,N=A[B],re=R[B],te=typeof N=="number"&&typeof re=="number"?N-re:v.compare(N??"",re??"");return u==="asc"?te:-te})}let C=ud.filter($=>(!r||$.sport===r)&&(!n||$.date>=n)&&(!c||$.date<=c)&&$.name.toLocaleLowerCase().includes(i.toLocaleLowerCase())),L=new Map;if(a!=="none")for(let $ of C){let T={sport:$.sport,workout:$.id,week:Ea($.date).start,month:$.date.slice(0,7)+"-01",cycle:"~",phase:"~"}[a],u=L.get(T)||{id:T,label:a==="sport"?$.sport:$.name,date:T,recent:$.date,count:0,rows:[]};u.count++,u.rows.push($),L.set(T,u)}let y=a==="none"?w(C,d,m):o?w(L.get(o)?.rows||[],s,b):w(L.values(),d==="name"?"label":d,m);return Promise.resolve({items:y,nextOffset:null,version:"gallery",hasActivities:!0,options:{sports:[...new Set(ud.map($=>$.sport))]}})}function pd(){let e=Array.from({length:26},(t,a)=>({id:"sample-"+a,name:"sample-"+String(a+1).padStart(2,"0")+".fit",size:null,status:"archived",acquisitionSources:["manual"],imported:Date.UTC(2026,10,12-a)/1e3}));return async(t,a)=>{if(t==="/api/workouts/originals")return{files:e,parserVersion:"sample"};if(t==="/api/workouts/delete-original"){if(a.preview)return{name:e.find(o=>o.id===a.id).name,token:a.id};if(a.confirm&&a.token===a.id)return e=e.filter(o=>o.id!==a.id),{}}throw new Error("Unsupported gallery fixture operation")}}var oo={"en-US":{title:"Workout history",skip:"Skip to content",navigation:"Main navigation",workoutsModule:"Workouts",shellSettings:"Settings",shellMenu:"Application menu",language:"Language",theme:"Appearance",system:"System",dark:"Dark",light:"Light",loading:"Loading\u2026",empty:"No workouts yet.",retry:"Retry",error:"Could not load workout history.",accessUnconfigured:"An operator must configure administrator access in the container before sign-in.",login:"Sign in",logout:"Sign out",cancel:"Cancel",password:"Password",signInError:"Access could not be updated. Check the password and try again.",passwordHint:"Use 10\u2013256 characters.",strength:"Strength",running:"Running",other:"Activity",unknownDate:"Date unavailable",unnamed:"Unnamed workout"},"cs-CZ":{title:"Historie tr\xE9nink\u016F",skip:"P\u0159esko\u010Dit na obsah",navigation:"Hlavn\xED navigace",workoutsModule:"Tr\xE9ninky",shellSettings:"Nastaven\xED",shellMenu:"Nab\xEDdka aplikace",language:"Jazyk",theme:"Vzhled",system:"Podle syst\xE9mu",dark:"Tmav\xFD",light:"Sv\u011Btl\xFD",loading:"Na\u010D\xEDt\xE1n\xED\u2026",empty:"Zat\xEDm \u017E\xE1dn\xE9 tr\xE9ninky.",retry:"Zkusit znovu",error:"Historii tr\xE9nink\u016F se nepoda\u0159ilo na\u010D\xEDst.",accessUnconfigured:"P\u0159ed p\u0159ihl\xE1\u0161en\xEDm mus\xED spr\xE1vce nastavit p\u0159\xEDstup v kontejneru.",login:"P\u0159ihl\xE1sit se",logout:"Odhl\xE1sit se",cancel:"Zru\u0161it",password:"Heslo",signInError:"P\u0159\xEDstup se nepoda\u0159ilo zm\u011Bnit. Zkontrolujte heslo a zkuste to znovu.",passwordHint:"Pou\u017Eijte 10\u2013256 znak\u016F.",strength:"Posilov\xE1n\xED",running:"B\u011Bh",other:"Aktivita",unknownDate:"Datum nen\xED dostupn\xE9",unnamed:"Tr\xE9nink bez n\xE1zvu"}};Object.assign(oo["en-US"],{deleteWorkout:"Delete imported workout",deleteNamedWorkout:"Delete workout {{name}}",deleteWorkoutImpact:"Delete {{name}} and its {{sets}} recorded sets from Hybrid Training?",workoutDeletionPermanent:"This removes the imported workout and its edits. Archived sources and the original Garmin Connect activity are kept.",excludeAfterDeletion:"Exclude this activity from future Garmin synchronization",sourceKeepsEvidence:"The source is removed from the inventory. Existing workouts and evidence they depend on are kept.",sourceRemovesFile:"The source is removed. Content shared with other originals or workouts is kept.",adminTitle:"Administration",batchProgress:"{{done}} of {{total}} files processed",noImportJobs:"No import jobs yet.",kind:"Workout type",allTypes:"All types",sort:"Sort",newest:"Newest first",oldest:"Oldest first",name:"Name",searchName:"Search by name",previous:"Previous page",next:"Next page",minutes:"{{value}} min",kilometres:"{{value}} km",partial:"Partial data",manageImports:"Manage imports",workoutFile:"FIT or ZIP file",upload:"Upload",garminConnection:"Garmin Connect",garminKey:"Personal API key",connect:"Connect",testConnection:"Test connection",disconnect:"Disconnect",synchronize:"Synchronize Garmin",startDate:"From",endDate:"Through",incremental:"Continue from the last successful synchronization",chooseDate:"Choose date for {{field}}",previousMonth:"Previous month",nextMonth:"Next month",close:"Close",scheduleTitle:"Automatic synchronization",scheduleEnabled:"Enable recurring synchronization",scheduleHours:"Interval in hours",saveSchedule:"Save schedule",nextSync:"Next scheduled run {{date}}",connected:"Connected",configured:"Configured",disconnected:"Disconnected",importJobs:"Import and synchronization results",requestAccepted:"Request accepted.",progress:"Import progress",importCounts:"{{added}} imported \xB7 {{duplicate}} duplicates \xB7 {{failed}} failed",importError:"The request failed. Check the connection or try again.",job:{queued:"Queued",running:"Processing",done:"Finished",failed:"Failed"},importCode:{invalidUpload:"Choose a FIT or ZIP file up to 64 MB.",invalidFit:"The FIT file could not be decoded.",zipUnsupported:"The ZIP is invalid or exceeds the supported archive limits.",invalidRequest:"Check the required fields and date range.",syncBusy:"Garmin synchronization is already active.",identityConflict:"The source matches conflicting workout identities.",syncNeedsReview:"The Garmin activity needs review because the FIT evidence did not establish its identity.",syncNeedsDiscovery:"Discover activities and select the ones to synchronize.",retryUnavailable:"There is no failed work to retry.",notConfigured:"Connect Garmin first.",missingKey:"Enter the Garmin personal API key.",invalidKey:"Garmin did not accept the key.",credentialsExpired:"Garmin credentials expired. Reconnect and retry.",invalidFitDownload:"Garmin did not return a valid FIT download.",discoveryLimit:"Too many activities. Use a narrower starting range.",unauthorized:"Sign in again to manage imports."}});Object.assign(oo["cs-CZ"],{deleteWorkout:"Smazat importovan\xFD tr\xE9nink",deleteNamedWorkout:"Smazat tr\xE9nink {{name}}",deleteWorkoutImpact:"Smazat {{name}} a jeho zaznamenan\xE9 s\xE9rie ({{sets}}) z Hybrid Training?",workoutDeletionPermanent:"Importovan\xFD tr\xE9nink a jeho \xFApravy se sma\u017Eou. Archivovan\xE9 zdroje a p\u016Fvodn\xED aktivita v Garmin Connect z\u016Fstanou.",excludeAfterDeletion:"Vylou\u010Dit tuto aktivitu z budouc\xED synchronizace Garmin",sourceKeepsEvidence:"Zdroj se odebere ze seznamu. Existuj\xEDc\xED tr\xE9ninky a jejich podklady z\u016Fstanou.",sourceRemovesFile:"Zdroj se odebere. Obsah sd\xEDlen\xFD s dal\u0161\xEDmi origin\xE1ly nebo tr\xE9ninky z\u016Fstane.",adminTitle:"Spr\xE1va",batchProgress:"Zpracov\xE1no {{done}} z {{total}} soubor\u016F",noImportJobs:"Zat\xEDm \u017E\xE1dn\xE9 importy.",kind:"Typ tr\xE9ninku",allTypes:"V\u0161echny typy",sort:"\u0158azen\xED",newest:"Od nejnov\u011Bj\u0161\xEDho",oldest:"Od nejstar\u0161\xEDho",name:"N\xE1zev",searchName:"Hledat podle n\xE1zvu",previous:"P\u0159edchoz\xED str\xE1nka",next:"Dal\u0161\xED str\xE1nka",minutes:"{{value}} min",kilometres:"{{value}} km",partial:"Ne\xFApln\xE1 data",manageImports:"Spr\xE1va import\u016F",workoutFile:"Soubor FIT nebo ZIP",upload:"Nahr\xE1t",garminConnection:"Garmin Connect",garminKey:"Osobn\xED kl\xED\u010D API",connect:"P\u0159ipojit",testConnection:"Otestovat p\u0159ipojen\xED",disconnect:"Odpojit",synchronize:"Synchronizovat Garmin",startDate:"Od",endDate:"Do",incremental:"Pokra\u010Dovat od posledn\xED \xFAsp\u011B\u0161n\xE9 synchronizace",chooseDate:"Vybrat datum pro pole {{field}}",previousMonth:"P\u0159edchoz\xED m\u011Bs\xEDc",nextMonth:"Dal\u0161\xED m\u011Bs\xEDc",close:"Zav\u0159\xEDt",scheduleTitle:"Automatick\xE1 synchronizace",scheduleEnabled:"Zapnout pravidelnou synchronizaci",scheduleHours:"Interval v hodin\xE1ch",saveSchedule:"Ulo\u017Eit pl\xE1n",nextSync:"P\u0159\xED\u0161t\xED synchronizace {{date}}",connected:"P\u0159ipojeno",configured:"Nastaveno",disconnected:"Odpojeno",importJobs:"V\xFDsledky importu a synchronizace",requestAccepted:"Po\u017Eadavek byl p\u0159ijat.",progress:"Pr\u016Fb\u011Bh importu",importCounts:"Importov\xE1no {{added}} \xB7 duplicity {{duplicate}} \xB7 chyby {{failed}}",importError:"Po\u017Eadavek selhal. Zkontrolujte p\u0159ipojen\xED nebo to zkuste znovu.",job:{queued:"Ve front\u011B",running:"Zpracov\xE1v\xE1 se",done:"Dokon\u010Deno",failed:"Chyba"},importCode:{invalidUpload:"Vyberte soubor FIT nebo ZIP do 64 MB.",invalidFit:"Soubor FIT se nepoda\u0159ilo dek\xF3dovat.",zipUnsupported:"Soubor ZIP je neplatn\xFD nebo p\u0159ekra\u010Duje povolen\xE9 limity.",invalidRequest:"Zkontrolujte povinn\xE1 pole a rozsah dat.",syncBusy:"Synchronizace Garmin ji\u017E prob\xEDh\xE1.",identityConflict:"Zdroj odpov\xEDd\xE1 v\xEDce r\u016Fzn\xFDm identit\xE1m tr\xE9ninku.",syncNeedsReview:"Aktivitu Garmin je t\u0159eba zkontrolovat, proto\u017Ee z\xE1znam FIT jednozna\u010Dn\u011B nepotvrdil jej\xED identitu.",syncNeedsDiscovery:"Vyhledejte aktivity a vyberte ty, kter\xE9 chcete synchronizovat.",retryUnavailable:"\u017D\xE1dn\xE9 ne\xFAsp\u011B\u0161n\xE9 polo\u017Eky k opakov\xE1n\xED.",notConfigured:"Nejprve p\u0159ipojte Garmin.",missingKey:"Zadejte osobn\xED kl\xED\u010D Garmin API.",invalidKey:"Garmin kl\xED\u010D nep\u0159ijal.",credentialsExpired:"P\u0159ihla\u0161ovac\xED \xFAdaje Garmin vypr\u0161ely. P\u0159ipojte \xFA\u010Det znovu a opakujte pokus.",invalidFitDownload:"Garmin nevr\xE1til platn\xFD soubor FIT.",discoveryLimit:"P\u0159\xEDli\u0161 mnoho aktivit. Zvolte pozd\u011Bj\u0161\xED po\u010D\xE1te\u010Dn\xED datum.",unauthorized:"Pro spr\xE1vu import\u016F se znovu p\u0159ihlaste."}});Object.assign(oo["en-US"],{detailMissing:"This workout is unavailable.",detailError:"Could not load this workout.",detailSourceCount:"Recorded originals"});Object.assign(oo["cs-CZ"],{detailMissing:"Tento tr\xE9nink nen\xED dostupn\xFD.",detailError:"Tr\xE9nink se nepoda\u0159ilo na\u010D\xEDst.",detailSourceCount:"Zaznamenan\xE9 origin\xE1ly"});var zd=Zd(hd(),1);var md={brand:"Hybrid Training",version:"Version {{version}}",testBuild:"Test build",developmentBuild:"Development build",pullRequest:"PR #{{number}}",weightPresentation:"Weight units",weightByLanguage:"Match language",language:"Language",navigation:"Main navigation",periods:"Periods",cancel:"Cancel",save:"Save changes",confirm:"Confirm changes",preview:"Preview changes",loading:"Loading your timeline\u2026",retry:"Reload timeline",logout:"Sign out",password:"Application password",login:"Sign in",setup:"Set up your password",authIntro:"Your training history stays on your NAS.",passwordHint:"Use at least 10 characters for a new password.",continue:"Continue",saved:"Your timeline is saved.",calendar:"Choose date",previousMonth:"Previous month",nextMonth:"Next month",close:"Close",dateHint:"YYYY-MM-DD",languageName:"English",reloaded:"Timeline reloaded. Review your changes before saving.",appearance:"Appearance",appearanceLight:"Light",appearanceDark:"Dark",appearanceSystem:"System"};var fd={title:"Workouts",eyebrow:"COMPLETED TRAINING",intro:"Browse completed training activities.",import:"Import",importing:"Importing and preserving source files\u2026",week:"Week {{number}} \xB7 {{year}}",previous:"Previous week",next:"Next week",current:"This week",chooseWeek:"Choose any date in a week",search:"Search workout history",sportLabel:"Sport",allSports:"All sports",noImports:"No imported activities",noMatches:"No matching activities.",undated:"Activities without a recorded date",unavailable:"Not recorded",unnamed:"Unnamed activity",date:"Date",start:"Start time (Europe/Prague)",subSport:"Sub-sport",duration:"Timer duration",elapsed:"Elapsed duration",identity:"Workout identity",resolved:"FIT workout-file reference matched",unresolved:"Unresolved",source:"Original source files",processing:"Data status",partial:"Common metadata; detailed sport view deferred",recorded:"Recorded activity",parser:"Parser version",checksum:"SHA-256",success:"Imported",duplicate:"Duplicate activity \u2014 source retained",partialImport:"Imported common metadata; sport details deferred",importError:"Import failed. Any uploaded source remains archived.",failedSources:"Review failed imports in Administration",archivedError:"Processing failed; original file retained",loading:"Loading workout history\u2026",loadError:"Workout history could not be loaded.",retry:"Reload history",sport:{generic:"General",running:"Running",strength:"Strength",cycling:"Cycling",swimming:"Swimming",training:"Training",activity:"Other activity",unknown:"Unidentified sport",hiit:"HIIT",mobility:"Mobility",walking:"Walking",hiking:"Hiking",yoga:"Yoga"},deleteActivity:"Delete activity",deleteConfirm:"Delete \u201C{{name}}\u201D from workout history?",deletePreserves:"Original FIT/ZIP files, import provenance and shared workout identities will be kept. You can import the same file again.",deleted:"Activity deleted. Original files retained.",deleteMissing:"This activity no longer exists. Close this dialog and reload history.",deleteError:"The activity could not be deleted. Try again.",importBusy:"Importing\u2026",back:"Back to Workouts",completed:"COMPLETED STRENGTH",actions:"Activity actions",calories:"Calories",averageHR:"Average HR",maximumHR:"Maximum recorded HR",exercises:"Exercises",viewResponse:"View response",unidentified:"Unidentified exercise",reps:"reps",seconds:"s",missingWeight:"Weight not recorded",sets_one:"{{count}} set",sets_few:"{{count}} sets",sets_other:"{{count}} sets",noSets:"No recorded sets available.",response:"PHYSIOLOGICAL RESPONSE",chartMode:"Measurement",heartRate:"Heart rate",respiration:"Respiration",blockDuration:"Block incl. final recorded rest",averageRespiration:"Average respiration",breaths:"breaths/min",insufficient:"Insufficient data",noTiming:"Actual set timing is unavailable. A response window cannot be determined.",noPhysiology:"No recorded measurements in this exercise interval.",activeSets:"Recorded active sets",coverage:"Connected sample coverage: {{percent}}%.",method:"How these values are calculated",physiologyMethod:"The window includes the immediately following recorded rest, clipped before the next exercise. Time-weighted trapezoidal mean between valid samples no more than 20 s apart; at least 50% window coverage required. No extrapolation; longer gaps remain blank. Conflicting duplicates are omitted. Maximum HR is the highest observed sample. Blank intervals are unclassified.",chartDescription:"Relative orientation times on the horizontal axis. Consecutive or near-consecutive set/rest intervals share one transition label; longer gaps retain separate markers. Active/rest background colors and the legend identify intervals. Exact FIT boundaries and sample positions are unchanged. Absolute times remain in descriptions and sample readouts. Gaps over 20 seconds are not connected.",derived:"Calculated from recorded sets",loadVolume:"Recorded FIT volume",activeDuration:"Active-set duration",recordedRest:"Recorded rest",counts:"{{blocks}} exercise blocks \xB7 {{sets}} actual sets \xB7 {{rests}} recorded rests",volumeMethod:"Recorded weight \xD7 actual repetitions, {{eligible}} of {{total}} sets eligible. Missing weights are excluded; recorded zero is retained. No bodyweight contribution or dumbbell multiplier. Timed holds are excluded.",durationMethod:"Durations available for {{active}}/{{total}} active sets and {{rests}}/{{restTotal}} rests. Sums of recorded durations may overlap and need not equal session timer or elapsed time.",recordInfo:"Record information",activityId:"Activity ID",setLabel:"Set {{number}}",finalRest:"Final recorded rest",chartScroll:"Set/rest transitions \xB7 scroll the chart if needed",chartTimeline:"Exercise timeline with all set and rest boundaries",history:{groupBy:"Group by",sortActivities:"Sort activities",filters:"Filters",rangeLabel:"Date range",any:"Any",to:"To",unavailableFilter:"Unavailable selection",removeFilter:"Remove filter: {{value}}",clearAll:"Clear all",activeFiltersLabel:"Active filters",reset:"Reset filters and search",invalidDates:"The end date must be on or after the start date.",activityName:"Activity",duration:"Duration",load30:"Load 30 more",more:"Load more",lastPerformed:"Last performed {{date}}",activities_one:"{{count}} activity",activities_few:"{{count}} activities",activities_other:"{{count}} activities",weekLabel:"Week {{number}} \xB7 {{range}}",from:"From",group:{none:"No grouping",week:"Week",month:"Month",workout:"Garmin workout",sport:"Activity type",cycle:"Training cycle",phase:"Training phase"},range:{"30d":"Last 30 days","3m":"Last 3 months","6m":"Last 6 months","12m":"Last 12 months",all:"All time",custom:"Custom date range"},fallback:{week:"Date unavailable",month:"Date unavailable",workout:"Unknown workout",sport:"Unidentified sport",cycle:"Unassigned cycle",phase:"Unknown phase"},searchPlaceholder:"Activity name or sport",sortGroups:"Sort groups",tableLabel:"Completed activities",activeFilters:"Filters ({{count}} active)",firstRecorded:"First recorded {{date}}",shortHR:"Avg. HR",lastRecorded:"Last recorded {{date}}",workoutNumber:"Workout {{number}}",order:{date:{asc:"Oldest first",desc:"Newest first"},name:{asc:"Name A\u2013Z",desc:"Name Z\u2013A"},sport:{asc:"Sport A\u2013Z",desc:"Sport Z\u2013A"},duration:{asc:"Shortest first",desc:"Longest first"},calories:{asc:"Lowest calories first",desc:"Highest calories first"},hr:{asc:"Lowest average HR first",desc:"Highest average HR first"},recent:{asc:"Least recently performed",desc:"Last performed"},count:{asc:"Fewest activities first",desc:"Most activities first"}}},runCompleted:"COMPLETED RUN",entireWorkout:"Entire workout",chartAverageHR:"Average chart HR",chartMaximumHR:"Peak chart HR",chartAverageRespiration:"Average chart respiration",noSessionTiming:"Recorded session timing is unavailable.",sessionChartDescription:"Elapsed time from the recorded session start. Set and rest shading follows recorded timing. Unshaded time is unclassified.",sessionPhysiologyMethod:"The window uses recorded elapsed time. Averages use trapezoidal weighting between valid samples up to 20 s apart and require at least 50% elapsed-time coverage. Missing readings and timer pauses break the line.",runInterval:"Interval {{number}}",runLap:"Lap {{number}}",runLapCount_one:"{{count}} lap",runLapCount_few:"{{count}} laps",runLapCount_other:"{{count}} laps",runExecution:"Completed intervals and laps",runRecordedLaps:"Recorded laps",runUnassigned:"Laps without a confirmed interval",runNoExecution:"No recorded intervals or laps are available.",runResponse:"Running response",runSummaries:"Recorded summary metrics",runLapEstimate:"Interval totals come from the linked laps. Average HR is weighted by lap timer duration.",runDistance:"Distance",runAveragePace:"Average pace",runPace:"Pace",runPaceUnit:"min/km",runCadence:"Cadence",runCadenceUnit:"steps/min",runMaximumCadence:"Maximum cadence",runPower:"Running power",runStepLength:"Step length",runOscillation:"Vertical oscillation",runRatio:"Vertical ratio",runContact:"Ground contact time",runAltitude:"Altitude",runMoreMetrics:"More metrics",runAverageSpeed:"Average speed",runMaximumSpeed:"Maximum speed",runAveragePower:"Average power",runMaximumPower:"Maximum power",runAscent:"Total ascent",runDescent:"Total descent",runTrainingEffect:"Aerobic training effect",runAnaerobicEffect:"Anaerobic training effect",runLoad:"Recorded training load",runTemperature:"Average temperature",runLapTrigger:"Lap trigger",runNoTiming:"No reliable time window is available.",runNoSamples:"No recorded samples for this metric in the selected time window.",runSample:"Inspect recorded sample",runChartHelp:"Elapsed time from the selection start. Hover, tap, or use the sample slider to inspect readings. Pauses and gaps over 5 s break the line.",runKinds:{warmup:"Warm-up",cooldown:"Cool-down",rest:"Rest",recovery:"Recovery"},runSubSports:{generic:"General",treadmill:"Treadmill",trail:"Trail",track:"Track",street:"Road",indoorRunning:"Indoor running",virtualActivity:"Virtual activity"},runTriggers:{manual:"Manual",time:"Time",distance:"Distance",sessionEnd:"End of activity",positionStart:"Start position",positionLap:"Lap position",positionWaypoint:"Waypoint",positionMarked:"Marked position",fitnessEquipment:"Fitness equipment"},exerciseAttributes:{executionVariantId:{name:"Execution variant",description:"Body position or variation in how the exercise is performed."},equipment:{name:"Equipment",description:"Type of equipment used to perform the exercise."},subtype:{name:"Equipment subtype",description:"More specific classification of the selected equipment."},variant:{name:"Laterality",description:"How one or both limbs participate in the exercise."},gripOrientationId:{name:"Grip orientation",description:"Orientation of the hands when gripping the equipment."},gripWidthId:{name:"Grip width",description:"Distance or spacing between the hands."},setup:{name:"Setup",description:"Individual equipment settings or exercise setup notes."}},exerciseEditor:{weightUnit:"Default unit for weight entry",noMatches:"No matches",searchFamily:"Search exercise families",title:"Standardize exercise",garminName:"Original Garmin exercise",status:"Interpretation",statuses:{unresolved:"Unresolved",inherited:"Inherited from an earlier workout",confirmed:"Confirmed"},family:"Exercise family",variant:"Default set laterality",equipment:"Equipment",equipmentTypes:{unknown:"Other / Unknown",machine:"Machine",barbell:"Barbell",dumbbell:"Dumbbell",cable:"Cable",kettlebell:"Kettlebell",bodyweight:"Bodyweight",band:"Resistance band",additionalWeight:"Additional weight"},subtype:"Machine subtype",subtypes:{selectorized:"Selectorized",plateLoaded:"Plate-loaded",smith:"Smith machine",unknown:"Other / Unknown"},unspecified:"Unspecified",setup:"Equipment setup (optional)",save:"Save interpretation",cancel:"Cancel",exerciseChanged:"This exercise was updated elsewhere. Reopen the workout and try again.",network:"Connection failed. Try again.",error:"Could not load or save the exercise. Try again.",dumbbellCount:"Usual dumbbell count",confirmCount:"Confirm the number of dumbbells used.",chooseFamily:"Select an exercise family",executionVariantId:"Execution variant",gripOrientationId:"Grip orientation",gripWidthId:"Grip width",openCatalog:"Open Exercise Catalog in a new tab",refreshDictionaries:"Refresh dictionaries",archived:"Archived",unavailable:"Unavailable",resolveUnavailable:"Replace unavailable selections or clear optional fields before saving.",dictionaryArchived:"A selected value has been archived. Refresh the dictionaries and choose an active value."},setDetail:{wholeOccurrenceScope:"Entire recorded occurrence",singleSetScope:"Selected set",inheritAssignment:"Inherit assignment",inheritAssignmentHelp:"Apply this assignment to reliably matching later workouts.",moveLocal:"Move this set only",moveInheritSet:"Move and inherit this set",moveWholeOccurrence:"Move and inherit the entire recorded occurrence",withdrawAssignment:"Recurring assignment saved \xB7 stop inheriting",weightUnit:"Weight units",pairedWorkingSet:"Selected working set \xB7 two recorded performances",rejectPair:"Cancel automatic pairing",recorded:"Recorded sets",expand:"Show sets",collapse:"Hide sets",edit:"Edit set interpretations",cancel:"Cancel",save:"Save set interpretations",source:"FIT source",variant:"Execution interpretation",weight:"Weight (kg)",repetitions:"Repetitions",corrected:"Corrected",dumbbell:"Weight is for one dumbbell, whether the exercise uses one or two.",variants:{unspecified:"Unspecified",bilateral:"Bilateral",oneLimb:"Unilateral \xB7 one limb in this set",alternating:"Unilateral \xB7 alternating limbs",bothLimbs:"Unilateral \xB7 both limbs sequentially"},useDefault:"Use exercise default",dumbbellDefault:"Dumbbells for this exercise",dumbbellOverride:"Dumbbells for this set",unknownCount:"Unspecified",oneDumbbell:"One dumbbell",twoDumbbells:"Two dumbbells",dumbbells_one:"{{count}} dumbbell",dumbbells_other:"{{count}} dumbbells",dumbbells_few:"{{count}} dumbbells",restore:"Reset set to original",invalid:"Enter a weight from 0 to 2,000 kg and whole repetitions from 0 to 10,000. Timed sets use their recorded duration.",conflict:"This exercise changed after the editor opened. Close the editor and reload the activity before saving.",error:"Could not save the set interpretations. Try again.",status:{inherited:"Inherited",confirmed:"Confirmed"},bulk:"Apply to all sets",applyAll:"Apply to all sets",unchanged:"Leave unchanged",unchangedWeight:"Weight \u2014 unchanged",duration:"Recorded duration",uncertainMeasurement:"Measurement type is unspecified in the recording.",move:"Move set",remove:"Remove set",restoreSet:"Restore set",showRemoved:"Show removed sets",excluded:"Removed sets are excluded from statistics.",moveFrom:"Current exercise",inWorkout:"Exercises in this workout",otherExercises:"Other exercises",keepExercise:"Keep current exercise",chooseExercise:"Choose a target exercise before saving.",resetPending:"Original exercise, recorded values and active state will be restored on Save.",removedSet:"Removed set",cancelMove:"Cancel move",occurrence:"Occurrence {{number}}",emptyExercise:"No active sets"},runWorking:"Working intervals",runWhole:"Whole workout",runWorkingCount:"Performed active intervals: {{count}}",runWorkingContext:"Warm-up, recovery, rest and cool-down excluded.",runWorkingUnavailable:"Working intervals unavailable",runWorkingElapsed:"Sum of interval elapsed times",runGradePace:"Grade-adjusted pace",runNormalizedPower:"Normalized Power",runNativeAverageSpeed:"Recorded average speed",runMaxTemperature:"Maximum temperature",runMinTemperature:"Minimum temperature",runMaxAltitude:"Maximum elevation",runMinAltitude:"Minimum elevation",runDerivedCoverage:"Derived \xB7 {{percent}}% coverage",runMovement:"Movement",runMovementConflict:"Recorded movement totals are inconsistent.",runMovementUnavailable:"Movement distribution unavailable.",runScopeSummary:"Performance summary scope",runMovementKinds:{running:"Running",walking:"Walking",standing:"Standing",unknown:"Unclassified",paused:"Paused"},runMovementTimer:"Timer total: {{duration}}",runRespirationLowCoverage:"Working respiration unavailable ({{percent}}% coverage).",runRespirationUnavailable:"Working respiration unavailable.",runRecordedMetric:"Recorded",runScope:"Workout scope",runMetricGroups:{movement:"Movement",performance:"Performance",physiology:"Physiology",dynamics:"Running dynamics",terrain:"Terrain and environment",training:"Training context",recorded:"Recorded information"},runCurrentOnly:"Current only",runReferenceOnly:"Reference only",runLapWeighted:"Lap-timer weighted",runScopeAggregates:"Aggregate scopes",runScopeMembership:{included:"Included",excluded:"Excluded",current:"Included for Current",reference:"Included for Reference"},runWorkoutMetrics:"Workout metrics",runWorkoutMetricsComparison:"Workout metrics comparison",runWorkoutIntervals:"Workout intervals",runEntireInterval:"Entire interval",runLapParent:"Parent of selected lap",runRecordedLapIdentity:"Recorded lap",effectiveVolume:"Effective training volume",detailExternalVolumeCoverage:"Confirmed total external load is available for {{known}} of {{total}} sets with effective repetitions.",detailExercisePhysiologyMethod:"The exercise response includes active work and recorded recovery, clipped before the next exercise. Timer pauses interrupt the trace. The time-weighted mean uses sample pairs no more than 20 seconds apart and requires at least 50% coverage."};var gd={title:"Administration",files:"Imported Files",search:"Search",sort:"Sort",byName:"Name",selectVisible:"Select this page",selectRow:"Select {{name}}",reprocessAll:"Reprocess entire archive",reprocessSelected:"Reprocess selected ({{count}})",batchProgress:"Reprocessing {{done}} of {{total}} \xB7 {{failed}} failed",upgradeProgress:"Parser upgrade {{done}} of {{total}} \xB7 {{failed}} failed",imported:"Imported",size:"File size",bytes:"{{size}} bytes",activity:"Activity",processing:"Processing status",parser:"Parser version",error:"Failed",date:"Workout date",unavailable:"\u2014",archived:"Archived",processed:"Processed",partial:"Partially processed",outdated:"Parser update pending",count_one:"{{count}} result",count_other:"{{count}} results",empty:"No matching records.",loading:"Loading records\u2026",loadError:"Could not load records. Refresh the page to retry.",deleteError:"Could not complete the deletion. Review the file before retrying.",errors:{reprocessNeedsReview:"The new decoding needs review. The existing workout was preserved.",decode:"FIT decoding failed.",sourceMissing:"The archived FIT data is unavailable.",identityConflict:"The FIT execution matches a different linked activity.",invalidRequest:"The parsed result could not be saved.",queueError:"Could not check for parser updates.",other:"Processing failed. Try again.",zipUnsupported:"The ZIP could not be extracted. Use an unencrypted ZIP containing one FIT."},errorLabel:"Processing error",workoutNewest:"Workout date \xB7 newest first",workoutOldest:"Workout date \xB7 oldest first",importNewest:"Import date \xB7 newest first",importOldest:"Import date \xB7 oldest first",reprocessHelp:"Update existing activities from archived files and create missing activities.",batchDone:"Reprocessed {{done}} of {{total}} \xB7 {{failed}} failed",unlinked:"No completed activity",unlinkedError:"No activity \xB7 processing failed",technical:"Technical details",checksum:"SHA-256",missing:"Stored file unavailable",deleteFile:"Delete file",deleteNamed:"Delete file {{name}}",confirmFile:"Permanently delete \u201C{{name}}\u201D from the archive?",deleteActivity:"The completed activity \u201C{{activity}}\u201D will also be deleted.",keepActivity:"The completed activity \u201C{{activity}}\u201D will remain linked to \u201C{{source}}\u201D.",noActivity:"This file has no completed activity.",irreversible:"To recover the file, upload it again or restore it from a backup.",deleted:"Original file deleted.",cleanupPending:"Archive entry deleted. The server will retry disk cleanup when it restarts.",sourceChanged:"The source relationships changed. Close this dialog and review the deletion again.",garmin:{title:"Garmin Connect",status:"Connection status",keyStatus:"API key",lastSuccess:"Last successful test",keyHelp:"Sign in to Garmin Connect and create a Personal API key under",keySettings:"Personal API Key settings",keyLabel:"Personal API key",verify:"Verify and Save",test:"Test Connection",replace:"Replace API Key",remove:"Remove API Key",confirmRemove:"Remove the Garmin Personal API key from this instance?",connected:"Connected",unverified:"Ready to test",disconnected:"Connection test failed",configured:"Configured",notConfigured:"Not configured",working:"Connecting\u2026",errors:{missingKey:"Enter a Garmin Personal API key.",invalidKey:"Garmin rejected the key or its format is invalid. Check the key or create a new one.",authenticationFailed:"Garmin issued a token but refused access to the connection test resource.",credentialsExpired:"Garmin rejected the saved key. It may have expired or been revoked. Replace it with a new key.",garminNetwork:"The server could not reach Garmin Connect. Check the network and try again.",network:"The browser could not reach Hybrid Training. Check the network and try again.",unavailable:"Garmin Connect is temporarily unavailable or limiting requests. Try again later.",unexpectedResponse:"Garmin Connect returned an unexpected response. Try again later.",garminStorage:"The server could not access Garmin credential storage. Check the data volume and its permissions.",auth:"Sign in again to manage the Garmin connection.",server:"Could not complete the Garmin connection request. Try again.",discoveryBusy:"A Garmin operation is already in progress. Try again shortly."},discovery:{heading:"Garmin activities",startDate:"Synchronization start date",dateHelp:"Save the first activity date to include. Garmin activity dates are used as recorded.",sports:"Activity types",save:"Save settings",saved:"Synchronization settings saved.",find:"Find Activities",statusFilter:"Preview status",table:"Garmin activity preview",counts:"Activity counts",discovered:"discovered",working:"Loading Garmin preview\u2026",empty:"No activities match this preview filter.",needsConnection:"Configure the Garmin connection to find activities.",needsDate:"Save a start date to find activities.",findHelp:"Select Find Activities to preview the saved date range.",previous:"Previous page",next:"Next page",page:"Page {{page}} of {{pages}}",unknown:"Unknown",unnamed:"Unnamed activity",outside:"Saved exclusion outside the current discovery results.",exclude:"Exclude",restore:"Restore",evidence_one:"{{count}} local workout has similar timing, type and duration.",evidence_other:"{{count}} local workouts have similar timing, type and duration.",labels:{all:"All statuses",new:"New candidate",verified:"Already imported \xB7 verified",possible:"Possible existing activity",excluded:"Excluded",unresolved:"Unresolved"},reasons:{sport:"Excluded by activity type",user:"Excluded manually",deleted:"Local workout was intentionally deleted"},columns:{date:"Date",activity:"Activity",sport:"Activity type",duration:"Duration",status:"Status",action:"Action"},sportNames:{running:"Running",strength_training:"Strength Training"},errors:{invalidRequest:"Check the date and activity-type settings.",discoveryBusy:"A Garmin operation is already in progress. Try again shortly.",discoveryLimit:"The discovery limit was reached. Save a later start date and try again.",discoveryNeedsDate:"Save a start date before finding activities.",discoveryMissingActivity:"This activity is no longer in the preview. Find activities again.",downloadMissing:"Garmin could not find an original file for this activity.",downloadRateLimited:"Garmin is limiting downloads. Wait a moment and retry.",invalidFitDownload:"Garmin returned a damaged or unsupported FIT file or ZIP archive.",downloadTooLarge:"The Garmin download exceeds the 16 MiB limit.",syncNeedsConfiguration:"Configure the Garmin connection and save a start date first.",syncNeedsDiscovery:"Find activities again before synchronizing this selection.",syncNeedsReview:"This activity needs identity review.",identityConflict:"This Garmin activity or workout is already linked to a different record."},download:"Download FIT",downloading:"Downloading from Garmin\u2026",autoSync:"Automatic synchronization",interval:"Interval (hours)",saveSchedule:"Save schedule",pause:"Pause automatic synchronization",syncNow:"Synchronize now",syncSelected:"Synchronize selected ({{count}})",review:"Review association",noCandidates:"No local workout has enough matching evidence to confirm here.",chooseWorkout:"Existing workout",confirmAssociation:"Confirm association",automaticOn:"Automatic synchronization every {{hours}} hours",automaticOff:"Automatic synchronization is paused",syncWorking:"Synchronization in progress",lastSync:"Last completed {{date}}",syncSummary:"{{checked}} checked, {{imported}} imported, {{matched}} associated, {{verified}} already verified, {{excluded}} excluded, {{review}} to review, {{failed}} failed, {{deferred}} deferred",syncError:"Synchronization could not finish. Try again.",syncFailed:"Synchronization failed",retrySync:"Retry",verifyFit:"Verify using FIT",importFit:"Import activity",selectActivity:"Select {{name}} for synchronization",confirmSelected_one:"Synchronize {{count}} selected Garmin activity now?",confirmSelected_other:"Synchronize {{count}} selected Garmin activities now?",confirmNow:"Find activities and synchronize up to 20 eligible Garmin activities now?",synchronization:"Synchronization",settings:"Synchronization settings",syncState:"Status",syncIdle:"Idle",lastCompleted:"Last completed",noSync:"No synchronization yet",scheduleLabel:"Automatic synchronization",scheduleEvery:"Every {{hours}} h",scheduleDisabled:"Disabled"},connection:"Connection",configure:"Configure API key"},exerciseCatalog:{title:"Exercise Catalog",dictionary:"Dictionary",familyId:"Exercise Families",equipment:"Equipment",subtype:"Machine Subtypes",executionVariantId:"Execution Variants",gripOrientationId:"Grip Orientation",gripWidthId:"Grip Width",variant:"Laterality",search:"Search dictionary",loading:"Loading dictionary\u2026",empty:"No matching entries.",readOnly:"Read-only reference",identifier:"Identifier",en:"English label",cs:"Czech label",archived:"Archived",edit:"Edit",archive:"Archive",restore:"Restore",save:"Save entry",create:"Add entry",editNamed:"Edit {{name}}",archiveNamed:"Archive {{name}}",restoreNamed:"Restore {{name}}",errors:{dictionaryDuplicate:"That identifier or localized label already exists in this dictionary.",dictionaryChanged:"This entry changed elsewhere. Reload the catalog and try again.",invalidDictionaryId:"Use up to 64 characters. Start with a lowercase ASCII letter and use only ASCII letters, digits, hyphens or underscores.",other:"Could not load or save the dictionary. Try again."},editable:"Editable dictionaries",reference:"Reference dictionaries",status:"Status",active:"Active",all:"All entries",name:"Name",actions:"Actions"},selection:"Select",filename:"Original file",source:"Acquisition source",actions:"Actions",actionsFor:"Actions for {{name}}",allSources:"All sources",allStatuses:"All statuses",through:"Through",chooseRangeDate:"Choose date: {{range}}, {{boundary}}",dateRanges:"Date ranges",resetFilters:"Reset filters",total:"Archived files",attention:"Require attention",previous:"Previous",next:"Next",page:"Page {{page}} of {{pages}}",pageSelection:"Selection applies to this page and clears when filters or pages change.",from:"From",sources:{manual:"Manual Import",garmin:"Garmin Sync",both:"Both Sources",unknown:"Unknown Source"},types:{allTypes:"All activity types",strength:"Strength training",running:"Running",other:"Other or unknown"}};var vd={compareTab:"Compare",trainingPeriod:"Training Period",recurringWorkout:"Workout",selectionLabel:"Comparison filters",chooseOption:"Select an option",searchChoices:"Search options",noChoices:"No options available",noTrainingPeriods:"No Training Periods are available.",pickTrainingPeriod:"Select a Training Period to compare workouts.",noComparableWorkouts:"No recurring Strength or Running workouts are available in this Training Period.",moduleTitle:"Analytics",equivalentUnilateral:"Each row represents one set per limb. The individual recordings are shown below.",internalRest:"Rest between limb sets",perLimb:"{{value}} per limb",groupPhysiology:"Group physiology",title:"Compare workout",back:"Back to Overview",summary:"Workout comparison",cycle:"Training cycle",chooseReference:"Reference workout",reference:"Reference",current:"Current",metric:"Metric",difference:"Change",set:"Set",volume:"Effective training volume",volumeSets:"Sets counted in volume",totalReps:"Total repetitions",expandAll:"Expand all",collapseAll:"Collapse all",physiology:"Physiological details",followingRest:"Following rest",exerciseWindow:"Exercise readings include recorded rest. Set readings cover active time only.",elapsedAxis:"Elapsed time from exercise start",chartLegend:"Elapsed time from each exercise start. The solid bands mark active sets and the gray bands mark recorded rest.",missingSeries:"No measurements for {{side}}.",noCycle:"This workout has no Training Period.",noIdentity:"This workout has no resolved recurring workout identity.",noReference:"No earlier execution of this workout is available in this cycle.",noSet:"No corresponding set",addedExercise:"Exercise added",removedExercise:"Exercise removed",unmatched:"Exercise identity unavailable \xB7 {{side}}",incomplete:"Some set values are unavailable",unchanged:"Weight and repetitions unchanged",repsUnchanged:"Repetitions unchanged",durationUnchanged:"Set durations unchanged",volumePercent:"Volume {{value}}",configurationChanged:"Set execution or dumbbell count changed",activityUnavailable:"This workout is unavailable.",unsupported:"This workout type cannot be compared.",exerciseConfigurationChanged:"Exercise configuration changed",ambiguousOccurrence:"Exercise occurrence could not be matched \xB7 {{side}}",performedSets:"Sets",noPerformedSets:"No performed sets.",notApplicable:"Not applicable",partialVolume:"{{value}} (partial)",coverageValue:"{{known}} of {{total}}",nonStandardized:"Non-standardized exercise",recordedValues:"Recorded values",unknownWeightBasis:"Weight basis unknown",effectiveValues:"Effective values",correctedValues:"Corrected values",currentWorkout:"Current workout",chipSets_one:"{{value}} set",chipSets_few:"{{value}} sets",chipSets_other:"{{value}} sets",chipReps_one:"{{value}} rep",chipReps_few:"{{value}} reps",chipReps_other:"{{value}} reps",recordedWeightContext:"Recorded weight",totalLoadContext:"Total load",allSetsContext:"All sets",runningChart:"Running response",runningScope:"Chart scope",runningNoIntervals:"No recorded workout intervals.",runningCurrentOnly:"Current interval \xB7 No reliable reference match",runningReferenceOnly:"Reference interval \xB7 No reliable current match",period:{entirePeriod:"Entire Training Period",sourceWorkout:"Open workout",title:"Period Analytics",backOverview:"Back to phase overview",backPeriods:"Back to Periods",days_one:"{{count}} day",days_other:"{{count}} days",executions_one:"{{count}} recorded workout",executions_other:"{{count}} recorded workouts",strength:"Strength",running:"Running",missing:"No recorded data",unresolved:"Unresolved identity",trends:"View trends",open:"View trends for {{name}}",first:"First recorded",latest:"Latest recorded",difference:"Difference",scope:"Scope",metric:"Metric",volumeUnit:"kg \xD7 reps",reps:"Total repetitions",count:"Performed sets",duration:"Workout duration",hr:"Average heart rate",exercise:"Exercise",unknownExercise:"Unidentified exercise",exerciseAbsent:"Exercise absent from this workout.",bodyweight:"Bodyweight",missingLoad:"Load not recorded",missingReps:"Repetitions not recorded",set:"Set {{number}}",repCount_one:"{{count}} repetition",repCount_other:"{{count}} repetitions",setsTitle:"Recorded sets",volumeHelp:"Squares below the axis show incomplete subtotals.",subtotal:"Partial volume: {{value}} ({{known}} of {{total}} eligible sets)",occurrence:"Occurrence {{number}}",ambiguous:"Uncertain match",totalLoad:"{{value}} total external load",perDumbbellLoad:"{{value}} per dumbbell \xB7 {{count}}",unresolvedLoad:"{{value}} \xB7 unresolved load basis",corrected:"Corrected value",originalLoad:"Original FIT load {{value}}",originalReps:"Original FIT reps {{value}}",loadAxis:"Load (kg)",totalLoadLegend:"Validated total external load",unresolvedLoadLegend:"FIT or corrected load, basis unresolved",repsAxis:"Repetitions",durationAxis:"Set duration",missingDuration:"Set duration not recorded",adaptiveLoadHelp:"Labels show repetitions or performed duration. Select a set for exact values and load basis.",adaptiveSetHelp:"Select a set for exact recorded values.",correctedUnresolvedLoad:"{{value}} \xB7 corrected load, basis unresolved",unresolvedBasis:"Unresolved load basis",correctedBasis:"Corrected load, basis unresolved",recordedVolumeHelp:"Training volume calculated from original recorded FIT weights and repetitions, without subsequent equipment interpretation or corrections.",effectiveVolumeHelp:"Training volume based on validated total external load and effective repetitions, including available standardization and corrections.",performance:"Performance metric",physiology:"Physiological metric",phaseUnavailable:"This phase is unavailable.",workoutUnavailable:"This workout is unavailable in the phase.",empty:"No recorded strength or running workouts in this phase.",entire:"Entire phase",weeks6:"6 weeks",weeks4:"4 weeks",window:"Move visible date window",inspect:"Inspect recorded values"}};var bd={eyebrow:"YOUR TRAINING, IN CONTEXT",title:"Your training, over time.",intro:"A clear view of your training over time. Build a history that reflects your life.",new:"New period",current:"Current period",selected:"Period on selected date",asOf:"View date",timeline:"Your timeline",timelineHint:"Every day has its place. Unrecorded time stays visible.",coverage:"Managed from {{date}}",emptyTitle:"Start with a period you know.",emptyIntro:"Choose when your timeline begins. Any time after a bounded period will be marked as unrecorded. Your existing activities stay safely stored.",initialize:"Create your first period",plannedPeriods:"Planned periods",pastPeriods:"Past periods",noCurrent:"No period on this date",outside:"This date is before the managed timeline.",ongoing:"Open-ended",present:"Current",past:"Past",future:"Planned",days_one:"{{count}} day",days_few:"{{count}} days",days_many:"{{count}} days",days_other:"{{count}} days",elapsed:"{{duration}} so far",name:"Name",type:"Category",startDate:"Start date",endDate:"End date (empty only when open-ended)",notes:"Notes (optional)",normal:"Normal training",deload:"Deload",injury:"Injury",break:"Break",unknown:"Unknown",edit:"Edit",boundary:"Adjust boundary",split:"Split period",delete:"Delete period",edge:"Boundary to move",start:"Start",end:"End",date:"New boundary date",splitDate:"First day of the new period",resolution:"What should cover these dates?",previous:"Extend previous period",following:"Extend following period",replaceUnknown:"Replace with Unknown",previewTitle:"Review timeline changes",before:"Before",after:"After",affected:"Affected periods",createHelp:"Known periods are protected. Starting after an open-ended period closes it the day before; uncovered dates become Unrecorded.",boundaryHelp:"Only this period and its direct neighbor change. Moving the first start date explicitly changes timeline coverage.",deleteHelp:"Activities are preserved. Deleting the only period leaves an Unrecorded timeline.",splitHelp:"The new period starts on the selected date and keeps the original end date.",editHelp:"Dates and neighboring periods stay as they are.",legend:"Period types",continuous:"One continuous story",continuousHelp:"Training, rest, and the unknown all belong here.",inspected:"Selected",training:"Training",rest:"Rest",period:"Period",phase:"Phase",phaseType:"Phase Type",phaseTypes:"Phase Types",noPhase:"No phase defined",pauseTraining:"Pause Training",resumeTraining:"Resume Training",startTraining:"Start Training",earlier:"Earlier months",later:"Later months",today:"Today",visibleRange:"Visible date range",months_one:"{{count}} month",months_few:"{{count}} months",months_many:"{{count}} months",months_other:"{{count}} months",details:"Selected record details",parent:"Parent period",history:"History",newPhase:"New phase",editPhase:"Edit phase",deletePhase:"Delete phase",deletePhaseHelp:"Review before deleting this phase. The parent period and activities are preserved.",transitionHelp:"The new regime starts on this date; the previous one ends the day before. Scheduled later periods remain in place.",effectiveDate:"Effective date",firstDayHelp:"This period began today. Explicitly edit its category or choose a later date.",editCategory:"Edit current category",newType:"New phase type",editType:"Edit type",typeFirst:"Create a phase type first. Examples: Training Cycle, Deload, Recovery.",chooseType:"Choose a phase type",archived:"Archived",showArchived:"Show archived types",reactivate:"Reactivate",manageType:"Archive or convert",color:"Color",icon:"Icon",typesHelp:"Reusable labels for your own organization. Colors and icons apply to every phase using the type.",phaseCount_one:"{{count}} phase",phaseCount_few:"{{count}} phases",phaseCount_many:"{{count}} phases",phaseCount_other:"{{count}} phases",deleteType:"Delete unused type",deleteTypeHelp:"Permanently remove this unused type?",archiveType:"Archive Phase Type",archiveHelp:"Keep all historical phases and hide this type when creating new phases. You can reactivate it later.",convertPhases:"Convert Phases",convertHelp:"Choose the replacement type. Every associated phase will be reassigned and this type removed. Dates, names, notes and parent periods stay the same.",destination:"Destination type",color_sage:"Sage",color_blue:"Blue",color_amber:"Amber",color_rose:"Rose",color_violet:"Violet",color_teal:"Teal",icon_cycle:"Cycle","icon_trending-down":"Reduced load",icon_activity:"Activity",icon_recovery:"Recovery",icon_heart:"Health",icon_calendar:"Calendar",icon_target:"Target",icon_pause:"Pause",icon_running:"Running",icon_cycling:"Cycling",approveShortening:"I approve shortening this phase to the day before the pause.",create:"Create",manage:"Manage",workspaceSettings:"Timeline management",addPhase:"Add Phase",moreActions:"More actions for this record",classify:"Classify period",historyHint:"Find an older period or phase",periodName:"Period name (optional)",phaseName:"Phase name (optional)",editPeriod:"Edit period",periodEditHelp:"Edit the period in one place. Changing dates also moves the shared boundaries with neighboring periods. Review all changes before saving. The final period can remain open-ended.",createPhaseAt:"Create a Phase in {{period}}",selectParentHelp:"Select a period on the timeline first, then choose Add Phase.",allowedRange:"Within this period",noPhaseRoom:"This period is already covered by phases. Edit an existing phase to make room first.",context:"In context",backToEdit:"Back to editing",visibleOverview:"Visible Period Overview",record:"Record",categoryType:"Category / Type",dates:"Dates",actions:"Actions",emptyWindow:"No records in this window. Use the timeline arrows or Today to navigate.",inspectNotes:"Notes",notesFor:"Notes for {{name}}",editRecord:"Edit {{name}}",moreActionsFor:"More actions for {{name}}",noTypeDefinition:"No type definition in this state.",examplePhase:"Representative phase",sharedTypeEffect_one:"Shared definition for {{count}} phase.",sharedTypeEffect_few:"Shared definition for {{count}} phases.",sharedTypeEffect_many:"Shared definition for {{count}} phases.",sharedTypeEffect_other:"Shared definition for {{count}} phases.",inspectAffected_one:"Inspect {{count}} affected phase",inspectAffected_few:"Inspect {{count}} affected phases",inspectAffected_many:"Inspect {{count}} affected phases",inspectAffected_other:"Inspect {{count}} affected phases"};var yd={brand:"Hybrid Training",version:"Verze {{version}}",testBuild:"Testovac\xED sestaven\xED",developmentBuild:"V\xFDvojov\xE9 sestaven\xED",pullRequest:"PR #{{number}}",weightPresentation:"Jednotka hmotnosti",weightByLanguage:"Podle jazyka",language:"Jazyk",navigation:"Hlavn\xED navigace",periods:"Obdob\xED",cancel:"Zru\u0161it",save:"Ulo\u017Eit zm\u011Bny",confirm:"Potvrdit zm\u011Bny",preview:"N\xE1hled zm\u011Bn",loading:"Na\u010D\xEDt\xE1n\xED \u010Dasov\xE9 osy\u2026",retry:"Znovu na\u010D\xEDst \u010Dasovou osu",logout:"Odhl\xE1sit se",password:"Heslo aplikace",login:"P\u0159ihl\xE1sit se",setup:"Nastavit heslo",authIntro:"Tvoje tr\xE9ninkov\xE1 historie z\u016Fst\xE1v\xE1 na NAS.",passwordHint:"Pro nov\xE9 heslo pou\u017Eij alespo\u0148 10 znak\u016F.",continue:"Pokra\u010Dovat",saved:"\u010Casov\xE1 osa je ulo\u017Een\xE1.",calendar:"Vybrat datum",previousMonth:"P\u0159edchoz\xED m\u011Bs\xEDc",nextMonth:"N\xE1sleduj\xEDc\xED m\u011Bs\xEDc",close:"Zav\u0159\xEDt",dateHint:"RRRR-MM-DD",languageName:"\u010Ce\u0161tina",reloaded:"\u010Casov\xE1 osa je znovu na\u010Dten\xE1. P\u0159ed ulo\u017Een\xEDm zkontroluj zm\u011Bny.",appearance:"Vzhled",appearanceLight:"Sv\u011Btl\xFD",appearanceDark:"Tmav\xFD",appearanceSystem:"Podle syst\xE9mu"};var wd={title:"Tr\xE9ninky",eyebrow:"DOKON\u010CEN\xC9 TR\xC9NINKY",intro:"Proch\xE1zejte dokon\u010Den\xE9 tr\xE9ninkov\xE9 aktivity.",import:"Importovat",importing:"Importuji a ukl\xE1d\xE1m p\u016Fvodn\xED soubory\u2026",week:"T\xFDden {{number}} \xB7 {{year}}",previous:"P\u0159edchoz\xED t\xFDden",next:"N\xE1sleduj\xEDc\xED t\xFDden",current:"Tento t\xFDden",chooseWeek:"Vyberte libovoln\xFD den v t\xFDdnu",search:"Hledat v historii tr\xE9nink\u016F",sportLabel:"Sport",allSports:"V\u0161echny sporty",noImports:"\u017D\xE1dn\xE9 importovan\xE9 aktivity",noMatches:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED aktivity.",undated:"Aktivity bez zaznamenan\xE9ho data",unavailable:"Nezaznamen\xE1no",unnamed:"Aktivita bez n\xE1zvu",date:"Datum",start:"Za\u010D\xE1tek (Europe/Prague)",subSport:"Dopl\u0148kov\xFD sport",duration:"Aktivn\xED doba",elapsed:"Celkov\xE1 doba",identity:"Identita tr\xE9ninku",resolved:"Shodn\xFD odkaz na FIT soubor tr\xE9ninku",unresolved:"Nevy\u0159e\u0161eno",source:"P\u016Fvodn\xED zdrojov\xE9 soubory",processing:"Stav dat",partial:"Spole\u010Dn\xE1 metadata; podrobnosti sportu budou dopln\u011Bny",recorded:"Zaznamenan\xE1 aktivita",parser:"Verze parseru",checksum:"SHA-256",success:"Importov\xE1no",duplicate:"Duplicitn\xED aktivita \u2014 zdroj uchov\xE1n",partialImport:"Spole\u010Dn\xE1 metadata importov\xE1na; podrobnosti sportu budou dopln\u011Bny",importError:"Import se nezda\u0159il. Nahran\xFD zdroj z\u016Fst\xE1v\xE1 archivov\xE1n.",failedSources:"Zkontrolovat ne\xFAsp\u011B\u0161n\xE9 importy v Administraci",archivedError:"Zpracov\xE1n\xED se nezda\u0159ilo; p\u016Fvodn\xED soubor uchov\xE1n",loading:"Na\u010D\xEDt\xE1m historii tr\xE9nink\u016F\u2026",loadError:"Historii tr\xE9nink\u016F se nepoda\u0159ilo na\u010D\xEDst.",retry:"Znovu na\u010D\xEDst historii",sport:{generic:"Obecn\xE9",running:"B\u011Bh",strength:"S\xEDla",cycling:"Cyklistika",swimming:"Plav\xE1n\xED",training:"Tr\xE9nink",activity:"Jin\xE1 aktivita",unknown:"Neidentifikovan\xFD sport",hiit:"HIIT",mobility:"Mobilita",walking:"Ch\u016Fze",hiking:"Turistika",yoga:"J\xF3ga"},deleteActivity:"Smazat aktivitu",deleteConfirm:"Smazat \u201E{{name}}\u201C z historie tr\xE9nink\u016F?",deletePreserves:"P\u016Fvodn\xED soubory FIT/ZIP, z\xE1znamy o importu a sd\xEDlen\xE9 identity tr\xE9nink\u016F z\u016Fstanou zachov\xE1ny. Stejn\xFD soubor m\u016F\u017Eete znovu importovat.",deleted:"Aktivita smaz\xE1na. P\u016Fvodn\xED soubory zachov\xE1ny.",deleteMissing:"Tato aktivita ji\u017E neexistuje. Zav\u0159ete dialog a znovu na\u010Dt\u011Bte historii.",deleteError:"Aktivitu se nepoda\u0159ilo smazat. Zkuste to znovu.",importBusy:"Importuji\u2026",back:"Zp\u011Bt na Tr\xE9ninky",completed:"DOKON\u010CEN\xDD SILOV\xDD TR\xC9NINK",actions:"Akce aktivity",calories:"Kalorie",averageHR:"Pr\u016Fm\u011Brn\xFD tep",maximumHR:"Nejvy\u0161\u0161\xED zaznamenan\xFD tep",exercises:"Cviky",viewResponse:"Zobrazit odezvu",unidentified:"Neidentifikovan\xFD cvik",reps:"opak.",seconds:"s",missingWeight:"Hmotnost nezaznamen\xE1na",sets_one:"{{count}} s\xE9rie",sets_few:"{{count}} s\xE9rie",sets_other:"{{count}} s\xE9ri\xED",noSets:"Zaznamenan\xE9 s\xE9rie nejsou k dispozici.",response:"FYZIOLOGICK\xC1 ODEZVA",chartMode:"M\u011B\u0159en\xED",heartRate:"Tepov\xE1 frekvence",respiration:"Dechov\xE1 frekvence",blockDuration:"Blok v\u010Detn\u011B z\xE1v\u011Bre\u010Dn\xE9 pauzy",averageRespiration:"Pr\u016Fm\u011Brn\xE1 dechov\xE1 frekvence",breaths:"dech\u016F/min",insufficient:"Nedostatek dat",noTiming:"\u010Casy skute\u010Dn\xFDch s\xE9ri\xED nejsou dostupn\xE9. Nelze ur\u010Dit interval odezvy.",noPhysiology:"V intervalu cviku nejsou zaznamenan\xE1 m\u011B\u0159en\xED.",activeSets:"Zaznamenan\xE9 aktivn\xED s\xE9rie",coverage:"Pokryt\xED propojen\xFDmi vzorky: {{percent}} %.",method:"Jak se hodnoty po\u010D\xEDtaj\xED",physiologyMethod:"Interval zahrnuje bezprost\u0159edn\u011B n\xE1sleduj\xEDc\xED zaznamenanou pauzu, nejv\xFD\u0161e do za\u010D\xE1tku dal\u0161\xEDho cviku. \u010Casov\u011B v\xE1\u017Een\xFD lichob\u011B\u017En\xEDkov\xFD pr\u016Fm\u011Br mezi vzorky vzd\xE1len\xFDmi nejv\xFD\u0161e 20 s vy\u017Eaduje pokryt\xED alespo\u0148 50 % intervalu. Bez extrapolace; del\u0161\xED mezery z\u016Fst\xE1vaj\xED pr\xE1zdn\xE9. Rozporn\xE9 duplicity se vynechaj\xED. Maximum je nejvy\u0161\u0161\xED nam\u011B\u0159en\xFD vzorek. Pr\xE1zdn\xE9 \xFAseky nejsou klasifikov\xE1ny.",chartDescription:"Vodorovn\xE1 osa zobrazuje relativn\xED orienta\u010Dn\xED \u010Dasy. Navazuj\xEDc\xED nebo t\u011Bsn\u011B soused\xEDc\xED s\xE9rie a pauzy sd\xEDlej\xED jeden popisek p\u0159echodu; del\u0161\xED mezery maj\xED odd\u011Blen\xE9 zna\u010Dky. Intervaly rozli\u0161uje podbarven\xED a legenda. P\u0159esn\xE9 hranice FIT a pozice vzork\u016F z\u016Fst\xE1vaj\xED zachovan\xE9. Absolutn\xED \u010Dasy jsou v popisech a u vzork\u016F. Mezery nad 20 sekund nejsou propojeny.",derived:"V\xFDpo\u010Dty ze zaznamenan\xFDch s\xE9ri\xED",loadVolume:"Zaznamenan\xE1 FIT ton\xE1\u017E",activeDuration:"Doba aktivn\xEDch s\xE9ri\xED",recordedRest:"Zaznamenan\xE9 pauzy",counts:"{{blocks}} blok\u016F cvik\u016F \xB7 {{sets}} skute\u010Dn\xFDch s\xE9ri\xED \xB7 {{rests}} zaznamenan\xFDch pauz",volumeMethod:"Zaznamenan\xE1 hmotnost \xD7 skute\u010Dn\xE1 opakov\xE1n\xED, zp\u016Fsobil\xFDch {{eligible}} z {{total}} s\xE9ri\xED. Chyb\u011Bj\xEDc\xED hmotnosti se vynechaj\xED, zaznamenan\xE1 nula z\u016Fst\xE1v\xE1. Bez t\u011Blesn\xE9 hmotnosti a n\xE1soben\xED \u010Dinek. V\xFDdr\u017Ee se nezapo\u010D\xEDt\xE1vaj\xED.",durationMethod:"D\xE9lka dostupn\xE1 pro {{active}}/{{total}} aktivn\xEDch s\xE9ri\xED a {{rests}}/{{restTotal}} pauz. Sou\u010Dty zaznamenan\xFDch d\xE9lek se mohou p\u0159ekr\xFDvat a nemus\xED odpov\xEDdat \u010Dasu \u010Dasova\u010De ani uplynul\xE9mu \u010Dasu.",recordInfo:"Informace o z\xE1znamu",activityId:"ID aktivity",setLabel:"S\xE9rie {{number}}",finalRest:"Z\xE1v\u011Bre\u010Dn\xE1 zaznamenan\xE1 pauza",chartScroll:"P\u0159echody s\xE9ri\xED a pauz \xB7 graf lze posunout do stran",chartTimeline:"\u010Casov\xE1 osa cviku se v\u0161emi hranicemi s\xE9ri\xED a pauz",history:{groupBy:"Seskupit podle",sortActivities:"\u0158adit aktivity",filters:"Filtry",rangeLabel:"Obdob\xED",any:"V\u0161e",to:"Do",unavailableFilter:"Nedostupn\xE1 volba",removeFilter:"Odebrat filtr: {{value}}",clearAll:"Zru\u0161it v\u0161e",activeFiltersLabel:"Aktivn\xED filtry",reset:"Vymazat filtry a hled\xE1n\xED",invalidDates:"Datum konce mus\xED b\xFDt stejn\xE9 nebo pozd\u011Bj\u0161\xED ne\u017E datum za\u010D\xE1tku.",activityName:"Aktivita",duration:"D\xE9lka",load30:"Na\u010D\xEDst dal\u0161\xEDch 30",more:"Na\u010D\xEDst dal\u0161\xED",lastPerformed:"Naposledy {{date}}",activities_one:"{{count}} aktivita",activities_few:"{{count}} aktivity",activities_other:"{{count}} aktivit",weekLabel:"{{number}}. t\xFDden \xB7 {{range}}",from:"Od",group:{none:"Bez seskupen\xED",week:"T\xFDden",month:"M\u011Bs\xEDc",workout:"Tr\xE9nink Garmin",sport:"Typ aktivity",cycle:"Tr\xE9ninkov\xFD cyklus",phase:"Tr\xE9ninkov\xE1 f\xE1ze"},range:{"30d":"Posledn\xEDch 30 dn\xED","3m":"Posledn\xED 3 m\u011Bs\xEDce","6m":"Posledn\xEDch 6 m\u011Bs\xEDc\u016F","12m":"Posledn\xEDch 12 m\u011Bs\xEDc\u016F",all:"Cel\xE1 historie",custom:"Vlastn\xED obdob\xED"},fallback:{week:"Datum nen\xED k dispozici",month:"Datum nen\xED k dispozici",workout:"Nezn\xE1m\xFD tr\xE9nink",sport:"Neur\u010Den\xFD sport",cycle:"Bez cyklu",phase:"Nezn\xE1m\xE1 f\xE1ze"},searchPlaceholder:"N\xE1zev aktivity nebo sport",sortGroups:"\u0158adit skupiny",tableLabel:"Dokon\u010Den\xE9 aktivity",activeFilters:"Filtry ({{count}} aktivn\xED)",firstRecorded:"Poprv\xE9 {{date}}",shortHR:"Pr\u016Fm. tep",lastRecorded:"Naposledy zaznamen\xE1no {{date}}",workoutNumber:"Tr\xE9nink {{number}}",order:{date:{asc:"Od nejstar\u0161\xEDch",desc:"Od nejnov\u011Bj\u0161\xEDch"},name:{asc:"N\xE1zev A\u2013Z",desc:"N\xE1zev Z\u2013A"},sport:{asc:"Sport A\u2013Z",desc:"Sport Z\u2013A"},duration:{asc:"Od nejkrat\u0161\xEDch",desc:"Od nejdel\u0161\xEDch"},calories:{asc:"Od nejm\xE9n\u011B kalori\xED",desc:"Od nejv\xEDce kalori\xED"},hr:{asc:"Od nejni\u017E\u0161\xEDho pr\u016Fm\u011Brn\xE9ho tepu",desc:"Od nejvy\u0161\u0161\xEDho pr\u016Fm\u011Brn\xE9ho tepu"},recent:{asc:"Nejd\u0159\xEDve nejstar\u0161\xED absolvov\xE1n\xED",desc:"Naposledy absolvovan\xE9"},count:{asc:"Nejm\xE9n\u011B aktivit",desc:"Nejv\xEDce aktivit"}}},runCompleted:"DOKON\u010CEN\xDD B\u011AH",entireWorkout:"Cel\xFD tr\xE9nink",chartAverageHR:"Pr\u016Fm\u011Brn\xFD tep z grafu",chartMaximumHR:"Nejvy\u0161\u0161\xED tep z grafu",chartAverageRespiration:"Pr\u016Fm\u011Brn\xE1 dechov\xE1 frekvence z grafu",noSessionTiming:"Zaznamenan\xFD \u010Das tr\xE9ninku nen\xED k dispozici.",sessionChartDescription:"Uplynul\xFD \u010Das od zaznamenan\xE9ho za\u010D\xE1tku tr\xE9ninku. Podbarven\xED ozna\u010Duje zaznamenan\xE9 s\xE9rie a odpo\u010Dinky. \xDAseky bez podbarven\xED nejsou klasifikov\xE1ny.",sessionPhysiologyMethod:"\u010Casov\xFD \xFAsek vych\xE1z\xED ze zaznamenan\xE9 celkov\xE9 doby. Pr\u016Fm\u011Bry pou\u017E\xEDvaj\xED lichob\u011B\u017En\xEDkov\xE9 v\xE1\u017Een\xED mezi platn\xFDmi vzorky nejv\xFD\u0161e 20 s od sebe a vy\u017Eaduj\xED pokryt\xED alespo\u0148 50 % celkov\xE9 doby. Chyb\u011Bj\xEDc\xED hodnoty a pauzy \u010Dasova\u010De p\u0159eru\u0161uj\xED \u010D\xE1ru.",runInterval:"Interval {{number}}",runLap:"Kolo {{number}}",runLapCount_one:"{{count}} kolo",runLapCount_few:"{{count}} kola",runLapCount_other:"{{count}} kol",runExecution:"Absolvovan\xE9 intervaly a kola",runRecordedLaps:"Zaznamenan\xE1 kola",runUnassigned:"Kola bez potvrzen\xE9ho intervalu",runNoExecution:"Nejsou k dispozici \u017E\xE1dn\xE9 zaznamenan\xE9 intervaly ani kola.",runResponse:"Pr\u016Fb\u011Bh b\u011Bhu",runSummaries:"Souhrnn\xE9 zaznamenan\xE9 metriky",runLapEstimate:"Celkov\xE9 hodnoty intervalu vych\xE1zej\xED z p\u0159i\u0159azen\xFDch kol. Pr\u016Fm\u011Brn\xE1 TF je v\xE1\u017Een\xE1 podle aktivn\xEDho \u010Dasu kol.",runDistance:"Vzd\xE1lenost",runAveragePace:"Pr\u016Fm\u011Brn\xE9 tempo",runPace:"Tempo",runPaceUnit:"min/km",runCadence:"Kadence",runCadenceUnit:"krok\u016F/min",runMaximumCadence:"Maxim\xE1ln\xED kadence",runPower:"B\u011B\u017Eeck\xFD v\xFDkon",runStepLength:"D\xE9lka kroku",runOscillation:"Vertik\xE1ln\xED oscilace",runRatio:"Vertik\xE1ln\xED pom\u011Br",runContact:"Doba kontaktu se zem\xED",runAltitude:"Nadmo\u0159sk\xE1 v\xFD\u0161ka",runMoreMetrics:"Dal\u0161\xED metriky",runAverageSpeed:"Pr\u016Fm\u011Brn\xE1 rychlost",runMaximumSpeed:"Maxim\xE1ln\xED rychlost",runAveragePower:"Pr\u016Fm\u011Brn\xFD v\xFDkon",runMaximumPower:"Maxim\xE1ln\xED v\xFDkon",runAscent:"Celkov\xE9 stoup\xE1n\xED",runDescent:"Celkov\xE9 kles\xE1n\xED",runTrainingEffect:"Aerobn\xED tr\xE9ninkov\xFD efekt",runAnaerobicEffect:"Anaerobn\xED tr\xE9ninkov\xFD efekt",runLoad:"Zaznamenan\xE1 tr\xE9ninkov\xE1 z\xE1t\u011B\u017E",runTemperature:"Pr\u016Fm\u011Brn\xE1 teplota",runLapTrigger:"Spou\u0161t\u011B\u010D kola",runNoTiming:"Spolehliv\xE9 \u010Dasov\xE9 hranice nejsou k dispozici.",runNoSamples:"Ve vybran\xE9m \u010Dasov\xE9m \xFAseku tato metrika nem\xE1 zaznamenan\xE9 hodnoty.",runSample:"Prohl\xE9dnout z\xE1znam m\u011B\u0159en\xED",runChartHelp:"\u010Cas od za\u010D\xE1tku v\xFDb\u011Bru. Hodnoty zobraz\xEDte najet\xEDm, klepnut\xEDm nebo posuvn\xEDkem. Pauzy a mezery del\u0161\xED ne\u017E 5 s p\u0159eru\u0161uj\xED \u010D\xE1ru.",runKinds:{warmup:"Rozklus",cooldown:"V\xFDklus",rest:"Odpo\u010Dinek",recovery:"Regenerace"},runSubSports:{generic:"Obecn\xFD",treadmill:"B\u011B\u017Eeck\xFD p\xE1s",trail:"Ter\xE9n",track:"Dr\xE1ha",street:"Silnice",indoorRunning:"B\u011Bh uvnit\u0159",virtualActivity:"Virtu\xE1ln\xED aktivita"},runTriggers:{manual:"Ru\u010Dn\u011B",time:"\u010Cas",distance:"Vzd\xE1lenost",sessionEnd:"Konec aktivity",positionStart:"M\xEDsto startu",positionLap:"M\xEDsto kola",positionWaypoint:"Bod trasy",positionMarked:"Ozna\u010Den\xE9 m\xEDsto",fitnessEquipment:"Tr\xE9ninkov\xE9 za\u0159\xEDzen\xED"},exerciseAttributes:{executionVariantId:{name:"Varianta proveden\xED",description:"Poloha t\u011Bla nebo varianta proveden\xED cviku."},equipment:{name:"Vybaven\xED",description:"Typ vybaven\xED pou\u017Eit\xE9ho p\u0159i prov\xE1d\u011Bn\xED cviku."},subtype:{name:"Podtyp vybaven\xED",description:"P\u0159esn\u011Bj\u0161\xED ozna\u010Den\xED zvolen\xE9ho vybaven\xED."},variant:{name:"Lateralita",description:"Zp\u016Fsob zapojen\xED jedn\xE9 nebo obou kon\u010Detin p\u0159i cvi\u010Den\xED."},gripOrientationId:{name:"Orientace \xFAchopu",description:"Poloha rukou p\u0159i uchopen\xED vybaven\xED."},gripWidthId:{name:"\u0160\xED\u0159ka \xFAchopu",description:"Vzd\xE1lenost mezi rukama."},setup:{name:"Nastaven\xED",description:"Individu\xE1ln\xED nastaven\xED vybaven\xED nebo pozn\xE1mky k p\u0159\xEDprav\u011B cviku."}},exerciseEditor:{weightUnit:"V\xFDchoz\xED jednotka pro zad\xE1v\xE1n\xED z\xE1t\u011B\u017Ee",noMatches:"\u017D\xE1dn\xE9 v\xFDsledky",searchFamily:"Vyhledat rodinu cvik\u016F",title:"Standardizovat cvik",garminName:"P\u016Fvodn\xED cvik Garmin",status:"Interpretace",statuses:{unresolved:"Neur\u010Deno",inherited:"P\u0159evzato z d\u0159\xEDv\u011Bj\u0161\xEDho tr\xE9ninku",confirmed:"Potvrzeno"},family:"Rodina cvik\u016F",variant:"V\xFDchoz\xED zapojen\xED kon\u010Detin",equipment:"Vybaven\xED",equipmentTypes:{unknown:"Jin\xE9 / Nezn\xE1m\xE9",machine:"Stroj",barbell:"Velk\xE1 \u010Dinka",dumbbell:"Jednoru\u010Dn\xED \u010Dinka",cable:"Kladka",kettlebell:"Kettlebell",bodyweight:"Vlastn\xED v\xE1ha",band:"Odporov\xE1 guma",additionalWeight:"P\u0159\xEDdavn\xE9 z\xE1va\u017E\xED"},subtype:"Podtyp stroje",subtypes:{selectorized:"Z\xE1va\u017E\xED s voli\u010Dem",plateLoaded:"Nakl\xE1dac\xED kotou\u010De",smith:"Smith\u016Fv stroj",unknown:"Jin\xFD / Nezn\xE1m\xFD"},unspecified:"Neur\u010Deno",setup:"Nastaven\xED vybaven\xED (nepovinn\xE9)",save:"Ulo\u017Eit interpretaci",cancel:"Zru\u0161it",exerciseChanged:"Cvik byl mezit\xEDm upraven. Otev\u0159ete tr\xE9nink znovu a opakujte akci.",network:"P\u0159ipojen\xED se nezda\u0159ilo. Zkuste to znovu.",error:"Cvik se nepoda\u0159ilo na\u010D\xEDst nebo ulo\u017Eit. Zkuste to znovu.",dumbbellCount:"Obvykl\xFD po\u010Det jednoru\u010Dek",confirmCount:"Potvr\u010Fte po\u010Det pou\u017Eit\xFDch jednoru\u010Dek.",chooseFamily:"Vyberte rodinu cvik\u016F",executionVariantId:"Varianta proveden\xED",gripOrientationId:"Orientace \xFAchopu",gripWidthId:"\u0160\xED\u0159ka \xFAchopu",openCatalog:"Otev\u0159\xEDt Katalog cvik\u016F na nov\xE9 kart\u011B",refreshDictionaries:"Obnovit \u010D\xEDseln\xEDky",archived:"Archivov\xE1no",unavailable:"Nedostupn\xE9",resolveUnavailable:"P\u0159ed ulo\u017Een\xEDm nahra\u010Fte nedostupn\xE9 volby nebo nechte voliteln\xE1 pole bez v\xFDb\u011Bru.",dictionaryArchived:"Vybran\xE1 hodnota byla archivov\xE1na. Obnovte \u010D\xEDseln\xEDky a vyberte aktivn\xED hodnotu."},setDetail:{wholeOccurrenceScope:"Cel\xFD zaznamenan\xFD v\xFDskyt",singleSetScope:"Vybran\xE1 s\xE9rie",inheritAssignment:"D\u011Bdit p\u0159i\u0159azen\xED",inheritAssignmentHelp:"Pou\u017E\xEDt toto p\u0159i\u0159azen\xED tak\xE9 u spolehliv\u011B odpov\xEDdaj\xEDc\xEDch pozd\u011Bj\u0161\xEDch tr\xE9nink\u016F.",moveLocal:"P\u0159esunout pouze tuto s\xE9rii",moveInheritSet:"P\u0159esunout a d\u011Bdit tuto s\xE9rii",moveWholeOccurrence:"P\u0159esunout a d\u011Bdit cel\xFD zaznamenan\xFD cvik",withdrawAssignment:"P\u0159i\u0159azen\xED se d\u011Bd\xED \xB7 ukon\u010Dit d\u011Bd\u011Bn\xED",weightUnit:"Jednotka hmotnosti",pairedWorkingSet:"Vybran\xE1 pracovn\xED s\xE9rie \xB7 dva z\xE1znamy",rejectPair:"Zru\u0161it automatick\xE9 p\xE1rov\xE1n\xED",recorded:"Zaznamenan\xE9 s\xE9rie",expand:"Zobrazit s\xE9rie",collapse:"Skr\xFDt s\xE9rie",edit:"Upravit interpretaci s\xE9ri\xED",cancel:"Zru\u0161it",save:"Ulo\u017Eit interpretaci s\xE9ri\xED",source:"Zdroj FIT",variant:"Interpretace proveden\xED",weight:"V\xE1ha (kg)",repetitions:"Opakov\xE1n\xED",corrected:"Opraveno",dumbbell:"V\xE1ha plat\xED pro jednu jednoru\u010Dku bez ohledu na to, zda p\u0159i cviku pou\u017Eijete jednu nebo dv\u011B.",variants:{unspecified:"Neur\u010Deno",bilateral:"Oboustrann\u011B",oneLimb:"Jednostrann\u011B \xB7 jedna kon\u010Detina v t\xE9to s\xE9rii",alternating:"Jednostrann\u011B \xB7 st\u0159\xEDdav\u011B",bothLimbs:"Jednostrann\u011B \xB7 ob\u011B kon\u010Detiny postupn\u011B"},useDefault:"Podle nastaven\xED cviku",dumbbellDefault:"Po\u010Det jednoru\u010Dek pro cvik",dumbbellOverride:"Po\u010Det jednoru\u010Dek pro s\xE9rii",unknownCount:"Neur\u010Deno",oneDumbbell:"Jedna jednoru\u010Dka",twoDumbbells:"Dv\u011B jednoru\u010Dky",dumbbells_one:"{{count}} jednoru\u010Dka",dumbbells_other:"{{count}} jednoru\u010Dek",dumbbells_few:"{{count}} jednoru\u010Dky",restore:"Obnovit p\u016Fvodn\xED s\xE9rii",invalid:"Zadejte v\xE1hu od 0 do 2 000 kg a cel\xFD po\u010Det opakov\xE1n\xED od 0 do 10 000. \u010Casovan\xE9 s\xE9rie pou\u017E\xEDvaj\xED zaznamenanou dobu.",conflict:"Cvik se od otev\u0159en\xED editoru zm\u011Bnil. P\u0159ed ulo\u017Een\xEDm editor zav\u0159ete a obnovte tr\xE9nink.",error:"Interpretaci s\xE9ri\xED se nepoda\u0159ilo ulo\u017Eit. Zkuste to znovu.",status:{inherited:"P\u0159evzato",confirmed:"Potvrzeno"},bulk:"Pou\u017E\xEDt pro v\u0161echny s\xE9rie",applyAll:"Pou\u017E\xEDt pro v\u0161echny s\xE9rie",unchanged:"Ponechat beze zm\u011Bny",unchangedWeight:"V\xE1ha \u2014 beze zm\u011Bny",duration:"Zaznamenan\xE1 doba",uncertainMeasurement:"Z\xE1znam neur\u010Duje typ m\u011B\u0159en\xED.",move:"P\u0159esunout s\xE9rii",remove:"Vy\u0159adit s\xE9rii",restoreSet:"Obnovit s\xE9rii",showRemoved:"Zobrazit vy\u0159azen\xE9 s\xE9rie",excluded:"Vy\u0159azen\xE9 s\xE9rie se nezapo\u010D\xEDt\xE1vaj\xED do statistik.",moveFrom:"Aktu\xE1ln\xED cvik",inWorkout:"Cviky v tomto tr\xE9ninku",otherExercises:"Dal\u0161\xED cviky",keepExercise:"Ponechat aktu\xE1ln\xED cvik",chooseExercise:"P\u0159ed ulo\u017Een\xEDm vyberte c\xEDlov\xFD cvik.",resetPending:"Ulo\u017Een\xEDm se obnov\xED p\u016Fvodn\xED cvik, zaznamenan\xE9 hodnoty a aktivn\xED stav.",removedSet:"Vy\u0159azen\xE1 s\xE9rie",cancelMove:"Zru\u0161it p\u0159esun",occurrence:"V\xFDskyt {{number}}",emptyExercise:"Bez aktivn\xEDch s\xE9ri\xED"},runWorking:"Pracovn\xED intervaly",runWhole:"Cel\xFD tr\xE9nink",runWorkingCount:"Absolvovan\xE9 aktivn\xED intervaly: {{count}}",runWorkingContext:"Bez rozcvi\u010Den\xED, regenerace, odpo\u010Dinku a zklidn\u011Bn\xED.",runWorkingUnavailable:"Pracovn\xED intervaly nejsou k dispozici",runWorkingElapsed:"Sou\u010Det uplynul\xFDch \u010Das\u016F interval\u016F",runGradePace:"Tempo upraven\xE9 podle sklonu",runNormalizedPower:"Normalizovan\xFD v\xFDkon",runNativeAverageSpeed:"Zaznamenan\xE1 pr\u016Fm\u011Brn\xE1 rychlost",runMaxTemperature:"Maxim\xE1ln\xED teplota",runMinTemperature:"Minim\xE1ln\xED teplota",runMaxAltitude:"Maxim\xE1ln\xED nadmo\u0159sk\xE1 v\xFD\u0161ka",runMinAltitude:"Minim\xE1ln\xED nadmo\u0159sk\xE1 v\xFD\u0161ka",runDerivedCoverage:"Vypo\u010Dteno \xB7 pokryt\xED {{percent}} %",runMovement:"Pohyb",runMovementConflict:"Zaznamenan\xE9 sou\u010Dty pohybu nesouhlas\xED.",runMovementUnavailable:"Rozlo\u017Een\xED pohybu nen\xED k dispozici.",runScopeSummary:"Rozsah souhrnu v\xFDkonu",runMovementKinds:{running:"B\u011Bh",walking:"Ch\u016Fze",standing:"St\xE1n\xED",unknown:"Neur\u010Deno",paused:"Pozastaveno"},runMovementTimer:"Celkov\xFD aktivn\xED \u010Das: {{duration}}",runRespirationLowCoverage:"Dechov\xE1 frekvence p\u0159i pr\xE1ci nen\xED k dispozici (pokryt\xED {{percent}} %).",runRespirationUnavailable:"Dechov\xE1 frekvence p\u0159i pr\xE1ci nen\xED k dispozici.",runRecordedMetric:"Zaznamen\xE1no",runScope:"Rozsah tr\xE9ninku",runMetricGroups:{movement:"Pohyb",performance:"V\xFDkon",physiology:"Fyziologie",dynamics:"Dynamika b\u011Bhu",terrain:"Ter\xE9n a prost\u0159ed\xED",training:"Tr\xE9ninkov\xFD kontext",recorded:"Zaznamenan\xE9 informace"},runCurrentOnly:"Pouze aktu\xE1ln\xED",runReferenceOnly:"Pouze referen\u010Dn\xED",runLapWeighted:"V\xE1\u017Eeno aktivn\xEDm \u010Dasem kol",runScopeAggregates:"Souhrnn\xE9 rozsahy",runScopeMembership:{included:"Zahrnuto",excluded:"Nezahrnuto",current:"Zahrnuto pro aktu\xE1ln\xED tr\xE9nink",reference:"Zahrnuto pro referen\u010Dn\xED tr\xE9nink"},runWorkoutMetrics:"Metriky tr\xE9ninku",runWorkoutMetricsComparison:"Porovn\xE1n\xED metrik",runWorkoutIntervals:"Tr\xE9ninkov\xE9 intervaly",runEntireInterval:"Cel\xFD interval",runLapParent:"Nad\u0159azen\xFD interval vybran\xE9ho kola",runRecordedLapIdentity:"Zaznamenan\xE9 kolo",effectiveVolume:"Efektivn\xED tr\xE9ninkov\xFD objem",detailExternalVolumeCoverage:"Potvrzen\xE1 celkov\xE1 extern\xED z\xE1t\u011B\u017E je dostupn\xE1 u {{known}} z {{total}} s\xE9ri\xED s efektivn\xEDm po\u010Dtem opakov\xE1n\xED.",detailExercisePhysiologyMethod:"Odezva cviku zahrnuje aktivn\xED pr\xE1ci a zaznamenanou regeneraci a\u017E do za\u010D\xE1tku dal\u0161\xEDho cviku. Pauzy \u010Dasova\u010De p\u0159eru\u0161uj\xED k\u0159ivku. \u010Casov\u011B v\xE1\u017Een\xFD pr\u016Fm\u011Br pou\u017E\xEDv\xE1 dvojice vzork\u016F vzd\xE1len\xE9 nejv\xFD\u0161e 20 sekund a vy\u017Eaduje alespo\u0148 50 % pokryt\xED."};var xd={title:"Administrace",files:"Importovan\xE9 soubory",search:"Hledat",sort:"\u0158azen\xED",byName:"N\xE1zev",selectVisible:"Vybrat tuto stranu",selectRow:"Vybrat {{name}}",reprocessAll:"Znovu zpracovat cel\xFD archiv",reprocessSelected:"Zpracovat znovu vybran\xE9 ({{count}})",batchProgress:"Zpracov\xE1no {{done}} z {{total}} \xB7 chyby {{failed}}",upgradeProgress:"Aktualizace parseru {{done}} z {{total}} \xB7 chyby {{failed}}",imported:"Importov\xE1no",size:"Velikost souboru",bytes:"{{size}} B",activity:"Aktivita",processing:"Stav zpracov\xE1n\xED",parser:"Verze parseru",error:"Selhalo",date:"Datum tr\xE9ninku",unavailable:"\u2014",archived:"Archivov\xE1no",processed:"Zpracov\xE1no",partial:"\u010C\xE1ste\u010Dn\u011B zpracov\xE1no",outdated:"\u010Cek\xE1 na aktualizaci parseru",count_one:"{{count}} v\xFDsledek",count_few:"{{count}} v\xFDsledky",count_other:"{{count}} v\xFDsledk\u016F",empty:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED z\xE1znamy.",loading:"Na\u010D\xEDt\xE1n\xED z\xE1znam\u016F\u2026",loadError:"Z\xE1znamy se nepoda\u0159ilo na\u010D\xEDst. Obnovte str\xE1nku a zkuste to znovu.",deleteError:"Smaz\xE1n\xED se nepoda\u0159ilo dokon\u010Dit. Zkontrolujte soubor a zkuste to znovu.",errors:{reprocessNeedsReview:"Nov\xE9 dek\xF3dov\xE1n\xED vy\u017Eaduje kontrolu. Existuj\xEDc\xED tr\xE9nink byl zachov\xE1n.",decode:"Soubor FIT se nepoda\u0159ilo dek\xF3dovat.",sourceMissing:"Archivovan\xE1 data FIT nejsou dostupn\xE1.",identityConflict:"Z\xE1znam FIT odpov\xEDd\xE1 jin\xE9 propojen\xE9 aktivit\u011B.",invalidRequest:"V\xFDsledek zpracov\xE1n\xED se nepoda\u0159ilo ulo\u017Eit.",queueError:"Aktualizace parseru se nepoda\u0159ilo ov\u011B\u0159it.",other:"Zpracov\xE1n\xED selhalo. Zkuste to znovu.",zipUnsupported:"ZIP se nepoda\u0159ilo rozbalit. Pou\u017Eijte neza\u0161ifrovan\xFD ZIP s jedn\xEDm souborem FIT."},errorLabel:"Chyba zpracov\xE1n\xED",workoutNewest:"Datum tr\xE9ninku \xB7 nejnov\u011Bj\u0161\xED prvn\xED",workoutOldest:"Datum tr\xE9ninku \xB7 nejstar\u0161\xED prvn\xED",importNewest:"Datum importu \xB7 nejnov\u011Bj\u0161\xED prvn\xED",importOldest:"Datum importu \xB7 nejstar\u0161\xED prvn\xED",reprocessHelp:"Aktualizuje existuj\xEDc\xED aktivity z archivovan\xFDch soubor\u016F a vytvo\u0159\xED chyb\u011Bj\xEDc\xED aktivity.",batchDone:"Zpracov\xE1no {{done}} z {{total}} \xB7 chyby {{failed}}",unlinked:"Bez dokon\u010Den\xE9 aktivity",unlinkedError:"Bez aktivity \xB7 zpracov\xE1n\xED selhalo",technical:"Technick\xE9 \xFAdaje",checksum:"SHA-256",missing:"Ulo\u017Een\xFD soubor nen\xED dostupn\xFD",deleteFile:"Smazat soubor",deleteNamed:"Smazat soubor {{name}}",confirmFile:"Trvale smazat soubor \u201E{{name}}\u201C z archivu?",deleteActivity:"Dokon\u010Den\xE1 aktivita \u201E{{activity}}\u201C bude tak\xE9 smaz\xE1na.",keepActivity:"Dokon\u010Den\xE1 aktivita \u201E{{activity}}\u201C z\u016Fstane propojena se souborem \u201E{{source}}\u201C.",noActivity:"Tento soubor nem\xE1 dokon\u010Denou aktivitu.",irreversible:"Soubor lze obnovit op\u011Btovn\xFDm nahr\xE1n\xEDm nebo ze z\xE1lohy.",deleted:"P\u016Fvodn\xED soubor byl smaz\xE1n.",cleanupPending:"Z\xE1znam v archivu byl smaz\xE1n. Server zkus\xED soubor odstranit z disku po restartu.",sourceChanged:"Propojen\xED soubor\u016F se zm\u011Bnilo. Zav\u0159ete dialog a zkontrolujte smaz\xE1n\xED znovu.",garmin:{title:"Garmin Connect",status:"Stav p\u0159ipojen\xED",keyStatus:"Kl\xED\u010D API",lastSuccess:"Posledn\xED \xFAsp\u011B\u0161n\xFD test",keyHelp:"P\u0159ihlas se do Garmin Connect a vytvo\u0159 osobn\xED kl\xED\u010D API v nab\xEDdce",keySettings:"Nastaven\xED osobn\xEDho kl\xED\u010De API",keyLabel:"Osobn\xED kl\xED\u010D API",verify:"Ov\u011B\u0159it a ulo\u017Eit",test:"Otestovat p\u0159ipojen\xED",replace:"Nahradit kl\xED\u010D API",remove:"Odebrat kl\xED\u010D API",confirmRemove:"Odebrat osobn\xED kl\xED\u010D Garmin API z t\xE9to instance?",connected:"P\u0159ipojeno",unverified:"P\u0159ipraveno k testu",disconnected:"Test p\u0159ipojen\xED selhal",configured:"Nastaven\xFD",notConfigured:"Nenastaveno",working:"P\u0159ipojov\xE1n\xED\u2026",errors:{missingKey:"Zadej osobn\xED kl\xED\u010D Garmin API.",invalidKey:"Garmin kl\xED\u010D odm\xEDtl nebo m\xE1 kl\xED\u010D neplatn\xFD form\xE1t. Zkontroluj ho nebo vytvo\u0159 nov\xFD.",authenticationFailed:"Garmin vydal p\u0159\xEDstupov\xFD token, ale odm\xEDtl p\u0159\xEDstup k prost\u0159edku pro test p\u0159ipojen\xED.",credentialsExpired:"Garmin ulo\u017Een\xFD kl\xED\u010D odm\xEDtl. Platnost kl\xED\u010De mohla vypr\u0161et nebo mohl b\xFDt zru\u0161en. Nahra\u010F ho nov\xFDm kl\xED\u010Dem.",garminNetwork:"Server se nemohl p\u0159ipojit ke Garmin Connect. Zkontroluj s\xED\u0165 a zkus to znovu.",network:"Prohl\xED\u017Ee\u010D se nemohl p\u0159ipojit k Hybrid Training. Zkontroluj s\xED\u0165 a zkus to znovu.",unavailable:"Garmin Connect je do\u010Dasn\u011B nedostupn\xFD nebo omezuje po\u010Det po\u017Eadavk\u016F. Zkus to pozd\u011Bji.",unexpectedResponse:"Garmin Connect vr\xE1til neo\u010Dek\xE1vanou odpov\u011B\u010F. Zkus to pozd\u011Bji.",garminStorage:"Server nemohl p\u0159istoupit k \xFAlo\u017Ei\u0161ti kl\xED\u010De Garmin. Zkontroluj datov\xFD svazek a jeho opr\xE1vn\u011Bn\xED.",auth:"Pro spr\xE1vu p\u0159ipojen\xED ke Garminu se znovu p\u0159ihlas.",server:"Po\u017Eadavek na p\u0159ipojen\xED ke Garminu se nepoda\u0159ilo dokon\u010Dit. Zkus to znovu.",discoveryBusy:"Jin\xE1 operace Garmin pr\xE1v\u011B prob\xEDh\xE1. Zkus to za chv\xEDli."},discovery:{heading:"Aktivity Garmin",startDate:"Po\u010D\xE1te\u010Dn\xED datum synchronizace",dateHelp:"Ulo\u017E prvn\xED datum, od kter\xE9ho se maj\xED aktivity zahrnout. Pou\u017E\xEDvaj\xED se m\xEDstn\xED data uveden\xE1 v Garminu.",sports:"Typy aktivit",save:"Ulo\u017Eit nastaven\xED",saved:"Nastaven\xED synchronizace bylo ulo\u017Eeno.",find:"Vyhledat aktivity",statusFilter:"Stav v n\xE1hledu",table:"N\xE1hled aktivit Garmin",counts:"Po\u010Dty aktivit",discovered:"nalezeno",working:"Na\u010D\xEDt\xE1n\xED n\xE1hledu Garmin\u2026",empty:"Filtru n\xE1hledu neodpov\xEDdaj\xED \u017E\xE1dn\xE9 aktivity.",needsConnection:"Pro vyhled\xE1v\xE1n\xED aktivit nastav p\u0159ipojen\xED ke Garminu.",needsDate:"P\u0159ed vyhled\xE1v\xE1n\xEDm aktivit ulo\u017E po\u010D\xE1te\u010Dn\xED datum.",findHelp:"Vyber Vyhledat aktivity pro n\xE1hled od ulo\u017Een\xE9ho data.",previous:"P\u0159edchoz\xED strana",next:"Dal\u0161\xED strana",page:"Strana {{page}} z {{pages}}",unknown:"Nezn\xE1m\xE9",unnamed:"Aktivita bez n\xE1zvu",outside:"Ulo\u017Een\xE9 vylou\u010Den\xED mimo aktu\xE1ln\xED v\xFDsledky.",exclude:"Vylou\u010Dit",restore:"Obnovit",evidence_one:"{{count}} m\xEDstn\xED tr\xE9nink m\xE1 podobn\xFD \u010Das, typ a d\xE9lku.",evidence_few:"{{count}} m\xEDstn\xED tr\xE9ninky maj\xED podobn\xFD \u010Das, typ a d\xE9lku.",evidence_other:"{{count}} m\xEDstn\xEDch tr\xE9nink\u016F m\xE1 podobn\xFD \u010Das, typ a d\xE9lku.",labels:{all:"V\u0161echny stavy",new:"Nov\xFD kandid\xE1t",verified:"Ji\u017E importov\xE1no \xB7 ov\u011B\u0159eno",possible:"Mo\u017En\xE1 ji\u017E existuje",excluded:"Vylou\u010Deno",unresolved:"Nelze ur\u010Dit"},reasons:{sport:"Vylou\u010Deno podle typu aktivity",user:"Ru\u010Dn\u011B vylou\u010Deno",deleted:"M\xEDstn\xED tr\xE9nink byl z\xE1m\u011Brn\u011B smaz\xE1n"},columns:{date:"Datum",activity:"Aktivita",sport:"Typ aktivity",duration:"D\xE9lka",status:"Stav",action:"Akce"},sportNames:{running:"B\u011Bh",strength_training:"Silov\xFD tr\xE9nink"},errors:{invalidRequest:"Zkontroluj datum a nastaven\xED typ\u016F aktivit.",discoveryBusy:"Jin\xE1 operace Garmin pr\xE1v\u011B prob\xEDh\xE1. Zkus to za chv\xEDli.",discoveryLimit:"Byl dosa\u017Een limit vyhled\xE1v\xE1n\xED. Ulo\u017E pozd\u011Bj\u0161\xED po\u010D\xE1te\u010Dn\xED datum a zkus to znovu.",discoveryNeedsDate:"P\u0159ed vyhled\xE1v\xE1n\xEDm aktivit ulo\u017E po\u010D\xE1te\u010Dn\xED datum.",discoveryMissingActivity:"Aktivita u\u017E v n\xE1hledu nen\xED. Vyhledej aktivity znovu.",downloadMissing:"Garmin nena\u0161el p\u016Fvodn\xED soubor t\xE9to aktivity.",downloadRateLimited:"Garmin omezuje po\u010Det sta\u017Een\xED. Chv\xEDli po\u010Dkej a zkus to znovu.",invalidFitDownload:"Garmin vr\xE1til po\u0161kozen\xFD nebo nepodporovan\xFD soubor FIT \u010Di archiv ZIP.",downloadTooLarge:"Soubor z Garminu p\u0159ekra\u010Duje limit 16 MiB.",syncNeedsConfiguration:"Nejprve nastav p\u0159ipojen\xED ke Garminu a ulo\u017E po\u010D\xE1te\u010Dn\xED datum.",syncNeedsDiscovery:"P\u0159ed synchronizac\xED v\xFDb\u011Bru znovu vyhledej aktivity.",syncNeedsReview:"Je pot\u0159eba ov\u011B\u0159it toto\u017Enost aktivity.",identityConflict:"Aktivita Garmin nebo tr\xE9nink jsou ji\u017E propojeny s jin\xFDm z\xE1znamem."},download:"St\xE1hnout FIT",downloading:"Stahov\xE1n\xED z Garminu\u2026",autoSync:"Automatick\xE1 synchronizace",interval:"Interval (hodiny)",saveSchedule:"Ulo\u017Eit pl\xE1n",pause:"Pozastavit automatickou synchronizaci",syncNow:"Synchronizovat nyn\xED",syncSelected:"Synchronizovat vybran\xE9 ({{count}})",review:"Zkontrolovat p\u0159i\u0159azen\xED",noCandidates:"\u017D\xE1dn\xFD m\xEDstn\xED tr\xE9nink nem\xE1 dostatek odpov\xEDdaj\xEDc\xEDch \xFAdaj\u016F pro potvrzen\xED.",chooseWorkout:"Existuj\xEDc\xED tr\xE9nink",confirmAssociation:"Potvrdit p\u0159i\u0159azen\xED",automaticOn:"Automatick\xE1 synchronizace ka\u017Ed\xFDch {{hours}} hod.",automaticOff:"Automatick\xE1 synchronizace je pozastavena",syncWorking:"Prob\xEDh\xE1 synchronizace",lastSync:"Naposledy dokon\u010Deno {{date}}",syncSummary:"Zkontrolov\xE1no {{checked}}, importov\xE1no {{imported}}, p\u0159i\u0159azeno {{matched}}, ji\u017E ov\u011B\u0159eno {{verified}}, vylou\u010Deno {{excluded}}, ke kontrole {{review}}, selhalo {{failed}}, odlo\u017Eeno {{deferred}}",syncError:"Synchronizaci se nepoda\u0159ilo dokon\u010Dit. Zkus to znovu.",syncFailed:"Synchronizace selhala",retrySync:"Zkusit znovu",verifyFit:"Ov\u011B\u0159it pomoc\xED FIT",importFit:"Importovat aktivitu",selectActivity:"Vybrat {{name}} k synchronizaci",confirmSelected_one:"Synchronizovat nyn\xED {{count}} vybranou aktivitu Garmin?",confirmSelected_few:"Synchronizovat nyn\xED {{count}} vybran\xE9 aktivity Garmin?",confirmSelected_other:"Synchronizovat nyn\xED {{count}} vybran\xFDch aktivit Garmin?",confirmNow:"Vyhledat aktivity a synchronizovat nyn\xED a\u017E 20 odpov\xEDdaj\xEDc\xEDch aktivit Garmin?",synchronization:"Synchronizace",settings:"Nastaven\xED synchronizace",syncState:"Stav",syncIdle:"Neprob\xEDh\xE1",lastCompleted:"Posledn\xED dokon\u010Den\xE1",noSync:"Zat\xEDm neprob\u011Bhla",scheduleLabel:"Automatick\xE1 synchronizace",scheduleEvery:"Ka\u017Ed\xFDch {{hours}} h",scheduleDisabled:"Vypnuto"},connection:"P\u0159ipojen\xED",configure:"Nastavit kl\xED\u010D API"},exerciseCatalog:{title:"Katalog cvik\u016F",dictionary:"\u010C\xEDseln\xEDk",familyId:"Rodiny cvik\u016F",equipment:"Vybaven\xED",subtype:"Typy stroj\u016F",executionVariantId:"Varianty proveden\xED",gripOrientationId:"Orientace \xFAchopu",gripWidthId:"\u0160\xED\u0159ka \xFAchopu",variant:"Zapojen\xED kon\u010Detin",search:"Hledat v \u010D\xEDseln\xEDku",loading:"Na\u010D\xEDt\xE1n\xED \u010D\xEDseln\xEDku\u2026",empty:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED polo\u017Eky.",readOnly:"Referen\u010Dn\xED \u010D\xEDseln\xEDk pouze pro \u010Dten\xED",identifier:"Identifik\xE1tor",en:"Anglick\xFD n\xE1zev",cs:"\u010Cesk\xFD n\xE1zev",archived:"Archivov\xE1no",edit:"Upravit",archive:"Archivovat",restore:"Obnovit",save:"Ulo\u017Eit polo\u017Eku",create:"P\u0159idat polo\u017Eku",editNamed:"Upravit polo\u017Eku {{name}}",archiveNamed:"Archivovat polo\u017Eku {{name}}",restoreNamed:"Obnovit polo\u017Eku {{name}}",errors:{dictionaryDuplicate:"Tento identifik\xE1tor nebo p\u0159elo\u017Een\xFD n\xE1zev u\u017E v \u010D\xEDseln\xEDku existuje.",dictionaryChanged:"Polo\u017Eka byla mezit\xEDm zm\u011Bn\u011Bna. Na\u010Dt\u011Bte katalog znovu a opakujte akci.",invalidDictionaryId:"Pou\u017Eijte a\u017E 64 znak\u016F. Za\u010Dn\u011Bte mal\xFDm p\xEDsmenem bez diakritiky a pou\u017E\xEDvejte jen p\xEDsmena bez diakritiky, \u010D\xEDslice, spojovn\xEDky nebo podtr\u017E\xEDtka.",other:"\u010C\xEDseln\xEDk se nepoda\u0159ilo na\u010D\xEDst nebo ulo\u017Eit. Zkuste to znovu."},editable:"Upraviteln\xE9 slovn\xEDky",reference:"Referen\u010Dn\xED slovn\xEDky",status:"Stav",active:"Aktivn\xED",all:"V\u0161echny z\xE1znamy",name:"N\xE1zev",actions:"Akce"},selection:"V\xFDb\u011Br",filename:"P\u016Fvodn\xED soubor",source:"Zdroj z\xEDsk\xE1n\xED",actions:"Akce",actionsFor:"Akce pro {{name}}",allSources:"V\u0161echny zdroje",allStatuses:"V\u0161echny stavy",through:"Do",chooseRangeDate:"Vybrat datum: {{range}}, {{boundary}}",dateRanges:"Rozsahy dat",resetFilters:"Vymazat filtry",total:"Archivovan\xE9 soubory",attention:"Vy\u017Eaduj\xED pozornost",previous:"P\u0159edchoz\xED",next:"Dal\u0161\xED",page:"Strana {{page}} z {{pages}}",pageSelection:"V\xFDb\u011Br plat\xED pro tuto stranu a p\u0159i zm\u011Bn\u011B filtr\u016F nebo strany se zru\u0161\xED.",from:"Od",sources:{manual:"Ru\u010Dn\xED import",garmin:"Garmin Sync",both:"Oba zdroje",unknown:"Nezn\xE1m\xFD zdroj"},types:{allTypes:"V\u0161echny typy aktivit",strength:"Silov\xFD tr\xE9nink",running:"B\u011Bh",other:"Jin\xE9 nebo nezn\xE1m\xE9"}};var kd={compareTab:"Porovn\xE1n\xED",trainingPeriod:"Tr\xE9ninkov\xE9 obdob\xED",recurringWorkout:"Tr\xE9nink",selectionLabel:"Filtry porovn\xE1n\xED",chooseOption:"Vyberte mo\u017Enost",searchChoices:"Hledat mo\u017Enosti",noChoices:"\u017D\xE1dn\xE9 dostupn\xE9 mo\u017Enosti",noTrainingPeriods:"Nejsou dostupn\xE1 \u017E\xE1dn\xE1 tr\xE9ninkov\xE1 obdob\xED.",pickTrainingPeriod:"Vyberte tr\xE9ninkov\xE9 obdob\xED pro porovn\xE1n\xED tr\xE9nink\u016F.",noComparableWorkouts:"V tomto tr\xE9ninkov\xE9m obdob\xED nejsou dostupn\xE9 \u017E\xE1dn\xE9 opakovan\xE9 silov\xE9 ani b\u011B\u017Eeck\xE9 tr\xE9ninky.",moduleTitle:"Analytika",equivalentUnilateral:"Ka\u017Ed\xFD \u0159\xE1dek p\u0159edstavuje jednu s\xE9rii na kon\u010Detinu. Jednotliv\xE9 z\xE1znamy jsou zobrazeny n\xED\u017Ee.",internalRest:"Pauza mezi s\xE9riemi kon\u010Detin",perLimb:"{{value}} na kon\u010Detinu",groupPhysiology:"Fyziologick\xE9 \xFAdaje skupiny",title:"Porovnat tr\xE9nink",back:"Zp\u011Bt na P\u0159ehled",summary:"Porovn\xE1n\xED tr\xE9ninku",cycle:"Tr\xE9ninkov\xFD cyklus",chooseReference:"Referen\u010Dn\xED tr\xE9nink",reference:"Reference",current:"Aktu\xE1ln\xED",metric:"Metrika",difference:"Zm\u011Bna",set:"S\xE9rie",volume:"Efektivn\xED ton\xE1\u017E",volumeSets:"S\xE9rie zahrnut\xE9 do objemu",totalReps:"Celkov\xFD po\u010Det opakov\xE1n\xED",expandAll:"Rozbalit v\u0161e",collapseAll:"Sbalit v\u0161e",physiology:"Fyziologick\xE9 \xFAdaje",followingRest:"N\xE1sleduj\xEDc\xED pauza",exerciseWindow:"M\u011B\u0159en\xED za cvik zahrnuj\xED zaznamenan\xE9 pauzy. M\u011B\u0159en\xED za s\xE9rii zahrnuj\xED pouze aktivn\xED \u010Das.",elapsedAxis:"\u010Cas od za\u010D\xE1tku cviku",chartLegend:"\u010Cas od za\u010D\xE1tku ka\u017Ed\xE9ho cviku. Barevn\xE9 \xFAseky ozna\u010Duj\xED aktivn\xED s\xE9rie, \u0161ed\xE9 zaznamenan\xE9 pauzy.",missingSeries:"Chyb\u011Bj\xEDc\xED m\u011B\u0159en\xED \u2014 {{side}}.",noCycle:"Tento tr\xE9nink nespad\xE1 do tr\xE9ninkov\xE9ho obdob\xED.",noIdentity:"U tohoto tr\xE9ninku se nepoda\u0159ilo ur\u010Dit opakuj\xEDc\xED se tr\xE9nink.",noReference:"V tomto cyklu nen\xED k dispozici d\u0159\xEDv\u011Bj\u0161\xED proveden\xED tohoto tr\xE9ninku.",noSet:"S\xE9rie chyb\xED",addedExercise:"P\u0159idan\xFD cvik",removedExercise:"Odebran\xFD cvik",unmatched:"Cvik bez p\u0159i\u0159azen\xE9 identity \xB7 {{side}}",incomplete:"N\u011Bkter\xE9 hodnoty s\xE9ri\xED chyb\xED",unchanged:"Hmotnost a opakov\xE1n\xED beze zm\u011Bny",repsUnchanged:"Opakov\xE1n\xED beze zm\u011Bny",durationUnchanged:"D\xE9lky s\xE9ri\xED beze zm\u011Bny",volumePercent:"Objem {{value}}",configurationChanged:"Zm\u011Bna proveden\xED s\xE9rie nebo po\u010Dtu jednoru\u010Dek",activityUnavailable:"Tento tr\xE9nink nen\xED dostupn\xFD.",unsupported:"Tento typ tr\xE9ninku nelze porovnat.",exerciseConfigurationChanged:"Zm\u011Bna konfigurace cviku",ambiguousOccurrence:"V\xFDskyt cviku nelze sp\xE1rovat \xB7 {{side}}",performedSets:"S\xE9rie",noPerformedSets:"\u017D\xE1dn\xE9 proveden\xE9 s\xE9rie.",notApplicable:"Net\xFDk\xE1 se",partialVolume:"{{value}} (\u010D\xE1ste\u010Dn\xFD sou\u010Det)",coverageValue:"{{known}} z {{total}}",nonStandardized:"Nestandardizovan\xFD cvik",recordedValues:"Zaznamenan\xE9 hodnoty",unknownWeightBasis:"Zp\u016Fsob ur\u010Den\xED z\xE1t\u011B\u017Ee nen\xED zn\xE1m",effectiveValues:"Efektivn\xED hodnoty",correctedValues:"Opraven\xE9 hodnoty",currentWorkout:"Aktu\xE1ln\xED tr\xE9nink",chipSets_one:"{{value}} s\xE9rie",chipSets_few:"{{value}} s\xE9rie",chipSets_other:"{{value}} s\xE9ri\xED",chipReps_one:"{{value}} opakov\xE1n\xED",chipReps_few:"{{value}} opakov\xE1n\xED",chipReps_other:"{{value}} opakov\xE1n\xED",recordedWeightContext:"Zaznamenan\xE1 hmotnost",totalLoadContext:"Celkov\xE1 z\xE1t\u011B\u017E",allSetsContext:"V\u0161echny s\xE9rie",runningChart:"Pr\u016Fb\u011Bh b\u011Bhu",runningScope:"Rozsah grafu",runningNoIntervals:"Nebyly zaznamen\xE1ny \u017E\xE1dn\xE9 intervaly tr\xE9ninku.",runningCurrentOnly:"Aktu\xE1ln\xED interval \xB7 Bez spolehliv\xE9ho prot\u011Bj\u0161ku v referenci",runningReferenceOnly:"Referen\u010Dn\xED interval \xB7 Bez spolehliv\xE9ho prot\u011Bj\u0161ku v aktu\xE1ln\xEDm tr\xE9ninku",period:{entirePeriod:"Cel\xE9 tr\xE9ninkov\xE9 obdob\xED",sourceWorkout:"Otev\u0159\xEDt tr\xE9nink",title:"Analytika obdob\xED",backOverview:"Zp\u011Bt na p\u0159ehled f\xE1ze",backPeriods:"Zp\u011Bt na obdob\xED",days_one:"{{count}} den",days_few:"{{count}} dny",days_many:"{{count}} dne",days_other:"{{count}} dn\xED",executions_one:"{{count}} zaznamenan\xFD tr\xE9nink",executions_few:"{{count}} zaznamenan\xE9 tr\xE9ninky",executions_many:"{{count}} zaznamenan\xE9ho tr\xE9ninku",executions_other:"{{count}} zaznamenan\xFDch tr\xE9nink\u016F",strength:"S\xEDla",running:"B\u011Bh",missing:"Bez z\xE1znamu",unresolved:"Nerozpoznan\xE1 identita",trends:"Zobrazit trendy",open:"Zobrazit trendy pro {{name}}",first:"Prvn\xED z\xE1znam",latest:"Posledn\xED z\xE1znam",difference:"Rozd\xEDl",scope:"Rozsah",metric:"Metrika",volumeUnit:"kg \xD7 opakov\xE1n\xED",reps:"Celkem opakov\xE1n\xED",count:"Proveden\xE9 s\xE9rie",duration:"D\xE9lka tr\xE9ninku",hr:"Pr\u016Fm\u011Brn\xE1 tepov\xE1 frekvence",exercise:"Cvik",unknownExercise:"Nerozpoznan\xFD cvik",exerciseAbsent:"Cvik v tomto tr\xE9ninku chyb\xED.",bodyweight:"Vlastn\xED v\xE1ha",missingLoad:"Z\xE1t\u011B\u017E bez z\xE1znamu",missingReps:"Opakov\xE1n\xED bez z\xE1znamu",set:"S\xE9rie {{number}}",repCount_one:"{{count}} opakov\xE1n\xED",repCount_few:"{{count}} opakov\xE1n\xED",repCount_many:"{{count}} opakov\xE1n\xED",repCount_other:"{{count}} opakov\xE1n\xED",setsTitle:"Zaznamenan\xE9 s\xE9rie",volumeHelp:"\u010Ctverce pod osou ozna\u010Duj\xED ne\xFApln\xE9 mezisou\u010Dty.",subtotal:"Ne\xFApln\xFD objem: {{value}} ({{known}} z {{total}} zapo\u010Ditateln\xFDch s\xE9ri\xED)",occurrence:"V\xFDskyt {{number}}",ambiguous:"Nejist\xE1 shoda",totalLoad:"{{value}} celkov\xE1 extern\xED z\xE1t\u011B\u017E",perDumbbellLoad:"{{value}} na jednoru\u010Dku \xB7 {{count}}",unresolvedLoad:"{{value}} \xB7 neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED z\xE1t\u011B\u017Ee",corrected:"Opraven\xE1 hodnota",originalLoad:"P\u016Fvodn\xED z\xE1t\u011B\u017E z FIT {{value}}",originalReps:"P\u016Fvodn\xED po\u010Det opakov\xE1n\xED z FIT {{value}}",loadAxis:"Z\xE1t\u011B\u017E (kg)",totalLoadLegend:"Ov\u011B\u0159en\xE1 celkov\xE1 extern\xED z\xE1t\u011B\u017E",unresolvedLoadLegend:"FIT nebo opraven\xE1 z\xE1t\u011B\u017E, neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED",repsAxis:"Opakov\xE1n\xED",durationAxis:"D\xE9lka s\xE9rie",missingDuration:"D\xE9lka s\xE9rie bez z\xE1znamu",adaptiveLoadHelp:"Popisky uv\xE1d\u011Bj\xED opakov\xE1n\xED nebo skute\u010Dnou d\xE9lku s\xE9rie. V\xFDb\u011Brem s\xE9rie zobraz\xEDte p\u0159esn\xE9 hodnoty a zp\u016Fsob zapo\u010Dten\xED z\xE1t\u011B\u017Ee.",adaptiveSetHelp:"V\xFDb\u011Brem s\xE9rie zobraz\xEDte p\u0159esn\xE9 zaznamenan\xE9 hodnoty.",correctedUnresolvedLoad:"{{value}} \xB7 opraven\xE1 z\xE1t\u011B\u017E, neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED",unresolvedBasis:"Neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED z\xE1t\u011B\u017Ee",correctedBasis:"Opraven\xE1 z\xE1t\u011B\u017E, neur\u010Den\xFD zp\u016Fsob zapo\u010Dten\xED",recordedVolumeHelp:"Tr\xE9ninkov\xFD objem vypo\u010Dten\xFD z p\u016Fvodn\xEDch FIT hodnot z\xE1t\u011B\u017Ee a opakov\xE1n\xED, bez n\xE1sledn\xE9 interpretace vybaven\xED a korekc\xED.",effectiveVolumeHelp:"Tr\xE9ninkov\xFD objem zalo\u017Een\xFD na ov\u011B\u0159en\xE9 celkov\xE9 extern\xED z\xE1t\u011B\u017Ei a efektivn\xEDm po\u010Dtu opakov\xE1n\xED, v\u010Detn\u011B dostupn\xE9 standardizace a korekc\xED.",performance:"V\xFDkonov\xE1 metrika",physiology:"Fyziologick\xE1 metrika",phaseUnavailable:"F\xE1ze nen\xED dostupn\xE1.",workoutUnavailable:"Tr\xE9nink v t\xE9to f\xE1zi nen\xED dostupn\xFD.",empty:"V t\xE9to f\xE1zi nejsou zaznamen\xE1ny silov\xE9 ani b\u011B\u017Eeck\xE9 tr\xE9ninky.",entire:"Cel\xE1 f\xE1ze",weeks6:"6 t\xFDdn\u016F",weeks4:"4 t\xFDdny",window:"Posunout zobrazen\xE9 obdob\xED",inspect:"Zobrazit zaznamenan\xE9 hodnoty"}};var Cd={eyebrow:"TV\u016EJ TR\xC9NINK V SOUVISLOSTECH",title:"V\xE1\u0161 tr\xE9nink v \u010Dase.",intro:"P\u0159ehled tr\xE9ninku v \u010Dase. Vytvo\u0159 si historii, kter\xE1 odr\xE1\u017E\xED tv\u016Fj \u017Eivot.",new:"Nov\xE9 obdob\xED",current:"Aktu\xE1ln\xED obdob\xED",selected:"Obdob\xED k vybran\xE9mu datu",asOf:"Zobrazit k datu",timeline:"Tvoje \u010Dasov\xE1 osa",timelineHint:"Ka\u017Ed\xFD den m\xE1 sv\xE9 m\xEDsto. Nezaznamenan\xFD \u010Das z\u016Fst\xE1v\xE1 viditeln\xFD.",coverage:"Spravov\xE1no od {{date}}",emptyTitle:"Za\u010Dni obdob\xEDm, kter\xE9 zn\xE1\u0161.",emptyIntro:"Vyber za\u010D\xE1tek \u010Dasov\xE9 osy. \u010Cas po uzav\u0159en\xE9m obdob\xED bude ozna\u010Den jako nezaznamenan\xFD. St\xE1vaj\xEDc\xED aktivity z\u016Fstanou bezpe\u010Dn\u011B ulo\u017Een\xE9.",initialize:"Vytvo\u0159it prvn\xED obdob\xED",plannedPeriods:"Pl\xE1novan\xE1 obdob\xED",pastPeriods:"Minul\xE1 obdob\xED",noCurrent:"K tomuto datu nen\xED obdob\xED",outside:"Toto datum je p\u0159ed za\u010D\xE1tkem spravovan\xE9 \u010Dasov\xE9 osy.",ongoing:"Bez konce",present:"Aktu\xE1ln\xED",past:"Minul\xE9",future:"Pl\xE1novan\xE9",days_one:"{{count}} den",days_few:"{{count}} dny",days_many:"{{count}} dne",days_other:"{{count}} dn\xED",elapsed:"Dosud {{duration}}",name:"N\xE1zev",type:"Kategorie",startDate:"Za\u010D\xE1tek",endDate:"Konec (pr\xE1zdn\xE9 p\u0159i otev\u0159en\xE9m konci)",notes:"Pozn\xE1mky (nepovinn\xE9)",normal:"B\u011B\u017En\xFD tr\xE9nink",deload:"Deload",injury:"Zran\u011Bn\xED",break:"Volno",unknown:"Nezn\xE1m\xE9",edit:"Upravit",boundary:"Upravit hranici",split:"Rozd\u011Blit obdob\xED",delete:"Smazat obdob\xED",edge:"Posouvan\xE1 hranice",start:"Za\u010D\xE1tek",end:"Konec",date:"Nov\xE9 datum hranice",splitDate:"Prvn\xED den nov\xE9ho obdob\xED",resolution:"\u010C\xEDm se maj\xED tyto dny pokr\xFDt?",previous:"Prodlou\u017Eit p\u0159edchoz\xED obdob\xED",following:"Prodlou\u017Eit n\xE1sleduj\xEDc\xED obdob\xED",replaceUnknown:"Nahradit stavem Nezn\xE1m\xE9",previewTitle:"Zkontroluj zm\u011Bny \u010Dasov\xE9 osy",before:"P\u0159ed zm\u011Bnou",after:"Po zm\u011Bn\u011B",affected:"Dot\u010Den\xE1 obdob\xED",createHelp:"Zn\xE1m\xE1 obdob\xED jsou chr\xE1n\u011Bna. Nov\xE9 obdob\xED uzav\u0159e p\u0159edchoz\xED otev\u0159en\xE9 obdob\xED den p\u0159ed za\u010D\xE1tkem; nepokryt\xE9 dny budou nezaznamenan\xE9.",boundaryHelp:"Zm\u011Bn\xED se jen toto obdob\xED a p\u0159\xEDm\xFD soused. Posun prvn\xEDho za\u010D\xE1tku v\xFDslovn\u011B m\u011Bn\xED rozsah \u010Dasov\xE9 osy.",deleteHelp:"Aktivity z\u016Fstanou zachovan\xE9. Smaz\xE1n\xED jedin\xE9ho obdob\xED zanech\xE1 nezaznamenanou \u010Dasovou osu.",splitHelp:"Nov\xE9 obdob\xED za\u010Dne vybran\xFDm dnem a zachov\xE1 p\u016Fvodn\xED konec.",editHelp:"Data a sousedn\xED obdob\xED z\u016Fstanou beze zm\u011Bny.",legend:"Typy obdob\xED",continuous:"Souvisl\xE1 historie",continuousHelp:"Tr\xE9nink, volno i nezn\xE1m\xE1 obdob\xED sem pat\u0159\xED.",inspected:"Vybran\xE9",training:"Tr\xE9nink",rest:"Volno",period:"Obdob\xED",phase:"F\xE1ze",phaseType:"Typ f\xE1ze",phaseTypes:"Typy f\xE1z\xED",noPhase:"Bez \u010Dlen\u011Bn\xED",pauseTraining:"Pozastavit tr\xE9nink",resumeTraining:"Obnovit tr\xE9nink",startTraining:"Zah\xE1jit tr\xE9nink",earlier:"P\u0159edchoz\xED m\u011Bs\xEDce",later:"N\xE1sleduj\xEDc\xED m\u011Bs\xEDce",today:"Dnes",visibleRange:"Zobrazen\xFD rozsah",months_one:"{{count}} m\u011Bs\xEDc",months_few:"{{count}} m\u011Bs\xEDce",months_many:"{{count}} m\u011Bs\xEDce",months_other:"{{count}} m\u011Bs\xEDc\u016F",details:"Podrobnosti vybran\xE9ho z\xE1znamu",parent:"Nad\u0159azen\xE9 obdob\xED",history:"Historie",newPhase:"Nov\xE1 f\xE1ze",editPhase:"Upravit f\xE1zi",deletePhase:"Smazat f\xE1zi",deletePhaseHelp:"Zkontrolujte smaz\xE1n\xED f\xE1ze. Nad\u0159azen\xE9 obdob\xED a aktivity z\u016Fstanou zachov\xE1ny.",transitionHelp:"Nov\xFD re\u017Eim za\u010D\xEDn\xE1 zvolen\xFDm dnem; p\u0159edchoz\xED kon\u010D\xED den p\u0159edt\xEDm. Pozd\u011Bj\u0161\xED pl\xE1novan\xE1 obdob\xED z\u016Fstanou zachov\xE1na.",effectiveDate:"Datum zm\u011Bny",firstDayHelp:"Toto obdob\xED za\u010Dalo dnes. Upravte jeho kategorii nebo zvolte pozd\u011Bj\u0161\xED datum.",editCategory:"Upravit aktu\xE1ln\xED kategorii",newType:"Nov\xFD typ f\xE1ze",editType:"Upravit typ",typeFirst:"Nejprve vytvo\u0159te typ f\xE1ze. Nap\u0159\xEDklad: Tr\xE9ninkov\xFD cyklus, Deload, Regenerace.",chooseType:"Vyberte typ f\xE1ze",archived:"Archivov\xE1no",showArchived:"Zobrazit archivovan\xE9 typy",reactivate:"Obnovit",manageType:"Archivovat nebo p\u0159ev\xE9st",color:"Barva",icon:"Ikona",typesHelp:"Vlastn\xED opakovan\u011B pou\u017Eiteln\xE9 ozna\u010Den\xED. Barvy a ikony plat\xED pro v\u0161echny f\xE1ze dan\xE9ho typu.",phaseCount_one:"{{count}} f\xE1ze",phaseCount_few:"{{count}} f\xE1ze",phaseCount_many:"{{count}} f\xE1ze",phaseCount_other:"{{count}} f\xE1z\xED",deleteType:"Smazat nepou\u017Eit\xFD typ",deleteTypeHelp:"Trvale smazat tento nepou\u017Eit\xFD typ?",archiveType:"Archivovat typ f\xE1ze",archiveHelp:"Zachovat v\u0161echny historick\xE9 f\xE1ze a skr\xFDt typ p\u0159i vytv\xE1\u0159en\xED nov\xFDch f\xE1z\xED. Pozd\u011Bji ho m\u016F\u017Eete obnovit.",convertPhases:"P\u0159ev\xE9st f\xE1ze",convertHelp:"Vyberte n\xE1hradn\xED typ. V\u0161echny p\u0159i\u0159azen\xE9 f\xE1ze se p\u0159evedou a p\u016Fvodn\xED typ se odstran\xED. Data, n\xE1zvy, pozn\xE1mky a nad\u0159azen\xE1 obdob\xED se nezm\u011Bn\xED.",destination:"C\xEDlov\xFD typ",color_sage:"\u0160alv\u011Bjov\xE1",color_blue:"Modr\xE1",color_amber:"Jantarov\xE1",color_rose:"R\u016F\u017Eov\xE1",color_violet:"Fialov\xE1",color_teal:"Tyrkysov\xE1",icon_cycle:"Cyklus","icon_trending-down":"Sn\xED\u017Een\xE1 z\xE1t\u011B\u017E",icon_activity:"Aktivita",icon_recovery:"Regenerace",icon_heart:"Zdrav\xED",icon_calendar:"Kalend\xE1\u0159",icon_target:"Ter\u010D",icon_pause:"Pauza",icon_running:"B\u011Bh",icon_cycling:"Cyklistika",approveShortening:"Souhlas\xEDm se zkr\xE1cen\xEDm t\xE9to f\xE1ze na den p\u0159ed pozastaven\xEDm.",create:"Vytvo\u0159it",manage:"Spr\xE1va",workspaceSettings:"Spr\xE1va \u010Dasov\xE9 osy",addPhase:"P\u0159idat f\xE1zi",moreActions:"Dal\u0161\xED akce pro tento z\xE1znam",classify:"Za\u0159adit obdob\xED",historyHint:"Naj\xEDt star\u0161\xED obdob\xED nebo f\xE1zi",periodName:"N\xE1zev obdob\xED (voliteln\xE9)",phaseName:"N\xE1zev f\xE1ze (voliteln\xE9)",editPeriod:"Upravit obdob\xED",periodEditHelp:"Upravte obdob\xED na jednom m\xEDst\u011B. Zm\u011Bna dat posouv\xE1 tak\xE9 spole\u010Dn\xE9 hranice se sousedn\xEDmi obdob\xEDmi. P\u0159ed ulo\u017Een\xEDm zkontrolujte v\u0161echny zm\u011Bny. Posledn\xED obdob\xED m\u016F\u017Ee z\u016Fstat bez konce.",createPhaseAt:"Vytvo\u0159it f\xE1zi v obdob\xED {{period}}",selectParentHelp:"Nejprve vyberte obdob\xED na \u010Dasov\xE9 ose a potom zvolte P\u0159idat f\xE1zi.",allowedRange:"V r\xE1mci tohoto obdob\xED",noPhaseRoom:"Toto obdob\xED je ji\u017E cel\xE9 rozd\u011Bleno na f\xE1ze. Nejprve upravte st\xE1vaj\xEDc\xED f\xE1zi a vytvo\u0159te prostor.",context:"V souvislostech",backToEdit:"Zp\u011Bt k \xFAprav\xE1m",visibleOverview:"P\u0159ehled zobrazen\xE9ho \xFAseku",record:"Z\xE1znam",categoryType:"Kategorie / typ",dates:"Data",actions:"Akce",emptyWindow:"V tomto \xFAseku nejsou \u017E\xE1dn\xE9 z\xE1znamy. Pou\u017Eijte \u0161ipky \u010Dasov\xE9 osy nebo tla\u010D\xEDtko Dnes.",inspectNotes:"Pozn\xE1mky",notesFor:"Pozn\xE1mky k z\xE1znamu {{name}}",editRecord:"Upravit {{name}}",moreActionsFor:"Dal\u0161\xED akce pro {{name}}",noTypeDefinition:"V tomto stavu nen\xED definice typu.",examplePhase:"Uk\xE1zkov\xE1 f\xE1ze",sharedTypeEffect_one:"Sd\xEDlen\xE1 definice pro {{count}} f\xE1zi.",sharedTypeEffect_few:"Sd\xEDlen\xE1 definice pro {{count}} f\xE1ze.",sharedTypeEffect_many:"Sd\xEDlen\xE1 definice pro {{count}} f\xE1ze.",sharedTypeEffect_other:"Sd\xEDlen\xE1 definice pro {{count}} f\xE1z\xED.",inspectAffected_one:"Zobrazit {{count}} dot\u010Denou f\xE1zi",inspectAffected_few:"Zobrazit {{count}} dot\u010Den\xE9 f\xE1ze",inspectAffected_many:"Zobrazit {{count}} dot\u010Den\xE9 f\xE1ze",inspectAffected_other:"Zobrazit {{count}} dot\u010Den\xFDch f\xE1z\xED"};async function Sd(e){let t=zd.default.createInstance();return await t.init({lng:e,defaultNS:"common",interpolation:{escapeValue:!1},resources:{"en-US":{common:{...md,...oo["en-US"]},workouts:fd,administration:gd,analytics:vd,periods:bd},"cs-CZ":{common:{...yd,...oo["cs-CZ"]},workouts:wd,administration:xd,analytics:kd,periods:Cd}}}),t}var fa=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function $d({start:e,weekActivities:t,card:a,w:o,i18n:i}){let r=Ea(e),n=Array.from({length:7},(d,m)=>Xe(e,m)),c=d=>Rt(d,i.language);return`  <section aria-labelledby="week-heading"><div class="section-heading workout-toolbar"><div><h2 id="week-heading">${fa(o("week",{number:r.number,year:r.year}))}</h2><p>${fa(c(e))} \u2013 ${fa(c(r.end))}</p></div><div class="timeline-tools"><button id="week-prev" aria-label="${fa(o("previous"))}">\u2190</button><button id="week-today">${fa(o("current"))}</button><button id="week-next" aria-label="${fa(o("next"))}">\u2192</button><button id="week-calendar" type="button" aria-label="${fa(o("chooseWeek"))}" aria-haspopup="dialog" aria-controls="calendar">\u25A6</button><input id="week-date" type="hidden" value="${e}"></div></div>
  <div class="workout-week">${n.map(d=>`<section class="workout-day ${d===kt()?"is-today":""}"><h3>${fa(new Intl.DateTimeFormat(i.language,{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}).format(je(d)))}</h3>${t.filter(m=>m.date===d).map(m=>a(m,!0)).join("")||`<span class="workout-no-data">${fa(o("noImports"))}</span>`}</section>`).join("")}</div>
  </section>`}function Ld(e,{start:t,i18n:a,onChange:o}){let i=n=>o(Ea(n).start);e.querySelector("#week-prev").onclick=()=>i(Xe(t,-7)),e.querySelector("#week-next").onclick=()=>i(Xe(t,7)),e.querySelector("#week-today").onclick=()=>i(kt());let r=e.querySelector("#week-date");r.oninput=()=>i(r.value),e.querySelector("#week-calendar").onclick=()=>{Xt(r,a),document.querySelector("#calendar").onclose=()=>e.querySelector("#week-calendar")?.focus()}}var Kr={base:1,steps:[1,2,5]},lh=[1,2,5,10,15,20,30,60,120,180,240,300,600,900,1200,1800,3600],ch={base:1,steps:[1,2,2.5,5]},dh={base:.001,steps:[1,2.5,5]},uh={volume:{base:1,steps:[1,2.5,5]},bpm:Kr,breaths:Kr,W:{base:1,steps:[1,2.5,5]},pace:{base:5,steps:[1,2,3,6]},distance:{base:10,steps:[1,2,5]}};function Ad(e,{base:t,steps:a},o=!1){let i=Math.max(0,Math.floor(Math.log10(e/t))),r=[Math.max(0,i-1),i,i+1].flatMap(n=>a.map(c=>Number((c*t*10**n).toPrecision(12))));return Math.min(...r.filter(n=>n>=e&&(!o||Number.isInteger(n))))}function ph(e){let t=lh.find(o=>o>=e),a=[2,3,4,6,8,12,24].find(o=>o*3600>=e);return t??3600*(a??Ad(e/3600,Kr))}function Ed(e,{metric:t,unit:a,zero:o=!1,height:i,locale:r,formatTime:n}){let c=1/0,d=-1/0;for(let N of e)Number.isFinite(N)&&(c=Math.min(c,N),d=Math.max(d,N));if(c===1/0)return null;o&&(c=Math.min(c,0),d=Math.max(d,0));let m=a==="kg"||a==="lb",s=m&&(Math.max(Math.abs(c),Math.abs(d))>=1||c===d&&c===0),b=m?s?ch:dh:uh[a]??Kr;if(c===d){let N=a==="time"&&t!=="setDuration"&&c>=60?60:b.base,re=Math.max(N,Math.abs(c)*.01);o||(c=c>=0?Math.max(0,c-re):c-re),d+=re}let v=Math.max(2,Math.min(6,Math.floor(i/36))),w=d-c,C=a==="time"?ph:N=>Ad(N,b,s),L=C(w/v*(s?.95:1)),y=(s||a==="time"&&w>=180)&&c===0&&v===5?C(w/6):L,$=y*6===w?Math.min(y,L):L,T=Math.floor(c/$),u=Math.ceil(d/$),A=Array.from({length:u-T+1},(N,re)=>Number(((T+re)*$).toPrecision(15))),R=new Intl.NumberFormat(r,{maximumFractionDigits:6}),B=a==="pace"||a==="time"?n:a==="distance"?N=>R.format(N/1e3):N=>R.format(N);return{min:A[0],max:A.at(-1),step:$,ticks:A,format:B}}function rn(e){let t=e.startTime;if(typeof t!="string"||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(t))return null;try{je(t.slice(0,10))}catch{return null}let a=Date.parse(t);return Number.isFinite(a)?a:null}var hh=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});function mh(e,t){let a=rn(t),o=a!==null?hh.format(a).split(":").map(Number):[12,0,0];return Ti(e,t.date)-1+(o[0]*3600+o[1]*60+o[2])/86400}var nn=new WeakMap;function fh(e,t,a,o){return nn.has(e)||nn.set(e,[0,1].map(i=>{let r=e.filter(v=>(v.axis??0)===i);if(!r.length)return null;let n=r.flatMap(v=>v.points.flatMap(w=>t?w.sets.map(C=>v.setReading(C).value):[w.value])),{metric:c,unit:d,tick:m}=r[0],s=Ed(n,{metric:c,unit:d,zero:t,height:a,locale:o,formatTime:m});if(!s)return null;let b=s.ticks.map(s.format);return{...s,labels:b,gutter:Math.max(...b.map(v=>v.length))*7+8}})),nn.get(e)}function gh(e,t,a,o,i){let r=e.reduce((s,b)=>s+b.sets.length,0),n=Math.min(i,(o-a)*.75/Math.max(1,r)),c=Math.min(6,n/3),d=e.filter(s=>s.sets.length).map(s=>({point:s,width:s.sets.length*n,anchor:t(s.row)})),m=a;for(let s of d)s.start=Math.max(m,s.anchor-s.width/2),m=s.start+s.width+c;m=o;for(let s=d.length-1;s>=0;s--){let b=d[s];b.start=Math.min(b.start,m-b.width),m=b.start-c}return new Map(d.map(s=>[s.point,{...s,step:n}]))}function Td(e,{series:t,window:a,locale:o,label:i,missing:r,sets:n=!1,sourceLabel:c}){let{from:d,to:m,length:s}=a,b=Math.max(280,e.clientWidth),v=250,w=25,C=211,L=t.length>1&&t.some(_=>_.axis===1),y=fh(t,n,C-w,o),$=Math.max(n?43:62,y[0]?.gutter??0),T=b-(L?Math.max(62,y[1]?.gutter??0):12),u=T-$,A=_=>$+mh(d,_)*u/s,R=new Intl.DateTimeFormat(o,{day:"numeric",month:"short",timeZone:"UTC"}),B=_=>R.format(je(_)),N=t.map(_=>({..._,points:_.points.filter(U=>U.row.date>=d&&U.row.date<=m)})),re=(_,U=0)=>{let{min:ie,max:P}=y[U];return C-(_-ie)/(P-ie)*(C-w)},te=Math.min(s,Math.max(2,Math.floor(u/83))),J=Array.from({length:te},(_,U)=>{let ie=Math.round(U*(s-1)/Math.max(1,te-1)),P=$+(ie+.5)/s*u;return`<text x="${Math.max($+14,Math.min(T-17,P))}" y="238" text-anchor="middle">${fe(B(Xe(d,ie)))}</text>`}).join(""),V=N.some(_=>_.points.some(U=>n?U.sets.length:Number.isFinite(U.value)||U.coverage==="partial")),W=y[0]?0:1,K=y.map((_,U)=>_?_.ticks.map((ie,P)=>{let l=re(ie,U);return(U===W?`<line class="pa-grid" x1="${$}" x2="${T}" y1="${l}" y2="${l}"/>`:"")+`<text data-axis="${U}" data-value="${ie}" x="${U?T+5:$-5}" y="${l+4}" text-anchor="${U?"start":"end"}">${fe(_.labels[P])}</text>`}).join(""):"").join(""),q=[];function ae(_,U,ie){return`<g class="pa-mark" tabindex="0" role="button" data-reading="${q.push({text:U,id:ie.id})-1}" aria-label="${fe(U)}"><title>${fe(U)}</title>${_}</g>`}let se=new Intl.DateTimeFormat(o,{timeZone:"Europe/Prague",hour:"numeric",minute:"2-digit",second:"2-digit"}),X=Ei(o),ge=(_,U)=>{let ie=rn(_.row);return X(_.row.date)+(ie===null?"":" "+se.format(ie))+" \xB7 "+U.label},Te=N.map(_=>{let U=_.axis??0,ie=_.points,P=n?gh(ie,A,$,T,_.setLabelWidth):null,l=null;return`<g style="--pa-series:${_.color}">`+ie.map(g=>{let p=A(g.row),f=ge(g,_);if(n&&g.sets.length){let{start:k,step:E,width:I}=P.get(g);return`<path class="pa-anchor" d="M${k+I/2},${C} L${p},${C+7}"/>`+g.sets.map((M,x)=>{let D=k+x*E,F=_.setReading(M),Z=Number.isFinite(F.value),ce=y[0]?re(0):C,oe=Z?re(F.value):C+8,G=Z?Math.min(ce,oe)-(F.value===0?2:0):C+1,ee=Z?Math.max(2,Math.abs(ce-oe)):7,O=_.setLabel(M,F),pe=`<rect class="${Z?F.basis==="total"||F.basis==="measured"?"pa-bar":"pa-load-unresolved":"pa-unknown"}" x="${D}" y="${G}" width="${Math.max(.2,E*.92)}" height="${ee}" opacity="${1-x%4*.15}"/>`+(E>=Math.max(12,String(O??"\u2013").length*6)?`<text class="pa-reps" x="${D+E/2}" y="${Math.min(C,G)-5}" text-anchor="middle">${fe(O??"\u2013")}</text>`:"");return ae(pe,`${f} \xB7 ${_.setText(M,x,g.occurrence,F)}`,g.row)}).join("")}if(!n&&Number.isFinite(g.value)){let k=re(g.value,U),E=_.tick(g.value),I=l&&(!_.comparable||_.comparable(l.point,g))?`<line class="pa-line" x1="${l.x}" y1="${l.y}" x2="${p}" y2="${k}"/>`:"";l={x:p,y:k,point:g};let j=ie.length<=Math.floor(u/70)&&t.length===1?`<text x="${Math.max($+21,Math.min(T-21,p))}" y="${k-9}" text-anchor="middle">${fe(E)}</text>`:"";return I+ae(`<circle class="pa-point" cx="${p}" cy="${k}" r="4"/>`+j,`${f} \xB7 ${_.readPoint?.(g)??_.read(g.value)}`,g.row)}l=null;let S=g.coverage==="partial"?`<rect class="pa-unscaled" x="${p-3}" y="${C+3}" width="6" height="6"/>`:`<circle class="pa-unknown" cx="${p}" cy="${C+6}" r="3"/>`;return ae(S,`${f} \xB7 ${g.note??r}`,g.row)}).join("")+"</g>"}).join("");e.innerHTML=`<svg width="100%" height="${v}" viewBox="0 0 ${b} ${v}" role="group" aria-label="${fe(i)}">${K}${J}${Te}</svg>
  <p class="chart-reading pa-reading" aria-live="polite">${V?"&nbsp;":fe(r)}</p>
  ${c?`<a class="pa-reading-source" hidden data-trend-workout>${fe(c)}</a>`:""}`;let Re=e.querySelector(".pa-reading"),be=[...e.querySelectorAll("[data-reading]")],Y=e.querySelector(".pa-reading-source"),we=_=>{let{text:U,id:ie}=q[_.dataset.reading];Re.textContent=U,Y&&(Y.href="/workouts/"+encodeURIComponent(ie),Y.hidden=!1)},Se=e.querySelector("svg");Se.onclick=_=>{if(_.target.closest("[data-reading]"))return;let U,ie=12;for(let P of be){let{left:l,right:g,top:p,bottom:f}=P.firstElementChild.getBoundingClientRect(),S=Math.hypot(Math.max(l-_.clientX,_.clientX-g,0),Math.max(p-_.clientY,_.clientY-f,0));S<ie&&(U=P,ie=S)}U&&we(U)};for(let[_,U]of be.entries())U.onfocus=U.onpointerenter=U.onclick=()=>we(U),U.onkeydown=ie=>{let P={ArrowLeft:_-1,ArrowRight:_+1,Home:0,End:be.length-1}[ie.key];be[P]&&(ie.preventDefault(),be[P].focus()),["Enter"," "].includes(ie.key)&&(ie.preventDefault(),we(U))}}var vh=["en-US","cs-CZ"];function Md(e,t){return vh.includes(e)?e:(t?.[0]?.toLowerCase()||"").startsWith("cs")?"cs-CZ":"en-US"}function Dd(){try{return localStorage.getItem("ht.locale")}catch{return null}}function Pd(e){try{localStorage.setItem("ht.locale",e)}catch{}}var sn=[["foundations","Foundations","Z\xE1klady","Training summaries and workout details in both densities.","Tr\xE9ninkov\xE9 souhrny a detaily ve dvou hustot\xE1ch."],["appearance","Themes","Motivy","Compare the same components in both themes.","Porovnejte stejn\xE9 komponenty v obou motivech."],["tokens","Design tokens","Tokeny vzhledu","Values resolve in the active gallery theme.","Hodnoty odpov\xEDdaj\xED aktivn\xEDmu motivu galerie."],["typography","Typography","Typografie","Use the shared type scale and readable hierarchy.","Pou\u017E\xEDvejte spole\u010Dnou typografickou \u0161k\xE1lu a \u010Ditelnou hierarchii."],["layout","Layout and density","Rozvr\u017Een\xED a hustota","Cards reflow as space changes. Compare the same metrics at both densities.","Karty se p\u0159izp\u016Fsob\xED dostupn\xE9mu prostoru. Porovnejte stejn\xE9 metriky p\u0159i obou hustot\xE1ch."],["icons","Icons","Ikony","Inspect the shared icon sizes.","Prohl\xE9dn\u011Bte si sd\xEDlen\xE9 velikosti ikon."],["status","Status & Badges","Stavy a \u0161t\xEDtky","Compare status badges and metric deltas on different surfaces.","Porovnejte stavov\xE9 \u0161t\xEDtky a zm\u011Bny metrik na r\u016Fzn\xFDch ploch\xE1ch."],["actions","Actions & Buttons","Akce a tla\u010D\xEDtka","Web Awesome Core buttons use Hybrid Training action roles.","Tla\u010D\xEDtka Web Awesome Core pou\u017E\xEDvaj\xED ak\u010Dn\xED role Hybrid Training."],["controls","Form controls","Ovl\xE1dac\xED prvky formul\xE1\u0159\u016F","Web Awesome Core fields use a dedicated required marker.","Pole Web Awesome Core ozna\u010Duj\xED povinn\xE9 \xFAdaje samostatnou barvou."],["selects","Select and searchable select","V\xFDb\u011Br a vyhled\xE1v\xE1n\xED","Hybrid Training AppSelect handles short lists and searchable choices.","AppSelect z Hybrid Training obsluhuje kr\xE1tk\xE9 seznamy i v\xFDb\u011Br s vyhled\xE1v\xE1n\xEDm."],["dates","Calendar and date ranges","Kalend\xE1\u0159 a rozsahy dat","Use the shared calendar and validate date order with the form.","Pou\u017Eijte spole\u010Dn\xFD kalend\xE1\u0159 a ov\u011B\u0159te po\u0159ad\xED dat ve formul\xE1\u0159i."],["context","Controls in Context","Ovl\xE1dac\xED prvky v kontextu","Filter workouts, edit a period or select an exercise.","Filtrujte tr\xE9ninky, upravte obdob\xED nebo vyberte cvik."],["navigation","Navigation and selection","Navigace a v\xFDb\u011Br","Hybrid Training provides route tabs and Back Navigation. Core buttons support local modes.","Hybrid Training poskytuje naviga\u010Dn\xED z\xE1lo\u017Eky a n\xE1vrat. Tla\u010D\xEDtka Core slou\u017E\xED k m\xEDstn\xEDmu v\xFDb\u011Bru."],["overlays","Dialogs and overlays","Dialogy a p\u0159ekryvn\xE9 prvky","Return focus to the trigger or a meaningful fallback.","Vra\u0165te fokus na spou\u0161t\u011B\u010D nebo vhodn\xFD n\xE1hradn\xED prvek."],["feedback","Feedback and application states","Odezva a stavy aplikace","Distinguish empty, unavailable, partial, busy and error states.","Rozli\u0161ujte pr\xE1zdn\xE9, nedostupn\xE9, \u010D\xE1ste\u010Dn\xE9, prob\xEDhaj\xEDc\xED a chybov\xE9 stavy."],["metrics","Cards and metrics","Karty a metriky","Keep labels, values, units and provenance together.","Udr\u017Eujte popisky, hodnoty, jednotky i p\u016Fvod pohromad\u011B."],["detail","Workout detail","Detail tr\xE9ninku","Select a synthetic workout to inspect its sets, metrics and charts.","Vyberte uk\xE1zkov\xFD tr\xE9nink a prohl\xE9dn\u011Bte si s\xE9rie, metriky a grafy."],["tables","Tables, filters and pagination","Tabulky, filtry a str\xE1nkov\xE1n\xED","Hybrid Training Workout History and Imported Files use synthetic responses.","Historie tr\xE9nink\u016F a importovan\xE9 soubory Hybrid Training pou\u017E\xEDvaj\xED syntetick\xE1 data."],["analytics","Analytical data","Analytick\xE1 data","Changes show direction, with outcome left to interpretation.","Zm\u011Bny vyjad\u0159uj\xED sm\u011Br, jejich v\xFDznam z\u016Fst\xE1v\xE1 k interpretaci."],["domain","Training domain","Tr\xE9ninkov\xE1 dom\xE9na","Retain the training models and their shared rendering.","Zachovejte tr\xE9ninkov\xE9 modely a jejich spole\u010Dn\xE9 vykreslen\xED."]],Rd={en:{primary:"Primary",primaryUse:"Commit a change, such as saving a period.",secondary:"Secondary",secondaryUse:"Leave an edit without saving.",contextual:"Contextual",contextualUse:"Start a related task, such as comparing workouts.",destructive:"Destructive",destructiveUse:"Confirm a permanent action, such as deleting a file.",disabled:"Disabled",disabledUse:"Show an unavailable command, such as saving before editing.",information:"Informational",informationUse:"Show access status when viewing a shared plan.",standardSelect:"Standard AppSelect",standardUse:"Choose from a short list, such as activity types.",searchableSelect:"Searchable AppSelect",searchableUse:"Find an exercise in a long list.",single:"Workout date",singleDate:"Single date",singleDateUse:"Choose the day of a workout.",dateRange:"Period date range",routeTabs:"Route navigation tabs",routeTabsUse:"Switch between sections with separate destinations.",back:"Back to Workout History",backUse:"Open a workout from filtered history and return to the same results.",localMode:"Local mode",localModeUse:"Switch between recorded and effective values in the same view.",historyUse:"Group by sport, sort the groups, then expand a group and sort its workouts.",filesUse:"Inspect or delete a sample file using its direct row actions.",title:"Design System",nav:"Gallery sections",skip:"Skip to content",language:"Language",theme:"Appearance",light:"Light",dark:"Dark",system:"System",save:"Save changes",cancel:"Cancel",compare:"Compare workouts",remove:"Delete file",close:"Close",working:"Saving",input:"Period name",search:"Search exercises",emptySearch:"No matching exercises.",choice:"Choose an exercise",sport:"Activity type",all:"All activities",running:"Running",strength:"Strength training",bike:"Cycling",squat:"Barbell squat",press:"Dumbbell bench press",row:"Seated cable row",notes:"Training notes",checked:"Include archived files",switch:"Show physiological data",views:"Summary scope",start:"First day",end:"Last day",pick:"Choose a date",previousMonth:"Previous month",nextMonth:"Next month",invalid:"Enter a name and a valid date range.",saved:"Sample period saved.",overview:"Overview",details:"Details",recorded:"Recorded",corrected:"Corrected",effective:"Effective",derived:"Derived",dialog:"Open information dialog",dialogTitle:"About the sample",example:"This example uses synthetic data.",confirm:"Permanently delete this file?",consequence:"The sample archive will no longer contain this original.",deleted:"Sample file removed.",more:"More information",error:"Activities could not be loaded.",retry:"Retry",ready:"Activities loaded.",loading:"Loading activities\u2026",none:"No activities yet.",noPeriod:"No recorded data in this period.",missing:"Heart-rate measurements unavailable.",partial:"Partial coverage \xB7 2 of 3 sets",sync:"Synchronization pending",volume:"Training volume",distance:"Distance",pace:"Pace",current:"Current",reference:"Reference",change:"Change",metric:"Measurement",history:"Workout History",files:"Imported Files",activity:"Activity",duration:"Duration",source:"Acquisition source",actions:"Actions",menu:"Actions for",origin:"Manual import",noMatch:"No matching activities.",unavailable:"Unavailable",access:"Editing access",readOnly:"Read-only",signedIn:"Authenticated example",download:"Inspect original",week:"Week",minutes:"min",noImports:"No imports",unnamed:"Unnamed",undated:"Undated",set:"Set",reps:"reps",next:"Next week",previous:"Previous week",today:"This week",chooseWeek:"Choose week",note:"Changes are local to this gallery.",active:"Active filter",finished:"Processed"},cs:{primary:"Prim\xE1rn\xED",primaryUse:"Potvr\u010Fte zm\u011Bnu, nap\u0159\xEDklad ulo\u017Een\xED obdob\xED.",secondary:"Sekund\xE1rn\xED",secondaryUse:"Ukon\u010Dete \xFApravu bez ulo\u017Een\xED.",contextual:"Kontextov\xE1",contextualUse:"Spus\u0165te souvisej\xEDc\xED \xFAlohu, nap\u0159\xEDklad porovn\xE1n\xED tr\xE9nink\u016F.",destructive:"Destruktivn\xED",destructiveUse:"Potvr\u010Fte nevratnou akci, nap\u0159\xEDklad smaz\xE1n\xED souboru.",disabled:"Nedostupn\xE1",disabledUse:"Zobrazte nedostupn\xFD p\u0159\xEDkaz, nap\u0159\xEDklad ulo\u017Een\xED p\u0159ed \xFApravou.",information:"Informa\u010Dn\xED",informationUse:"Zobrazte opr\xE1vn\u011Bn\xED p\u0159i prohl\xED\u017Een\xED sd\xEDlen\xE9ho pl\xE1nu.",standardSelect:"Standardn\xED AppSelect",standardUse:"Vyberte polo\u017Eku z kr\xE1tk\xE9ho seznamu, nap\u0159\xEDklad typ aktivity.",searchableSelect:"AppSelect s vyhled\xE1v\xE1n\xEDm",searchableUse:"Najd\u011Bte cvik v dlouh\xE9m seznamu.",single:"Datum tr\xE9ninku",singleDate:"Jedno datum",singleDateUse:"Vyberte den tr\xE9ninku.",dateRange:"Rozsah tr\xE9ninkov\xE9ho obdob\xED",routeTabs:"Naviga\u010Dn\xED z\xE1lo\u017Eky",routeTabsUse:"P\u0159ech\xE1zejte mezi samostatn\xFDmi sekcemi.",back:"Zp\u011Bt do historie tr\xE9nink\u016F",backUse:"Otev\u0159ete tr\xE9nink z filtrovan\xE9 historie a vra\u0165te se ke stejn\xFDm v\xFDsledk\u016Fm.",localMode:"M\xEDstn\xED re\u017Eim",localModeUse:"P\u0159ep\xEDnejte mezi zaznamenan\xFDmi a efektivn\xEDmi hodnotami v jednom zobrazen\xED.",historyUse:"Seskupte aktivity podle sportu, se\u0159a\u010Fte skupiny a pot\xE9 rozbalte skupinu a se\u0159a\u010Fte jej\xED tr\xE9ninky.",filesUse:"Prohl\xE9dn\u011Bte nebo sma\u017Ete uk\xE1zkov\xFD soubor p\u0159\xEDmo z jeho \u0159\xE1dku.",title:"Design syst\xE9m",nav:"Sekce galerie",skip:"P\u0159esko\u010Dit na obsah",language:"Jazyk",theme:"Vzhled",light:"Sv\u011Btl\xFD",dark:"Tmav\xFD",system:"Syst\xE9mov\xFD",save:"Ulo\u017Eit zm\u011Bny",cancel:"Zru\u0161it",compare:"Porovnat tr\xE9ninky",remove:"Smazat soubor",close:"Zav\u0159\xEDt",working:"Ukl\xE1d\xE1n\xED",input:"N\xE1zev tr\xE9ninkov\xE9ho obdob\xED",search:"Vyhledat cvik",emptySearch:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED cviky.",choice:"Vyberte cvik",sport:"Typ aktivity",all:"V\u0161echny aktivity",running:"B\u011Bh",strength:"Silov\xFD tr\xE9nink",bike:"Cyklistika",squat:"D\u0159ep s velkou \u010Dinkou",press:"Tlaky s jednoru\u010Dkami na lavici",row:"P\u0159\xEDtahy kladky vsed\u011B",notes:"Tr\xE9ninkov\xE9 pozn\xE1mky",checked:"Zahrnout archivovan\xE9 soubory",switch:"Zobrazit fyziologick\xE1 m\u011B\u0159en\xED",views:"Rozsah p\u0159ehledu",start:"Prvn\xED den obdob\xED",end:"Posledn\xED den obdob\xED",pick:"Vybrat datum",previousMonth:"P\u0159edchoz\xED m\u011Bs\xEDc",nextMonth:"N\xE1sleduj\xEDc\xED m\u011Bs\xEDc",invalid:"Zadejte n\xE1zev a platn\xFD rozsah dat.",saved:"Uk\xE1zkov\xE9 obdob\xED bylo ulo\u017Eeno.",overview:"P\u0159ehled",details:"Podrobnosti",recorded:"Zaznamenan\xE9",corrected:"Opraven\xE9",effective:"Efektivn\xED",derived:"Odvozen\xE9",dialog:"Otev\u0159\xEDt informa\u010Dn\xED dialog",dialogTitle:"O uk\xE1zce",example:"Tato uk\xE1zka pou\u017E\xEDv\xE1 syntetick\xE1 data.",confirm:"Trvale smazat tento soubor?",consequence:"Uk\xE1zkov\xFD archiv u\u017E nebude obsahovat tento origin\xE1l.",deleted:"Uk\xE1zkov\xFD soubor byl odstran\u011Bn.",more:"Dal\u0161\xED informace",error:"Aktivity se nepoda\u0159ilo na\u010D\xEDst.",retry:"Zkusit znovu",ready:"Aktivity byly na\u010Dteny.",loading:"Na\u010D\xEDt\xE1n\xED aktivit\u2026",none:"Zat\xEDm \u017E\xE1dn\xE9 aktivity.",noPeriod:"V tomto obdob\xED nejsou \u017E\xE1dn\xE1 data.",missing:"M\u011B\u0159en\xED srde\u010Dn\xED frekvence nejsou k dispozici.",partial:"\u010C\xE1ste\u010Dn\xE9 pokryt\xED \xB7 2 ze 3 s\xE9ri\xED",sync:"\u010Cek\xE1 na synchronizaci",volume:"Tr\xE9ninkov\xFD objem",distance:"Vzd\xE1lenost",pace:"Tempo",current:"Aktu\xE1ln\xED tr\xE9nink",reference:"Referen\u010Dn\xED tr\xE9nink",change:"Zm\u011Bna",metric:"M\u011B\u0159en\xED",history:"Historie tr\xE9nink\u016F",files:"Importovan\xE9 soubory",activity:"Aktivita",duration:"D\xE9lka trv\xE1n\xED",source:"Zdroj souboru",actions:"Akce",menu:"Akce pro",origin:"Ru\u010Dn\xED import",noMatch:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED aktivity.",unavailable:"Nedostupn\xE9",access:"P\u0159\xEDstup k \xFAprav\xE1m",readOnly:"Pouze pro \u010Dten\xED",signedIn:"P\u0159\xEDklad p\u0159ihl\xE1\u0161en\xE9ho u\u017Eivatele",download:"Prohl\xE9dnout origin\xE1l",week:"T\xFDden",minutes:"min",noImports:"Bez import\u016F",unnamed:"Bez n\xE1zvu",undated:"Bez data",set:"S\xE9rie",reps:"opakov\xE1n\xED",next:"Dal\u0161\xED t\xFDden",previous:"P\u0159edchoz\xED t\xFDden",today:"Tento t\xFDden",chooseWeek:"Vybrat t\xFDden",note:"Zm\u011Bny plat\xED jen v t\xE9to galerii.",active:"Aktivn\xED filtr",finished:"Zpracov\xE1no"}};function Fd(e,t){let a=e==="cs-CZ",o=(s,b)=>a?b:s,i=new Intl.NumberFormat(e),r=[[o("Dumbbell bench press","Tlaky s jednoru\u010Dkami na lavici"),"4 \xD7 8",28],[o("Seated cable row","P\u0159\xEDtahy kladky vsed\u011B"),"4 \xD7 10",55],[o("Lat pulldown","Stahov\xE1n\xED horn\xED kladky"),"4 \xD7 10",50]],n={label:t.volume,value:i.format(5992),unit:"kg"},c={...n,label:t.current},d={...n,value:i.format(5720),label:t.reference,context:o("Previous Upper Body A","P\u0159edchoz\xED tr\xE9nink Upper Body A")},m={label:o("\u2191 +4.8%","\u2191 +4,8 %"),context:o("vs. previous session","oproti minul\xE9mu tr\xE9ninku"),tone:"info",variant:"on-expressive"};return`<div class="ht-foundations ht-stack">
    <div class="ht-grid">
      <article class="ht-surface" data-surface="highlight" data-accent="strength">
        ${Xa(t.strength,{activity:"strength",variant:"on-expressive"})}
        <h3 class="ht-section-heading">Upper Body A</h3>
        <dl class="ht-metric-group" data-layout="summary">
          ${Ze({...n,emphasis:"summary",delta:m})}
          ${Ze({label:t.duration,value:"52:18"})}
          ${Ze({label:o("Working sets","Pracovn\xED s\xE9rie"),value:"12",context:o("112 repetitions","112 opakov\xE1n\xED")})}
        </dl>
      </article>
      <article class="ht-surface" data-surface="highlight" data-accent="running">
        ${Xa(t.running,{activity:"running",variant:"on-expressive"})}
        <h3 class="ht-section-heading">${o("Tempo run","Tempov\xFD b\u011Bh")}</h3>
        <dl class="ht-metric-group" data-layout="summary">
          ${Ze({label:t.pace,value:"4:57",unit:"/km",emphasis:"summary"})}
          ${Ze({label:t.duration,value:"44:30"})}
          ${Ze({label:o("Average heart rate","Pr\u016Fm\u011Brn\xFD tep"),value:"157",unit:o("bpm","tep\u016F/min"),delta:{label:o("\u2193 3 bpm","\u2193 3 tepy/min"),context:o("at the same pace","p\u0159i stejn\xE9m tempu"),tone:"positive",variant:"on-expressive"}})}
        </dl>
      </article>
      <article class="ht-surface" data-surface="highlight" data-accent="recovery">
        ${Xa(o("Recovery","Regenerace"),{activity:"recovery",variant:"on-expressive"})}
        <h3 class="ht-section-heading">${o("Morning readiness","Rann\xED p\u0159ipravenost")}</h3>
        <dl class="ht-metric-group" data-layout="paired">
          ${Ze({label:o("Readiness","P\u0159ipravenost"),value:"76",unit:"/ 100",emphasis:"summary",delta:{label:"\u2193 6",context:o("points vs. baseline","bod\u016F oproti norm\xE1lu"),tone:"negative",variant:"on-expressive"}})}
          ${Ze({label:o("Resting heart rate","Klidov\xFD tep"),value:"53",unit:o("bpm","tep\u016F/min")})}
        </dl>
      </article>
      <article class="ht-surface" data-surface="highlight" data-accent="analytics">
        ${Xa(o("Analytics","Analytika"),{activity:"analytics",variant:"on-expressive"})}
        <h3 class="ht-section-heading">${o("Upper Body A volume comparison","Porovn\xE1n\xED objemu Upper Body A")}</h3>
        <dl class="ht-metric-group" data-layout="paired">
          ${Ze({...c,emphasis:"summary",delta:m})}
          ${Ze(d)}
        </dl>
      </article>
    </div>
    <article class="ht-surface" data-density="compact">
      <h3 class="ht-section-heading">${o("Upper Body A workout detail","Detail tr\xE9ninku Upper Body A")}</h3>
      <wa-tab-group class="ht-local-tabs" aria-label="${t.views}">
        <wa-tab slot="nav" panel="working-sets" active>${o("Working sets","Pracovn\xED s\xE9rie")}</wa-tab>
        <wa-tab slot="nav" panel="session-comparison">${o("Session comparison","Porovn\xE1n\xED tr\xE9nink\u016F")}</wa-tab>
        <wa-tab-panel name="working-sets" active>
          <table class="foundation-sets ht-dense">
            <thead><tr><th scope="col">${o("Exercise","Cvik")}</th><th scope="col">${o("Sets \xD7 reps","S\xE9rie \xD7 opakov\xE1n\xED")}</th><th scope="col">${o("Load","Z\xE1t\u011B\u017E")}</th></tr></thead>
            <tbody>${r.map(([s,b,v])=>`<tr><th scope="row">${s}</th><td>${b}</td><td>${v} kg</td></tr>`).join("")}</tbody>
          </table>
          <p class="ht-info-row">${o("Dumbbell loads are listed per hand.","Z\xE1t\u011B\u017E jednoru\u010Dek je uvedena pro jednu ruku.")}</p>
        </wa-tab-panel>
        <wa-tab-panel name="session-comparison">
          <dl class="ht-metric-group" data-layout="paired">
            ${Ze({...c,delta:{label:"\u2191 +"+i.format(272)+" kg",tone:"info"}})}
            ${Ze(d)}
          </dl>
        </wa-tab-panel>
      </wa-tab-group>
    </article>
    <section class="ht-surface foundation-density" aria-labelledby="density-heading">
        <h3 id="density-heading" class="ht-section-heading">${o("Density","Hustota")}</h3>
        <div class="ht-grid">${["comfortable","compact"].map(s=>`<div class="ht-surface" data-density="${s}" data-surface="subtle">
          <h4 class="ht-card-heading">${s==="compact"?o("Compact","Kompaktn\xED"):o("Comfortable","Standardn\xED")}</h4>
          <dl class="ht-metric-group">${Ze(n)}</dl>
        </div>`).join("")}</div>
    </section>
  </div>`}function Id(e,t){let a=(d,m)=>e==="cs-CZ"?m:d,o=[["neutral",a("Manual entry","Ru\u010Dn\xED z\xE1znam")],["info",a("Sync pending","\u010Cek\xE1 na synchronizaci")],["positive",a("Synced","Synchronizov\xE1no")],["warning",a("Partial data","Ne\xFApln\xE1 data")],["negative",a("Import failed","Import se nezda\u0159il")]],i=[["strength",t.strength],["running",t.running],["recovery",a("Recovery","Regenerace")],["analytics",a("Analytics","Analytika")]],r=(d,m,s)=>Xa(m,{activity:d,variant:s}),n=d=>`<div class="foundation-cluster">${o.map(([m,s])=>Jt(s,{tone:m,variant:d})).join("")}</div>`,c=d=>`<article class="ht-surface" data-ht-theme-scope data-theme="${d}" data-density="compact">
    <h4 class="ht-card-heading">${t[d]}</h4>
    ${n("solid")}
    <div class="foundation-cluster">${i.map(([m,s])=>r(m,s,"solid")).join("")}</div>
  </article>`;return`<div class="ht-foundations ht-stack">
    <section class="ht-stack" aria-labelledby="status-solid-heading">
      <h3 id="status-solid-heading" class="ht-section-heading">${a("Solid on neutral surfaces","Syt\xE9 \u0161t\xEDtky na neutr\xE1ln\xEDch ploch\xE1ch")}</h3>
      <div class="ht-grid">${c("light")}${c("dark")}</div>
    </section>
    <section class="ht-stack" aria-labelledby="status-expressive-heading">
      <h3 id="status-expressive-heading" class="ht-section-heading">${a("On-expressive on gradients","Kontrastn\xED \u0161t\xEDtky na p\u0159echodech")}</h3>
      <div class="ht-grid">${i.map(([d,m])=>`<article class="ht-surface" data-surface="highlight" data-accent="${d}" data-density="compact">
        <h4 class="ht-card-heading">${m}</h4>${n("on-expressive")}
        ${r(d,m,"on-expressive")}
        <dl class="ht-metric-group">${Ze({label:a("Readiness","P\u0159ipravenost"),value:"76",unit:"/ 100",delta:{label:"\u2193 6",tone:"negative",variant:"on-expressive"}})}</dl>
      </article>`).join("")}</div>
    </section>
    <article class="ht-surface" data-density="compact">
      <h3 class="ht-section-heading">${a("Metric deltas","Zm\u011Bny metrik")}</h3>
      <dl class="ht-metric-group">
        ${Ze({label:a("Average heart rate","Pr\u016Fm\u011Brn\xFD tep"),value:"157",unit:a("bpm","tep\u016F/min"),delta:{label:"\u2193 3",tone:"positive",context:a("at the same pace","p\u0159i stejn\xE9m tempu")}})}
        ${Ze({label:a("Readiness","P\u0159ipravenost"),value:"76",unit:"/ 100",delta:{label:"\u2193 6",tone:"negative",context:a("points vs. baseline","bod\u016F oproti norm\xE1lu")}})}
        ${Ze({label:t.volume,value:new Intl.NumberFormat(e).format(5992),unit:"kg",delta:{label:"\u2191 +272 kg",tone:"info",context:a("vs. previous session","oproti minul\xE9mu tr\xE9ninku")}})}
      </dl>
      <p class="ht-dense">${a("Upper Body A \xB7 12 sets \xB7 112 repetitions","Upper Body A \xB7 12 s\xE9ri\xED \xB7 112 opakov\xE1n\xED")}</p>
    </article>
  </div>`}var bh=[["Identity and activities","Identita a aktivity","backgroundColor",["--ht-identity-ocean","--ht-activity-strength","--ht-activity-running","--ht-activity-recovery","--ht-data-analytics"]],["Surfaces and text","Plochy a text","backgroundColor",["--ht-surface-canvas","--ht-surface-base","--ht-surface-card","--ht-surface-quiet","--ht-ink","--ht-ink-quiet","--ht-border","--ht-focus"]],["Solid status colors","Barvy syt\xFDch stav\u016F","backgroundColor",["neutral","info","positive","warning","negative"].flatMap(e=>["fill","ink"].map(t=>`--ht-status-${e}-solid-${t}`))],["Badge colors","Barvy \u0161t\xEDtk\u016F","backgroundColor",["--ht-badge-activity-ink","--ht-badge-on-strength-fill","--ht-badge-on-running-fill","--ht-badge-on-recovery-fill","--ht-badge-on-analytics-fill","--ht-badge-on-expressive-ink","--ht-badge-on-expressive-border"]],["Badge spacing","Rozestupy \u0161t\xEDtk\u016F","length",["--ht-badge-padding-inline","--ht-badge-padding-block"]],["Badge typography","Typografie \u0161t\xEDtk\u016F","font",["--ht-badge-font"]],["Badge weight","V\xE1ha p\xEDsma \u0161t\xEDtk\u016F","raw",["--ht-badge-weight"]],["Typography roles","Typografick\xE9 role","font",["--ht-type-page","--ht-type-section","--ht-type-card","--ht-type-body","--ht-type-dense","--ht-type-label","--ht-type-metric","--ht-type-metric-compact","--ht-type-metric-summary"]],["Spacing and grid","Rozestupy a m\u0159\xED\u017Eka","length",["--space-1","--space-2","--space-3","--space-4","--space-5","--space-6","--ht-foundation-section-gap","--ht-foundation-card-gap","--ht-layout-card-min","--ht-layout-metric-min","--ht-layout-paired-metric-min","--ht-layout-paired-max"]],["Density","Hustota","length",["--ht-density-comfortable-padding","--ht-density-comfortable-gap","--ht-density-comfortable-control","--ht-density-compact-padding","--ht-density-compact-gap","--ht-density-compact-control","--ht-control-touch"]],["Corners and elevation","Rohy a st\xEDny","raw",["--ht-radius-card","--ht-radius-inset","--ht-radius-badge","--radius-control","--radius-dialog","--ht-elevation-summary","--shadow-panel","--shadow-menu"]]];function _d(e,t){let a=(s,b)=>e==="cs-CZ"?b:s,o=new Intl.NumberFormat(e),i={label:t.pace,value:"4:57",unit:"/km"},r={label:t.volume,value:o.format(5992),unit:"kg"},n=s=>`<article class="ht-surface theme-sample" data-ht-theme-scope data-theme="${s}">
    <h3 class="ht-section-heading">${t[s]}</h3>
    <div class="ht-surface" data-density="compact">
      <h4 class="ht-card-heading">${a("Tempo run","Tempov\xFD b\u011Bh")}</h4>
      <dl class="ht-metric-group" data-layout="paired">${Ze(i)}
        ${Ze({label:t.duration,value:"44:30"})}
      </dl>
      ${Jt(a("Synced","Synchronizov\xE1no"),{tone:"positive"})}
    </div>
    <p class="ht-info-row">${a("Heart rate recorded for the full session.","Tep byl zaznamen\xE1n po celou dobu tr\xE9ninku.")}</p>
  </article>`,c=bh.map(([s,b,v,w])=>`<section class="ht-surface">
    <h3 class="ht-card-heading">${a(s,b)}</h3>
    <dl class="foundation-token-list">${w.map(C=>`<div>
      <dt><code>${C}</code></dt>
      <dd>${v==="backgroundColor"?`<span class="foundation-swatch" aria-hidden="true" style="background:var(${C})"></span>`:""}
        <code data-token="${C}" data-kind="${v}"></code></dd>
    </div>`).join("")}</dl>
  </section>`).join(""),d=["strength","running"].map(s=>`<section class="ht-surface" data-surface="highlight" data-accent="${s}">
    <h3 class="ht-card-heading">On-expressive \xB7 ${t[s]}</h3>
    <dl class="foundation-token-list">${["neutral","info","positive","warning","negative"].map(b=>`<div>
      <dt>${Jt(b,{tone:b,variant:"on-expressive"})}</dt>
      <dd><code data-badge-colors></code></dd>
    </div>`).join("")}</dl>
  </section>`).join(""),m=(s,b,v)=>`<article class="ht-surface" data-density="${s}" ${v}>
    <h3 class="ht-section-heading">${b}</h3>
    <h4 class="ht-card-heading">Upper Body A</h4>
    <dl class="ht-metric-group" data-layout="paired">${Ze(r)}
      ${Ze({label:a("Working sets","Pracovn\xED s\xE9rie"),value:"12"})}
    </dl>
    <p class="ht-label">${a("112 repetitions \xB7 3 exercises","112 opakov\xE1n\xED \xB7 3 cviky")}</p>
  </article>`;return{appearance:`<div class="ht-foundations ht-stack">
      <p class="ht-body">${a("Choose Light, Dark or System in the gallery header.","Sv\u011Btl\xFD, tmav\xFD nebo syst\xE9mov\xFD vzhled vyberete v z\xE1hlav\xED galerie.")}</p>
      <div class="ht-grid">${n("light")}${n("dark")}</div>
    </div>`,tokens:`<div class="ht-foundations ht-grid">${c}${d}</div>`,typography:`<article class="ht-surface">
      <h3 class="ht-page-title">Upper Body A</h3>
      <h4 class="ht-section-heading">${a("Session overview","P\u0159ehled tr\xE9ninku")}</h4>
      <h5 class="ht-card-heading">${a("Working sets","Pracovn\xED s\xE9rie")}</h5>
      <p class="ht-body">${a("Three exercises in the recorded session.","Z\xE1znam tr\xE9ninku obsahuje t\u0159i cviky.")}</p>
      <dl class="ht-metric-group" data-layout="paired">${Ze({...r,emphasis:"summary"})}</dl>
      <p class="ht-dense">${a("Dumbbell bench press","Tlaky s jednoru\u010Dkami na lavici")} \xB7 4 \xD7 8 \xB7 28 kg</p>
      <p class="ht-label">${a("Load per hand","Z\xE1t\u011B\u017E pro jednu ruku")}</p>
    </article>`,layout:`<div class="ht-foundations ht-grid">
      ${m("comfortable",a("Comfortable","Standardn\xED"),"")}
      ${m("compact",a("Compact","Kompaktn\xED"),'data-surface="subtle"')}
    </div>`}}function Od(e){let t=getComputedStyle(e),a=document.createElement("span");a.hidden=!0,e.append(a);for(let o of e.querySelectorAll("[data-token]")){let{token:i,kind:r}=o.dataset,n=t.getPropertyValue(i).trim();if(r==="backgroundColor")a.style.backgroundColor=`var(${i})`,o.textContent=getComputedStyle(a).backgroundColor;else if(r==="font"){a.style.font=`var(${i})`;let{fontSize:c,lineHeight:d,fontFamily:m}=getComputedStyle(a);o.textContent=`${c} / ${d} \xB7 ${m.split(",")[0].replaceAll('"',"")}`}else r==="length"?(a.style.marginLeft=`var(${i})`,o.textContent=getComputedStyle(a).marginLeft):o.textContent=n}a.remove();for(let o of e.querySelectorAll("[data-badge-colors]")){let{backgroundColor:i,color:r}=getComputedStyle(o.closest("div").querySelector(".ht-indicator"));o.textContent=`${i} / ${r}`}}var ro=[{id:"tempo",workoutName:"Tempo Run",name:"Tempo Run",type:"run",date:"2026-11-12",durationMin:44.5,sport:"running"},{id:"deadlift",workoutName:"Deadlift",name:"Deadlift",type:"strength",date:"2026-11-10",durationMin:52,sport:"strength"},{id:"ride",workoutName:"Easy Ride",name:"Easy Ride",type:"cycling",date:"2026-11-09",durationMin:36,sport:"bike"}],yh=pd(),bt=Md(Dd(),navigator.languages),ln,he=e=>document.getElementById(e);async function jd(){ln?.abort(),he("calendar").close(),ln=new AbortController;let{signal:e}=ln,t=await Sd(bt);if(e.aborted)return;let a=(x,D,F)=>x.addEventListener(D,F,{signal:e}),o=(x,D)=>a(he(x),"click",D),i=bt==="cs-CZ",r=Rd[i?"cs":"en"],n=(x,D)=>new Intl.NumberFormat(bt,{style:"unit",unit:D,maximumFractionDigits:2}).format(x);document.documentElement.lang=bt,he("skip").textContent=r.skip;let c=(x,D)=>`<div class="ht-field"><label for="${x}">${D}</label><div data-select="${x}"></div></div>`,d=(x,D,F,Z,ce,oe)=>{let G=Ve({id:x,label:D,options:F,value:Z,onChange:ce,search:oe,placeholder:oe?r.choice:"\u2014"});return document.querySelector(`[data-select="${x}"]`).append(G),G},m=x=>x.map(D=>({value:D,label:r[D]}));he("masthead").innerHTML=`<div><p>Hybrid Training</p><h1 class="ht-page-title">${r.title}</h1></div>
    <div class="wa-cluster">${c("language",r.language)}${c("appearance-control",r.theme)}</div>`,he("sections").setAttribute("aria-label",r.nav),he("sections").innerHTML=sn.map(([x,D,F])=>`<a href="#${x}" data-section="${x}">${i?F:D}</a>`).join("");let s=(x,D,F=!1)=>`<div class="ht-field administration"><label for="${x}">${r[x]}${F?' <span class="required-marker" aria-hidden="true">*</span>':""}</label><div class="date-input">
    <input id="${x}" value="${D}" ${F?"required":""} inputmode="numeric" placeholder="YYYY-MM-DD" aria-describedby="form-alert">
    ${Io(r.pick+" \xB7 "+r[x],x)}</div></div>`,b=(x,D,F)=>`<div class="variant"><strong>${x}</strong><p>${D}</p>${F}</div>`,v=[{href:"#sample-history",label:r.history,icon:Pe.workouts},{href:"#sample-archive",label:r.files,icon:Pe.import}],w=(x,D,F)=>`<wa-card class="metric"><div class="wa-stack wa-gap-2xs"><span>${x}</span>
    <strong>${D}</strong><small>${F}</small></div></wa-card>`,C=(x,D,F,Z=!1)=>`<wa-dialog id="${x}" label="${D}" ${Z?"":"light-dismiss"}>
    <p>${F}</p><div slot="footer" class="wa-cluster">${Ee(r.cancel,"secondary",{id:x+"-cancel"})}
    ${Ee(Z?r.remove:r.close,Z?"destructive":"primary",{id:x+"-confirm"})}</div></wa-dialog>`,L=_d(bt,r),y=i?"Otev\u0159\xEDt podrobnosti":"Open details",$={foundations:Fd(bt,r),status:Id(bt,r),appearance:L.appearance,tokens:L.tokens,typography:L.typography,layout:L.layout,icons:`<div class="wa-cluster">${["standard","compact","dense"].map((x,D)=>`<span class="icon-sample" data-icon-size="${x}">${Pe.compare} ${[20,16,14][D]} px</span>`).join("")}</div>`,actions:`<div class="wa-stack"><div class="wa-grid">
      ${b(r.primary,r.primaryUse,Ee(r.save,"primary",{id:"demo-save"}))}
      ${b(r.secondary,r.secondaryUse,Ee(r.cancel,"secondary",{id:"demo-cancel"}))}
      ${b(i?"Nen\xE1padn\xE9":"Ghost",i?"Vedlej\u0161\xED akce.":"Use for a low-emphasis action.",Ee(r.details,"subtle",{id:"demo-ghost"}))}
      ${b(i?"Pouze ikona":"Icon only",i?"P\u0159\xEDstupn\xFD popisek.":"Provide an accessible label.",Ee(y,"secondary",{id:"icon-example",icon:Pe.compare})+`<wa-tooltip for="icon-example">${y}</wa-tooltip>`)}
      ${b(r.destructive,r.destructiveUse,Ee(i?"Smazat z\xE1znam":"Delete record","destructive",{id:"remove-example"}))}
      </div><span id="action-feedback" role="status"></span>
      ${b(r.disabled,r.disabledUse,Ee(r.save,"primary",{disabled:!0,id:"disabled-example"}))}
      <div class="wa-cluster">${Ee(i?"P\u0159idat":"Add","primary",{icon:Pe.add,id:"demo-add"})}
      ${Ee(i?"Upravit":"Edit","subtle",{icon:Pe.edit,id:"demo-edit"})}
      ${Ee(r.remove,"destructive",{icon:Pe.delete,id:"demo-delete"})}
      ${Ee(i?"Obnovit":"Refresh","subtle",{icon:Pe.repeat,disabled:!0})}
      ${Ee(i?"Nastaven\xED":"Settings","subtle",{icon:Pe.administration,id:"demo-settings"})}
      ${Ee(r.save,"primary",{trailingIcon:Pe.chevron,id:"demo-save-menu"})}</div>
      <wa-popover for="demo-save-menu">${Ee(i?"Ulo\u017Eit zm\u011Bny":"Save changes","subtle",{id:"demo-save-option"})}</wa-popover>
      <wa-popover for="demo-settings">${r.example}</wa-popover>
      ${Ee(r.working,"primary",{loading:!0,id:"loading-example"})}
      <wa-switch id="access-control">${r.access}</wa-switch><div id="access-sample" class="wa-cluster"></div></div>`,controls:`<div class="wa-grid"><wa-input label="${r.input}" required></wa-input><wa-input label="${r.input}" value="2026" readonly></wa-input>
      <wa-input type="number" label="${i?"Opakov\xE1n\xED":"Repetitions"}" min="0"></wa-input>
      <wa-input label="${r.input}" disabled></wa-input><wa-input label="${r.input}" value="2026" data-valid></wa-input>
      <wa-textarea rows="2" label="${r.notes}"></wa-textarea><wa-checkbox checked required>${r.checked}</wa-checkbox>
      <wa-checkbox indeterminate>${i?"\u010C\xE1ste\u010Dn\xFD v\xFDb\u011Br":"Partial selection"}</wa-checkbox>
      <wa-checkbox disabled>${r.disabled}</wa-checkbox><wa-switch checked disabled>${r.disabled}</wa-switch>
      <wa-switch checked>${r.switch}</wa-switch><wa-radio-group label="${r.views}" value="recorded" required>
      <wa-radio value="recorded">${r.recorded}</wa-radio><wa-radio value="effective">${r.effective}</wa-radio></wa-radio-group></div>`,selects:`<div class="wa-grid">${b(r.standardSelect,r.standardUse,c("static-select",r.sport))}
      ${b(r.searchableSelect,r.searchableUse,c("exercise-search",r.search))}</div>`,dates:`<div class="wa-stack">${b(r.singleDate,r.singleDateUse,s("single","2026-11-12"))}
</div>`,context:`<div class="wa-stack"><h3>${r.history}</h3><div id="v3-history-example" class="workout-management"></div>
      <form id="period" novalidate class="wa-stack"><h3>${i?"\xDAprava obdob\xED":"Edit period"}</h3><div class="wa-grid"><wa-input id="period-name" name="name" label="${r.input}" required></wa-input>
      ${s("start","2026-11-01",!0)}${s("end","2026-11-30",!0)}</div><div class="wa-cluster">${Ee(r.cancel,"secondary",{id:"reset-period"})}
      ${Ee(r.save,"primary",{id:"save-period",type:"submit"})}</div><div id="form-alert" role="alert"></div><div id="form-status" role="status"></div></form>
      <h3>${i?"V\xFDb\u011Br cviku":"Exercise selection"}</h3>
      ${c("context-exercise",r.search)}<div class="wa-cluster">${Ee(i?"Zru\u0161it v\xFDb\u011Br":"Clear selection","subtle",{id:"clear-exercise"})}</div></div>`,navigation:`<div class="wa-stack">${b(r.routeTabs,r.routeTabsUse,'<div id="nav-example"></div><p id="nav-route" role="status"></p>')}
      ${b(r.back,r.backUse,`<a href="#tables">${r.history}</a>`)}
      ${b(r.localMode,r.localModeUse,`<wa-button-group label="${r.views}"><wa-button aria-pressed="true" data-mode>${r.recorded}</wa-button><wa-button aria-pressed="false" data-mode>${r.effective}</wa-button></wa-button-group>`)}
      <wa-details summary="${r.details}">${r.example}</wa-details><wa-accordion><wa-accordion-item label="${r.notes}">${r.example}</wa-accordion-item></wa-accordion></div>`,overlays:`<div class="wa-cluster">${Ee(r.dialog,"secondary",{id:"open-info"})}${Ee(r.more,"subtle",{id:"popover-trigger"})}
      <wa-popover for="popover-trigger">${r.example}</wa-popover></div>
      ${C("info",r.dialogTitle,r.example)}${C("confirm",r.confirm,r.consequence,!0)}`,feedback:`<div class="wa-stack">
      <wa-callout variant="danger"><span role="alert">${r.error}</span> ${Ee(r.retry,"secondary",{id:"retry"})}</wa-callout>
      <div id="busy-example" role="status"></div><wa-skeleton effect="pulse" aria-hidden="true"></wa-skeleton>
      <wa-progress-bar value="66" aria-label="${r.sync}"></wa-progress-bar>
      <div class="wa-cluster">${Jt(r.sync)}${Jt(r.partial,{tone:"warning"})}</div>
      ${Ee(r.ready,"secondary",{id:"toast-example"})}<wa-toast id="toast"></wa-toast><wa-callout>${r.none}</wa-callout><wa-callout>${r.noPeriod}</wa-callout><wa-callout variant="warning">${r.missing}</wa-callout></div>`,metrics:`<div class="wa-grid">${w(r.volume,n(3420,"kilogram"),r.effective)}${w(r.distance,n(7.5,"kilometer"),r.recorded)}
      ${w(r.pace,"5:12 / km",r.derived)}</div>`,tables:`<div class="wa-stack"><h3 id="sample-history" tabindex="-1">${r.history}</h3><p>${r.historyUse}</p><div id="history-table"></div><div id="history-detail" hidden></div>
      <h3 id="sample-archive" tabindex="-1">${r.files}</h3><p>${r.filesUse}</p><div id="files-table" class="administration"></div>
      <div id="v3-workout-management" class="workout-management"><div id="v3-shell-example" class="application-shell" data-embedded><header class="shell-bar"></header></div><div id="v3-import-example"></div>
      <div id="v3-administration-example"></div></div></div>`,detail:`<div class="wa-cluster">${Ee(i?"P\u016Fvodn\xED silov\xFD tr\xE9nink":"Original strength","secondary",{id:"demo-strength-detail"})}
      ${Ee(i?"Standardizovan\xFD silov\xFD tr\xE9nink":"Standardized strength","secondary",{id:"demo-standardized-detail"})}
      ${Ee(r.running,"secondary",{id:"demo-running-detail"})}</div><div id="v3-detail-example"></div>`,analytics:`<div class="wa-stack"><div id="comparison-table" class="analytics-scroll"></div>
      <div class="wa-cluster">${["recorded","corrected","effective","derived"].map(x=>`<span class="passive-status">${r[x]}</span>`).join("")}</div>
      <wa-callout variant="warning">${r.partial}</wa-callout><div id="trend-example" class="pa-chart"></div></div>`,domain:`<div class="wa-stack"><div id="activity-card"></div><div class="week-scroll" role="region" aria-label="${r.week}" tabindex="0" id="week-sample"></div></div>`};he("content").innerHTML=sn.map(([x,D,F,Z,ce])=>`<section id="${x}" tabindex="-1" aria-labelledby="${x}-heading">
    ${x==="foundations"?`<header class="page-header"><h2 class="ht-page-title" id="${x}-heading">${i?F:D}</h2></header>`:`<header><h2 class="ht-section-heading" id="${x}-heading">${i?F:D}</h2><p>${i?ce:Z}</p></header>`}
    ${$[x]}</section>`).join(""),he("content").classList.add("ht-stack");let T=()=>Od(he("tokens")),u=new MutationObserver(T);u.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),e.addEventListener("abort",()=>u.disconnect(),{once:!0}),T();let A=he("v3-detail-example"),R;e.addEventListener("abort",()=>R?.(),{once:!0});let B=x=>{R?.(),R=Kc(A,x,{i18n:t,request:async()=>Xc(x,bt),back:()=>{R?.(),A.replaceChildren(),he("demo-"+x+"-detail").focus()}})};o("demo-strength-detail",()=>B("strength")),o("demo-standardized-detail",()=>B("standardized")),o("demo-running-detail",()=>B("running")),d("language",r.language,[{value:"en-US",label:"English"},{value:"cs-CZ",label:"\u010Ce\u0161tina"}],bt,async x=>{bt=x,Pd(bt),await jd(),he("language")?.focus()}),d("appearance-control",r.theme,m(["light","dark","system"]),Pi.value,x=>Pi.set(x)),d("static-select",r.sport,m(["all","running","strength","bike"]),"all");let N={label:r.search,empty:r.emptySearch,matches:(x,D)=>V(x.label).includes(V(D))},re=m(["squat","press","row"]);d("exercise-search",r.search,re,void 0,void 0,N);let te=d("context-exercise",r.search,re,"squat",void 0,N);o("clear-exercise",()=>{te.value="",te.button.focus()});function J(x){he("nav-example").innerHTML=jo(r.routeTabs,v,x),he("nav-route").textContent=v.find(D=>D.href===x).label}J(v[0].href),a(he("nav-example"),"click",x=>{let D=x.target.closest("a");!D||x.metaKey||x.ctrlKey||x.shiftKey||x.altKey||(x.preventDefault(),J(D.hash),he("nav-example").querySelector("[aria-current]").focus())}),a(document,"click",x=>{if(x.defaultPrevented)return;let D=x.composedPath().find(Z=>Z?.matches?.('a[href^="#"],wa-button[href^="#"]'));if(!D)return;let F=he(D.getAttribute("href").slice(1));F&&(x.preventDefault(),F.focus(),F.scrollIntoView({block:"start"}))});function V(x){return String(x??"").toLocaleLowerCase(bt).normalize("NFD").replace(/\p{M}/gu,"")}for(let x of document.querySelectorAll("[data-archive-calendar]:is(#dates *, #period *)"))a(x,"click",()=>{let D=he(x.dataset.archiveCalendar),F=D.closest("#period")?{start:he("start").value,end:he("end").value}:void 0;Xt(D,t,void 0,F)});a(he("period"),"submit",x=>{x.preventDefault();let D=he("period-name"),F=he("start"),Z=he("end"),ce=ee=>{try{return je(ee),!0}catch{return!1}},oe=[D,F,Z],G=[!String(D.value??"").trim(),!ce(F.value),!ce(Z.value)||F.value>Z.value];oe.forEach((ee,O)=>{ee.toggleAttribute("data-error",G[O]),G[O]?ee.setAttribute("aria-invalid","true"):ee.removeAttribute("aria-invalid")}),D.setCustomValidity(G[0]?r.invalid:""),D.toggleAttribute("data-valid",!G[0]),he("form-alert").textContent=G.includes(!0)?r.invalid:"",he("form-status").textContent=G.includes(!0)?"":r.saved,G.includes(!0)&&oe[G.indexOf(!0)].focus()}),o("reset-period",()=>{he("period").reset(),he("period-name").setCustomValidity(""),he("period-name").removeAttribute("data-valid");for(let x of he("period").querySelectorAll("[data-error]"))x.removeAttribute("data-error"),x.removeAttribute("aria-invalid");he("form-alert").textContent=he("form-status").textContent=""});let W=Oo(he("confirm"),{cancel:he("confirm-cancel"),confirm:he("confirm-confirm"),signal:e,onConfirm(){he("action-feedback").textContent=r.deleted}}),K=Oo(he("info"),{cancel:he("info-cancel"),confirm:he("info-confirm"),signal:e,onConfirm(){}});o("open-info",()=>K(he("open-info"))),o("remove-example",()=>W(he("remove-example"))),o("demo-delete",()=>W(he("demo-delete"))),o("demo-add",()=>he("period-name").focus()),o("demo-edit",()=>he("period-name").focus()),o("demo-save-option",()=>{he("action-feedback").textContent=r.saved});function q(){let x=he("access-control").checked;he("access-sample").innerHTML=x?Ee(r.save,"primary",{id:"auth-save"}):""}a(he("access-control"),"change",q),a(he("access-sample"),"click",x=>{x.target.id==="auth-save"&&(he("action-feedback").textContent=r.saved)}),q(),o("demo-save",()=>he("action-feedback").textContent=r.saved),o("demo-cancel",()=>he("action-feedback").textContent=r.cancel),o("demo-ghost",()=>he("action-feedback").textContent=r.details),o("icon-example",()=>he("action-feedback").textContent=y);let ae=[...document.querySelectorAll("[data-mode]")];for(let x of ae)a(x,"click",()=>ae.forEach(D=>D.setAttribute("aria-pressed",String(D===x))));o("toast-example",()=>he("toast").create(r.ready,{variant:"success"})),o("retry",()=>{let x=he("busy-example"),D=he("retry");x.innerHTML=`<wa-spinner></wa-spinner> ${r.loading}`,D.loading=!0;let F=setTimeout(()=>{x.textContent=r.ready,D.loading=!1},750);e.addEventListener("abort",()=>clearTimeout(F),{once:!0})});let se=(x,D)=>t.t("workouts:"+x,D),X=he("history-table"),ge=he("history-detail");function Te(x){let D=X.querySelector(`[data-workout="${CSS.escape(x)}"]`);X.hidden=!0,ge.hidden=!1,ge.innerHTML=`${Qt(r.back)}<h4>${ue(D.textContent)}</h4><p>${r.example}</p>`;let F=ge.querySelector("button");F.focus(),F.onclick=()=>{ge.hidden=!0,X.hidden=!1,D.focus()}}let Re=en(X,{w:se,i18n:t,api:tn,open:Te,canEdit:!1,showInactiveSort:!0,hideVisibleFilterChips:!0});e.addEventListener("abort",()=>Re(!1),{once:!0});let be=Ar(he("files-table"),t,yh,()=>{},{directActions:!0});e.addEventListener("abort",be,{once:!0});let Y=he("v3-shell-example"),we=[{href:"#v3-history-example",label:t.t("workoutsModule"),icon:Pe.workouts}],Se=[{href:"#v3-administration-example",label:t.t("adminTitle")}],_=x=>Hl(Y.querySelector("header"),{brand:t.t("brand"),navigation:t.t("navigation"),menu:t.t("shellMenu"),settings:t.t("shellSettings"),modules:we,secondary:Se,active:x,date:"2026-11-07",build:{version:"TEST",sha:"synthetic"}});_(we[0].href),a(Y,"click",x=>{let D=x.target.closest("a")?.getAttribute("href");if(D){x.preventDefault();let{trigger:F}=_(D);(Y.querySelector(".shell-navigation [aria-current]")??F).focus()}});let U=en(he("v3-history-example"),{w:se,i18n:t,api:tn,v3:!0}),ie=Qc();Jc(he("v3-import-example"),t,ie,U);let P=rc(he("v3-administration-example"),t,ie,{calendarId:"v3-gallery-calendar"});e.addEventListener("abort",P,{once:!0});let l=cd(t);he("comparison-table").innerHTML=dd([[r.volume,3210,3420,x=>n(x,"kilogram"),"kg"],[r.distance,7.8,7.5,x=>n(x,"kilometer"),"km"],[r.pace,null,312,x=>x==null?r.unavailable:"5:12 / km","",!1]],l);let g=he("trend-example"),p=x=>n(x,"kilogram"),f=[{metric:"volume",unit:"volume",label:r.volume,tick:p,read:p,color:"var(--analytics-load)",points:[{row:ro[2],value:2900},{row:ro[1],coverage:"partial",note:r.partial},{row:ro[0],value:3420}]}],S=()=>Td(g,{series:f,window:{from:"2026-11-09",to:"2026-11-15",length:7},locale:bt,label:r.volume,missing:r.unavailable}),k,E,I=new ResizeObserver(()=>{k!==g.clientWidth&&(k=g.clientWidth,cancelAnimationFrame(E),E=requestAnimationFrame(S))});I.observe(g),e.addEventListener("abort",()=>{I.disconnect(),cancelAnimationFrame(E)},{once:!0});let j=ro[0].id,H=(x,D)=>id(x,D,{selectedActivityId:j,w:se,sports:F=>r[F]||r.bike,duration:F=>nd(F,se,bt),date:F=>Rt(F,bt),time:()=>"",i18n:t});function M(x){he("activity-card").innerHTML=H(ro.find(D=>D.id===j),!1),he("week-sample").innerHTML=$d({start:x,weekActivities:ro,card:H,w:se,i18n:t}),Ld(he("week-sample"),{start:x,i18n:t,onChange:M})}a(he("week-sample"),"click",x=>{let D=x.target.closest("[data-workout]");if(D){j=D.dataset.workout;for(let F of he("week-sample").querySelectorAll("[data-workout]"))F.setAttribute("aria-pressed",String(F.dataset.workout===j));he("activity-card").innerHTML=H(ro.find(F=>F.id===j),!1)}}),M("2026-11-09"),he("content").setAttribute("aria-busy","false")}await Promise.all(["wa-input","wa-dialog"].map(e=>customElements.whenDefined(e)));await jd();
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
@awesome.me/webawesome/dist/chunks/chunk.YBFCQDTA.js:
@awesome.me/webawesome/dist/chunks/chunk.SKLR37OM.js:
@awesome.me/webawesome/dist/chunks/chunk.NMA53WZH.js:
@awesome.me/webawesome/dist/chunks/chunk.7SH6G6Z5.js:
@awesome.me/webawesome/dist/chunks/chunk.WRIHAZWX.js:
@awesome.me/webawesome/dist/chunks/chunk.PFTS3JFA.js:
@awesome.me/webawesome/dist/chunks/chunk.R2GHHEHL.js:
@awesome.me/webawesome/dist/chunks/chunk.4FOSDR4V.js:
@awesome.me/webawesome/dist/components/tab-group/tab-group.js:
@awesome.me/webawesome/dist/components/tab/tab.js:
@awesome.me/webawesome/dist/components/tab-panel/tab-panel.js:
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
