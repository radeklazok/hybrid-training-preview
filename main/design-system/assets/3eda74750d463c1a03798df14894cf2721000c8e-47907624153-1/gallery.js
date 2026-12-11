(()=>{let t=["light","dark","system"],e=document.documentElement,o=matchMedia("(prefers-color-scheme: dark)"),a="system";try{let n=localStorage.getItem("ht.appearance");t.includes(n)&&(a=n)}catch{}let r=()=>{e.dataset.appearance=a,e.dataset.theme=a==="system"?o.matches?"dark":"light":a};globalThis.htAppearance={get value(){return a},set(n){a=t.includes(n)?n:"system";try{localStorage.setItem("ht.appearance",a)}catch{}r()}},o.addEventListener("change",()=>{a==="system"&&r()}),r()})();var $s=Object.defineProperty,Ls=Object.getOwnPropertyDescriptor,Ar=t=>{throw TypeError(t)},i=(t,e,o,a)=>{for(var r=a>1?void 0:a?Ls(e,o):e,n=t.length-1,s;n>=0;n--)(s=t[n])&&(r=(a?s(e,o,r):s(r))||r);return a&&r&&$s(e,o,r),r},Mr=(t,e,o)=>e.has(t)||Ar("Cannot "+o),_r=(t,e,o)=>(Mr(t,e,"read from private field"),o?o.call(t):e.get(t)),Tr=(t,e,o)=>e.has(t)?Ar("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,o),Dr=(t,e,o,a)=>(Mr(t,e,"write to private field"),a?a.call(t,o):e.set(t,o),o);var Ma=new Set,to=new Map,pe,_a="ltr",Ta="en",Fr=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(Fr){let t=new MutationObserver(Pr);_a=document.documentElement.dir||"ltr",Ta=document.documentElement.lang||navigator.language,t.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function De(...t){t.map(e=>{let o=e.$code.toLowerCase();to.has(o)?to.set(o,Object.assign(Object.assign({},to.get(o)),e)):to.set(o,e),pe||(pe=e)}),Pr()}function Pr(){Fr&&(_a=document.documentElement.dir||"ltr",Ta=document.documentElement.lang||navigator.language),[...Ma.keys()].map(t=>{typeof t.requestUpdate=="function"&&t.requestUpdate()})}var Ro=class{constructor(e){this.host=e,this.host.addController(this)}hostConnected(){Ma.add(this.host)}hostDisconnected(){Ma.delete(this.host)}dir(){return`${this.host.dir||_a}`.toLowerCase()}lang(){let e=`${this.host.lang||Ta}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(e),e}catch{return pe?pe.$code.toLowerCase():"en"}}getTranslationData(e){var o,a;let r;try{r=new Intl.Locale(e.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let n=r.language.toLowerCase(),s=(a=(o=r.region)===null||o===void 0?void 0:o.toLowerCase())!==null&&a!==void 0?a:"",c=to.get(`${n}-${s}`),d=to.get(n);return{locale:r,language:n,region:s,primary:c,secondary:d}}exists(e,o){var a;let{primary:r,secondary:n}=this.getTranslationData((a=o.lang)!==null&&a!==void 0?a:this.lang());return o=Object.assign({includeFallback:!1},o),!!(r&&r[e]||n&&n[e]||o.includeFallback&&pe&&pe[e])}term(e,...o){let{primary:a,secondary:r}=this.getTranslationData(this.lang()),n;if(a&&a[e])n=a[e];else if(r&&r[e])n=r[e];else if(pe&&pe[e])n=pe[e];else return console.error(`No translation found for: ${String(e)}`),String(e);return typeof n=="function"?n(...o):n}date(e,o){return e=new Date(e),new Intl.DateTimeFormat(this.lang(),o).format(e)}number(e,o){return e=Number(e),isNaN(e)?"":new Intl.NumberFormat(this.lang(),o).format(e)}relativeTime(e,o,a){return new Intl.RelativeTimeFormat(this.lang(),a).format(e,o)}};var As={$code:"cs",$name:"\u010Ce\u0161tina",$dir:"ltr",alignCenter:"Zarovnat na st\u0159ed",alignEnd:"Zarovnat na konec",alignJustify:"Zarovnat do bloku",alignment:"Zarovn\xE1n\xED",alignStart:"Zarovnat na za\u010D\xE1tek",allTagsRemoved:"V\u0161echny \u0161t\xEDtky odebr\xE1ny",alternativeText:"Alternativn\xED text",am:"dop.",apply:"Pou\u017E\xEDt",autosizeColumn:"P\u0159izp\u016Fsobit \u0161\xED\u0159ku obsahu",blockquote:"Citace",bold:"Tu\u010Dn\xE9",bulletList:"Odr\xE1\u017Ekov\xFD seznam",caption:"Popisek",captions:"Titulky",carousel:"Karusel",cell:"Bu\u0148ka",chooseDate:"Vyberte datum",chooseDecade:"Vyberte desetilet\xED",chooseMonth:"Vyberte m\u011Bs\xEDc",chooseTime:"Vyberte \u010Das",chooseYear:"Vyberte rok",clearEntry:"Smazat polo\u017Eku",clearFilter:"Zru\u0161it filtr",clearFormatting:"Vymazat form\xE1tov\xE1n\xED",clearSort:"Zru\u0161it \u0159azen\xED",close:"Zav\u0159\xEDt",closeCalendar:"Zav\u0159\xEDt kalend\xE1\u0159",closeTimeInput:"Zav\u0159\xEDt v\xFDb\u011Br \u010Dasu",code:"K\xF3d",codeBlock:"Blok k\xF3du",collapseRow:"Sbalit \u0159\xE1dek",colorBlue:"Modr\xE1",colorGray:"\u0160ed\xE1",colorGreen:"Zelen\xE1",colorOrange:"Oran\u017Eov\xE1",colorPink:"R\u016F\u017Eov\xE1",colorPurple:"Fialov\xE1",colorRed:"\u010Cerven\xE1",colorYellow:"\u017Dlut\xE1",column:"Sloupec",columnMenu:"Mo\u017Enosti sloupce",columnMovedToPosition:(t,e,o)=>`${t} p\u0159esunut na pozici ${e} z ${o}`,columns:"Sloupce",compactPageXOfY:(t,e)=>`${t} z ${e}`,completed:"Dokon\u010Deno",copied:"Zkop\xEDrov\xE1no",copy:"Kop\xEDrovat",createOption:t=>`Vytvo\u0159it "${t}"`,currentlyPlaying:"pr\xE1v\u011B se p\u0159ehr\xE1v\xE1",currentValue:"Sou\u010Dasn\xE1 hodnota",date:"Datum",datePickerKeyboardHelp:"Pomoc\xED \u0161ipek zm\u011B\u0148te hodnoty; stisknut\xEDm Alt+\u0160ipka dol\u016F otev\u0159ete kalend\xE1\u0159.",day:"Den",dayPeriod:"dop./odp.",decrement:"Sn\xED\u017Eit",deleteColumn:"Odstranit sloupec",deleteRow:"Odstranit \u0159\xE1dek",deleteTable:"Odstranit tabulku",deselectAllRows:"Zru\u0161it v\xFDb\u011Br v\u0161ech \u0159\xE1dk\u016F",disabled:"Zak\xE1z\xE1no",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Upravit vlo\u017Een\xFD obsah",editImage:"Upravit obr\xE1zek",editLink:"Upravit odkaz",embed:"Vlo\u017Een\xFD obsah",embedPlaceholder:"Vlo\u017Ete URL nebo k\xF3d pro vlo\u017Een\xED",embedRemoved:"Vlo\u017Een\xFD obsah odstran\u011Bn",embedUrl:"URL vlo\u017Een\xE9ho obsahu",empty:"Pr\xE1zdn\xE9",endDate:"Datum ukon\u010Den\xED",enterAtLeastNumCharacters:t=>t===1?"Zadejte alespo\u0148 1 znak":t>=2&&t<=4?`Zadejte alespo\u0148 ${t} znaky`:`Zadejte alespo\u0148 ${t} znak\u016F`,enterFullscreen:"P\u0159ej\xEDt na celou obrazovku",enterUpToNumCharacters:t=>t===1?"Zadejte nejv\xFD\u0161e 1 znak":t>=2&&t<=4?`Zadejte nejv\xFD\u0161e ${t} znaky`:`Zadejte nejv\xFD\u0161e ${t} znak\u016F`,error:"Chyba",exitFullscreen:"Ukon\u010Dit celou obrazovku",expandRow:"Rozbalit \u0159\xE1dek",filterByColumn:t=>`Filtrovat podle: ${t}`,filterFrom:"Od",filterMax:"Max",filterMin:"Min",filterTo:"Do",firstPage:"Prvn\xED str\xE1nka",formatMenu:"Dal\u0161\xED form\xE1tov\xE1n\xED",formatting:"Form\xE1tov\xE1n\xED",goToSlide:(t,e)=>`P\u0159ej\xEDt na slide ${t} z ${e}`,heading:"Nadpis",headingLevel:t=>`Nadpis ${t}`,hideColumn:"Skr\xFDt sloupec",hidePassword:"Skr\xFDt heslo",highlight:"Zv\xFDraznit",highlightColor:"Barva zv\xFDrazn\u011Bn\xED",horizontalRule:"Vodorovn\xE1 \u010D\xE1ra",hour:"Hodina",image:"Obr\xE1zek",imageRemoved:"Obr\xE1zek odstran\u011Bn",imageUrl:"URL obr\xE1zku",incompleteDate:"Zadejte platn\xE9 datum.",increment:"Zv\xFD\u0161it",indent:"Zv\u011Bt\u0161it odsazen\xED",insertColumnAfter:"Vlo\u017Eit sloupec za",insertColumnBefore:"Vlo\u017Eit sloupec p\u0159ed",insertEmbed:"P\u0159idat vlo\u017Een\xFD obsah",insertImage:"Vlo\u017Eit obr\xE1zek",insertLink:"Vlo\u017Eit odkaz",insertRowAbove:"Vlo\u017Eit \u0159\xE1dek nad",insertRowBelow:"Vlo\u017Eit \u0159\xE1dek pod",insertTable:"Vlo\u017Eit tabulku",insertTableOfSize:(t,e)=>`Vlo\u017Eit tabulku ${t} \xD7 ${e}`,italic:"Kurz\xEDva",jumpBackwardX:t=>t===1?"P\u0159ej\xEDt o 1 str\xE1nku zp\u011Bt":t>=2&&t<=4?`P\u0159ej\xEDt o ${t} str\xE1nky zp\u011Bt`:`P\u0159ej\xEDt o ${t} str\xE1nek zp\u011Bt`,jumpForwardX:t=>t===1?"P\u0159ej\xEDt o 1 str\xE1nku vp\u0159ed":t>=2&&t<=4?`P\u0159ej\xEDt o ${t} str\xE1nky vp\u0159ed`:`P\u0159ej\xEDt o ${t} str\xE1nek vp\u0159ed`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Posledn\xED str\xE1nka",lightbox:"Lightbox",link:"Odkaz",linkRemoved:"Odkaz odstran\u011Bn",linkUrl:"URL odkazu",lists:"Seznamy",loading:"Nahr\xE1v\xE1 se",locked:"Uzam\u010Deno",mediaLoadError:"M\xE9dia se nepoda\u0159ilo na\u010D\xEDst",mergeCells:"Slou\u010Dit bu\u0148ky",minute:"Minuta",month:"M\u011Bs\xEDc",moreOptions:"Dal\u0161\xED mo\u017Enosti",moveColumnAfter:"P\u0159esunout sloupec na dal\u0161\xED pozici",moveColumnBefore:"P\u0159esunout sloupec na p\u0159edchoz\xED pozici",moveRowDown:"P\u0159esunout \u0159\xE1dek dol\u016F",moveRowUp:"P\u0159esunout \u0159\xE1dek nahoru",mute:"Ztlumit",nextDecade:"Dal\u0161\xED desetilet\xED",nextMonth:"Dal\u0161\xED m\u011Bs\xEDc",nextPage:"Dal\u0161\xED str\xE1nka",nextSlide:"Dal\u0161\xED slide",nextVideo:"Dal\u0161\xED video",nextYear:"Dal\u0161\xED rok",noData:"\u017D\xE1dn\xE1 data",noOptions:"\u017D\xE1dn\xE9 mo\u017Enosti",noResults:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED v\xFDsledky",noSuggestions:"\u017D\xE1dn\xE9 n\xE1vrhy",notCompleted:"Nedokon\u010Deno",now:"Nyn\xED",numCharacters:t=>t===1?"1 znak":t>=2&&t<=4?`${t} znaky`:`${t} znak\u016F`,numCharactersRemaining:t=>t===1?"1 zb\xFDvaj\xEDc\xED znak":t>=2&&t<=4?`${t} zb\xFDvaj\xEDc\xED znaky`:`${t} zb\xFDvaj\xEDc\xEDch znak\u016F`,numOptionsAvailable:t=>t===0?"Nejsou k dispozici \u017E\xE1dn\xE9 mo\u017Enosti":t===1?"K dispozici je 1 mo\u017Enost":t>=2&&t<=4?`K dispozici jsou ${t} mo\u017Enosti`:`K dispozici je ${t} mo\u017Enost\xED`,numOptionsSelected:t=>t===0?"Nejsou vybr\xE1ny \u017E\xE1dn\xE9 mo\u017Enosti":t===1?"Je vybr\xE1na jedna mo\u017Enost":`Po\u010Det vybran\xFDch mo\u017Enost\xED: ${t}`,numRowsCopied:t=>t===1?"Byl zkop\xEDrov\xE1n 1 \u0159\xE1dek":t>=2&&t<=4?`Byly zkop\xEDrov\xE1ny ${t} \u0159\xE1dky`:`Bylo zkop\xEDrov\xE1no ${t} \u0159\xE1dk\u016F`,numRowsSelected:t=>t===1?"Je vybr\xE1n 1 \u0159\xE1dek":t>=2&&t<=4?`Jsou vybr\xE1ny ${t} \u0159\xE1dky`:`Je vybr\xE1no ${t} \u0159\xE1dk\u016F`,openInNewTab:"Otev\u0159\xEDt na nov\xE9 kart\u011B",openLink:"Otev\u0159\xEDt odkaz",optionPosition:(t,e,o)=>`${t}, ${e} z ${o}`,optionsLoadError:"Mo\u017Enosti se nepoda\u0159ilo na\u010D\xEDst",orderedList:"\u010C\xEDslovan\xFD seznam",outdent:"Zmen\u0161it odsazen\xED",pageXOfY:(t,e)=>`Str\xE1nka ${t} z ${e}`,pagination:"Str\xE1nkov\xE1n\xED",paragraph:"Odstavec",pasteAsPlainText:"Vlo\u017Eit jako prost\xFD text",pause:"Pozastavit",pauseAnimation:"Pozastavit animaci",pictureInPicture:"Obraz v obraze",pinLeft:"P\u0159ipnout vlevo",pinRight:"P\u0159ipnout vpravo",play:"P\u0159ehr\xE1t",playAnimation:"P\u0159ehr\xE1t animaci",playbackSpeed:"Rychlost p\u0159ehr\xE1v\xE1n\xED",playlist:"Playlist",pm:"odp.",previousDecade:"P\u0159edchoz\xED desetilet\xED",previousMonth:"P\u0159edchoz\xED m\u011Bs\xEDc",previousPage:"P\u0159edchoz\xED str\xE1nka",previousSlide:"P\u0159edchoz\xED slide",previousVideo:"P\u0159edchoz\xED video",previousYear:"P\u0159edchoz\xED rok",progress:"Pr\u016Fb\u011Bh",rangeTooLong:t=>t===1?"Vyberte rozsah nejv\xFD\u0161e 1 den":t>=2&&t<=4?`Vyberte rozsah nejv\xFD\u0161e ${t} dny`:`Vyberte rozsah nejv\xFD\u0161e ${t} dn\u016F`,rangeTooShort:t=>t===1?"Vyberte rozsah dlouh\xFD alespo\u0148 1 den":t>=2&&t<=4?`Vyberte rozsah dlouh\xFD alespo\u0148 ${t} dny`:`Vyberte rozsah dlouh\xFD alespo\u0148 ${t} dn\u016F`,readonly:"Jen pro \u010Dten\xED",redo:"Znovu",remove:"Odstranit",removeLink:"Odebrat odkaz",resetColumns:"Obnovit sloupce",resize:"Zm\u011Bnit velikost",resizeColumn:"Zm\u011Bnit \u0161\xED\u0159ku sloupce",row:"\u0158\xE1dek",rowsAndColumns:(t,e)=>`\u0158\xE1dky: ${t}, sloupce: ${e}`,rowsPerPage:"\u0158\xE1dk\u016F na str\xE1nku",scrollableRegion:"Posunovateln\xE1 oblast",scrollToEnd:"Scrollovat na konec",scrollToStart:"Scrollovat na za\u010D\xE1tek",search:"Hledat",second:"Sekunda",seek:"P\u0159ej\xEDt",seekProgress:(t,e)=>`${t} z ${e}`,selectAColorFromTheScreen:"Vybrat barvu z obrazovky",selectAllRows:"Vybrat v\u0161echny \u0159\xE1dky",selectCell:"Vybrat bu\u0148ku",selected:"Vybr\xE1no",selectedDateLabel:t=>`Vybr\xE1no: ${t}`,selectedRangeLabel:t=>`Vybran\xFD rozsah: ${t}`,selectGroup:"Vybrat skupinu",selectionCleared:"V\xFDb\u011Br zru\u0161en",selectRow:"Vybrat \u0159\xE1dek",selectTable:"Vybrat tabulku",showingNofMRows:(t,e)=>`Zobrazeno ${t} z ${e} \u0159\xE1dk\u016F`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} z ${o}`,showPassword:"Zobrazit heslo",slideNum:t=>`Slide ${t}`,sortAscending:"Se\u0159adit vzestupn\u011B",sortColumn:"Se\u0159adit sloupec",sortDescending:"Se\u0159adit sestupn\u011B",splitCell:"Rozd\u011Blit bu\u0148ku",startDate:"Datum zah\xE1jen\xED",steps:"Kroky",stepXOfY:(t,e)=>`Krok ${t} z ${e}`,strikethrough:"P\u0159e\u0161krtnut\xE9",subscript:"Doln\xED index",suggestions:"N\xE1vrhy",suggestionsAvailable:t=>t===1?"K dispozici je 1 n\xE1vrh":t>=2&&t<=4?`K dispozici jsou ${t} n\xE1vrhy`:`K dispozici je ${t} n\xE1vrh\u016F`,suggestionsLoadError:"N\xE1vrhy se nepoda\u0159ilo na\u010D\xEDst",superscript:"Horn\xED index",tableInserted:"Tabulka vlo\u017Eena",tableOptions:"Mo\u017Enosti tabulky",tableSize:"Velikost tabulky",tagAdded:t=>`${t} p\u0159id\xE1no`,tagAlreadyAdded:t=>`\u0160t\xEDtek ${t} ji\u017E existuje`,tagInputKeyboardHelp:"Stisknut\xEDm Backspace nebo Delete tento \u0161t\xEDtek odeberete.",tagRemoved:t=>`${t} odebr\xE1no`,textColor:"Barva textu",textStyle:"Styl textu",time:"\u010Cas",timeInputKeyboardHelp:"Pomoc\xED \u0161ipek zm\u011B\u0148te hodnoty; stisknut\xEDm Alt+\u0160ipka dol\u016F otev\u0159ete v\xFDb\u011Br \u010Dasu.",title:"N\xE1zev",today:"Dnes",toggleColorFormat:"P\u0159epnout form\xE1t barvy",toggleHeaderColumn:"Sloupec z\xE1hlav\xED",toggleHeaderRow:"\u0158\xE1dek z\xE1hlav\xED",tooFewTags:t=>t===1?"P\u0159idejte alespo\u0148 1 \u0161t\xEDtek":t>=2&&t<=4?`P\u0159idejte alespo\u0148 ${t} \u0161t\xEDtky`:`P\u0159idejte alespo\u0148 ${t} \u0161t\xEDtk\u016F`,tooManyTags:t=>t===1?"P\u0159idejte nejv\xFD\u0161e 1 \u0161t\xEDtek":t>=2&&t<=4?`P\u0159idejte nejv\xFD\u0161e ${t} \u0161t\xEDtky`:`P\u0159idejte nejv\xFD\u0161e ${t} \u0161t\xEDtk\u016F`,underline:"Podtr\u017Een\xE9",undo:"Zp\u011Bt",unmute:"Zapnout zvuk",unpin:"Odepnout",unpinColumn:"Odepnout sloupec",url:"URL",videoPlayer:"P\u0159ehr\xE1va\u010D videa",volume:"Hlasitost",wrapTextEnd:"Obr\xE1zek na konci, text obt\xE9k\xE1",wrapTextStart:"Obr\xE1zek na za\u010D\xE1tku, text obt\xE9k\xE1",year:"Rok",zoomIn:"P\u0159ibl\xED\u017Eit",zoomOut:"Odd\xE1lit"};De(As);var xe=()=>({checkValidity(t){let e=t.input,o={message:"",isValid:!0,invalidKeys:[]};if(!e)return o;let a=!0;if("checkValidity"in e&&(a=e.checkValidity()),a)return o;if(o.isValid=!1,"validationMessage"in e&&(o.message=e.validationMessage),!("validity"in e))return o.invalidKeys.push("customError"),o;for(let r in e.validity){if(r==="valid")continue;let n=r;e.validity[n]&&o.invalidKeys.push(n)}return o}});var Oo=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};var Bo=globalThis,qo=Bo.ShadowRoot&&(Bo.ShadyCSS===void 0||Bo.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Da=Symbol(),Ir=new WeakMap,ho=class{constructor(e,o,a){if(this._$cssResult$=!0,a!==Da)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=o}get styleSheet(){let e=this.o,o=this.t;if(qo&&e===void 0){let a=o!==void 0&&o.length===1;a&&(e=Ir.get(o)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),a&&Ir.set(o,e))}return e}toString(){return this.cssText}},Rr=t=>new ho(typeof t=="string"?t:t+"",void 0,Da),y=(t,...e)=>{let o=t.length===1?t[0]:e.reduce((a,r,n)=>a+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+t[n+1],t[0]);return new ho(o,t,Da)},Or=(t,e)=>{if(qo)t.adoptedStyleSheets=e.map(o=>o instanceof CSSStyleSheet?o:o.styleSheet);else for(let o of e){let a=document.createElement("style"),r=Bo.litNonce;r!==void 0&&a.setAttribute("nonce",r),a.textContent=o.cssText,t.appendChild(a)}},Fa=qo?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let o="";for(let a of e.cssRules)o+=a.cssText;return Rr(o)})(t):t;var{is:Ms,defineProperty:_s,getOwnPropertyDescriptor:Ts,getOwnPropertyNames:Ds,getOwnPropertySymbols:Fs,getPrototypeOf:Ps}=Object,No=globalThis,Br=No.trustedTypes,Is=Br?Br.emptyScript:"",Rs=No.reactiveElementPolyfillSupport,mo=(t,e)=>t,fo={toAttribute(t,e){switch(e){case Boolean:t=t?Is:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let o=t;switch(e){case Boolean:o=t!==null;break;case Number:o=t===null?null:Number(t);break;case Object:case Array:try{o=JSON.parse(t)}catch{o=null}}return o}},Ho=(t,e)=>!Ms(t,e),qr={attribute:!0,type:String,converter:fo,reflect:!1,useDefault:!1,hasChanged:Ho};Symbol.metadata??=Symbol("metadata"),No.litPropertyMetadata??=new WeakMap;var he=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,o=qr){if(o.state&&(o.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((o=Object.create(o)).wrapped=!0),this.elementProperties.set(e,o),!o.noAccessor){let a=Symbol(),r=this.getPropertyDescriptor(e,a,o);r!==void 0&&_s(this.prototype,e,r)}}static getPropertyDescriptor(e,o,a){let{get:r,set:n}=Ts(this.prototype,e)??{get(){return this[o]},set(s){this[o]=s}};return{get:r,set(s){let c=r?.call(this);n?.call(this,s),this.requestUpdate(e,c,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??qr}static _$Ei(){if(this.hasOwnProperty(mo("elementProperties")))return;let e=Ps(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(mo("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(mo("properties"))){let o=this.properties,a=[...Ds(o),...Fs(o)];for(let r of a)this.createProperty(r,o[r])}let e=this[Symbol.metadata];if(e!==null){let o=litPropertyMetadata.get(e);if(o!==void 0)for(let[a,r]of o)this.elementProperties.set(a,r)}this._$Eh=new Map;for(let[o,a]of this.elementProperties){let r=this._$Eu(o,a);r!==void 0&&this._$Eh.set(r,o)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let o=[];if(Array.isArray(e)){let a=new Set(e.flat(1/0).reverse());for(let r of a)o.unshift(Fa(r))}else e!==void 0&&o.push(Fa(e));return o}static _$Eu(e,o){let a=o.attribute;return a===!1?void 0:typeof a=="string"?a:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,o=this.constructor.elementProperties;for(let a of o.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Or(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,o,a){this._$AK(e,a)}_$ET(e,o){let a=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,a);if(r!==void 0&&a.reflect===!0){let n=(a.converter?.toAttribute!==void 0?a.converter:fo).toAttribute(o,a.type);this._$Em=e,n==null?this.removeAttribute(r):this.setAttribute(r,n),this._$Em=null}}_$AK(e,o){let a=this.constructor,r=a._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let n=a.getPropertyOptions(r),s=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:fo;this._$Em=r;let c=s.fromAttribute(o,n.type);this[r]=c??this._$Ej?.get(r)??c,this._$Em=null}}requestUpdate(e,o,a,r=!1,n){if(e!==void 0){let s=this.constructor;if(r===!1&&(n=this[e]),a??=s.getPropertyOptions(e),!((a.hasChanged??Ho)(n,o)||a.useDefault&&a.reflect&&n===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,a))))return;this.C(e,o,a)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,o,{useDefault:a,reflect:r,wrapped:n},s){a&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??o??this[e]),n!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||a||(o=void 0),this._$AL.set(e,o)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(o){Promise.reject(o)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}let a=this.constructor.elementProperties;if(a.size>0)for(let[r,n]of a){let{wrapped:s}=n,c=this[r];s!==!0||this._$AL.has(r)||c===void 0||this.C(r,void 0,n,c)}}let e=!1,o=this._$AL;try{e=this.shouldUpdate(o),e?(this.willUpdate(o),this._$EO?.forEach(a=>a.hostUpdate?.()),this.update(o)):this._$EM()}catch(a){throw e=!1,this._$EM(),a}e&&this._$AE(o)}willUpdate(e){}_$AE(e){this._$EO?.forEach(o=>o.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(o=>this._$ET(o,this[o])),this._$EM()}updated(e){}firstUpdated(e){}};he.elementStyles=[],he.shadowRootOptions={mode:"open"},he[mo("elementProperties")]=new Map,he[mo("finalized")]=new Map,Rs?.({ReactiveElement:he}),(No.reactiveElementVersions??=[]).push("2.1.2");var Ia=globalThis,Nr=t=>t,Wo=Ia.trustedTypes,Hr=Wo?Wo.createPolicy("lit-html",{createHTML:t=>t}):void 0,Ra="$lit$",me=`lit$${Math.random().toFixed(9).slice(2)}$`,Oa="?"+me,Os=`<${Oa}>`,Ie=document,vo=()=>Ie.createComment(""),bo=t=>t===null||typeof t!="object"&&typeof t!="function",Ba=Array.isArray,Yr=t=>Ba(t)||typeof t?.[Symbol.iterator]=="function",Pa=`[ 	
\f\r]`,go=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Wr=/-->/g,Ur=/>/g,Fe=RegExp(`>|${Pa}(?:([^\\s"'>=/]+)(${Pa}*=${Pa}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Vr=/'/g,jr=/"/g,Zr=/^(?:script|style|textarea|title)$/i,qa=t=>(e,...o)=>({_$litType$:t,strings:e,values:o}),g=qa(1),Xr=qa(2),Gr=qa(3),ft=Symbol.for("lit-noChange"),G=Symbol.for("lit-nothing"),Kr=new WeakMap,Pe=Ie.createTreeWalker(Ie,129);function Jr(t,e){if(!Ba(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Hr!==void 0?Hr.createHTML(e):e}var Qr=(t,e)=>{let o=t.length-1,a=[],r,n=e===2?"<svg>":e===3?"<math>":"",s=go;for(let c=0;c<o;c++){let d=t[c],u,p,h=-1,v=0;for(;v<d.length&&(s.lastIndex=v,p=s.exec(d),p!==null);)v=s.lastIndex,s===go?p[1]==="!--"?s=Wr:p[1]!==void 0?s=Ur:p[2]!==void 0?(Zr.test(p[2])&&(r=RegExp("</"+p[2],"g")),s=Fe):p[3]!==void 0&&(s=Fe):s===Fe?p[0]===">"?(s=r??go,h=-1):p[1]===void 0?h=-2:(h=s.lastIndex-p[2].length,u=p[1],s=p[3]===void 0?Fe:p[3]==='"'?jr:Vr):s===jr||s===Vr?s=Fe:s===Wr||s===Ur?s=go:(s=Fe,r=void 0);let m=s===Fe&&t[c+1].startsWith("/>")?" ":"";n+=s===go?d+Os:h>=0?(a.push(u),d.slice(0,h)+Ra+d.slice(h)+me+m):d+me+(h===-2?c:m)}return[Jr(t,n+(t[o]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),a]},wo=class t{constructor({strings:e,_$litType$:o},a){let r;this.parts=[];let n=0,s=0,c=e.length-1,d=this.parts,[u,p]=Qr(e,o);if(this.el=t.createElement(u,a),Pe.currentNode=this.el.content,o===2||o===3){let h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(r=Pe.nextNode())!==null&&d.length<c;){if(r.nodeType===1){if(r.hasAttributes())for(let h of r.getAttributeNames())if(h.endsWith(Ra)){let v=p[s++],m=r.getAttribute(h).split(me),w=/([.?@])?(.*)/.exec(v);d.push({type:1,index:n,name:w[2],strings:m,ctor:w[1]==="."?Vo:w[1]==="?"?jo:w[1]==="@"?Ko:Oe}),r.removeAttribute(h)}else h.startsWith(me)&&(d.push({type:6,index:n}),r.removeAttribute(h));if(Zr.test(r.tagName)){let h=r.textContent.split(me),v=h.length-1;if(v>0){r.textContent=Wo?Wo.emptyScript:"";for(let m=0;m<v;m++)r.append(h[m],vo()),Pe.nextNode(),d.push({type:2,index:++n});r.append(h[v],vo())}}}else if(r.nodeType===8)if(r.data===Oa)d.push({type:2,index:n});else{let h=-1;for(;(h=r.data.indexOf(me,h+1))!==-1;)d.push({type:7,index:n}),h+=me.length-1}n++}}static createElement(e,o){let a=Ie.createElement("template");return a.innerHTML=e,a}};function Re(t,e,o=t,a){if(e===ft)return e;let r=a!==void 0?o._$Co?.[a]:o._$Cl,n=bo(e)?void 0:e._$litDirective$;return r?.constructor!==n&&(r?._$AO?.(!1),n===void 0?r=void 0:(r=new n(t),r._$AT(t,o,a)),a!==void 0?(o._$Co??=[])[a]=r:o._$Cl=r),r!==void 0&&(e=Re(t,r._$AS(t,e.values),r,a)),e}var Uo=class{constructor(e,o){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=o}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:o},parts:a}=this._$AD,r=(e?.creationScope??Ie).importNode(o,!0);Pe.currentNode=r;let n=Pe.nextNode(),s=0,c=0,d=a[0];for(;d!==void 0;){if(s===d.index){let u;d.type===2?u=new eo(n,n.nextSibling,this,e):d.type===1?u=new d.ctor(n,d.name,d.strings,this,e):d.type===6&&(u=new Yo(n,this,e)),this._$AV.push(u),d=a[++c]}s!==d?.index&&(n=Pe.nextNode(),s++)}return Pe.currentNode=Ie,r}p(e){let o=0;for(let a of this._$AV)a!==void 0&&(a.strings!==void 0?(a._$AI(e,a,o),o+=a.strings.length-2):a._$AI(e[o])),o++}},eo=class t{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,o,a,r){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=o,this._$AM=a,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,o=this._$AM;return o!==void 0&&e?.nodeType===11&&(e=o.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,o=this){e=Re(this,e,o),bo(e)?e===G||e==null||e===""?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==ft&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Yr(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&bo(this._$AH)?this._$AA.nextSibling.data=e:this.T(Ie.createTextNode(e)),this._$AH=e}$(e){let{values:o,_$litType$:a}=e,r=typeof a=="number"?this._$AC(e):(a.el===void 0&&(a.el=wo.createElement(Jr(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===r)this._$AH.p(o);else{let n=new Uo(r,this),s=n.u(this.options);n.p(o),this.T(s),this._$AH=n}}_$AC(e){let o=Kr.get(e.strings);return o===void 0&&Kr.set(e.strings,o=new wo(e)),o}k(e){Ba(this._$AH)||(this._$AH=[],this._$AR());let o=this._$AH,a,r=0;for(let n of e)r===o.length?o.push(a=new t(this.O(vo()),this.O(vo()),this,this.options)):a=o[r],a._$AI(n),r++;r<o.length&&(this._$AR(a&&a._$AB.nextSibling,r),o.length=r)}_$AR(e=this._$AA.nextSibling,o){for(this._$AP?.(!1,!0,o);e!==this._$AB;){let a=Nr(e).nextSibling;Nr(e).remove(),e=a}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Oe=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,o,a,r,n){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=o,this._$AM=r,this.options=n,a.length>2||a[0]!==""||a[1]!==""?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=G}_$AI(e,o=this,a,r){let n=this.strings,s=!1;if(n===void 0)e=Re(this,e,o,0),s=!bo(e)||e!==this._$AH&&e!==ft,s&&(this._$AH=e);else{let c=e,d,u;for(e=n[0],d=0;d<n.length-1;d++)u=Re(this,c[a+d],o,d),u===ft&&(u=this._$AH[d]),s||=!bo(u)||u!==this._$AH[d],u===G?e=G:e!==G&&(e+=(u??"")+n[d+1]),this._$AH[d]=u}s&&!r&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Vo=class extends Oe{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}},jo=class extends Oe{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}},Ko=class extends Oe{constructor(e,o,a,r,n){super(e,o,a,r,n),this.type=5}_$AI(e,o=this){if((e=Re(this,e,o,0)??G)===ft)return;let a=this._$AH,r=e===G&&a!==G||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,n=e!==G&&(a===G||r);r&&this.element.removeEventListener(this.name,this,a),n&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Yo=class{constructor(e,o,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=o,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){Re(this,e)}},ti={M:Ra,P:me,A:Oa,C:1,L:Qr,R:Uo,D:Yr,V:Re,I:eo,H:Oe,N:jo,U:Ko,B:Vo,F:Yo},Bs=Ia.litHtmlPolyfillSupport;Bs?.(wo,eo),(Ia.litHtmlVersions??=[]).push("3.3.3");var ei=(t,e,o)=>{let a=o?.renderBefore??e,r=a._$litPart$;if(r===void 0){let n=o?.renderBefore??null;a._$litPart$=r=new eo(e.insertBefore(vo(),n),n,void 0,o??{})}return r._$AI(t),r};var Na=globalThis,ke=class extends he{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let o=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ei(o,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ft}};ke._$litElement$=!0,ke.finalized=!0,Na.litElementHydrateSupport?.({LitElement:ke});var qs=Na.litElementPolyfillSupport;qs?.({LitElement:ke});(Na.litElementVersions??=[]).push("4.2.2");var S=t=>(e,o)=>{o!==void 0?o.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)};var Ns={attribute:!0,type:String,converter:fo,reflect:!1,hasChanged:Ho},Hs=(t=Ns,e,o)=>{let{kind:a,metadata:r}=o,n=globalThis.litPropertyMetadata.get(r);if(n===void 0&&globalThis.litPropertyMetadata.set(r,n=new Map),a==="setter"&&((t=Object.create(t)).wrapped=!0),n.set(o.name,t),a==="accessor"){let{name:s}=o;return{set(c){let d=e.get.call(this);e.set.call(this,c),this.requestUpdate(s,d,t,!0,c)},init(c){return c!==void 0&&this.C(s,void 0,t,c),c}}}if(a==="setter"){let{name:s}=o;return function(c){let d=this[s];e.call(this,c),this.requestUpdate(s,d,t,!0,c)}}throw Error("Unsupported decorator location: "+a)};function l(t){return(e,o)=>typeof o=="object"?Hs(t,e,o):((a,r,n)=>{let s=r.hasOwnProperty(n);return r.constructor.createProperty(n,a),s?Object.getOwnPropertyDescriptor(r,n):void 0})(t,e,o)}function F(t){return l({...t,state:!0,attribute:!1})}var Be=(t,e,o)=>(o.configurable=!0,o.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(t,e,o),o);function z(t,e){return(o,a,r)=>{let n=s=>s.renderRoot?.querySelector(t)??null;if(e){let{get:s,set:c}=typeof a=="object"?o:r??(()=>{let d=Symbol();return{get(){return this[d]},set(u){this[d]=u}}})();return Be(o,a,{get(){let d=s.call(this);return d===void 0&&(d=n(this),(d!==null||this.hasUpdated)&&c.call(this,d)),d}})}return Be(o,a,{get(){return n(this)}})}}var Ws=y`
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
`,Us=/;\s+$/;function Vs(t){return t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}function oi(t){let{property:e,value:o,element:a}=t;if(o){let r=a.getAttribute("style")||"";r&&(r.match(Us)||(r+=";"),r+=" ");let n=`${e}: ${o}`;return r.includes(n)?void 0:`${r}${n};`}return null}var Zo,M=class extends ke{constructor(){super(),Tr(this,Zo,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(e,o)=>{if(this.internals?.states)try{o?this.internals.states.add(e):this.internals.states.delete(e)}catch(a){if(String(a).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw a}},has:e=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(e)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let t=this.constructor;for(let[e,o]of t.elementProperties)o.default==="inherit"&&o.initial!==void 0&&typeof e=="string"&&this.customStates.set(`initial-${e}-${o.initial}`,!0)}static get styles(){let t=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[Ws,...t]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(t,e,o){_r(this,Zo)||(this.constructor.elementProperties.forEach((a,r)=>{a.reflect&&this[r]!=null&&this.initialReflectedProperties.set(r,this[r])}),Dr(this,Zo,!0)),super.attributeChangedCallback(t,e,o)}willUpdate(t){super.willUpdate(t),this.initialReflectedProperties.forEach((e,o)=>{t.has(o)&&this[o]==null&&(this[o]=e)})}firstUpdated(t){super.firstUpdated(t),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(e=>{e.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(t){try{super.update(t)}catch(e){if(this.didSSR&&!this.hasUpdated){let o=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});o.error=e,this.dispatchEvent(o)}throw e}}setStyle(t,e){if(!this.style){let o=oi({property:Vs(t),value:e,element:this});o&&this.setAttribute("style",o);return}this.style[t]=e}setStyleProperty(t,e){if(!this.style){let o=oi({property:t,value:e,element:this});o&&this.setAttribute("style",o);return}this.style.setProperty(t,e)}relayNativeEvent(t,e){t.stopImmediatePropagation(),this.dispatchEvent(new t.constructor(t.type,{...t,...e}))}};Zo=new WeakMap;i([l()],M.prototype,"dir",2);i([l()],M.prototype,"lang",2);i([l({type:Boolean,reflect:!0,attribute:"did-ssr"})],M.prototype,"didSSR",2);var js=()=>({observedAttributes:["custom-error"],checkValidity(t){let e={message:"",isValid:!0,invalidKeys:[]};return t.customError&&(e.message=t.customError,e.isValid=!1,e.invalidKeys=["customError"]),e}}),K=class extends M{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=t=>{t.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new Oo))},this.handleInteraction=t=>{let e=this.emittedEvents;e.includes(t.type)||e.push(t.type),e.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[js()]}static get observedAttributes(){let t=new Set(super.observedAttributes||[]);for(let e of this.validators)if(e.observedAttributes)for(let o of e.observedAttributes)t.add(o);return[...t]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(t=>{this.addEventListener?.(t,this.handleInteraction)})}firstUpdated(...t){super.firstUpdated(...t),this.updateValidity()}willUpdate(t){if(!!1&&t.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),t.has("value")||t.has("disabled")||t.has("defaultValue")){let e=this.value;this.updateFormValue(e)}t.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(t),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(t){if(Array.isArray(t)){if(this.name){let e=new FormData;for(let o of t)e.append(this.name,o);this.setValue(e,e)}}else this.setValue(t,t)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(t){t?this.setAttribute("form",t):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...t){let e=t[0],o=t[1],a=t[2];a||(a=this.validationTarget),this.internals.setValidity(e,o,a||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let t=!!this.required,e=this.internals.validity.valid,o=this.hasInteracted;this.customStates.set("required",t),this.customStates.set("optional",!t),this.customStates.set("invalid",!e),this.customStates.set("valid",e),this.customStates.set("user-invalid",!e&&o),this.customStates.set("user-valid",e&&o)}setCustomValidity(t){if(!t){this.customError=null,this.setValidity({});return}this.customError=t,this.setValidity({customError:!0},t,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(t){this.disabled=t,this.updateValidity()}formStateRestoreCallback(t,e){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=t,e==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...t){let[e,o]=t;this.internals.setFormValue(e,o)}get allValidators(){let t=this.constructor.validators||[],e=this.validators||[];return[...t,...e]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let t=this.allValidators;if(!t?.length)return;let e={customError:!!this.customError},o=this.validationTarget||this.input||void 0,a="";for(let r of t){let{isValid:n,message:s,invalidKeys:c}=r.checkValidity(this);n||(a||(a=s),c?.length>=0&&c.forEach(d=>e[d]=!0))}a||(a=this.validationMessage),this.setValidity(e,a,o)}};K.formAssociated=!0;i([l({reflect:!0})],K.prototype,"name",2);i([l({type:Boolean})],K.prototype,"disabled",2);i([l({state:!0,attribute:!1})],K.prototype,"valueHasChanged",2);i([l({state:!0,attribute:!1})],K.prototype,"hasInteracted",2);i([l({attribute:"custom-error",reflect:!0})],K.prototype,"customError",2);i([l({attribute:!1,state:!0,type:Object})],K.prototype,"validity",1);var ai={small:"s",medium:"m",large:"l"},ri=new Set;function J(t,e){e in ai&&!ri.has(`${t}:${e}`)&&(ri.add(`${t}:${e}`),console.warn(`[${t}] size="${e}" is deprecated. Use size="${ai[e]}" instead. The long-form value will be removed in the next major version.`))}var rt=class{constructor(t,...e){this.slotNames=[],this.handleSlotChange=o=>{let a=o.target;(this.slotNames.includes("[default]")&&!a.name||a.name&&this.slotNames.includes(a.name))&&this.host.requestUpdate()},(this.host=t).addController(this),this.slotNames=e}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(t=>{if(t.nodeType===Node.TEXT_NODE&&t.textContent.trim()!=="")return!0;if(t.nodeType===Node.ELEMENT_NODE){let e=t;if(e.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!e.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(t){return this.host.querySelector?.(`:scope > [slot="${t}"]`)!==null}test(t,e){return e&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[e]:t==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(t)}hostConnected(){let t=this.host.shadowRoot;t&&"addEventListener"in t&&t.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let t=this.host.shadowRoot;t&&"removeEventListener"in t&&t.removeEventListener("slotchange",this.handleSlotChange)}};var Q=y`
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
`;var ii=y`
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
`;var te=y`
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
`;function x(t,e){let o={waitUntilFirstUpdate:!1,...e};return(a,r)=>{let{update:n}=a,s=Array.isArray(t)?t:[t];a.update=function(c){s.forEach(d=>{let u=d;if(c.has(u)){let p=c.get(u),h=this[u];p!==h&&(!o.waitUntilFirstUpdate||this.hasUpdated)&&this[r](p,h)}}),n.call(this,c)}}}var ni={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(t,e,o)=>`${t} moved to position ${e} of ${o}`,columns:"Columns",compactPageXOfY:(t,e)=>`${t} of ${e}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:t=>`Create "${t}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:t=>`Enter at least ${t} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:t=>`Enter up to ${t} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:t=>`Filter by ${t}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(t,e)=>`Go to slide ${t} of ${e}`,heading:"Heading",headingLevel:t=>`Heading ${t}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(t,e)=>`Insert ${t} by ${e} table`,italic:"Italic",jumpBackwardX:t=>`Jump back ${t} pages`,jumpForwardX:t=>`Jump forward ${t} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:t=>t===1?"1 character":`${t} characters`,numCharactersRemaining:t=>t===1?"1 character remaining":`${t} characters remaining`,numOptionsAvailable:t=>t===0?"No options available":t===1?"1 option available":`${t} options available`,numOptionsSelected:t=>t===0?"No options selected":t===1?"1 option selected":`${t} options selected`,numRowsCopied:t=>t===1?"1 row copied":`${t} rows copied`,numRowsSelected:t=>t===1?"1 row selected":`${t} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(t,e,o)=>`${t}, ${e} of ${o}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(t,e)=>`Page ${t} of ${e}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:t=>t===1?"Select a range no longer than 1 day":`Select a range no longer than ${t} days`,rangeTooShort:t=>t===1?"Select a range at least 1 day long":`Select a range at least ${t} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(t,e)=>`${t} rows, ${e} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(t,e)=>`${t} of ${e}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:t=>`Selected: ${t}`,selectedRangeLabel:t=>`Selected range: ${t}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(t,e)=>`Showing ${t} of ${e} rows`,showingXtoYofZ:(t,e,o)=>`${t}\u2013${e} of ${o}`,showPassword:"Show password",slideNum:t=>`Slide ${t}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(t,e)=>`Step ${t} of ${e}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:t=>t===1?"1 suggestion available":`${t} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:t=>`${t} added`,tagAlreadyAdded:t=>`${t} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:t=>`${t} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:t=>t===1?"Add at least 1 tag":`Add at least ${t} tags`,tooManyTags:t=>t===1?"Add no more than 1 tag":`Add no more than ${t} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};De(ni);var si=ni;var N=class extends Ro{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};De(si);var Bt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ce=t=>(...e)=>({_$litDirective$:t,values:e}),ee=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,o,a){this._$Ct=e,this._$AM=o,this._$Ci=a}_$AS(e,o){return this.update(e,o)}update(e,o){return this.render(...o)}};var T=Ce(class extends ee{constructor(t){if(super(t),t.type!==Bt.ATTRIBUTE||t.name!=="class"||t.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(t){return" "+Object.keys(t).filter(e=>t[e]).join(" ")+" "}update(t,[e]){if(this.st===void 0){this.st=new Set,t.strings!==void 0&&(this.nt=new Set(t.strings.join(" ").split(/\s/).filter(a=>a!=="")));for(let a in e)e[a]&&!this.nt?.has(a)&&this.st.add(a);return this.render(e)}let o=t.element.classList;for(let a of this.st)a in e||(o.remove(a),this.st.delete(a));for(let a in e){let r=!!e[a];r===this.st.has(a)||this.nt?.has(a)||(r?(o.add(a),this.st.add(a)):(o.remove(a),this.st.delete(a)))}return ft}});var L=t=>t??G;var ci=Symbol.for(""),Ks=t=>{if(t?.r===ci)return t?._$litStatic$};var Ha=(t,...e)=>({_$litStatic$:e.reduce((o,a,r)=>o+(n=>{if(n._$litStatic$!==void 0)return n._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${n}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(a)+t[r+1],t[0]),r:ci}),li=new Map,Wa=t=>(e,...o)=>{let a=o.length,r,n,s=[],c=[],d,u=0,p=!1;for(;u<a;){for(d=e[u];u<a&&(n=o[u],(r=Ks(n))!==void 0);)d+=r+e[++u],p=!0;u!==a&&c.push(n),s.push(d),u++}if(u===a&&s.push(e[a]),p){let h=s.join("$$lit$$");(e=li.get(h))===void 0&&(s.raw=s,li.set(h,e=s)),o=c}return t(e,...o)},Xo=Wa(g),tu=Wa(Xr),eu=Wa(Gr);var H=class extends K{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new rt(this,"[default]","start","end"),this.localize=new N(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,xe()]}handleSizeChange(){J(this.localName,this.size)}constructLightDOMButton(){let t=document.createElement("button");for(let e of this.attributes)e.name!=="style"&&t.setAttribute(e.name,e.value);return t.type=this.type,t.style.position="absolute !important",t.style.width="0 !important",t.style.height="0 !important",t.style.clipPath="inset(50%) !important",t.style.overflow="hidden !important",t.style.whiteSpace="nowrap !important",this.name&&(t.name=this.name),t.value=this.value||"",t}handleClick(t){if(this.disabled||this.loading){t.preventDefault(),t.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let o=!1,a=()=>{if(o||(o=!0,window.removeEventListener("click",r),t.defaultPrevented))return;let n=this.constructLightDOMButton();this.parentElement?.append(n),n.click(),n.remove()},r=n=>{n===t&&a()};window.addEventListener("click",r),setTimeout(a)}handleInvalid(){this.dispatchEvent(new Oo)}handleLabelSlotChange(){let t=this.labelSlot.assignedNodes({flatten:!0}),e=!1,o=!1,a=!1,r=!1;[...t].forEach(n=>{if(n.nodeType===Node.ELEMENT_NODE){let s=n;s.localName==="wa-icon"?(o=!0,e||(e=s.label!==void 0)):r=!0}else n.nodeType===Node.TEXT_NODE&&(n.textContent?.trim()||"").length>0&&(a=!0)}),this.isIconButton=o&&!a&&!r,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!e&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...t){}click(){this.button.click()}focus(t){this.button.focus(t)}blur(){this.button.blur()}render(){let t=this.isLink(),e=t?Ha`a`:Ha`button`;return Xo`
      <${e}
        part="base button"
        class=${T({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${L(t?void 0:this.disabled)}
        type=${L(t?void 0:this.type)}
        title=${this.title}
        name=${L(t?void 0:this.name)}
        value=${L(t?void 0:this.value)}
        href=${L(t?this.href:void 0)}
        target=${L(t?this.target:void 0)}
        download=${L(t?this.download:void 0)}
        rel=${L(t&&this.rel?this.rel:void 0)}
        role=${L(t?void 0:"button")}
        aria-disabled=${L(t&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Xo`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Xo`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${e}>
    `}};H.shadowRootOptions={...K.shadowRootOptions,delegatesFocus:!0};H.css=[ii,te,Q];i([z(".button")],H.prototype,"button",2);i([z("slot:not([name])")],H.prototype,"labelSlot",2);i([F()],H.prototype,"invalid",2);i([F()],H.prototype,"isIconButton",2);i([l()],H.prototype,"title",2);i([l({reflect:!0})],H.prototype,"variant",2);i([l({reflect:!0})],H.prototype,"appearance",2);i([l({reflect:!0})],H.prototype,"size",2);i([x("size")],H.prototype,"handleSizeChange",1);i([l({attribute:"with-caret",type:Boolean,reflect:!0})],H.prototype,"withCaret",2);i([l({attribute:"with-start",type:Boolean})],H.prototype,"withStart",2);i([l({attribute:"with-end",type:Boolean})],H.prototype,"withEnd",2);i([l({type:Boolean})],H.prototype,"disabled",2);i([l({type:Boolean,reflect:!0})],H.prototype,"loading",2);i([l({type:Boolean,reflect:!0})],H.prototype,"pill",2);i([l()],H.prototype,"type",2);i([l({reflect:!0})],H.prototype,"name",2);i([l({reflect:!0})],H.prototype,"value",2);i([l({reflect:!0})],H.prototype,"href",2);i([l()],H.prototype,"target",2);i([l()],H.prototype,"rel",2);i([l()],H.prototype,"download",2);i([l({attribute:"formaction"})],H.prototype,"formAction",2);i([l({attribute:"formenctype"})],H.prototype,"formEnctype",2);i([l({attribute:"formmethod"})],H.prototype,"formMethod",2);i([l({attribute:"formnovalidate",type:Boolean})],H.prototype,"formNoValidate",2);i([l({attribute:"formtarget"})],H.prototype,"formTarget",2);i([x("disabled",{waitUntilFirstUpdate:!0})],H.prototype,"handleDisabledChange",1);i([x("href")],H.prototype,"handleHrefChange",1);i([x("loading",{waitUntilFirstUpdate:!0})],H.prototype,"handleLoadingChange",1);H=i([S("wa-button")],H);H.disableWarning?.("change-in-update");var di=y`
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
`;var Go=class extends M{constructor(){super(...arguments),this.localize=new N(this)}render(){return g`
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
    `}};Go.css=di;Go=i([S("wa-spinner")],Go);var ui=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};var pi=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};var hi=y`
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
`;var Ua="",Va="";function qe(){return Ua||(Ua=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),Ua}function Jo(){return Va||(Va=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Va}var Ys="",ja="";function mi(){return Ys.replace(/\/$/,"")}function Zs(t){ja=t}function fi(){if(!ja){let t=document.querySelector("[data-fa-kit-code]");t&&Zs(t.getAttribute("data-fa-kit-code")||"")}return ja}var gi="7.3.0";function Ka(t,e,o){let a="solid";return e==="chisel"&&(a="chisel-regular"),e==="etch"&&(a="etch-solid"),e==="graphite"&&(a="graphite-thin"),e==="jelly"&&(a="jelly-regular",o==="duo-regular"&&(a="jelly-duo-regular"),o==="fill-regular"&&(a="jelly-fill-regular")),e==="jelly-duo"&&(a="jelly-duo-regular"),e==="jelly-fill"&&(a="jelly-fill-regular"),e==="notdog"&&(o==="solid"&&(a="notdog-solid"),o==="duo-solid"&&(a="notdog-duo-solid")),e==="notdog-duo"&&(a="notdog-duo-solid"),e==="slab"&&((o==="solid"||o==="regular")&&(a="slab-regular"),o==="press-regular"&&(a="slab-press-regular")),e==="slab-press"&&(a="slab-press-regular"),e==="slab-duo"&&(a="slab-duo-regular"),e==="slab-press-duo"&&(a="slab-press-duo-regular"),e==="thumbprint"&&(a="thumbprint-light"),e==="utility"&&(a="utility-semibold"),e==="utility-duo"&&(a="utility-duo-semibold"),e==="utility-fill"&&(a="utility-fill-semibold"),e==="whiteboard"&&(a="whiteboard-semibold"),e==="mosaic"&&(a="mosaic-solid"),e==="pixel"&&(a="pixel-regular"),e==="vellum"&&(a="vellum-solid"),e==="classic"&&(o==="thin"&&(a="thin"),o==="light"&&(a="light"),o==="regular"&&(a="regular"),o==="solid"&&(a="solid")),e==="duotone"&&(o==="thin"&&(a="duotone-thin"),o==="light"&&(a="duotone-light"),o==="regular"&&(a="duotone-regular"),o==="solid"&&(a="duotone")),e==="sharp"&&(o==="thin"&&(a="sharp-thin"),o==="light"&&(a="sharp-light"),o==="regular"&&(a="sharp-regular"),o==="solid"&&(a="sharp-solid")),e==="sharp-duotone"&&(o==="thin"&&(a="sharp-duotone-thin"),o==="light"&&(a="sharp-duotone-light"),o==="regular"&&(a="sharp-duotone-regular"),o==="solid"&&(a="sharp-duotone-solid")),e==="brands"&&(a="brands"),a}function Xs(t,e,o){let a=Ka(t,e,o),r=mi();if(r)return`${r}/${a}/${t}.svg`;let n=fi();return n.length>0?`https://ka-p.fontawesome.com/releases/v${gi}/svgs/${a}/${t}.svg?token=${encodeURIComponent(n)}`:`https://ka-f.fontawesome.com/releases/v${gi}/svgs/${a}/${t}.svg`}var Gs={name:"default",resolver:(t,e,o)=>Xs(t,e||qe(),o||Jo()),mutator:(t,e)=>{if(t.hasAttribute("fill")||t.setAttribute("fill","currentColor"),e&&!t.hasAttribute("data-duotone-initialized")){let o=e.family||qe(),{variant:a}=e;if(o==="duotone"||o==="sharp-duotone"||o==="notdog-duo"||o==="notdog"&&a==="duo-solid"||o==="jelly-duo"||o==="jelly"&&a==="duo-regular"||o==="utility-duo"||o==="slab-duo"||o==="slab-press-duo"||o==="thumbprint"){let r=[...t.querySelectorAll("path")],n=r.find(c=>!c.hasAttribute("opacity")),s=r.find(c=>c.hasAttribute("opacity"));if(!n||!s)return;if(n.setAttribute("data-duotone-primary",""),s.setAttribute("data-duotone-secondary",""),e.swapOpacity&&n&&s){let c=s.getAttribute("opacity")||"0.4";n.style.setProperty("--path-opacity",c),s.style.setProperty("--path-opacity","1")}t.setAttribute("data-duotone-initialized","")}}}},vi=Gs;var bi={};function Js(t){return`data:image/svg+xml,${encodeURIComponent(t)}`}var Qo={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},wi=new Map,Qs={name:"system",resolver:(t,e="classic",o="solid")=>{let a=c=>{let d=c?.[o]?.[t]??(Qo[o]??Qo.solid)[t]??Qo.regular[t]??Qo.regular["circle-question"];return d?Js(d):""},r=Ka(t,qe(),Jo()),n=bi[r];if(!n)return a();let s=wi.get(r);return s||(s=n().then(c=>c.default,()=>{}),wi.set(r,s)),s.then(a)},mutator:t=>{t.hasAttribute("fill")||t.setAttribute("fill","currentColor")}},yi=Qs;var tl=[vi,yi],xi=new Set;function ki(t){xi.add(t)}function Ci(t){xi.delete(t)}function ta(t){return tl.find(e=>e.name===t)}var{I:tp}=ti;var Ei=(t,e)=>e===void 0?t?._$litType$!==void 0:t?._$litType$===e;var Si=t=>t.strings===void 0;var el={},zi=(t,e=el)=>t._$AH=e;var yo=Symbol(),ea=Symbol(),Ya,Za=new Map,gt=class extends M{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(t,e)=>{let o;if(e?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=g`<svg part="svg">
        <use part="use" href="${t}"></use>
      </svg>`,await this.updateComplete;let a=this.shadowRoot.querySelector("[part='svg']");return typeof e.mutator=="function"&&e.mutator(a,this),this.svg}try{if(o=await fetch(t,{mode:"cors"}),!o.ok)return o.status===410?yo:ea}catch{return ea}try{let a=document.createElement("div");a.innerHTML=await o.text();let r=a.firstElementChild;if(r?.tagName?.toLowerCase()!=="svg")return yo;Ya||(Ya=new DOMParser);let s=Ya.parseFromString(r.outerHTML,"text/html").body.querySelector("svg");return s?(s.part.add("svg"),document.adoptNode(s)):yo}catch{return yo}}}connectedCallback(){super.connectedCallback(),ki(this)}firstUpdated(t){super.firstUpdated(t),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Ci(this)}async getIconSource(){let t=ta(this.library),e=this.family||qe();if(this.name&&t){let o=this.canvas==="auto"||this.autoWidth,a;try{a=await t.resolver(this.name,e,this.variant,o)}catch{a=void 0}return{url:a,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:t,fromLibrary:e}=await this.getIconSource(),o=e?ta(this.library):void 0;if(!t){this.svg=null;return}let a=Za.get(t);a||(a=this.resolveIcon(t,o),Za.set(t,a));let r=await a;r===ea&&Za.delete(t);let n=await this.getIconSource();if(t===n.url){if(Ei(r)){this.svg=r;return}switch(r){case ea:case yo:this.svg=null,this.dispatchEvent(new ui);break;default:this.svg=r.cloneNode(!0),o?.mutator?.(this.svg,this),this.dispatchEvent(new pi)}}}willUpdate(t){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(t)}updated(t){super.updated(t);let e=ta(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let o=this.shadowRoot?.querySelector("svg");o&&e?.mutator?.(o,this)}render(){return this.hasUpdated?this.svg:g`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};gt.css=hi;i([F()],gt.prototype,"svg",2);i([l({reflect:!0})],gt.prototype,"name",2);i([l({reflect:!0})],gt.prototype,"family",2);i([l({reflect:!0})],gt.prototype,"variant",2);i([l({reflect:!0})],gt.prototype,"canvas",2);i([l({attribute:"auto-width",type:Boolean,reflect:!0})],gt.prototype,"autoWidth",2);i([l({attribute:"swap-opacity",type:Boolean,reflect:!0})],gt.prototype,"swapOpacity",2);i([l()],gt.prototype,"src",2);i([l()],gt.prototype,"label",2);i([l({reflect:!0})],gt.prototype,"library",2);i([l({type:Number,reflect:!0})],gt.prototype,"rotate",2);i([l({type:String,reflect:!0})],gt.prototype,"flip",2);i([l({type:String,reflect:!0})],gt.prototype,"animation",2);i([x("label")],gt.prototype,"handleLabelChange",1);i([x(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],gt.prototype,"setIcon",1);gt=i([S("wa-icon")],gt);var $i=y`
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
`;var oe=class extends M{constructor(){super(...arguments),this.disableRole=!1,this.hasOutlined=!1,this.label="",this.orientation="horizontal"}handleLabelChange(){this.internals&&(this.internals.role=this.disableRole?"presentation":"group",this.internals.ariaLabel=this.disableRole?null:this.label||null)}handleFocus(t){oa(t.target)?.classList.add("button-focus")}handleBlur(t){oa(t.target)?.classList.remove("button-focus")}handleMouseOver(t){oa(t.target)?.classList.add("button-hover")}handleMouseOut(t){oa(t.target)?.classList.remove("button-hover")}render(){return g`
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
    `}};oe.css=[$i];i([z("slot")],oe.prototype,"defaultSlot",2);i([F()],oe.prototype,"disableRole",2);i([F()],oe.prototype,"hasOutlined",2);i([l()],oe.prototype,"label",2);i([l({reflect:!0})],oe.prototype,"orientation",2);i([x(["label","disableRole"])],oe.prototype,"handleLabelChange",1);oe=i([S("wa-button-group")],oe);function oa(t){let e="wa-button, wa-radio-button";return t.closest(e)??t.querySelector(e)}var aa=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};function Li(t,e){let o=t.metaKey||t.ctrlKey||t.shiftKey||t.altKey;t.key==="Enter"&&!o&&setTimeout(()=>{!t.defaultPrevented&&!t.isComposing&&il(e)})}var ol=new Map([["input",!0],["wa-input",!0],["wa-tag-input",!0],["wa-number-input",!0],["wa-otp-input",!0],["wa-slider",!0]]),al=new Map([["button",!1],["checkbox",!1],["color",!1],["date",!1],["datetime-local",!1],["email",!0],["file",!1],["hidden",!1],["image",!1],["month",!1],["number",!0],["password",!0],["radio",!1],["range",!1],["reset",!0],["search",!0],["submit",!1],["tel",!0],["text",!0],["time",!1],["url",!0],["week",!1]]),rl=t=>{let e=t?.localName;if(!e||!!!ol.get(e))return!1;if(e!=="input"&&e!=="wa-input")return!0;let a=t.type;return!!al.get(a)};function il(t){let e=null;if("form"in t&&(e=t.form),!e&&"getForm"in t&&(e=t.getForm()),!e)return;let o=Array.from(e.elements),a=o.find(r=>r.type==="submit");if(a){if(a.matches(":disabled"))return;["input","button"].includes(a.localName)?e.requestSubmit(a):a.click();return}o.filter(rl).length===1&&e.requestSubmit(null)}var Ai=y`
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
`;var At=y`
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
`;var fe=Ce(class extends ee{constructor(t){if(super(t),t.type!==Bt.PROPERTY&&t.type!==Bt.ATTRIBUTE&&t.type!==Bt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Si(t))throw Error("`live` bindings can only contain a single expression")}render(t){return t}update(t,[e]){if(e===ft||e===G)return e;let o=t.element,a=t.name;if(t.type===Bt.PROPERTY){if(e===o[a])return ft}else if(t.type===Bt.BOOLEAN_ATTRIBUTE){if(!!e===o.hasAttribute(a))return ft}else if(t.type===Bt.ATTRIBUTE&&o.getAttribute(a)===e+"")return ft;return zi(t),e}});var R=class extends K{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new rt(this,"hint","label"),this.localize=new N(this),this.title="",this.type="text",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.size="m",this.appearance="outlined",this.pill=!1,this.label="",this.hint="",this.withClear=!1,this.placeholder="",this.readonly=!1,this.passwordToggle=!1,this.passwordVisible=!1,this.withoutSpinButtons=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1}static get validators(){return[...super.validators,xe()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}handleSizeChange(){J(this.localName,this.size)}handleChange(t){this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleClearClick(t){t.preventDefault(),this.value!==""&&(this.value="",this.updateComplete.then(()=>{this.dispatchEvent(new aa),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})),this.input.focus()}handleInput(){this.value=this.input.value}handleKeyDown(t){Li(t,this)}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}updated(t){if(super.updated(t),t.has("value")||t.has("defaultValue")||t.has("type")){let o=["number","date","time","datetime-local"];this.input&&o.includes(this.type)&&this.value&&this.input.value!==this.value&&(this._value=this.input.value),this.customStates.set("blank",!this.value),this.updateValidity()}t.size===1&&t.has("validity")||this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(t,e,o="none"){this.input.setSelectionRange(t,e,o)}setRangeText(t,e,o,a="preserve"){let r=e??this.input.selectionStart,n=o??this.input.selectionEnd;this.input.setRangeText(t,r,n,a),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){"showPicker"in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}formResetCallback(){this.value=null,this.input&&(this.input.value=this.value),super.formResetCallback()}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,a=this.hint?!0:!!e,r=this.withClear&&!this.disabled&&!this.readonly,n=(!this.didSSR||this.hasUpdated)&&r&&(typeof this.value=="number"||this.value&&this.value.length>0);return g`
      <label
        part="form-control-label label"
        class=${T({label:!0,"has-label":o})}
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
          name=${L(this.name)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${L(this.placeholder)}
          minlength=${L(this.minlength)}
          maxlength=${L(this.maxlength)}
          min=${L(this.min)}
          max=${L(this.max)}
          step=${L(this.step)}
          .value=${fe(this.value??"")}
          autocapitalize=${L(this.autocapitalize)}
          autocomplete=${L(this.autocomplete)}
          autocorrect=${this.autocorrect?"on":"off"}
          ?autofocus=${this.autofocus}
          spellcheck=${this.spellcheck}
          pattern=${L(this.pattern)}
          enterkeyhint=${L(this.enterkeyhint)}
          inputmode=${L(this.inputmode)}
          aria-describedby="hint"
          @change=${this.handleChange}
          @input=${this.handleInput}
          @keydown=${this.handleKeyDown}
        />

        ${n?g`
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
        ${this.passwordToggle&&!this.disabled?g`
              <button
                part="password-toggle-button"
                class="password-toggle"
                type="button"
                aria-label=${this.localize.term(this.passwordVisible?"hidePassword":"showPassword")}
                @click=${this.handlePasswordToggle}
              >
                ${this.passwordVisible?g`
                      <slot name="hide-password-icon">
                        <wa-icon name="eye-slash" library="system" variant="regular"></wa-icon>
                      </slot>
                    `:g`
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
        class=${T({"has-slotted":a})}
        aria-hidden=${a?"false":"true"}
        >${this.hint}</slot
      >
    `}};R.css=[Q,At,Ai];R.shadowRootOptions={...K.shadowRootOptions,delegatesFocus:!0};i([z("input")],R.prototype,"input",2);i([l()],R.prototype,"title",2);i([l({reflect:!0})],R.prototype,"type",2);i([F()],R.prototype,"value",1);i([l({attribute:"value",reflect:!0})],R.prototype,"defaultValue",2);i([l({reflect:!0})],R.prototype,"size",2);i([x("size")],R.prototype,"handleSizeChange",1);i([l({reflect:!0})],R.prototype,"appearance",2);i([l({type:Boolean,reflect:!0})],R.prototype,"pill",2);i([l()],R.prototype,"label",2);i([l({attribute:"hint"})],R.prototype,"hint",2);i([l({attribute:"with-clear",type:Boolean})],R.prototype,"withClear",2);i([l()],R.prototype,"placeholder",2);i([l({type:Boolean,reflect:!0})],R.prototype,"readonly",2);i([l({attribute:"password-toggle",type:Boolean})],R.prototype,"passwordToggle",2);i([l({attribute:"password-visible",type:Boolean})],R.prototype,"passwordVisible",2);i([l({attribute:"without-spin-buttons",type:Boolean,reflect:!0})],R.prototype,"withoutSpinButtons",2);i([l({type:Boolean,reflect:!0})],R.prototype,"required",2);i([l()],R.prototype,"pattern",2);i([l({type:Number})],R.prototype,"minlength",2);i([l({type:Number})],R.prototype,"maxlength",2);i([l()],R.prototype,"min",2);i([l()],R.prototype,"max",2);i([l()],R.prototype,"step",2);i([l()],R.prototype,"autocapitalize",2);i([l({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],R.prototype,"autocorrect",2);i([l()],R.prototype,"autocomplete",2);i([l({type:Boolean})],R.prototype,"autofocus",2);i([l()],R.prototype,"enterkeyhint",2);i([l({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],R.prototype,"spellcheck",2);i([l()],R.prototype,"inputmode",2);i([l({attribute:"with-label",type:Boolean})],R.prototype,"withLabel",2);i([l({attribute:"with-hint",type:Boolean})],R.prototype,"withHint",2);i([x("step",{waitUntilFirstUpdate:!0})],R.prototype,"handleStepChange",1);R=i([S("wa-input")],R);R.disableWarning?.("change-in-update");var Mi=y`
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
`;var _i=y`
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
`;var O=class extends K{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.hasSlotController=new rt(this,"hint","label"),this.localize=new N(this),this.announcedCountText="",this.title="",this.name=null,this._value=null,this.defaultValue=this.getAttribute("value")??"",this.size="m",this.appearance="outlined",this.label="",this.hint="",this.placeholder="",this.rows=4,this.resize="vertical",this.disabled=!1,this.readonly=!1,this.required=!1,this.spellcheck=!0,this.withLabel=!1,this.withHint=!1,this.withCount=!1,this.lastObservedWidth=0}static get validators(){return[...super.validators,xe()]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){this._value!==t&&(this.valueHasChanged=!0,this._value=t)}handleSizeChange(){J(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.updateComplete.then(()=>{if(this.setTextareaDimensions(),this.updateResizeObserver(),this.didSSR&&this.input&&this.value!==this.input.value){let t=this.input.value;this.value=t}})}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.countAnnounceTimeout),this.resizeObserver?.disconnect(),this.resizeObserver=void 0}updateFormValue(t){if(t==null){this.setValue("",null);return}super.updateFormValue(t)}updateResizeObserver(){let t=this.resize!=="none";this.resizeObserver&&(this.resizeObserver.disconnect(),this.resizeObserver=void 0),t&&this.input&&(this.resize==="auto"?(this.resizeObserver=new ResizeObserver(e=>{let o=e[0]?.contentRect.width??0;o!==this.lastObservedWidth&&(this.lastObservedWidth=o,requestAnimationFrame(()=>this.setTextareaDimensions()))}),this.resizeObserver.observe(this)):(this.resizeObserver=new ResizeObserver(()=>this.setTextareaDimensions()),this.resizeObserver.observe(this.input)))}handleBlur(){this.checkValidity()}handleChange(t){this.valueHasChanged=!0,this.value=this.input.value,this.setTextareaDimensions(),this.checkValidity(),this.relayNativeEvent(t,{bubbles:!0,composed:!0})}handleInput(t){this.valueHasChanged=!0,this.value=this.input.value,this.relayNativeEvent(t,{bubbles:!0,composed:!0}),this.scheduleCountAnnouncement()}scheduleCountAnnouncement(){clearTimeout(this.countAnnounceTimeout),this.countAnnounceTimeout=setTimeout(()=>{let t=(this.value??"").length;this.announcedCountText=this.maxlength!=null?this.localize.term("numCharactersRemaining",this.maxlength-t):this.localize.term("numCharacters",t)},1e3)}setTextareaDimensions(){if(this.resize==="none"){this.wrapper.style.width="",this.wrapper.style.height="";return}if(this.resize==="auto"){this.sizeAdjuster.style.height=`${this.input.clientHeight}px`,this.input.style.height="auto";let t=this.input.scrollHeight;this.input.style.height=`${t}px`,this.sizeAdjuster.style.height=`${t}px`,this.wrapper.style.width="",this.wrapper.style.height="";return}if(this.input.style.width){let t=Number(this.input.style.width.split(/px/)[0])+2;this.wrapper.style.width=`${t}px`}if(this.input.style.height){let t=Number(this.input.style.height.split(/px/)[0])+2;this.wrapper.style.height=`${t}px`}}handleRowsChange(){this.setTextareaDimensions()}async handleValueChange(){await this.updateComplete,this.checkValidity(),this.setTextareaDimensions()}updated(t){t.has("resize")&&(this.setTextareaDimensions(),this.updateResizeObserver()),super.updated(t),t.has("value")&&this.customStates.set("blank",!this.value)}focus(t){this.input.focus(t)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(t){if(t){typeof t.top=="number"&&(this.input.scrollTop=t.top),typeof t.left=="number"&&(this.input.scrollLeft=t.left);return}return{top:this.input.scrollTop,left:this.input.scrollLeft}}setSelectionRange(t,e,o="none"){this.input.setSelectionRange(t,e,o)}setRangeText(t,e,o,a="preserve"){let r=e??this.input.selectionStart,n=o??this.input.selectionEnd;this.input.setRangeText(t,r,n,a),this.value!==this.input.value&&(this.value=this.input.value,this.setTextareaDimensions())}formResetCallback(){this._value=null,this.input&&(this.input.value=this.value||""),super.formResetCallback()}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,a=this.hint?!0:!!e,r=(this.value??"").length,n=this.maxlength!=null?this.localize.term("numCharactersRemaining",this.maxlength-r):this.localize.term("numCharacters",r);return g`
      <label
        part="form-control-label label"
        class=${T({label:!0,"has-label":o})}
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
          name=${L(this.name)}
          .value=${fe(this.value)}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          placeholder=${L(this.placeholder)}
          rows=${L(this.rows)}
          minlength=${L(this.minlength)}
          maxlength=${L(this.maxlength)}
          autocapitalize=${L(this.autocapitalize)}
          autocorrect=${L(this.autocorrect)}
          ?autofocus=${this.autofocus}
          spellcheck=${L(this.spellcheck)}
          enterkeyhint=${L(this.enterkeyhint)}
          inputmode=${L(this.inputmode)}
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
        class=${T({footer:!0,"has-count":this.withCount,"has-slotted":a})}
      >
        <slot id="hint" name="hint" class="hint" aria-hidden=${a?"false":"true"}>${this.hint}</slot>

        ${this.withCount?g`
              <div part="count" class="count" aria-hidden="true">${n}</div>
              <div class="wa-visually-hidden-force" aria-live="polite">${this.announcedCountText}</div>
            `:""}
      </div>
    `}};O.css=[Mi,At,Q,_i];i([F()],O.prototype,"announcedCountText",2);i([z(".control")],O.prototype,"input",2);i([z('[part~="textarea-wrapper"]')],O.prototype,"wrapper",2);i([z('[part~="textarea-wrapper"]')],O.prototype,"base",2);i([z(".size-adjuster")],O.prototype,"sizeAdjuster",2);i([l()],O.prototype,"title",2);i([l({reflect:!0})],O.prototype,"name",2);i([F()],O.prototype,"value",1);i([l({attribute:"value",reflect:!0})],O.prototype,"defaultValue",2);i([l({reflect:!0})],O.prototype,"size",2);i([x("size")],O.prototype,"handleSizeChange",1);i([l({reflect:!0})],O.prototype,"appearance",2);i([l()],O.prototype,"label",2);i([l({attribute:"hint"})],O.prototype,"hint",2);i([l()],O.prototype,"placeholder",2);i([l({type:Number})],O.prototype,"rows",2);i([l({reflect:!0})],O.prototype,"resize",2);i([l({type:Boolean})],O.prototype,"disabled",2);i([l({type:Boolean,reflect:!0})],O.prototype,"readonly",2);i([l({type:Boolean,reflect:!0})],O.prototype,"required",2);i([l({type:Number})],O.prototype,"minlength",2);i([l({type:Number})],O.prototype,"maxlength",2);i([l()],O.prototype,"autocapitalize",2);i([l({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="off"),toAttribute:t=>t?"on":"off"}})],O.prototype,"autocorrect",2);i([l()],O.prototype,"autocomplete",2);i([l({type:Boolean})],O.prototype,"autofocus",2);i([l()],O.prototype,"enterkeyhint",2);i([l({type:Boolean,converter:{fromAttribute:t=>!(!t||t==="false"),toAttribute:t=>t?"true":"false"}})],O.prototype,"spellcheck",2);i([l()],O.prototype,"inputmode",2);i([l({attribute:"with-label",type:Boolean})],O.prototype,"withLabel",2);i([l({attribute:"with-hint",type:Boolean})],O.prototype,"withHint",2);i([l({attribute:"with-count",type:Boolean,reflect:!0})],O.prototype,"withCount",2);i([x("rows",{waitUntilFirstUpdate:!0})],O.prototype,"handleRowsChange",1);i([x("value",{waitUntilFirstUpdate:!0})],O.prototype,"handleValueChange",1);O=i([S("wa-textarea")],O);O.disableWarning?.("change-in-update");var Ti=y`
  :host {
    --tag-max-size: 10ch;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
  }

  /* Add ellipses to multi select options */
  :host wa-tag::part(content) {
    display: initial;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: var(--tag-max-size);
  }

  :host .disabled [part~='combobox'] {
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  :host .enabled:is(.open, :focus-within) [part~='combobox'] {
    outline-color: var(--wa-color-focus);
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;

    /* Pass through from select to the popup */
    --show-duration: inherit;
    --hide-duration: inherit;

    &::part(popup) {
      z-index: 900;
    }

    &[data-current-placement^='top']::part(popup) {
      transform-origin: bottom;
    }

    &[data-current-placement^='bottom']::part(popup) {
      transform-origin: top;
    }
  }

  /* Combobox */
  .combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    align-items: center;
    justify-content: start;

    min-height: var(--wa-form-control-height);

    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    color: var(--wa-form-control-value-color);
    cursor: pointer;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    overflow: hidden;
    padding: 0 var(--wa-form-control-padding-inline);
    position: relative;
    vertical-align: middle;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Pills */
    :host([pill]) & {
      border-radius: var(--wa-border-radius-pill);
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .combobox {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  .display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    line-height: var(--wa-form-control-value-line-height);
    color: var(--wa-form-control-value-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
    }
  }

  /*
   * Tags can be any content, so check for a non-empty container rather than wa-tag. has-selection forces a restyle
   * when the selection changes, since WebKit doesn't re-evaluate :has(:not(:empty)) when tags are cleared.
   */
  .select.multiple.has-selection {
    --_padding-with-tags: calc(var(--wa-form-control-height) * 0.1 - var(--wa-form-control-border-width));

    & .combobox:has(.tags:not(:empty)) {
      padding-block: var(--_padding-with-tags);
      padding-inline-start: var(--_padding-with-tags);
    }
  }

  /* Visually hide the display input when multiple is enabled */
  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .value-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    padding: 0;
    margin: 0;
  }

  .tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25em;

    /* Nested inside the box, so a step down from the box's radius */
    & wa-tag:not([pill]) {
      border-radius: var(--wa-border-radius-s);
    }

    .disabled & {
      cursor: not-allowed !important;
    }
  }

  /* Start and End */

  .start,
  .end {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .start::slotted(*) {
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - var(--_padding-with-tags));
  }

  /* Clear button */
  [part~='clear-button'] {
    flex: 0 0 auto;
    display: inline-flex;
    align-self: stretch;
    align-items: center;
    justify-content: center;
    inline-size: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    background: none;
    padding: 0;
    transition: color var(--wa-transition-normal);
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half that growth on each side. Keeps the glyph
       on the same trailing axis as the segmented-field pickers' clear buttons. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &:focus {
      outline: none;
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }
  }

  /* Expand icon */
  .expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
    transition: rotate var(--wa-transition-slow) var(--wa-transition-easing);
    rotate: 0deg;
    margin-inline-start: var(--wa-form-control-padding-inline);

    .open & {
      rotate: -180deg;
    }
  }

  /* Listbox */
  .listbox {
    display: block;
    position: relative;
    font: inherit;
    box-shadow: var(--wa-shadow-m);
    background: var(--wa-color-surface-raised);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    padding: 0.25em;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);

    &::slotted(wa-divider) {
      --spacing: 0.5em;
    }
  }

  /* Space options with half the listbox's padding */
  .listbox slot:not([name]) {
    display: flex;
    flex-direction: column;
    gap: 0.125em;
  }

  slot:not([name])::slotted(small) {
    display: block;
    font-size: var(--wa-font-size-smaller);
    font-weight: var(--wa-font-weight-semibold);
    color: var(--wa-color-text-quiet);
    padding-block: 0.5em;
    padding-inline: 2.25em;
  }
`;function nl(t,e){return{top:Math.round(t.getBoundingClientRect().top-e.getBoundingClientRect().top),left:Math.round(t.getBoundingClientRect().left-e.getBoundingClientRect().left)}}function Di(t,e){let o=e.getBoundingClientRect();return t.clientX>=o.left&&t.clientX<=o.right&&t.clientY>=o.top&&t.clientY<=o.bottom}var Xa=new Set;function sl(){let t=document.documentElement.clientWidth;return Math.abs(window.innerWidth-t)}function ll(){let t=Number(getComputedStyle(document.body).paddingRight.replace(/px/,""));return isNaN(t)||!t?0:t}function ra(t){if(Xa.add(t),!document.documentElement.classList.contains("wa-scroll-lock")){let e=sl()+ll(),o=getComputedStyle(document.documentElement).scrollbarGutter;(!o||o==="auto")&&(o="stable"),e<2&&(o=""),document.documentElement.style.setProperty("--wa-scroll-lock-gutter",o),document.documentElement.classList.add("wa-scroll-lock"),document.documentElement.style.setProperty("--wa-scroll-lock-size",`${e}px`)}}function ia(t){Xa.delete(t),Xa.size===0&&(document.documentElement.classList.remove("wa-scroll-lock"),document.documentElement.style.removeProperty("--wa-scroll-lock-size"))}function Ne(t,e,o="vertical",a="smooth"){let r=nl(t,e),n=r.top+e.scrollTop,s=r.left+e.scrollLeft,c=e.scrollLeft,d=e.scrollLeft+e.offsetWidth,u=e.scrollTop,p=e.scrollTop+e.offsetHeight;(o==="horizontal"||o==="both")&&(s<c?e.scrollTo({left:s,behavior:a}):s+t.clientWidth>d&&e.scrollTo({left:s-e.offsetWidth+t.clientWidth,behavior:a})),(o==="vertical"||o==="both")&&(n<u?e.scrollTo({top:n,behavior:a}):n+t.clientHeight>p&&e.scrollTo({top:n-e.offsetHeight+t.clientHeight,behavior:a}))}var oo=(t={})=>{let{validationElement:e,validationProperty:o}=t;e||typeof document<"u"&&"createElement"in document&&(e=Object.assign(document.createElement("input"),{required:!0})),o||(o="value");let a={observedAttributes:["required"],message:e?.validationMessage,checkValidity(r){let n={message:"",isValid:!0,invalidKeys:[]};return(r.required??r.hasAttribute("required"))&&!r[o]&&(n.message=typeof a.message=="function"?a.message(r):a.message||"",n.isValid=!1,n.invalidKeys.push("valueMissing")),n}};return a};var Mt=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};var _t=class extends Event{constructor(t){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};var Tt=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};var Dt=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};var He=[];function ae(t){Ft(t),He.push(t)}function Ft(t){for(let e=He.length-1;e>=0;e--)if(He[e]===t){He.splice(e,1);break}}function Kt(t){return He.length>0&&He[He.length-1]===t}function zt(t,e){return new Promise(o=>{function a(r){r.target===t&&(t.removeEventListener(e,a),o())}t.addEventListener(e,a)})}async function Ee(t,e,o){return t.animate(e,o).finished.catch(()=>{})}async function tt(t,e){t.getAnimations(),t.classList.add(e),await new Promise(a=>requestAnimationFrame(()=>a()));let o=[];for(let a of t.getAnimations())a instanceof CSSAnimation&&a.effect?.getComputedTiming().endTime!==1/0&&o.push(a.finished);await Promise.allSettled(o),t.classList.remove(e)}function ao(t){return t=t.toString().toLowerCase(),t.indexOf("ms")>-1?parseFloat(t)||0:t.indexOf("s")>-1?(parseFloat(t)||0)*1e3:parseFloat(t)||0}function Fi(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}var xo=class extends ee{constructor(e){if(super(e),this.it=G,e.type!==Bt.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===G||e==null)return this._t=void 0,this.it=e;if(e===ft)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let o=[e];return o.raw=o,this._t={_$litType$:this.constructor.resultType,strings:o,values:[]}}};xo.directiveName="unsafeHTML",xo.resultType=1;var Pi=Ce(xo);var W=class extends K{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new rt(this,"hint","label"),this.localize=new N(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=t=>g`
        <wa-tag
          part="tag"
          exportparts="
            content:tag__content,
            remove-button:tag__remove-button,
            remove-button__base:tag__remove-button__base,
            remove-button__button:tag__remove-button__button
          "
          ?pill=${this.pill}
          size=${this.size}
          with-remove
          data-value=${t.value}
          @wa-remove=${e=>this.handleTagRemove(e,t)}
        >
          ${t.label}
        </wa-tag>
      `,this.handleDocumentFocusIn=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()},this.handleDocumentKeyDown=t=>{let e=t.target,o=e.closest('[part~="clear-button"]')!==null,a=e.closest("wa-button")!==null;if(!(o||a)){if(t.key==="Escape"&&this.open&&Kt(this)&&(t.preventDefault(),t.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),t.key==="Enter"||t.key===" "&&this.typeToSelectString===""){if(t.preventDefault(),t.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.getAllOptions(),n=r.indexOf(this.currentOption),s=Math.max(0,n);if(t.preventDefault(),!this.open&&(this.show(),this.currentOption))return;t.key==="ArrowDown"?(s=n+1,s>r.length-1&&(s=0)):t.key==="ArrowUp"?(s=n-1,s<0&&(s=r.length-1)):t.key==="Home"?s=0:t.key==="End"&&(s=r.length-1),this.setCurrentOption(r[s])}if(t.key?.length===1||t.key==="Backspace"){let r=this.getAllOptions();if(t.metaKey||t.ctrlKey||t.altKey)return;if(!this.open){if(t.key==="Backspace")return;this.show()}t.stopPropagation(),t.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),t.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=t.key.toLowerCase();for(let n of r)if(n.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(n);break}}}},this.handleDocumentMouseDown=t=>{let e=t.composedPath();this&&!e.includes(this)&&this.hide()}}static get validators(){let t=[oo({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...t]}get validationTarget(){return this.valueInput}set defaultValue(t){this._defaultValue=this.convertDefaultValue(t)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(t,e){return t==null&&e==null?!0:t==null||e==null||t.length!==e.length?!1:t.every((o,a)=>o===e[a])}convertDefaultValue(t){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(t)&&(t=t[0]),t}set value(t){let e=this.value;t instanceof FormData&&(t=t.getAll(this.name)),t!=null&&!Array.isArray(t)&&(t=[t]);let o=this._value;this._value=t??null,this.rawValuesEqual(o,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",e))}get value(){let t=this._value??this.defaultValue??null;t!=null&&(t=Array.isArray(t)?t:[t]),this.optionValues=new Set(this.getAllOptions().filter(o=>!o.disabled).map(o=>o.value));let e=t;return t!=null&&(e=t.filter(o=>this.optionValues.has(o)),e=this.multiple?e:e[0],e=e??null),e}handleSizeChange(){J(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let e=this.getAllOptions().filter(o=>o.hasAttribute("selected")||o.defaultSelected);if(e.length>0){let o=e.map(a=>a.value);this._defaultValue=this.multiple?o:o[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),ae(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Ft(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(t){t.preventDefault()}handleComboboxMouseDown(t){let o=t.composedPath().some(a=>a instanceof Element&&a.tagName.toLowerCase()==="wa-button");this.disabled||o||(t.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(t){t.stopPropagation(),this.handleDocumentKeyDown(t)}handleClearClick(t){t.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new aa),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(t){t.stopPropagation(),t.preventDefault()}handleOptionClick(t){let o=t.target.closest("wa-option");o&&!o.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(o):this.setSelectedOptions(o),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let t=this.getAllOptions();this.updateDefaultValue();let e=this.value;if(e==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(e)||(e=[e]);let o=t.filter(a=>e.includes(a.value));this.setSelectedOptions(o)}handleTagRemove(t,e){if(t.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let o=e;if(!o){let a=t.target.closest("wa-tag[data-value]");if(a){let r=a.dataset.value;o=this.selectedOptions.find(n=>n.value===r)}}o&&(this.toggleOptionSelection(o,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(t){this.getAllOptions().forEach(o=>{o.current=!1,o.tabIndex=-1}),t&&(this.currentOption=t,t.current=!0,t.tabIndex=0,t.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&Ne(t,this.listbox,"vertical","auto"))}setSelectedOptions(t){let e=this.getAllOptions(),o=Array.isArray(t)?t:[t];e.forEach(a=>{o.includes(a)||(a.selected=!1)}),o.length&&o.forEach(a=>a.selected=!0),this.selectionChanged()}toggleOptionSelection(t,e){e===!0||e===!1?t.selected=e:t.selected=!t.selected,this.selectionChanged()}selectionChanged(){let e=this.getAllOptions().filter(s=>{if(!this.hasInteracted&&!this.valueHasChanged){let c=this.defaultValue,d=Array.isArray(c)?c:[c];return s.hasAttribute("selected")||s.defaultSelected||s.selected||d?.includes(s.value)}return s.selected}),o=new Set(e.map(s=>s.value));for(let s of this.selectionOrder.keys())o.has(s)||this.selectionOrder.delete(s);let r=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let s of e)this.selectionOrder.has(s.value)||this.selectionOrder.set(s.value,r++);this.selectedOptions=e.sort((s,c)=>{let d=this.selectionOrder.get(s.value)??0,u=this.selectionOrder.get(c.value)??0;return d-u});let n=new Set(this.selectedOptions.map(s=>s.value));if(n.size>0||this._value){let s=this._value;if(this._value==null){let c=this.defaultValue??[];this._value=Array.isArray(c)?c:[c]}this._value=this._value?.filter(c=>!this.optionValues?.has(c))??null,this._value?.unshift(...n),this.requestUpdate("value",s)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let s=this.selectedOptions[0];this.displayLabel=s?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((t,e)=>{if(e<this.maxOptionsVisible||this.maxOptionsVisible<=0){let o=this.getTag(t,e);return o?typeof o=="string"?Pi(o):o:null}else if(e===this.maxOptionsVisible)return g`
          <wa-tag
            part="tag"
            exportparts="
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base,
              remove-button__button:tag__remove-button__button
            "
            ?pill=${this.pill}
            size=${this.size}
            >+${this.selectedOptions.length-e}</wa-tag
          >
        `;return null})}updated(t){super.updated(t),(t.has("value")||t.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let t=this.getAllOptions(),e=Array.isArray(this.value)?this.value:[this.value],o=t.filter(a=>e.includes(a.value));this.setSelectedOptions(o),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let t=new Mt;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await tt(this.popup.popup,"show"),this.currentOption&&Ne(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Dt)}else{let t=new _t;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await tt(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Tt)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,zt(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,zt(this,"wa-after-hide")}focus(t){this.displayInput.focus(t)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,a=this.hint?!0:!!e,r=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return g`
      <div
        part="form-control"
        class=${T({"form-control":!0,"form-control-has-label":o})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${T({label:!0,"has-label":o})}
          aria-hidden=${o?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${T({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
              @click=${this.handleComboboxClick}
            >
              <slot part="start" name="start" class="start"></slot>

              <input
                part="display-input"
                class="display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                ?required=${this.required}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-invalid=${!this.validity.valid}
                aria-controls="listbox"
                aria-expanded=${this.open?"true":"false"}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?"true":"false"}
                aria-describedby="hint"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
              />

              <!-- Tags need to wait for first hydration before populating otherwise it will create a hydration mismatch. -->
              ${this.multiple&&this.hasUpdated?g`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

              <input
                class="value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(", "):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
              />

              ${r?g`
                    <button
                      part="clear-button"
                      type="button"
                      aria-label=${this.localize.term("clearEntry")}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                      </slot>
                    </button>
                  `:""}

              <slot name="end" part="end" class="end"></slot>

              <slot name="expand-icon" part="expand-icon" class="expand-icon">
                <wa-icon library="system" name="chevron-down" variant="solid"></wa-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?"true":"false"}
              aria-multiselectable=${this.multiple?"true":"false"}
              aria-labelledby="label"
              part="listbox"
              class="listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
            >
              <slot @slotchange=${this.handleDefaultSlotChange}></slot>
            </div>
          </wa-popup>
        </div>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${T({"has-slotted":a})}
          aria-hidden=${a?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};W.css=[Ti,At,Q];i([z(".select")],W.prototype,"popup",2);i([z(".combobox")],W.prototype,"combobox",2);i([z(".display-input")],W.prototype,"displayInput",2);i([z(".value-input")],W.prototype,"valueInput",2);i([z(".listbox")],W.prototype,"listbox",2);i([F()],W.prototype,"displayLabel",2);i([F()],W.prototype,"currentOption",2);i([F()],W.prototype,"selectedOptions",2);i([l({reflect:!0})],W.prototype,"name",2);i([l({attribute:!1})],W.prototype,"defaultValue",1);i([l({attribute:"value",reflect:!1})],W.prototype,"value",1);i([l({reflect:!0})],W.prototype,"size",2);i([x("size")],W.prototype,"handleSizeChange",1);i([l()],W.prototype,"placeholder",2);i([l({type:Boolean,reflect:!0})],W.prototype,"multiple",2);i([l({attribute:"max-options-visible",type:Number})],W.prototype,"maxOptionsVisible",2);i([l({type:Boolean})],W.prototype,"disabled",2);i([l({attribute:"with-clear",type:Boolean})],W.prototype,"withClear",2);i([l({type:Boolean,reflect:!0})],W.prototype,"open",2);i([l({reflect:!0})],W.prototype,"appearance",2);i([l({type:Boolean,reflect:!0})],W.prototype,"pill",2);i([l()],W.prototype,"label",2);i([l({reflect:!0})],W.prototype,"placement",2);i([l({attribute:"hint"})],W.prototype,"hint",2);i([l({attribute:"with-label",type:Boolean})],W.prototype,"withLabel",2);i([l({attribute:"with-hint",type:Boolean})],W.prototype,"withHint",2);i([l({type:Boolean,reflect:!0})],W.prototype,"required",2);i([l({attribute:!1})],W.prototype,"getTag",2);i([x("disabled",{waitUntilFirstUpdate:!0})],W.prototype,"handleDisabledChange",1);i([x("value",{waitUntilFirstUpdate:!0})],W.prototype,"handleValueChange",1);i([x("open",{waitUntilFirstUpdate:!0})],W.prototype,"handleOpenChange",1);W=i([S("wa-select")],W);W.disableWarning?.("change-in-update");var Ii=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};var Ri=y`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(button) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(button) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(button) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`;var re=class extends M{constructor(){super(...arguments),this.localize=new N(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){J(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new Ii)}render(){return g`
      <slot part="content" class="content"></slot>

      ${this.withRemove?g`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base, button:remove-button__button"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term("remove")}></wa-icon>
            </wa-button>
          `:""}
    `}};re.css=[Ri,te,Q];i([l({reflect:!0})],re.prototype,"variant",2);i([l({reflect:!0})],re.prototype,"appearance",2);i([l({reflect:!0})],re.prototype,"size",2);i([x("size")],re.prototype,"handleSizeChange",1);i([l({type:Boolean,reflect:!0})],re.prototype,"pill",2);i([l({attribute:"with-remove",type:Boolean})],re.prototype,"withRemove",2);re=i([S("wa-tag")],re);var Oi=y`
  :host {
    --current-text-color: var(--wa-color-brand-on-loud);

    display: block;
    color: var(--wa-color-text-normal);
    -webkit-user-select: none;
    user-select: none;

    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    padding: 0.5em 1em 0.5em 0.25em;
    border-radius: var(--wa-border-radius-s);
    line-height: var(--wa-line-height-condensed);
    transition: var(--wa-transition-fast) background-color var(--wa-transition-easing);
    cursor: pointer;
  }

  :host(:focus) {
    outline: none;
  }

  @media (hover: hover) {
    :host(:not(:state(disabled), :state(current)):is(:state(hover), :hover)) {
      background-color: var(--wa-color-neutral-fill-normal);
      color: var(--wa-color-neutral-on-normal);
    }
  }

  :host(:state(current)),
  :host(:state(disabled):state(current)) {
    background-color: var(--wa-form-control-activated-color);
    color: var(--current-text-color);
    opacity: 1;
  }

  :host(:state(disabled)) {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .label {
    flex: 1 1 auto;
    display: inline-block;
  }

  .check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--wa-font-size-smaller);
    visibility: hidden;
    width: 2em;
  }

  :host(:state(selected)) .check {
    visibility: visible;
  }

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .start::slotted(*) {
    margin-inline-end: 0.5em;
  }

  .end::slotted(*) {
    margin-inline-start: 0.5em;
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`;function ko(t,e=0){if(!t||!globalThis.Node)return"";if(typeof t[Symbol.iterator]=="function")return(Array.isArray(t)?t:[...t]).map(r=>ko(r,--e)).join("");let o=t;if(o.nodeType===Node.TEXT_NODE)return o.textContent??"";if(o.nodeType===Node.ELEMENT_NODE){let a=o;if(a.hasAttribute("slot")||a.matches("style, script"))return"";if(a instanceof HTMLSlotElement){let r=a.assignedNodes({flatten:!0});if(r.length>0)return ko(r,--e)}return e>-1?ko(a,--e):a.textContent??""}return o.hasChildNodes()?ko(o.childNodes,--e):""}var Yt=class extends M{constructor(){super(...arguments),this.localize=new N(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=t=>{t.type==="mouseenter"?this.customStates.set("hover",!0):t.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(t){let e=this._label;this._label=t||"",this._label!==e&&this.requestUpdate("label",e)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let t=this.closest("wa-select, wa-combobox");t&&customElements.whenDefined(t.localName).then(()=>t.handleDefaultSlotChange?.())}willUpdate(t){t.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(t)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let t=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",t)}}updated(t){t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),t.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),t.has("current")&&this.customStates.set("current",this.current),super.updated(t)}async firstUpdated(t){if(super.firstUpdated(t),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let e=this.closest("wa-select, wa-combobox");e&&!e.hasInteracted&&(await customElements.whenDefined(e?.localName),await e.updateComplete,e.selectionChanged?.())}}updateDefaultLabel(){let t=this.cachedDefaultLabel;this.cachedDefaultLabel=ko(this).trim(),this.isDefaultLabelDirty=!1;let e=this.cachedDefaultLabel!==t;return!this._label&&e&&this.requestUpdate("label",t),e}render(){let t=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),G):g`
      ${t?g`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:g`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};Yt.css=Oi;i([z(".label")],Yt.prototype,"defaultSlot",2);i([F()],Yt.prototype,"current",2);i([l({reflect:!0})],Yt.prototype,"value",2);i([l({type:Boolean})],Yt.prototype,"disabled",2);i([l({type:Boolean,attribute:!1})],Yt.prototype,"selected",2);i([l({type:Boolean,attribute:"selected"})],Yt.prototype,"defaultSelected",2);i([l()],Yt.prototype,"label",1);Yt=i([S("wa-option")],Yt);var Bi=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};var qi=y`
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
`;var ie=Math.min,Zt=Math.max,Eo=Math.round,So=Math.floor,ne=t=>({x:t,y:t}),cl={left:"right",right:"left",bottom:"top",top:"bottom"};function Ga(t,e,o){return Zt(t,ie(e,o))}function We(t,e){return typeof t=="function"?t(e):t}function Se(t){return t.split("-")[0]}function Ue(t){return t.split("-")[1]}function Ja(t){return t==="x"?"y":"x"}function sa(t){return t==="y"?"height":"width"}function se(t){let e=t[0];return e==="t"||e==="b"?"y":"x"}function la(t){return Ja(se(t))}function Wi(t,e,o){o===void 0&&(o=!1);let a=Ue(t),r=la(t),n=sa(r),s=r==="x"?a===(o?"end":"start")?"right":"left":a==="start"?"bottom":"top";return e.reference[n]>e.floating[n]&&(s=Co(s)),[s,Co(s)]}function Ui(t){let e=Co(t);return[na(t),e,na(e)]}function na(t){return t.includes("start")?t.replace("start","end"):t.replace("end","start")}var Ni=["left","right"],Hi=["right","left"],dl=["top","bottom"],ul=["bottom","top"];function pl(t,e,o){switch(t){case"top":case"bottom":return o?e?Hi:Ni:e?Ni:Hi;case"left":case"right":return e?dl:ul;default:return[]}}function Vi(t,e,o,a){let r=Ue(t),n=pl(Se(t),o==="start",a);return r&&(n=n.map(s=>s+"-"+r),e&&(n=n.concat(n.map(na)))),n}function Co(t){let e=Se(t);return cl[e]+t.slice(e.length)}function hl(t){var e,o,a,r;return{top:(e=t.top)!=null?e:0,right:(o=t.right)!=null?o:0,bottom:(a=t.bottom)!=null?a:0,left:(r=t.left)!=null?r:0}}function Qa(t){return typeof t!="number"?hl(t):{top:t,right:t,bottom:t,left:t}}function Ve(t){let{x:e,y:o,width:a,height:r}=t;return{width:a,height:r,top:o,left:e,right:e+a,bottom:o+r,x:e,y:o}}function ji(t,e,o){let{reference:a,floating:r}=t,n=se(e),s=la(e),c=sa(s),d=Se(e),u=n==="y",p=a.x+a.width/2-r.width/2,h=a.y+a.height/2-r.height/2,v=a[c]/2-r[c]/2,m;switch(d){case"top":m={x:p,y:a.y-r.height};break;case"bottom":m={x:p,y:a.y+a.height};break;case"right":m={x:a.x+a.width,y:h};break;case"left":m={x:a.x-r.width,y:h};break;default:m={x:a.x,y:a.y}}let w=Ue(e);return w&&(m[s]+=v*(w==="end"?1:-1)*(o&&u?-1:1)),m}async function Ki(t,e){var o;e===void 0&&(e={});let{x:a,y:r,platform:n,rects:s,elements:c,strategy:d}=t,{boundary:u="clippingAncestors",rootBoundary:p="viewport",elementContext:h="floating",altBoundary:v=!1,padding:m=0}=We(e,t),w=Qa(m),b=c[v?h==="floating"?"reference":"floating":h],A=Ve(await n.getClippingRect({element:(o=await(n.isElement==null?void 0:n.isElement(b)))==null||o?b:b.contextElement||await(n.getDocumentElement==null?void 0:n.getDocumentElement(c.floating)),boundary:u,rootBoundary:p,strategy:d})),$=h==="floating"?{x:a,y:r,width:s.floating.width,height:s.floating.height}:s.reference,P=await(n.getOffsetParent==null?void 0:n.getOffsetParent(c.floating)),q=await(n.isElement==null?void 0:n.isElement(P))&&await(n.getScale==null?void 0:n.getScale(P))||{x:1,y:1},Y=Ve(n.convertOffsetParentRelativeRectToViewportRelativeRect?await n.convertOffsetParentRelativeRectToViewportRelativeRect({elements:c,rect:$,offsetParent:P,strategy:d}):$);return{top:(A.top-Y.top+w.top)/q.y,bottom:(Y.bottom-A.bottom+w.bottom)/q.y,left:(A.left-Y.left+w.left)/q.x,right:(Y.right-A.right+w.right)/q.x}}var ml=50,Yi=async(t,e,o)=>{let{placement:a="bottom",strategy:r="absolute",middleware:n=[],platform:s}=o,c=s.detectOverflow?s:{...s,detectOverflow:Ki},d=await(s.isRTL==null?void 0:s.isRTL(e)),u=await s.getElementRects({reference:t,floating:e,strategy:r}),{x:p,y:h}=ji(u,a,d),v=a,m=0,w={};for(let k=0;k<n.length;k++){let b=n[k];if(!b)continue;let{name:A,fn:$}=b,{x:P,y:q,data:Y,reset:I}=await $({x:p,y:h,initialPlacement:a,placement:v,strategy:r,middlewareData:w,rects:u,platform:c,elements:{reference:t,floating:e}});p=P??p,h=q??h,w[A]={...w[A],...Y},I&&m<ml&&(m++,typeof I=="object"&&(I.placement&&(v=I.placement),I.rects&&(u=I.rects===!0?await s.getElementRects({reference:t,floating:e,strategy:r}):I.rects),{x:p,y:h}=ji(u,v,d)),k=-1)}return{x:p,y:h,placement:v,strategy:r,middlewareData:w}},Zi=t=>({name:"arrow",options:t,async fn(e){let{x:o,y:a,placement:r,rects:n,platform:s,elements:c,middlewareData:d}=e,{element:u,padding:p=0}=We(t,e)||{};if(u==null)return{};let h=Qa(p),v={x:o,y:a},m=la(r),w=sa(m),k=await s.getDimensions(u),b=m==="y",A=b?"top":"left",$=b?"bottom":"right",P=b?"clientHeight":"clientWidth",q=n.reference[w]+n.reference[m]-v[m]-n.floating[w],Y=v[m]-n.reference[m],I=await(s.getOffsetParent==null?void 0:s.getOffsetParent(u)),U=I?I[P]:0;(!U||!await(s.isElement==null?void 0:s.isElement(I)))&&(U=c.floating[P]||n.floating[w]);let ct=q/2-Y/2,Et=U/2-k[w]/2-1,nt=ie(h[A],Et),de=ie(h[$],Et),Qt=U-k[w]-de,bt=U/2-k[w]/2+ct,ht=Ga(nt,bt,Qt),Rt=!d.arrow&&Ue(r)!=null&&bt!==ht&&n.reference[w]/2-(bt<nt?nt:de)-k[w]/2<0,wt=Rt?bt<nt?bt-nt:bt-Qt:0;return{[m]:v[m]+wt,data:{[m]:ht,centerOffset:bt-ht-wt,...Rt&&{alignmentOffset:wt}},reset:Rt}}});var Xi=function(t){return t===void 0&&(t={}),{name:"flip",options:t,async fn(e){var o,a;let{placement:r,middlewareData:n,rects:s,initialPlacement:c,platform:d,elements:u}=e,{mainAxis:p=!0,crossAxis:h=!0,fallbackPlacements:v,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:w="none",flipAlignment:k=!0,...b}=We(t,e);if((o=n.arrow)!=null&&o.alignmentOffset)return{};let A=Se(r),$=se(c),P=Se(c)===c,q=await(d.isRTL==null?void 0:d.isRTL(u.floating)),Y=v||(P||!k?[Co(c)]:Ui(c)),I=w!=="none";!v&&I&&Y.push(...Vi(c,k,w,q));let U=[c,...Y],ct=await d.detectOverflow(e,b),Et=[],nt=((a=n.flip)==null?void 0:a.overflows)||[];if(p&&Et.push(ct[A]),h){let ht=Wi(r,s,q);Et.push(ct[ht[0]],ct[ht[1]])}if(nt=[...nt,{placement:r,overflows:Et}],!Et.every(ht=>ht<=0)){var de,Qt;let ht=(((de=n.flip)==null?void 0:de.index)||0)+1,Rt=U[ht];if(Rt&&(!(h==="alignment"?$!==se(Rt):!1)||nt.every(yt=>se(yt.placement)===$?yt.overflows[0]>0:!0)))return{data:{index:ht,overflows:nt},reset:{placement:Rt}};let wt=(Qt=nt.filter(Ot=>Ot.overflows[0]<=0).sort((Ot,yt)=>Ot.overflows[1]-yt.overflows[1])[0])==null?void 0:Qt.placement;if(!wt)switch(m){case"bestFit":{var bt;let Ot=(bt=nt.filter(yt=>{if(I){let f=se(yt.placement);return f===$||f==="y"}return!0}).map(yt=>[yt.placement,yt.overflows.filter(f=>f>0).reduce((f,C)=>f+C,0)]).sort((yt,f)=>yt[1]-f[1])[0])==null?void 0:bt[0];Ot&&(wt=Ot);break}case"initialPlacement":wt=c;break}if(r!==wt)return{reset:{placement:wt}}}return{}}}};var fl=new Set(["left","top"]);async function gl(t,e){let{placement:o,platform:a,elements:r}=t,n=await(a.isRTL==null?void 0:a.isRTL(r.floating)),s=Se(o),c=Ue(o),d=se(o)==="y",u=fl.has(s)?-1:1,p=n&&d?-1:1,h=We(e,t),{mainAxis:v,crossAxis:m,alignmentAxis:w}=typeof h=="number"?{mainAxis:h,crossAxis:0,alignmentAxis:null}:{mainAxis:h.mainAxis||0,crossAxis:h.crossAxis||0,alignmentAxis:h.alignmentAxis};return c&&typeof w=="number"&&(m=c==="end"?w*-1:w),d?{x:m*p,y:v*u}:{x:v*u,y:m*p}}var Gi=function(t){return t===void 0&&(t=0),{name:"offset",options:t,async fn(e){var o,a;let{x:r,y:n,placement:s,middlewareData:c}=e,d=await gl(e,t);return s===((o=c.offset)==null?void 0:o.placement)&&(a=c.arrow)!=null&&a.alignmentOffset?{}:{x:r+d.x,y:n+d.y,data:{...d,placement:s}}}}},Ji=function(t){return t===void 0&&(t={}),{name:"shift",options:t,async fn(e){let{x:o,y:a,placement:r,platform:n}=e,{mainAxis:s=!0,crossAxis:c=!1,limiter:d={fn:$=>{let{x:P,y:q}=$;return{x:P,y:q}}},...u}=We(t,e),p={x:o,y:a},h=await n.detectOverflow(e,u),v=se(r),m=Ja(v),w=p[m],k=p[v],b=($,P)=>Ga(P+h[$==="y"?"top":"left"],P,P-h[$==="y"?"bottom":"right"]);s&&(w=b(m,w)),c&&(k=b(v,k));let A=d.fn({...e,[m]:w,[v]:k});return{...A,data:{x:A.x-o,y:A.y-a,enabled:{[m]:s,[v]:c}}}}}};var Qi=function(t){return t===void 0&&(t={}),{name:"size",options:t,async fn(e){let{placement:o,rects:a,platform:r,elements:n}=e,{apply:s=()=>{},...c}=We(t,e),d=await r.detectOverflow(e,c),u=Se(o),p=Ue(o),h=se(o)==="y",{width:v,height:m}=a.floating,w,k;u==="top"||u==="bottom"?(w=u,k=p===(await(r.isRTL==null?void 0:r.isRTL(n.floating))?"start":"end")?"left":"right"):(k=u,w=p==="end"?"top":"bottom");let b=m-d.top-d.bottom,A=v-d.left-d.right,$=ie(m-d[w],b),P=ie(v-d[k],A),q=e.middlewareData.shift,Y=!q,I=$,U=P;q!=null&&q.enabled.x&&(U=A),q!=null&&q.enabled.y&&(I=b),Y&&!p&&(h?U=v-2*Zt(d.left,d.right):I=m-2*Zt(d.top,d.bottom)),await s({...e,availableWidth:U,availableHeight:I});let ct=await r.getDimensions(n.floating);return v!==ct.width||m!==ct.height?{reset:{rects:!0}}:{}}}};function ca(){return typeof window<"u"}function Ke(t){return en(t)?(t.nodeName||"").toLowerCase():"#document"}function $t(t){var e;return(t==null||(e=t.ownerDocument)==null?void 0:e.defaultView)||window}function le(t){var e;return(e=(en(t)?t.ownerDocument:t.document)||window.document)==null?void 0:e.documentElement}function en(t){return ca()?t instanceof Node||t instanceof $t(t).Node:!1}function Xt(t){return ca()?t instanceof Element||t instanceof $t(t).Element:!1}function ve(t){return ca()?t instanceof HTMLElement||t instanceof $t(t).HTMLElement:!1}function tn(t){return!ca()||typeof ShadowRoot>"u"?!1:t instanceof ShadowRoot||t instanceof $t(t).ShadowRoot}function zo(t){let{overflow:e,overflowX:o,overflowY:a,display:r}=Gt(t);return/auto|scroll|overlay|hidden|clip/.test(e+a+o)&&r!=="inline"&&r!=="contents"}function on(t){return/^(table|td|th)$/.test(Ke(t))}function $o(t){try{if(t.matches(":popover-open"))return!0}catch{}try{return t.matches(":modal")}catch{return!1}}var vl=/transform|translate|scale|rotate|perspective|filter/,bl=/paint|layout|strict|content/,je=t=>!!t&&t!=="none",tr;function ro(t){let e=Xt(t)?Gt(t):t;return je(e.transform)||je(e.translate)||je(e.scale)||je(e.rotate)||je(e.perspective)||!da()&&(je(e.backdropFilter)||je(e.filter))||vl.test(e.willChange||"")||bl.test(e.contain||"")}function an(t){let e=ze(t);for(;ve(e)&&!io(e);){if(ro(e))return e;if($o(e))return null;e=ze(e)}return null}function da(){return tr==null&&(tr=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),tr}function io(t){return/^(html|body|#document)$/.test(Ke(t))}function Gt(t){return $t(t).getComputedStyle(t)}function Lo(t){return Xt(t)?{scrollLeft:t.scrollLeft,scrollTop:t.scrollTop}:{scrollLeft:t.scrollX,scrollTop:t.scrollY}}function ze(t){if(Ke(t)==="html")return t;let e=t.assignedSlot||t.parentNode||tn(t)&&t.host||le(t);return tn(e)?e.host:e}function rn(t){let e=ze(t);return io(e)?(t.ownerDocument||t).body:ve(e)&&zo(e)?e:rn(e)}function ge(t,e,o){var a;e===void 0&&(e=[]),o===void 0&&(o=!0);let r=rn(t),n=r===((a=t.ownerDocument)==null?void 0:a.body),s=$t(r);if(n){let c=ua(s);return e.concat(s,s.visualViewport||[],zo(r)?r:[],c&&o?ge(c):[])}else return e.concat(r,ge(r,[],o))}function ua(t){return t.parent&&Object.getPrototypeOf(t.parent)?t.frameElement:null}function ln(t){let e=Gt(t),o=parseFloat(e.width)||0,a=parseFloat(e.height)||0,r=ve(t),n=r?t.offsetWidth:o,s=r?t.offsetHeight:a,c=Eo(o)!==n||Eo(a)!==s;return c&&(o=n,a=s),{width:o,height:a,$:c}}function or(t){return Xt(t)?t:t.contextElement}function no(t){let e=or(t);if(!ve(e))return ne(1);let o=e.getBoundingClientRect(),{width:a,height:r,$:n}=ln(e),s=(n?Eo(o.width):o.width)/a,c=(n?Eo(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!c||!Number.isFinite(c))&&(c=1),{x:s,y:c}}var wl=ne(0);function cn(t){let e=$t(t);return!da()||!e.visualViewport?wl:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function yl(t,e,o){return e===void 0&&(e=!1),!!o&&e&&o===$t(t)}function Ye(t,e,o,a){e===void 0&&(e=!1),o===void 0&&(o=!1);let r=t.getBoundingClientRect(),n=or(t),s=ne(1);e&&(a?Xt(a)&&(s=no(a)):s=no(t));let c=yl(n,o,a)?cn(n):ne(0),d=(r.left+c.x)/s.x,u=(r.top+c.y)/s.y,p=r.width/s.x,h=r.height/s.y;if(n&&a){let v=$t(n),m=Xt(a)?$t(a):a,w=v,k=ua(w);for(;k&&m!==w;){let b=no(k),A=k.getBoundingClientRect(),$=Gt(k),P=A.left+(k.clientLeft+parseFloat($.paddingLeft))*b.x,q=A.top+(k.clientTop+parseFloat($.paddingTop))*b.y;d*=b.x,u*=b.y,p*=b.x,h*=b.y,d+=P,u+=q,w=$t(k),k=ua(w)}}return Ve({width:p,height:h,x:d,y:u})}function pa(t,e){let o=Lo(t).scrollLeft;return e?e.left+o:Ye(le(t)).left+o}function dn(t,e){let o=t.getBoundingClientRect(),a=o.left+e.scrollLeft-pa(t,o),r=o.top+e.scrollTop;return{x:a,y:r}}function xl(t){let{elements:e,rect:o,offsetParent:a,strategy:r}=t,n=r==="fixed",s=le(a),c=e?$o(e.floating):!1;if(a===s||c&&n)return o;let d={scrollLeft:0,scrollTop:0},u=ne(1),p=ne(0),h=ve(a);if((h||!n)&&((Ke(a)!=="body"||zo(s))&&(d=Lo(a)),h)){let m=Ye(a);u=no(a),p.x=m.x+a.clientLeft,p.y=m.y+a.clientTop}let v=s&&!h&&!n?dn(s,d):ne(0);return{width:o.width*u.x,height:o.height*u.y,x:o.x*u.x-d.scrollLeft*u.x+p.x+v.x,y:o.y*u.y-d.scrollTop*u.y+p.y+v.y}}function kl(t){return t.getClientRects?Array.from(t.getClientRects()):[]}function Cl(t){let e=Lo(t),o=t.ownerDocument.body,a=Zt(t.scrollWidth,t.clientWidth,o.scrollWidth,o.clientWidth),r=Zt(t.scrollHeight,t.clientHeight,o.scrollHeight,o.clientHeight),n=-e.scrollLeft+pa(t),s=-e.scrollTop;return Gt(o).direction==="rtl"&&(n+=Zt(t.clientWidth,o.clientWidth)-a),{width:a,height:r,x:n,y:s}}var El=25;function Sl(t,e,o){o===void 0&&(o="viewport");let a=o==="layoutViewport",r=$t(t),n=le(t),s=r.visualViewport,c=n.clientWidth,d=n.clientHeight,u=0,p=0;if(s){let v=!da()||e==="fixed";a?v||(u=-s.offsetLeft,p=-s.offsetTop):(c=s.width,d=s.height,v&&(u=s.offsetLeft,p=s.offsetTop))}if(pa(n)<=0){let v=n.ownerDocument,m=v.body,w=getComputedStyle(m),k=v.compatMode==="CSS1Compat"&&parseFloat(w.marginLeft)+parseFloat(w.marginRight)||0,b=Math.abs(n.clientWidth-m.clientWidth-k),A=getComputedStyle(n).scrollbarGutter==="stable both-edges"?b/2:b;A<=El&&(c-=A)}return{width:c,height:d,x:u,y:p}}function zl(t,e){let o=Ye(t,!0,e==="fixed"),a=o.top+t.clientTop,r=o.left+t.clientLeft,n=no(t),s=t.clientWidth*n.x,c=t.clientHeight*n.y,d=r*n.x,u=a*n.y;return{width:s,height:c,x:d,y:u}}function nn(t,e,o){let a;if(e==="viewport"||e==="layoutViewport")a=Sl(t,o,e);else if(e==="document")a=Cl(le(t));else if(Xt(e))a=zl(e,o);else{let r=cn(t);a={x:e.x-r.x,y:e.y-r.y,width:e.width,height:e.height}}return Ve(a)}function $l(t,e){let o=e.get(t);if(o)return o;let a=ge(t,[],!1).filter(c=>Xt(c)&&Ke(c)!=="body"),r=null,n=Gt(t).position==="fixed",s=n?ze(t):t;for(;Xt(s)&&!io(s);){let c=Gt(s),d=ro(s),u=r?r.position:n?"fixed":"";!d&&(u==="fixed"||u==="absolute"&&c.position==="static")?a=a.filter(h=>h!==s):r=c,s=ze(s)}return e.set(t,a),a}function Ll(t){let{element:e,boundary:o,rootBoundary:a,strategy:r}=t,s=[...o==="clippingAncestors"?$o(e)?[]:$l(e,this._c):[].concat(o),a],c=nn(e,s[0],r),d=c.top,u=c.right,p=c.bottom,h=c.left;for(let v=1;v<s.length;v++){let m=nn(e,s[v],r);d=Zt(m.top,d),u=ie(m.right,u),p=ie(m.bottom,p),h=Zt(m.left,h)}return{width:u-h,height:p-d,x:h,y:d}}function Al(t){let{width:e,height:o}=ln(t);return{width:e,height:o}}function Ml(t,e,o){let a=ve(e),r=le(e),n=o==="fixed",s=Ye(t,!0,n,e),c={scrollLeft:0,scrollTop:0},d=ne(0);if((a||!n)&&((Ke(e)!=="body"||zo(r))&&(c=Lo(e)),a)){let v=Ye(e,!0,n,e);d.x=v.x+e.clientLeft,d.y=v.y+e.clientTop}!a&&r&&(d.x=pa(r));let u=r&&!a&&!n?dn(r,c):ne(0),p=s.left+c.scrollLeft-d.x-u.x,h=s.top+c.scrollTop-d.y-u.y;return{x:p,y:h,width:s.width,height:s.height}}function er(t){return Gt(t).position==="static"}function sn(t,e){if(!ve(t)||Gt(t).position==="fixed")return null;if(e)return e(t);let o=t.offsetParent;return le(t)===o&&(o=o.ownerDocument.body),o}function un(t,e){let o=$t(t);if($o(t))return o;if(!ve(t)){let r=ze(t);for(;r&&!io(r);){if(Xt(r)&&!er(r))return r;r=ze(r)}return o}let a=sn(t,e);for(;a&&on(a)&&er(a);)a=sn(a,e);return a&&io(a)&&er(a)&&!ro(a)?o:a||an(t)||o}var _l=async function(t){let e=this.getOffsetParent||un,o=this.getDimensions,a=await o(t.floating);return{reference:Ml(t.reference,await e(t.floating),t.strategy),floating:{x:0,y:0,width:a.width,height:a.height}}};function Tl(t){return Gt(t).direction==="rtl"}var Ao={convertOffsetParentRelativeRectToViewportRelativeRect:xl,getDocumentElement:le,getClippingRect:Ll,getOffsetParent:un,getElementRects:_l,getClientRects:kl,getDimensions:Al,getScale:no,isElement:Xt,isRTL:Tl};function pn(t,e){return t.x===e.x&&t.y===e.y&&t.width===e.width&&t.height===e.height}function Dl(t,e,o){let a=null,r,n=le(t);function s(){var p;clearTimeout(r),(p=a)==null||p.disconnect(),a=null}function c(p,h){p===void 0&&(p=!1),h===void 0&&(h=1),s();let v=t.getBoundingClientRect(),{left:m,top:w,width:k,height:b}=v;if(p||e(),!k||!b)return;let A=So(w),$=So(n.clientWidth-(m+k)),P=So(n.clientHeight-(w+b)),q=So(m),I={rootMargin:-A+"px "+-$+"px "+-P+"px "+-q+"px",threshold:Zt(0,ie(1,h))||1},U=!0;function ct(Et){let nt=Et[0].intersectionRatio;if(!pn(v,t.getBoundingClientRect()))return c();if(nt!==h){if(!U)return c();nt?c(!1,nt):r=setTimeout(()=>{c(!1,1e-7)},1e3)}U=!1}try{a=new IntersectionObserver(ct,{...I,root:n.ownerDocument})}catch{a=new IntersectionObserver(ct,I)}a.observe(t)}let d=$t(t),u=()=>c(o);return d.addEventListener("resize",u),c(!0),()=>{d.removeEventListener("resize",u),s()}}function ha(t,e,o,a){a===void 0&&(a={});let{ancestorScroll:r=!0,ancestorResize:n=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:c=typeof IntersectionObserver=="function",animationFrame:d=!1}=a,u=or(t),p=r||n?[...u?ge(u):[],...e?ge(e):[]]:[];p.forEach(A=>{r&&A.addEventListener("scroll",o),n&&A.addEventListener("resize",o)});let h=u&&c?Dl(u,o,n):null,v=-1,m=null;s&&(m=new ResizeObserver(A=>{let[$]=A;$&&$.target===u&&m&&e&&(m.unobserve(e),cancelAnimationFrame(v),v=requestAnimationFrame(()=>{var P;(P=m)==null||P.observe(e)})),o()}),u&&!d&&m.observe(u),e&&m.observe(e));let w,k=d?Ye(t):null;d&&b();function b(){let A=Ye(t);k&&!pn(k,A)&&o(),k=A,w=requestAnimationFrame(b)}return o(),()=>{var A;p.forEach($=>{r&&$.removeEventListener("scroll",o),n&&$.removeEventListener("resize",o)}),h?.(),(A=m)==null||A.disconnect(),m=null,d&&cancelAnimationFrame(w)}}var ma=Gi;var fa=Ji,ga=Xi,ar=Qi;var hn=Zi;var va=(t,e,o)=>{let a=new Map,r=o??{},n={...Ao,...r.platform,_c:a};return Yi(t,e,{...r,platform:n})};function mn(t){return Fl(t)}function rr(t){return t.assignedSlot?t.assignedSlot:t.parentNode instanceof ShadowRoot?t.parentNode.host:t.parentNode}function Fl(t){for(let e=t;e;e=rr(e))if(e instanceof Element&&getComputedStyle(e).display==="none")return null;for(let e=rr(t);e;e=rr(e)){if(!(e instanceof Element))continue;let o=getComputedStyle(e);if(o.display!=="contents"&&(o.position!=="static"||ro(o)||e.tagName==="BODY"))return e}return null}function fn(t){return t!==null&&typeof t=="object"&&"getBoundingClientRect"in t&&("contextElement"in t?t instanceof Element:!0)}var Pl=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),j=class extends M{constructor(){super(...arguments),this.localize=new N(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let t=this.anchorEl.getBoundingClientRect(),e=this.popup.getBoundingClientRect(),o=this.placement.includes("top")||this.placement.includes("bottom"),a=0,r=0,n=0,s=0,c=0,d=0,u=0,p=0;o?t.top<e.top?(a=t.left,r=t.bottom,n=t.right,s=t.bottom,c=e.left,d=e.top,u=e.right,p=e.top):(a=e.left,r=e.bottom,n=e.right,s=e.bottom,c=t.left,d=t.top,u=t.right,p=t.top):t.left<e.left?(a=t.right,r=t.top,n=e.left,s=e.top,c=t.right,d=t.bottom,u=e.left,p=e.bottom):(a=e.right,r=e.top,n=t.left,s=t.top,c=e.right,d=e.bottom,u=t.left,p=t.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${a}px`),this.style.setProperty("--hover-bridge-top-left-y",`${r}px`),this.style.setProperty("--hover-bridge-top-right-x",`${n}px`),this.style.setProperty("--hover-bridge-top-right-y",`${s}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${c}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${d}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${u}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${p}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Pl,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(t){super.updated(t),t.has("active")&&(this.active?this.start():this.stop()),t.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let t=this.getRootNode();this.anchorEl=t.getElementById(this.anchor)}else this.anchor instanceof Element||fn(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let t=ha(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){t();return}this.cleanup=t}async stop(){return new Promise(t=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>t())):t()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let t=[ma({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?t.push(ar({apply:({rects:a})=>{let r=this.sync==="width"||this.sync==="both",n=this.sync==="height"||this.sync==="both";this.popup.style.width=r?`${a.reference.width}px`:"",this.popup.style.height=n?`${a.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let e;this.SUPPORTS_POPOVER&&!fn(this.anchor)&&this.boundary==="scroll"&&(e=ge(this.anchorEl).filter(a=>a instanceof Element)),this.flip&&t.push(ga({boundary:this.flipBoundary||e,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&t.push(fa({boundary:this.shiftBoundary||e,padding:this.shiftPadding})),this.autoSize?t.push(ar({boundary:this.autoSizeBoundary||e,padding:this.autoSizePadding,apply:({availableWidth:a,availableHeight:r})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${r}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${a}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&t.push(hn({element:this.arrowEl,padding:this.arrowPadding}));let o=this.SUPPORTS_POPOVER?a=>Ao.getOffsetParent(a,mn):Ao.getOffsetParent;va(this.anchorEl,this.popup,{placement:this.placement,middleware:t,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...Ao,getOffsetParent:o}}).then(({x:a,y:r,middlewareData:n,placement:s})=>{let c=this.localize.dir()==="rtl",d={top:"bottom",right:"left",bottom:"top",left:"right"}[s.split("-")[0]];if(this.setAttribute("data-current-placement",s),Object.assign(this.popup.style,{left:`${a}px`,top:`${r}px`}),this.arrow){let u=n.arrow.x,p=n.arrow.y,h="",v="",m="",w="";if(this.arrowPlacement==="start"){let k=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";h=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",v=c?k:"",w=c?"":k}else if(this.arrowPlacement==="end"){let k=typeof u=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";v=c?"":k,w=c?k:"",m=typeof p=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(w=typeof u=="number"?"calc(50% - var(--arrow-size-diagonal))":"",h=typeof p=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(w=typeof u=="number"?`${u}px`:"",h=typeof p=="number"?`${p}px`:"");Object.assign(this.arrowEl.style,{top:h,right:v,bottom:m,left:w,[d]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Bi)}render(){return g`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${T({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${T({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?g`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};j.css=qi;i([z(".popup")],j.prototype,"popup",2);i([z(".arrow")],j.prototype,"arrowEl",2);i([l({attribute:!1,type:Boolean})],j.prototype,"SUPPORTS_POPOVER",2);i([l()],j.prototype,"anchor",2);i([l({type:Boolean,reflect:!0})],j.prototype,"active",2);i([l({reflect:!0})],j.prototype,"placement",2);i([l()],j.prototype,"boundary",2);i([l({type:Number})],j.prototype,"distance",2);i([l({type:Number})],j.prototype,"skidding",2);i([l({type:Boolean})],j.prototype,"arrow",2);i([l({attribute:"arrow-placement"})],j.prototype,"arrowPlacement",2);i([l({attribute:"arrow-padding",type:Number})],j.prototype,"arrowPadding",2);i([l({type:Boolean})],j.prototype,"flip",2);i([l({attribute:"flip-fallback-placements",converter:{fromAttribute:t=>t.split(" ").map(e=>e.trim()).filter(e=>e!==""),toAttribute:t=>t.join(" ")}})],j.prototype,"flipFallbackPlacements",2);i([l({attribute:"flip-fallback-strategy"})],j.prototype,"flipFallbackStrategy",2);i([l({type:Object})],j.prototype,"flipBoundary",2);i([l({attribute:"flip-padding",type:Number})],j.prototype,"flipPadding",2);i([l({type:Boolean})],j.prototype,"shift",2);i([l({type:Object})],j.prototype,"shiftBoundary",2);i([l({attribute:"shift-padding",type:Number})],j.prototype,"shiftPadding",2);i([l({attribute:"auto-size"})],j.prototype,"autoSize",2);i([l()],j.prototype,"sync",2);i([l({type:Object})],j.prototype,"autoSizeBoundary",2);i([l({attribute:"auto-size-padding",type:Number})],j.prototype,"autoSizePadding",2);i([l({attribute:"hover-bridge",type:Boolean})],j.prototype,"hoverBridge",2);j=i([S("wa-popup")],j);var gn=y`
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
`;var st=class extends K{constructor(){super(...arguments),this.hasSlotController=new rt(this,"hint"),this.title="",this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this.indeterminate=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint=""}static get validators(){let t=[oo({validationProperty:"checked",validationElement:Object.assign(document.createElement("input"),{type:"checkbox",required:!0})})];return[...super.validators,...t]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){J(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.indeterminate=!1,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}connectedCallback(){if(super.connectedCallback(),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultCheckedChange()});return}this.handleDefaultCheckedChange()}handleDefaultCheckedChange(){this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked,this.input.indeterminate=this.indeterminate),this.customStates.set("checked",this.checked),this.customStates.set("indeterminate",this.indeterminate),this.updateValidity()}handleDisabledChange(){this.customStates.set("disabled",this.disabled)}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}render(){let t=this.hasSlotController.test("hint"),e=this.hint?!0:!!t,o=!this.checked&&this.indeterminate,a=o?"minus":"check",r=o?"indeterminate":"checked",n=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,s=this.didSSR&&!this.hasUpdated?null:fe(this.checked);return g`
      <label part="base checkbox">
        <span part="control">
          <input
            class="input"
            type="checkbox"
            title=${this.title}
            name=${L(this.name)}
            value=${L(this.value)}
            .indeterminate=${fe(this.indeterminate)}
            .checked=${L(s)}
            ?checked=${n}
            ?disabled=${this.disabled}
            ?required=${this.required}
            aria-checked=${this.indeterminate?"mixed":this.checked?"true":"false"}
            aria-describedby="hint"
            @click=${this.handleClick}
          />

          <wa-icon part="${r}-icon icon" library="system" name=${a}></wa-icon>
        </span>

        <slot part="label"></slot>
      </label>

      <slot
        id="hint"
        part="hint"
        name="hint"
        aria-hidden=${e?"false":"true"}
        class="${T({"has-slotted":e})}"
      >
        ${this.hint}
      </slot>
    `}};st.css=[At,Q,gn];st.shadowRootOptions={...K.shadowRootOptions,delegatesFocus:!0};i([z('input[type="checkbox"]')],st.prototype,"input",2);i([l()],st.prototype,"title",2);i([l({reflect:!0})],st.prototype,"value",1);i([l({reflect:!0})],st.prototype,"size",2);i([x("size")],st.prototype,"handleSizeChange",1);i([l({type:Boolean})],st.prototype,"disabled",2);i([l({type:Boolean,reflect:!0})],st.prototype,"indeterminate",2);i([l({type:Boolean,attribute:!1})],st.prototype,"checked",1);i([l({type:Boolean,reflect:!0,attribute:"checked"})],st.prototype,"defaultChecked",2);i([l({type:Boolean,reflect:!0})],st.prototype,"required",2);i([l()],st.prototype,"hint",2);i([x(["checked","defaultChecked"])],st.prototype,"handleDefaultCheckedChange",1);i([x(["checked","indeterminate"])],st.prototype,"handleStateChange",1);i([x("disabled")],st.prototype,"handleDisabledChange",1);st=i([S("wa-checkbox")],st);st.disableWarning?.("change-in-update");var vn=y`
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
`;var bn="useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict";var wn=(t=21)=>{let e="",o=crypto.getRandomValues(new Uint8Array(t|=0));for(;t--;)e+=bn[o[t]&63];return e};function Ze(t,e,o){let a=r=>Object.is(r,-0)?0:r;return t<e?a(e):t>o?a(o):a(t)}function ce(t=""){return`${t}${wn()}`}var ut=class extends K{constructor(){super(),this.hasSlotController=new rt(this,"hint","label"),this.label="",this.hint="",this.name=null,this.disabled=!1,this.orientation="vertical",this._value=null,this.defaultValue=this.getAttribute("value")||null,this.required=!1,this.withLabel=!1,this.withHint=!1,this.handleRadioClick=t=>{let e=t.target.closest("wa-radio");if(!e||e.disabled||e.forceDisabled||this.disabled)return;let o=this.value;this.value=e.value,e.checked=!0;let a=this.getAllRadios();for(let r of a)e!==r&&(r.checked=!1,r.setAttribute("tabindex","-1"));this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})},this.addEventListener("keydown",this.handleKeyDown),this.addEventListener("click",this.handleRadioClick)}static get validators(){let t=[oo({validationElement:Object.assign(document.createElement("input"),{required:!0,type:"radio",name:ce("__wa-radio")})})];return[...super.validators,...t]}get value(){return this.valueHasChanged?this._value:this._value??this.defaultValue}set value(t){typeof t=="number"&&(t=String(t)),this.valueHasChanged=!0,this._value=t}handleSizeChange(){J(this.localName,this.size)}get validationTarget(){if(!1)return;let t=this.querySelector(":is(wa-radio):not([disabled])");if(t)return t}updated(t){(t.has("disabled")||t.has("size")||t.has("value")||t.has("defaultValue"))&&this.syncRadioElements()}formResetCallback(...t){this._value=null,super.formResetCallback(...t),this.syncRadioElements()}getAllRadios(){return[...this.querySelectorAll("wa-radio")]}handleLabelClick(){this.focus()}async syncRadioElements(){let t=this.getAllRadios();if(t.forEach((e,o)=>{this.size&&e.setAttribute("size",this.size),e.toggleAttribute("data-wa-radio-horizontal",this.orientation!=="vertical"),e.toggleAttribute("data-wa-radio-vertical",this.orientation==="vertical"),e.toggleAttribute("data-wa-radio-first",o===0),e.toggleAttribute("data-wa-radio-inner",o!==0&&o!==t.length-1),e.toggleAttribute("data-wa-radio-last",o===t.length-1),e.forceDisabled=this.disabled}),await Promise.all(t.map(async e=>{await e.updateComplete,e.value===this.value?e.checked=!0:e.checked=!1})),this.disabled)t.forEach(e=>{e.tabIndex=-1});else{let e=t.filter(a=>!a.disabled),o=e.find(a=>a.checked);e.length>0&&(o?e.forEach(a=>{a.tabIndex=a.checked?0:-1}):e.forEach((a,r)=>{a.tabIndex=r===0?0:-1})),t.filter(a=>a.disabled).forEach(a=>{a.tabIndex=-1})}}handleKeyDown(t){if(!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t.key)||this.disabled)return;let e=this.getAllRadios().filter(c=>!c.disabled);if(e.length<=0)return;t.preventDefault();let o=this.value,a=e.find(c=>c.checked)??e[0],r=t.key===" "?0:["ArrowUp","ArrowLeft"].includes(t.key)?-1:1,n=e.indexOf(a)+r;n||(n=0),n<0&&(n=e.length-1),n>e.length-1&&(n=0);let s=e.some(c=>c.tagName.toLowerCase()==="wa-radio-button");this.getAllRadios().forEach(c=>{c.checked=!1,s||c.setAttribute("tabindex","-1")}),this.value=e[n].value,e[n].checked=!0,s?e[n].shadowRoot.querySelector("button").focus():(e[n].setAttribute("tabindex","0"),e[n].focus()),this.value!==o&&this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),t.preventDefault()}focus(t){if(this.disabled)return;let e=this.getAllRadios(),o=e.find(n=>n.checked&&!n.disabled),a=e.find(n=>!n.disabled),r=o||a;r&&r.focus(t)}render(){let t=this.hasSlotController.test("label","withLabel"),e=this.hasSlotController.test("hint","withHint"),o=this.label?!0:!!t,a=this.hint?!0:!!e;return g`
      <fieldset
        part="form-control"
        class=${T({"form-control":!0,"form-control-radio-group":!0,"form-control-has-label":o})}
        role="radiogroup"
        aria-labelledby="label"
        aria-describedby="hint"
        aria-errormessage="error-message"
        aria-orientation=${this.orientation}
      >
        <label
          part="form-control-label"
          id="label"
          class=${T({label:!0,"has-label":o})}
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
          class=${T({"has-slotted":a})}
          aria-hidden=${a?"false":"true"}
          >${this.hint}</slot
        >
      </fieldset>
    `}};ut.css=[Q,At,vn];ut.shadowRootOptions={...K.shadowRootOptions,delegatesFocus:!0};i([z("slot:not([name])")],ut.prototype,"defaultSlot",2);i([l()],ut.prototype,"label",2);i([l({attribute:"hint"})],ut.prototype,"hint",2);i([l({reflect:!0})],ut.prototype,"name",2);i([l({type:Boolean})],ut.prototype,"disabled",2);i([l({reflect:!0})],ut.prototype,"orientation",2);i([F()],ut.prototype,"value",1);i([l({attribute:"value",reflect:!0})],ut.prototype,"defaultValue",2);i([l({reflect:!0})],ut.prototype,"size",2);i([x("size")],ut.prototype,"handleSizeChange",1);i([l({type:Boolean,reflect:!0})],ut.prototype,"required",2);i([l({type:Boolean,attribute:"with-label"})],ut.prototype,"withLabel",2);i([l({type:Boolean,attribute:"with-hint"})],ut.prototype,"withHint",2);ut=i([S("wa-radio-group")],ut);ut.disableWarning?.("change-in-update");var yn=y`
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
`;var Ht=class extends K{constructor(){super(),this.checked=!1,this.forceDisabled=!1,this.appearance="default",this.disabled=!1,this.handleClick=()=>{!this.disabled&&!this.forceDisabled&&(this.checked=!0)},this.addEventListener("click",this.handleClick)}handleSizeChange(){J(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.setInitialAttributes()}setInitialAttributes(){this.setAttribute("role","radio"),this.tabIndex=0,this.setAttribute("aria-disabled",this.disabled||this.forceDisabled?"true":"false")}updated(t){if(super.updated(t),t.has("checked")&&(this.customStates.set("checked",this.checked),this.setAttribute("aria-checked",this.checked?"true":"false"),!this.disabled&&!this.forceDisabled&&(this.tabIndex=this.checked?0:-1)),t.has("disabled")||t.has("forceDisabled")){let e=this.disabled||this.forceDisabled;this.customStates.set("disabled",e),this.setAttribute("aria-disabled",e?"true":"false"),e?this.tabIndex=-1:this.tabIndex=this.checked?0:-1}}setValue(){}render(){return g`
      <span part="control" class="control">
        ${this.checked?g`
              <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" part="checked-icon" class="checked-icon">
                <circle cx="8" cy="8" r="8" />
              </svg>
            `:""}
      </span>

      <slot part="label" class="label"></slot>
    `}};Ht.css=[At,Q,yn];i([F()],Ht.prototype,"checked",2);i([F()],Ht.prototype,"forceDisabled",2);i([l({reflect:!0})],Ht.prototype,"value",2);i([l({reflect:!0})],Ht.prototype,"appearance",2);i([l({reflect:!0})],Ht.prototype,"size",2);i([x("size")],Ht.prototype,"handleSizeChange",1);i([l({type:Boolean})],Ht.prototype,"disabled",2);Ht=i([S("wa-radio")],Ht);Ht.disableWarning?.("change-in-update");var xn=y`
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
`;var lt=class extends K{constructor(){super(...arguments),this.hasSlotController=new rt(this,"hint"),this.localize=new N(this),this.title="",this.name=null,this._value=this.getAttribute("value")??null,this.size="m",this.disabled=!1,this._checked=null,this.defaultChecked=this.hasAttribute("checked"),this.required=!1,this.hint="",this.withHint=!1}static get validators(){return[...super.validators,xe()]}get value(){return this._value??"on"}set value(t){this._value=t}handleSizeChange(){J(this.localName,this.size)}get checked(){return this.valueHasChanged?!!this._checked:this._checked??this.defaultChecked}set checked(t){this._checked=!!t,this.valueHasChanged=!0}handleClick(){this.hasInteracted=!0,this.checked=!this.checked,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}handleKeyDown(t){let e=this.localize.dir()==="rtl";if(t.key==="ArrowLeft"){if(t.preventDefault(),this.checked===e)return;this.checked=e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}if(t.key==="ArrowRight"){if(t.preventDefault(),this.checked===!e)return;this.checked=!e,this.updateComplete.then(()=>{this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0}))})}}willUpdate(t){super.willUpdate(t),(t.has("value")||t.has("checked")||t.has("defaultChecked")||t.has("disabled"))&&this.handleValueOrCheckedChange()}handleValueOrCheckedChange(){if(this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleValueOrCheckedChange()});return}this.setValue(this.checked?this.value:null,this._value),this.updateValidity()}handleStateChange(){this.hasUpdated&&(this.input.checked=this.checked),this.customStates.set("checked",this.checked),this.updateValidity()}handleDisabledChange(){this.updateValidity()}click(){this.input.click()}focus(t){this.input.focus(t)}blur(){this.input.blur()}setValue(t,e){if(!this.checked){this.internals.setFormValue(null,null);return}this.internals.setFormValue(t??"on",e)}formResetCallback(){this._checked=null,super.formResetCallback(),this.handleValueOrCheckedChange()}render(){let t=this.hasSlotController.test("hint","withHint"),e=this.hint?!0:!!t,o=this.didSSR&&!this.hasUpdated?this.checked:this.defaultChecked,a=this.didSSR&&!this.hasUpdated?null:fe(this.checked);return g`
      <label
        part="base switch"
        class=${T({checked:this.checked,disabled:this.disabled})}
      >
        <input
          class="input"
          type="checkbox"
          title=${this.title}
          name=${L(this.name)}
          value=${L(this.value)}
          .checked=${L(a)}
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
        class=${T({"has-slotted":e})}
        aria-hidden=${e?"false":"true"}
        >${this.hint}</slot
      >
    `}};lt.shadowRootOptions={...K.shadowRootOptions,delegatesFocus:!0};lt.css=[At,Q,xn];i([z('input[type="checkbox"]')],lt.prototype,"input",2);i([l()],lt.prototype,"title",2);i([l({reflect:!0})],lt.prototype,"name",2);i([l({reflect:!0})],lt.prototype,"value",1);i([l({reflect:!0})],lt.prototype,"size",2);i([x("size")],lt.prototype,"handleSizeChange",1);i([l({type:Boolean})],lt.prototype,"disabled",2);i([l({type:Boolean,attribute:!1})],lt.prototype,"checked",1);i([l({type:Boolean,attribute:"checked",reflect:!0})],lt.prototype,"defaultChecked",2);i([l({type:Boolean,reflect:!0})],lt.prototype,"required",2);i([l({attribute:"hint"})],lt.prototype,"hint",2);i([l({attribute:"with-hint",type:Boolean})],lt.prototype,"withHint",2);i([x(["checked","defaultChecked"])],lt.prototype,"handleStateChange",1);i([x("disabled",{waitUntilFirstUpdate:!0})],lt.prototype,"handleDisabledChange",1);lt=i([S("wa-switch")],lt);lt.disableWarning?.("change-in-update");var kn=class extends Event{constructor(t){super("wa-select",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};function*so(t=document.activeElement){t!=null&&(yield t,"shadowRoot"in t&&t.shadowRoot&&t.shadowRoot.mode!=="closed"&&(yield*so(t.shadowRoot.activeElement)))}function Cn(){return[...so()].pop()}var En=y`
  :host {
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
    display: contents;
  }

  #menu {
    display: flex;
    flex-direction: column;
    width: max-content;
    margin: 0;
    padding: 0.25em;
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    background-color: var(--wa-color-surface-raised);
    box-shadow: var(--wa-shadow-m);
    color: var(--wa-color-text-normal);
    text-align: start;
    user-select: none;
    overflow: auto;
    overscroll-behavior: none;
    max-width: var(--auto-size-available-width) !important;
    max-height: var(--auto-size-available-height) !important;

    &.show {
      animation: show var(--show-duration) ease;
    }

    &.hide {
      animation: show var(--hide-duration) ease reverse;
    }

    ::slotted(h1),
    ::slotted(h2),
    ::slotted(h3),
    ::slotted(h4),
    ::slotted(h5),
    ::slotted(h6) {
      display: block !important;
      margin: 0.25em 0 !important;
      padding: 0.25em 0.75em !important;
      color: var(--wa-color-text-quiet);
      font-family: var(--wa-font-family-body) !important;
      font-weight: var(--wa-font-weight-semibold) !important;
      font-size: var(--wa-font-size-smaller) !important;
    }

    ::slotted(wa-divider) {
      --spacing: 0.25em; /* Component-specific, left as-is */
    }
  }

  wa-popup[data-current-placement^='top'] #menu {
    transform-origin: bottom;
  }

  wa-popup[data-current-placement^='bottom'] #menu {
    transform-origin: top;
  }

  wa-popup[data-current-placement^='left'] #menu {
    transform-origin: right;
  }

  wa-popup[data-current-placement^='right'] #menu {
    transform-origin: left;
  }

  wa-popup[data-current-placement='left-start'] #menu {
    transform-origin: right top;
  }

  wa-popup[data-current-placement='left-end'] #menu {
    transform-origin: right bottom;
  }

  wa-popup[data-current-placement='right-start'] #menu {
    transform-origin: left top;
  }

  wa-popup[data-current-placement='right-end'] #menu {
    transform-origin: left bottom;
  }

  @keyframes show {
    from {
      scale: 0.9;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
`;var ir=new Set,xt=class extends M{constructor(){super(...arguments),this.submenuCleanups=new Map,this.localize=new N(this),this.userTypedQuery="",this.openSubmenuStack=[],this.originalTrigger=null,this.open=!1,this.size="m",this.placement="bottom-start",this.distance=0,this.skidding=0,this.handleDocumentKeyDown=async t=>{let e=this.localize.dir()==="rtl";if(t.key==="Escape"&&this.open&&Kt(this)){let p=this.getTrigger();t.preventDefault(),t.stopPropagation(),this.originalTrigger=p,this.open=!1;return}let o=[...so()].find(p=>p.localName==="wa-dropdown-item"),a=o?.localName==="wa-dropdown-item",r=this.getCurrentSubmenuItem(),n=!!r,s=n?this.getSubmenuItems(r):this.getItems(),c=s.find(p=>p===o)??s.find(p=>p.active),d=c?s.indexOf(c):-1,u;if(t.key==="ArrowUp"&&(t.preventDefault(),t.stopPropagation(),d>0?u=s[d-1]:u=s[s.length-1]),t.key==="ArrowDown"&&(t.preventDefault(),t.stopPropagation(),d!==-1&&d<s.length-1?u=s[d+1]:u=s[0]),t.key===(e?"ArrowLeft":"ArrowRight")&&a&&c&&c.hasSubmenu){t.preventDefault(),t.stopPropagation(),c.submenuOpen=!0,this.addToSubmenuStack(c),setTimeout(()=>{let p=this.getSubmenuItems(c);p.length>0&&(p.forEach((h,v)=>h.active=v===0),p[0].focus({preventScroll:!0}))},0);return}if(t.key===(e?"ArrowRight":"ArrowLeft")&&n){t.preventDefault(),t.stopPropagation();let p=this.removeFromSubmenuStack();p&&(p.submenuOpen=!1,setTimeout(()=>{p.focus({preventScroll:!0}),p.active=!0,(p.slot==="submenu"?this.getSubmenuItems(p.parentElement):this.getItems()).forEach(v=>{v!==p&&(v.active=!1)})},0));return}if((t.key==="Home"||t.key==="End")&&(t.preventDefault(),t.stopPropagation(),u=t.key==="Home"?s[0]:s[s.length-1]),t.key==="Tab"&&await this.hideMenu(),t.key.length===1&&!(t.metaKey||t.ctrlKey||t.altKey)&&!(t.key===" "&&this.userTypedQuery==="")&&(clearTimeout(this.userTypedTimeout),this.userTypedTimeout=setTimeout(()=>{this.userTypedQuery=""},1e3),this.userTypedQuery+=t.key,s.some(p=>{let h=(p.textContent||"").trim().toLowerCase(),v=this.userTypedQuery.trim().toLowerCase();return h.startsWith(v)?(u=p,!0):!1})),u){t.preventDefault(),t.stopPropagation(),s.forEach(p=>p.active=p===u),u.focus({preventScroll:!0}),u.scrollIntoView({block:"nearest"});return}(t.key==="Enter"||t.key===" "&&this.userTypedQuery==="")&&a&&c&&(t.preventDefault(),t.stopPropagation(),c.hasSubmenu?(c.submenuOpen=!0,this.addToSubmenuStack(c),setTimeout(()=>{let p=this.getSubmenuItems(c);p.length>0&&(p.forEach((h,v)=>h.active=v===0),p[0].focus({preventScroll:!0}))},0)):this.makeSelection(c,t))},this.handleDocumentPointerDown=t=>{t.composedPath().some(a=>a instanceof HTMLElement?a===this||a.closest('wa-dropdown, [part="submenu"]'):!1)||(this.open=!1)},this.handleGlobalMouseMove=t=>{let e=this.getCurrentSubmenuItem();if(!e?.submenuOpen||!e.submenuElement)return;let o=e.submenuElement.getBoundingClientRect(),a=this.isSubmenuOnLeft(e),r=a?o.right:o.left,n=a?Math.max(t.clientX,r):Math.min(t.clientX,r),s=Math.max(o.top,Math.min(t.clientY,o.bottom));e.submenuElement.style.setProperty("--safe-triangle-cursor-x",`${n}px`),e.submenuElement.style.setProperty("--safe-triangle-cursor-y",`${s}px`);let c=t.composedPath(),d=()=>e.matches(":hover"),u=()=>!!e.submenuElement?.matches(":hover"),p=d()||!!c.find(v=>v===e),h=u()||!!c.find(v=>v instanceof HTMLElement&&v.closest('[part="submenu"]')===e.submenuElement);!p&&!h&&setTimeout(()=>{!d()&&!u()&&(e.submenuOpen=!1)},100)}}handleSizeChange(){J(this.localName,this.size)}disconnectedCallback(){super.disconnectedCallback(),clearInterval(this.userTypedTimeout),this.closeAllSubmenus(),this.submenuCleanups.forEach(t=>t()),this.submenuCleanups.clear(),document.removeEventListener("mousemove",this.handleGlobalMouseMove),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown),Ft(this)}firstUpdated(t){super.firstUpdated(t),this.syncAriaAttributes()}async updated(t){if(t.has("open")){let e=t.get("open");if(e===this.open||e===void 0&&this.open===!1)return;this.customStates.set("open",this.open),this.open?await this.showMenu():(this.closeAllSubmenus(),await this.hideMenu())}t.has("size")&&this.syncItemSizes()}getItems(t=!1){let e=(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(o=>o.localName==="wa-dropdown-item");return t?e:e.filter(o=>!o.disabled)}getSubmenuItems(t,e=!1){let o=t.shadowRoot?.querySelector('slot[name="submenu"]')||t.querySelector('slot[name="submenu"]');if(!o)return[];let a=o.assignedElements({flatten:!0}).filter(r=>r.localName==="wa-dropdown-item");return e?a:a.filter(r=>!r.disabled)}syncItemSizes(){(this.defaultSlot?.assignedElements({flatten:!0})??[]).filter(e=>e.localName==="wa-dropdown-item").forEach(e=>e.size=this.size)}addToSubmenuStack(t){let e=this.openSubmenuStack.indexOf(t);e!==-1?this.openSubmenuStack=this.openSubmenuStack.slice(0,e+1):this.openSubmenuStack.push(t)}removeFromSubmenuStack(){return this.openSubmenuStack.pop()}getCurrentSubmenuItem(){return this.openSubmenuStack.length>0?this.openSubmenuStack[this.openSubmenuStack.length-1]:void 0}closeAllSubmenus(){this.getItems(!0).forEach(e=>{e.submenuOpen=!1}),this.openSubmenuStack=[]}closeSiblingSubmenus(t){let e=t.closest('wa-dropdown-item:not([slot="submenu"])'),o;e?o=this.getSubmenuItems(e,!0):o=this.getItems(!0),o.forEach(a=>{a!==t&&a.submenuOpen&&(a.submenuOpen=!1)}),this.openSubmenuStack.includes(t)||this.openSubmenuStack.push(t)}getTrigger(){return this.querySelector('[slot="trigger"]')}async showMenu(){if(!this.getTrigger()||!this.popup||!this.menu)return;let e=[...so()].pop(),o=new Mt;if(this.dispatchEvent(o),o.defaultPrevented){this.open=!1;return}if(this.popup.active&&!this.menu.classList.contains("hide"))return;ir.forEach(u=>u.open=!1),this.popup.active=!0,this.open=!0,ir.add(this),ae(this),this.syncAriaAttributes(),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("pointerdown",this.handleDocumentPointerDown),document.addEventListener("mousemove",this.handleGlobalMouseMove),this.menu.classList.remove("hide");let a=tt(this.menu,"show");if(await this.popup.updateComplete,await new Promise(u=>requestAnimationFrame(()=>u())),!this.open||!this.isConnected)return;let r=this.getCurrentSubmenuItem(),n=r?this.getSubmenuItems(r):this.getItems(),s=this.defaultSlot.assignedElements({flatten:!0}),c=[...so()],d=c.find(u=>u instanceof HTMLElement&&u.closest("wa-dropdown")===this&&!u.matches(":disabled, [disabled]")&&s.some(p=>p.contains(u)));if(d||c.pop()===e){let u=d??n[0];n.forEach(p=>p.active=p===u),d||n[0]?.focus({preventScroll:!0})}await a,!(!this.open||!this.isConnected)&&this.dispatchEvent(new Dt)}async hideMenu(){if(!this.popup||!this.menu)return;let t=new _t({source:this});if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0,this.originalTrigger=null;return}let e=this.originalTrigger;this.originalTrigger=null,this.open=!1,ir.delete(this),Ft(this),this.syncAriaAttributes(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown),document.removeEventListener("mousemove",this.handleGlobalMouseMove),this.menu.classList.remove("show"),await tt(this.menu,"hide"),this.popup.active=this.open,this.dispatchEvent(new Tt),e?.focus({preventScroll:!0})}handleMenuClick(t){let e=t.target.closest("wa-dropdown-item");if(!(!e||e.disabled)){if(e.hasSubmenu){e.submenuOpen||(this.closeSiblingSubmenus(e),this.addToSubmenuStack(e),e.submenuOpen=!0),t.stopPropagation();return}this.makeSelection(e,t)}}async handleMenuSlotChange(){let t=this.getItems(!0);await Promise.all(t.map(a=>a.updateComplete)),this.syncItemSizes();let e=t.some(a=>a.type==="checkbox"),o=t.some(a=>a.hasSubmenu);t.forEach((a,r)=>{a.setAttribute("aria-posinset",String(r+1)),a.setAttribute("aria-setsize",String(t.length)),a.active=r===0,a.checkboxAdjacent=e,a.submenuAdjacent=o})}handleTriggerClick(){this.open=!this.open}handleSubmenuOpening(t){let e=t.detail.item;this.closeSiblingSubmenus(e),this.addToSubmenuStack(e),this.setupSubmenuPosition(e),this.processSubmenuItems(e)}setupSubmenuPosition(t){if(!t.submenuElement)return;this.cleanupSubmenuPosition(t);let e=ha(t,t.submenuElement,()=>this.positionSubmenu(t));this.submenuCleanups.set(t,e);let o=t.submenuElement.querySelector('slot[name="submenu"]');o&&(o.removeEventListener("slotchange",xt.handleSubmenuSlotChange),o.addEventListener("slotchange",xt.handleSubmenuSlotChange),xt.handleSubmenuSlotChange({target:o}))}static handleSubmenuSlotChange(t){let e=t.target;if(!e)return;let o=e.assignedElements().filter(n=>n.localName==="wa-dropdown-item");if(o.length===0)return;let a=o.some(n=>n.hasSubmenu),r=o.some(n=>n.type==="checkbox");o.forEach(n=>{n.submenuAdjacent=a,n.checkboxAdjacent=r})}processSubmenuItems(t){if(!t.submenuElement)return;let e=this.getSubmenuItems(t,!0),o=e.some(a=>a.hasSubmenu);e.forEach(a=>{a.submenuAdjacent=o})}cleanupSubmenuPosition(t){let e=this.submenuCleanups.get(t);e&&(e(),this.submenuCleanups.delete(t))}positionSubmenu(t){if(!t.submenuElement)return;let o=this.localize.dir()==="rtl"?"left-start":"right-start";va(t,t.submenuElement,{placement:o,middleware:[ma({mainAxis:0,crossAxis:-5}),ga({fallbackStrategy:"bestFit"}),fa({padding:8,crossAxis:!0})]}).then(({x:a,y:r,placement:n})=>{t.submenuElement.setAttribute("data-placement",n),Object.assign(t.submenuElement.style,{left:`${a}px`,top:`${r}px`}),this.updateSafeTriangleCoordinates(t)})}isSubmenuOnLeft(t){return t.submenuElement.getAttribute("data-placement")?.startsWith("left")??!1}updateSafeTriangleCoordinates(t){if(!t.submenuElement||!t.submenuOpen)return;if(document.activeElement?.matches(":focus-visible")){t.submenuElement.style.setProperty("--safe-triangle-visible","none");return}t.submenuElement.style.setProperty("--safe-triangle-visible","block");let o=t.submenuElement.getBoundingClientRect(),a=this.isSubmenuOnLeft(t)?o.right:o.left;t.submenuElement.style.setProperty("--safe-triangle-submenu-start-x",`${a}px`),t.submenuElement.style.setProperty("--safe-triangle-submenu-start-y",`${o.top}px`),t.submenuElement.style.setProperty("--safe-triangle-submenu-end-x",`${a}px`),t.submenuElement.style.setProperty("--safe-triangle-submenu-end-y",`${o.bottom}px`)}makeSelection(t,e){let o=this.getTrigger();if(t.disabled)return;t.type==="checkbox"&&(t.checked=!t.checked);let a=new kn({item:t});this.dispatchEvent(a),a.defaultPrevented||(t.navigate(e),this.open=!1,o?.focus({preventScroll:!0}))}async syncAriaAttributes(){let t=this.getTrigger(),e;t&&(t.localName==="wa-button"?(await customElements.whenDefined("wa-button"),await t.updateComplete,e=t.shadowRoot.querySelector('[part~="button"]')):e=t,e.hasAttribute("id")||e.setAttribute("id",ce("wa-dropdown-trigger-")),e.setAttribute("aria-haspopup","menu"),e.setAttribute("aria-expanded",this.open?"true":"false"),this.menu?.setAttribute("aria-expanded","false"))}render(){let t=this.didSSR&&!this.hasUpdated?this.open:this.popup?.active;return g`
      <wa-popup
        placement=${this.placement}
        distance=${this.distance}
        skidding=${this.skidding}
        ?active=${t}
        flip
        flip-fallback-strategy="best-fit"
        shift
        shift-padding="10"
        auto-size="both"
        auto-size-padding="10"
      >
        <slot
          name="trigger"
          slot="anchor"
          @click=${this.handleTriggerClick}
          @slotchange=${this.syncAriaAttributes}
        ></slot>
        <div
          id="menu"
          part="menu"
          role="menu"
          tabindex="-1"
          aria-orientation="vertical"
          @click=${this.handleMenuClick}
          @submenu-opening=${this.handleSubmenuOpening}
        >
          <slot @slotchange=${this.handleMenuSlotChange}></slot>
        </div>
      </wa-popup>
    `}};xt.css=[Q,En];i([z("slot:not([name])")],xt.prototype,"defaultSlot",2);i([z("#menu")],xt.prototype,"menu",2);i([z("wa-popup")],xt.prototype,"popup",2);i([l({type:Boolean,reflect:!0})],xt.prototype,"open",2);i([l({reflect:!0})],xt.prototype,"size",2);i([x("size")],xt.prototype,"handleSizeChange",1);i([l({reflect:!0})],xt.prototype,"placement",2);i([l({type:Number})],xt.prototype,"distance",2);i([l({type:Number})],xt.prototype,"skidding",2);xt=i([S("wa-dropdown")],xt);var Sn=y`
  :host {
    display: flex;
    position: relative;
    align-items: center;
    padding: 0.5em 1em;
    border-radius: var(--wa-border-radius-s);
    isolation: isolate;
    color: var(--wa-color-text-normal);
    line-height: var(--wa-line-height-condensed);
    cursor: pointer;
    transition:
      var(--wa-transition-fast) background-color var(--wa-transition-easing),
      var(--wa-transition-fast) color var(--wa-transition-easing);
  }

  @media (hover: hover) {
    :host(:hover:not(:state(disabled))) {
      background-color: var(--wa-color-neutral-fill-normal);
    }
  }

  :host(:state(submenu-open)) {
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host(:focus-visible) {
    z-index: 1;
    outline: var(--wa-focus-ring);
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host(:state(disabled)),
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Danger variant */
  :host([variant='danger']),
  :host([variant='danger']) #details {
    color: var(--wa-color-danger-on-quiet);
  }

  @media (hover: hover) {
    :host([variant='danger']:hover) {
      background-color: var(--wa-color-danger-fill-normal);
      color: var(--wa-color-danger-on-normal);
    }
  }

  :host([variant='danger']:state(submenu-open)),
  :host([variant='danger']:focus-visible) {
    background-color: var(--wa-color-danger-fill-normal);
    color: var(--wa-color-danger-on-normal);
  }

  :host([checkbox-adjacent]) {
    padding-inline-start: 2em;
  }

  /* Only add padding when item actually has a submenu */
  :host([submenu-adjacent]:not(:state(has-submenu))) #details {
    padding-inline-end: 0;
  }

  :host(:state(has-submenu)[submenu-adjacent]) #details {
    padding-inline-end: 1.75em;
  }

  /* The link only exists to be clicked programmatically. */
  #link {
    display: none;
  }

  /* The start margin cancels the check's width (1.25em) and end margin, so checked and unchecked items line up */
  #check {
    visibility: hidden;
    margin-inline-start: -1.75em;
    margin-inline-end: 0.5em;
    font-size: var(--wa-font-size-smaller);
  }

  :host(:state(checked)) #check {
    visibility: visible;
  }

  #icon ::slotted(*) {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    margin-inline-end: 0.75em !important;
    font-size: var(--wa-font-size-smaller);
  }

  #label {
    flex: 1 1 auto;
    min-width: 0;
  }

  #details {
    display: flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: end;
    color: var(--wa-color-text-quiet);
    font-size: var(--wa-font-size-smaller) !important;
  }

  #details ::slotted(*) {
    margin-inline-start: 2em !important;
  }

  /* Submenu indicator icon */
  #submenu-indicator {
    position: absolute;
    inset-inline-end: 1em;
    color: var(--wa-color-neutral-on-quiet);
    font-size: var(--wa-font-size-smaller);
  }

  /* Flip chevron icon when RTL */
  :host(:dir(rtl)) #submenu-indicator {
    transform: scaleX(-1);
  }

  /* Submenu styles */
  #submenu {
    display: flex;
    z-index: 10;
    position: absolute;
    top: 0;
    left: 0;
    flex-direction: column;
    width: max-content;
    margin: 0;
    padding: 0.25em;
    border: var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    background-color: var(--wa-color-surface-raised);
    box-shadow: var(--wa-shadow-m);
    color: var(--wa-color-text-normal);
    text-align: start;
    user-select: none;

    /* Override default popover styles */
    &[popover] {
      margin: 0;
      inset: auto;
      padding: 0.25em;
      overflow: visible;
      border-radius: var(--wa-border-radius-m);
    }

    &.show {
      animation: submenu-show var(--show-duration, var(--wa-transition-fast)) ease;
    }

    &.hide {
      animation: submenu-show var(--show-duration, var(--wa-transition-fast)) ease reverse;
    }

    /* Submenu placement transform origins */
    &[data-placement^='top'] {
      transform-origin: bottom;
    }

    &[data-placement^='bottom'] {
      transform-origin: top;
    }

    &[data-placement^='left'] {
      transform-origin: right;
    }

    &[data-placement^='right'] {
      transform-origin: left;
    }

    &[data-placement='left-start'] {
      transform-origin: right top;
    }

    &[data-placement='left-end'] {
      transform-origin: right bottom;
    }

    &[data-placement='right-start'] {
      transform-origin: left top;
    }

    &[data-placement='right-end'] {
      transform-origin: left bottom;
    }

    /* Safe triangle styling */
    &::before {
      display: none;
      z-index: 9;
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background-color: transparent;
      content: '';
      clip-path: polygon(
        var(--safe-triangle-cursor-x, 0) var(--safe-triangle-cursor-y, 0),
        var(--safe-triangle-submenu-start-x, 0) var(--safe-triangle-submenu-start-y, 0),
        var(--safe-triangle-submenu-end-x, 0) var(--safe-triangle-submenu-end-y, 0)
      );
      pointer-events: auto; /* Enable mouse events on the triangle */
    }

    &[data-visible]::before {
      display: block;
    }
  }

  ::slotted(wa-dropdown-item) {
    font-size: inherit;
  }

  ::slotted(wa-divider) {
    --spacing: 0.25em;
  }

  @keyframes submenu-show {
    from {
      scale: 0.9;
      opacity: 0;
    }
    to {
      scale: 1;
      opacity: 1;
    }
  }
`;var it=class extends M{constructor(){super(...arguments),this.hasSlotController=new rt(this,"[default]","start","end"),this.active=!1,this.variant="default",this.size="m",this.checkboxAdjacent=!1,this.submenuAdjacent=!1,this.type="normal",this.checked=!1,this.disabled=!1,this.submenuOpen=!1,this.hasSubmenu=!1,this.handleSlotChange=()=>{this.hasSubmenu=this.hasSlotController.test("submenu"),this.updateHasSubmenuState(),this.hasSubmenu?(this.setAttribute("aria-haspopup","menu"),this.setAttribute("aria-expanded",this.submenuOpen?"true":"false")):(this.removeAttribute("aria-haspopup"),this.removeAttribute("aria-expanded"))},this.handleHostClick=t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())},this.handleClick=t=>{this.disabled&&(t.preventDefault(),t.stopImmediatePropagation())},this.handlePointerEnter=t=>{t.pointerType==="mouse"&&this.hasSubmenu&&!this.disabled&&(this.notifyParentOfOpening(),this.submenuOpen=!0)}}handleSizeChange(){J(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener?.("click",this.handleHostClick),this.addEventListener?.("pointerenter",this.handlePointerEnter),this.shadowRoot?.addEventListener?.("click",this.handleClick,{capture:!0}),this.shadowRoot?.addEventListener?.("slotchange",this.handleSlotChange)}disconnectedCallback(){super.disconnectedCallback(),this.closeSubmenu(),this.removeEventListener?.("click",this.handleHostClick),this.removeEventListener?.("pointerenter",this.handlePointerEnter),this.shadowRoot?.removeEventListener?.("click",this.handleClick,{capture:!0}),this.shadowRoot?.removeEventListener?.("slotchange",this.handleSlotChange)}firstUpdated(t){super.firstUpdated(t),this.setAttribute("tabindex","-1"),this.hasSubmenu=this.hasSlotController.test("submenu"),this.updateHasSubmenuState()}updated(t){t.has("active")&&(this.setAttribute("tabindex",this.active?"0":"-1"),this.customStates.set("active",this.active)),t.has("checked")&&(this.type==="checkbox"?this.setAttribute("aria-checked",this.checked?"true":"false"):this.removeAttribute("aria-checked"),this.customStates.set("checked",this.checked)),t.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),t.has("type")&&(this.type==="checkbox"?(this.setAttribute("role","menuitemcheckbox"),this.setAttribute("aria-checked",this.checked?"true":"false")):(this.setAttribute("role","menuitem"),this.removeAttribute("aria-checked"))),(t.has("href")||t.has("hasSubmenu"))&&this.customStates.set("link",this.isLink()),t.has("submenuOpen")&&(this.customStates.set("submenu-open",this.submenuOpen),this.submenuOpen?this.openSubmenu():this.closeSubmenu())}updateHasSubmenuState(){this.customStates.set("has-submenu",this.hasSubmenu)}async openSubmenu(){let t=this.submenuElement;!this.hasSubmenu||!t||!this.isConnected||(this.notifyParentOfOpening(),t.showPopover?.(),t.hidden=!1,t.setAttribute("data-visible",""),this.submenuOpen=!0,this.setAttribute("aria-expanded","true"),await tt(t,"show"),setTimeout(()=>{let e=this.getSubmenuItems();e.length>0&&(e.forEach((o,a)=>o.active=a===0),e[0].focus({preventScroll:!0}))},0))}notifyParentOfOpening(){let t=new CustomEvent("submenu-opening",{bubbles:!0,composed:!0,detail:{item:this}});this.dispatchEvent(t);let e=this.parentElement;e&&[...e.children].filter(a=>a!==this&&a.localName==="wa-dropdown-item"&&a.getAttribute("slot")===this.getAttribute("slot")&&a.submenuOpen).forEach(a=>{a.submenuOpen=!1})}async closeSubmenu(){let t=this.submenuElement;!this.hasSubmenu||!t||(this.submenuOpen=!1,this.setAttribute("aria-expanded","false"),this.getSubmenuItems().some(e=>e.matches(":focus-within"))&&this.focus({preventScroll:!0}),t.hidden||(await tt(t,"hide"),t?.isConnected&&(t.hidden=!0,t.removeAttribute("data-visible"),t.hidePopover?.())))}isLink(){return!!this.href&&!this.hasSubmenu}navigate(t){let e=this.linkElement;if(!this.isLink()||this.disabled||!e)return;let o=!1,a=()=>{o||(o=!0,t?.type&&window.removeEventListener(t.type,r),!(t instanceof MouseEvent&&t.defaultPrevented)&&e.dispatchEvent(new MouseEvent("click",{bubbles:!1,cancelable:!0,composed:!1,altKey:t?.altKey??!1,ctrlKey:t?.ctrlKey??!1,metaKey:t?.metaKey??!1,shiftKey:t?.shiftKey??!1})))},r=n=>{n===t&&a()};if(!t||!t.bubbles||t.eventPhase===Event.NONE){a();return}window.addEventListener(t.type,r),setTimeout(a)}getSubmenuItems(){return[...this.children].filter(t=>t.localName==="wa-dropdown-item"&&t.getAttribute("slot")==="submenu"&&!t.hasAttribute("disabled"))}render(){return g`
      ${this.href?g`
            <a
              id="link"
              href=${this.href}
              target=${L(this.target)}
              rel=${L(this.rel)}
              download=${L(this.download)}
              tabindex="-1"
              aria-hidden="true"
            ></a>
          `:""}
      ${this.type==="checkbox"?g`
            <wa-icon
              id="check"
              part="checkmark"
              exportparts="svg:checkmark__svg"
              library="system"
              name="check"
            ></wa-icon>
          `:""}

      <span id="icon" part="icon">
        <slot name="icon"></slot>
      </span>

      <span id="label" part="label">
        <slot></slot>
      </span>

      <span id="details" part="details">
        <slot name="details"></slot>
      </span>

      ${this.hasSubmenu?g`
            <wa-icon
              id="submenu-indicator"
              part="submenu-icon"
              exportparts="svg:submenu-icon__svg"
              library="system"
              name="chevron-right"
            ></wa-icon>
          `:""}
      ${this.hasSubmenu?g`
            <div
              id="submenu"
              part="submenu"
              popover="manual"
              role="menu"
              tabindex="-1"
              aria-orientation="vertical"
              hidden
            >
              <slot name="submenu"></slot>
            </div>
          `:g`<slot name="submenu" hidden></slot>`}
    `}};it.css=Sn;i([z("#submenu")],it.prototype,"submenuElement",2);i([z("#link")],it.prototype,"linkElement",2);i([l({type:Boolean})],it.prototype,"active",2);i([l({reflect:!0})],it.prototype,"variant",2);i([l({reflect:!0})],it.prototype,"size",2);i([x("size")],it.prototype,"handleSizeChange",1);i([l({attribute:"checkbox-adjacent",type:Boolean,reflect:!0})],it.prototype,"checkboxAdjacent",2);i([l({attribute:"submenu-adjacent",type:Boolean,reflect:!0})],it.prototype,"submenuAdjacent",2);i([l()],it.prototype,"value",2);i([l({reflect:!0})],it.prototype,"type",2);i([l({type:Boolean})],it.prototype,"checked",2);i([l({type:Boolean,reflect:!0})],it.prototype,"disabled",2);i([l({type:Boolean,reflect:!0})],it.prototype,"submenuOpen",2);i([l({reflect:!0})],it.prototype,"href",2);i([l()],it.prototype,"target",2);i([l()],it.prototype,"rel",2);i([l()],it.prototype,"download",2);i([F()],it.prototype,"hasSubmenu",2);it=i([S("wa-dropdown-item")],it);var zn=class{constructor(t,e){this.element=t,this.callback=e}start(...t){if(!!1){this.observer??(this.observer=new ResizeObserver(()=>this.check())),this.observer.observe(this.element);for(let e of t)this.observer.observe(e);this.initialCheckHandle??(this.initialCheckHandle=requestAnimationFrame(()=>{this.initialCheckHandle=void 0,this.check()}))}}stop(){this.initialCheckHandle!==void 0&&(cancelAnimationFrame(this.initialCheckHandle),this.initialCheckHandle=void 0),this.observer?.disconnect()}check(){this.callback(this.element.getClientRects().length>0)}};function $n(t){return t.split(" ").map(e=>e.trim()).filter(e=>e!=="")}var Ln=y`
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
`;var Wt=class extends M{constructor(){super(...arguments),this.localize=new N(this),this.hasSlotController=new rt(this,"footer","header-actions","label"),this.renderedWatcher=new zn(this,t=>this.handleRenderedChange(t)),this.open=!1,this.label="",this.withoutHeader=!1,this.lightDismiss=!1,this.withFooter=!1,this.withLabel=!1,this.handleDocumentKeyDown=t=>{t.key==="Escape"&&this.open&&Kt(this)&&(t.preventDefault(),t.stopPropagation(),this.requestClose(this.dialog))}}firstUpdated(t){super.firstUpdated(t),this.open&&(this.addOpenListeners(),this.dialog.showModal(),ra(this),this.renderedWatcher.start(this.dialog))}disconnectedCallback(){super.disconnectedCallback(),this.renderedWatcher.stop(),ia(this),this.removeOpenListeners()}async requestClose(t){let e=new _t({source:t});if(this.dispatchEvent(e),e.defaultPrevented){this.open=!0,tt(this.dialog,"pulse");return}this.removeOpenListeners(),await tt(this.dialog,"hide"),this.open=!1,this.dialog.close(),ia(this),this.renderedWatcher.stop();let o=this.originalTrigger;typeof o?.focus=="function"&&setTimeout(()=>o.focus()),this.dispatchEvent(new Tt)}addOpenListeners(){document.addEventListener("keydown",this.handleDocumentKeyDown),ae(this)}removeOpenListeners(){document.removeEventListener("keydown",this.handleDocumentKeyDown),Ft(this)}handleDialogCancel(t){t.preventDefault(),!this.dialog.classList.contains("hide")&&t.target===this.dialog&&Kt(this)&&this.requestClose(this.dialog)}handleDialogClick(t){let o=t.target.closest('[data-dialog="close"]');o&&(t.stopPropagation(),this.requestClose(o))}async handleDialogPointerDown(t){t.target===this.dialog&&!Di(t,this.dialog)&&(this.lightDismiss?this.requestClose(this.dialog):await tt(this.dialog,"pulse"))}handleRenderedChange(t){if(!this.open){this.renderedWatcher.stop();return}!t&&this.dialog.open?(this.removeOpenListeners(),this.dialog.close(),ia(this)):t&&!this.dialog.open&&(this.addOpenListeners(),this.dialog.showModal(),ra(this))}handleOpenChange(){this.open&&!this.dialog.open?this.show():!this.open&&this.dialog.open?(this.open=!0,this.requestClose(this.dialog)):this.open||this.renderedWatcher.stop()}async show(){let t=new Mt;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.originalTrigger=document.activeElement,this.open=!0,this.dialog.showModal(),ra(this),this.renderedWatcher.start(this.dialog),requestAnimationFrame(()=>{let e=this.querySelector("[autofocus]");e&&typeof e.focus=="function"?e.focus():this.dialog.focus()}),await tt(this.dialog,"show"),this.dispatchEvent(new Dt)}render(){let t=!this.withoutHeader,e=this.hasSlotController.test("footer","withFooter"),o=this.label.length>0||this.hasSlotController.test("label","withLabel");return g`
      <dialog
        part="dialog"
        aria-labelledby=${L(t&&o?"title":void 0)}
        aria-label=${L(!t&&this.label?this.label:void 0)}
        class=${T({dialog:!0,open:this.open})}
        @cancel=${this.handleDialogCancel}
        @click=${this.handleDialogClick}
        @pointerdown=${this.handleDialogPointerDown}
      >
        ${t?g`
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
        <div part="footer" class="footer" ?hidden=${!e}>
          <slot name="footer"></slot>
        </div>
      </dialog>
    `}};Wt.css=Ln;i([z(".dialog")],Wt.prototype,"dialog",2);i([l({type:Boolean,reflect:!0})],Wt.prototype,"open",2);i([l({reflect:!0})],Wt.prototype,"label",2);i([l({attribute:"without-header",type:Boolean,reflect:!0})],Wt.prototype,"withoutHeader",2);i([l({attribute:"light-dismiss",type:Boolean})],Wt.prototype,"lightDismiss",2);i([l({attribute:"with-footer",type:Boolean})],Wt.prototype,"withFooter",2);i([l({attribute:"with-label",type:Boolean})],Wt.prototype,"withLabel",2);i([x("open",{waitUntilFirstUpdate:!0})],Wt.prototype,"handleOpenChange",1);Wt=i([S("wa-dialog")],Wt);document.addEventListener("click",t=>{let e=t.target.closest("[data-dialog]");if(e instanceof Element){let[o,a]=$n(e.getAttribute("data-dialog")||"");if(o==="open"&&a?.length){let n=e.getRootNode().getElementById(a);n?.localName==="wa-dialog"?n.open=!0:console.warn(`A dialog with an ID of "${a}" could not be found in this document.`)}}}),document.addEventListener("pointerdown",()=>{});var An=y`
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
`;function Mn(t,e){for(;e;){if(e===t)return!0;e instanceof Element&&e.assignedSlot?e=e.assignedSlot:e.parentNode?e=e.parentNode:e instanceof ShadowRoot?e=e.host:e=null}return!1}var et=class extends M{constructor(){super(...arguments),this.dismissedByPress=!1,this.placement="top",this.disabled=!1,this.distance=8,this.open=!1,this.skidding=0,this.showDelay=150,this.hideDelay=0,this.trigger="hover focus",this.withoutArrow=!1,this.for=null,this.anchor=null,this.eventController=new AbortController,this.handleBlur=()=>{this.dismissedByPress=!1,this.hasTrigger("focus")&&this.hide()},this.handleClick=t=>{if(this.hasTrigger("click")){this.open?this.hide():this.show();return}this.hasTrigger("manual")||t.detail===0&&this.lightDismiss()},this.handleFocus=()=>{this.dismissedByPress||this.hasTrigger("focus")&&this.show()},this.handlePointerDown=t=>{t.pointerType==="touch"||this.hasTrigger("click")||this.hasTrigger("manual")||this.lightDismiss()},this.handleDocumentKeyDown=t=>{this.hasTrigger("manual")||t.key==="Escape"&&this.open&&Kt(this)&&(t.preventDefault(),t.stopPropagation(),this.hide())},this.handleDocumentClick=t=>{this.hasTrigger("manual")||this.anchor&&t.composedPath().includes(this.anchor)||this.hide()},this.handleMouseOver=()=>{this.dismissedByPress||this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>this.show(),this.showDelay))},this.handleMouseOut=t=>{let e=t.relatedTarget,o=!!(e&&this.anchor&&Mn(this.anchor,e)),a=!!(e&&Mn(this,e));o||a||(this.dismissedByPress=!1,this.hasTrigger("hover")&&(clearTimeout(this.hoverTimeout),this.hoverTimeout=window.setTimeout(()=>{this.hide()},this.hideDelay)))}}connectedCallback(){super.connectedCallback(),typeof document<"u"&&(this.eventController.signal.aborted&&(this.eventController=new AbortController),this.addEventListener("mouseout",this.handleMouseOut),this.dismissedByPress=!1,this.open&&(this.open=!1,this.updateComplete.then(()=>{this.disabled||(this.open=!0)})),this.id||(this.id=ce("wa-tooltip-")),this.for&&this.anchor?(this.anchor=null,this.handleForChange()):this.for&&this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Ft(this),this.eventController.abort(null),this.anchor&&this.removeFromAriaLabelledBy(this.anchor,this.id)}firstUpdated(t){this.body.hidden=!this.open,this.open&&(this.popup.active=!0,this.popup.reposition()),super.firstUpdated(t)}lightDismiss(){clearTimeout(this.hoverTimeout),this.dismissedByPress=!0,this.hide()}hasTrigger(t){return this.trigger.split(" ").includes(t)}addToAriaLabelledBy(t,e){let a=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean);a.includes(e)||(a.push(e),t.setAttribute("aria-labelledby",a.join(" ")))}removeFromAriaLabelledBy(t,e){let r=(t.getAttribute("aria-labelledby")||"").split(/\s+/).filter(Boolean).filter(n=>n!==e);r.length>0?t.setAttribute("aria-labelledby",r.join(" ")):t.removeAttribute("aria-labelledby")}async handleOpenChange(){if(this.open){if(this.disabled){this.open=!1;return}let t=new Mt;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}this.hasTrigger("manual")||(document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),ae(this)),this.body.hidden=!1,this.popup.active=!0,await tt(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Dt)}else{let t=new _t;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("click",this.handleDocumentClick),Ft(this),await tt(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.body.hidden=!0,this.dispatchEvent(new Tt)}}handleForChange(){let t=this.getRootNode?.();if(!t)return;let e=this.for?t.getElementById?.(this.for):null,o=this.anchor;if(e===o)return;this.dismissedByPress=!1;let{signal:a}=this.eventController;e&&(this.addToAriaLabelledBy(e,this.id),e.addEventListener("blur",this.handleBlur,{capture:!0,signal:a}),e.addEventListener("focus",this.handleFocus,{capture:!0,signal:a}),e.addEventListener("click",this.handleClick,{signal:a}),e.addEventListener("pointerdown",this.handlePointerDown,{signal:a}),e.addEventListener("mouseover",this.handleMouseOver,{signal:a}),e.addEventListener("mouseout",this.handleMouseOut,{signal:a})),o&&(this.removeFromAriaLabelledBy(o,this.id),o.removeEventListener("blur",this.handleBlur,{capture:!0}),o.removeEventListener("focus",this.handleFocus,{capture:!0}),o.removeEventListener("click",this.handleClick),o.removeEventListener("pointerdown",this.handlePointerDown),o.removeEventListener("mouseover",this.handleMouseOver),o.removeEventListener("mouseout",this.handleMouseOut)),this.anchor=e}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}handleDisabledChange(){this.disabled&&this.open&&this.hide()}async show(){if(!(this.open||this.disabled))return this.open=!0,zt(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,zt(this,"wa-after-hide")}render(){return g`
      <wa-popup
        part="base tooltip"
        exportparts="
          popup:base__popup,
          arrow:base__arrow,
          popup:tooltip__popup,
          arrow:tooltip__arrow
        "
        class=${T({tooltip:!0,"tooltip-open":this.open})}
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
    `}};et.css=An;et.dependencies={"wa-popup":j};i([z("slot:not([name])")],et.prototype,"defaultSlot",2);i([z(".body")],et.prototype,"body",2);i([z("wa-popup")],et.prototype,"popup",2);i([l()],et.prototype,"placement",2);i([l({type:Boolean,reflect:!0})],et.prototype,"disabled",2);i([l({type:Number})],et.prototype,"distance",2);i([l({type:Boolean,reflect:!0})],et.prototype,"open",2);i([l({type:Number})],et.prototype,"skidding",2);i([l({attribute:"show-delay",type:Number})],et.prototype,"showDelay",2);i([l({attribute:"hide-delay",type:Number})],et.prototype,"hideDelay",2);i([l()],et.prototype,"trigger",2);i([l({attribute:"without-arrow",type:Boolean,reflect:!0})],et.prototype,"withoutArrow",2);i([l()],et.prototype,"for",2);i([F()],et.prototype,"anchor",2);i([x("open",{waitUntilFirstUpdate:!0})],et.prototype,"handleOpenChange",1);i([x("for")],et.prototype,"handleForChange",1);i([x(["distance","placement","skidding"])],et.prototype,"handleOptionsChange",1);i([x("disabled")],et.prototype,"handleDisabledChange",1);et=i([S("wa-tooltip")],et);var _n=y`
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
`;var nr=new Set,vt=class extends M{constructor(){super(...arguments),this.anchor=null,this.placement="top",this.open=!1,this.distance=8,this.skidding=0,this.for=null,this.withoutArrow=!1,this.eventController=new AbortController,this.pressStartedInside=!1,this.handleAnchorClick=()=>{this.open=!this.open},this.handleBodyClick=t=>{t.target.closest('[data-popover="close"]')&&(t.stopPropagation(),this.open=!1,this.focusAnchor())},this.handleDocumentKeyDown=t=>{t.key==="Escape"&&this.open&&Kt(this)&&(t.preventDefault(),t.stopPropagation(),this.open=!1,this.focusAnchor())},this.handleDocumentPointerDown=t=>{this.pressStartedInside=t.composedPath().includes(this)},this.handleDocumentClick=t=>{let e=this.pressStartedInside;this.pressStartedInside=!1,!e&&(this.anchor instanceof Element&&t.composedPath().includes(this.anchor)||t.composedPath().includes(this)||(this.open=!1))}}connectedCallback(){super.connectedCallback(),this.id||(this.id=ce("wa-popover-")),this.eventController.signal.aborted&&(this.eventController=new AbortController),this.for&&this.anchor&&(this.anchor=null,this.handleForChange())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0}),Ft(this),this.eventController.abort(),this.anchor instanceof Element&&this.removeTriggerAria(this.anchor)}firstUpdated(t){super.firstUpdated(t),this.open&&(this.dialog.show(),this.popup.active=!0,this.popup.reposition())}updated(t){t.has("open")&&this.customStates.set("open",this.open),(t.has("open")||t.has("anchor"))&&this.anchor instanceof Element&&this.syncTriggerAria(this.anchor)}getTriggerAriaTarget(t){return t.localName==="wa-button"?t.shadowRoot?.querySelector('[part~="button"]')??t:t}async syncTriggerAria(t){if(t.localName==="wa-button"&&(await customElements.whenDefined("wa-button"),await t.updateComplete),t!==this.anchor||!this.isConnected)return;let e=this.getTriggerAriaTarget(t);e.setAttribute("aria-haspopup","dialog"),e.setAttribute("aria-expanded",this.open?"true":"false")}removeTriggerAria(t){let e=this.getTriggerAriaTarget(t);e.removeAttribute("aria-haspopup"),e.removeAttribute("aria-expanded")}focusAnchor(){(this.anchor instanceof HTMLElement||this.anchor instanceof SVGElement)&&this.anchor.focus({preventScroll:!0})}async handleOpenChange(){if(this.open){let t=new Mt;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!1;return}nr.forEach(e=>e.open=!1),document.addEventListener("keydown",this.handleDocumentKeyDown,{signal:this.eventController.signal}),document.addEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0,signal:this.eventController.signal}),document.addEventListener("click",this.handleDocumentClick,{signal:this.eventController.signal}),this.dialog.setAttribute("open",""),this.popup.active=!0,nr.add(this),ae(this),requestAnimationFrame(()=>{let e=this.querySelector("[autofocus]");e&&typeof e.focus=="function"?e.focus({preventScroll:!0}):this.dialog.focus({preventScroll:!0})}),await tt(this.popup.popup,"show-with-scale"),this.popup.reposition(),this.dispatchEvent(new Dt)}else{let t=new _t;if(this.dispatchEvent(t),t.defaultPrevented){this.open=!0;return}document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0}),document.removeEventListener("click",this.handleDocumentClick),this.pressStartedInside=!1,nr.delete(this),Ft(this),await tt(this.popup.popup,"hide-with-scale"),this.popup.active=!1,this.dialog.close(),this.dispatchEvent(new Tt)}}handleForChange(){let t=this.getRootNode();if(!t)return;let e=this.for?t.getElementById(this.for):null,o=this.anchor;if(e===o)return;let{signal:a}=this.eventController;e&&e.addEventListener("click",this.handleAnchorClick,{signal:a}),o instanceof Element&&(o.removeEventListener("click",this.handleAnchorClick),this.removeTriggerAria(o)),this.anchor=e,this.for&&!e&&console.warn(`A popover was assigned to an element with an ID of "${this.for}" but the element could not be found.`,this)}async handleOptionsChange(){this.hasUpdated&&(await this.updateComplete,this.popup.reposition())}async show(){if(!this.open)return this.open=!0,zt(this,"wa-after-show")}async hide(){if(this.open)return this.open=!1,zt(this,"wa-after-hide")}render(){return g`
      <dialog part="dialog" class="dialog">
        <wa-popup
          part="popup"
          exportparts="
            popup:popup__popup,
            arrow:popup__arrow
          "
          class=${T({popover:!0,"popover-open":this.open})}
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
    `}};vt.css=_n;vt.dependencies={"wa-popup":j};i([z("dialog")],vt.prototype,"dialog",2);i([z(".body")],vt.prototype,"body",2);i([z("wa-popup")],vt.prototype,"popup",2);i([F()],vt.prototype,"anchor",2);i([l()],vt.prototype,"placement",2);i([l({type:Boolean,reflect:!0})],vt.prototype,"open",2);i([l({type:Number})],vt.prototype,"distance",2);i([l({type:Number})],vt.prototype,"skidding",2);i([l()],vt.prototype,"for",2);i([l({attribute:"without-arrow",type:Boolean,reflect:!0})],vt.prototype,"withoutArrow",2);i([x("open",{waitUntilFirstUpdate:!0})],vt.prototype,"handleOpenChange",1);i([x("for")],vt.prototype,"handleForChange",1);i([x(["distance","placement","skidding"])],vt.prototype,"handleOptionsChange",1);vt=i([S("wa-popover")],vt);var Tn=class extends Event{constructor(t){super("wa-tab-hide",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};var Dn=class extends Event{constructor(t){super("wa-tab-show",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};var Fn=y`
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
`;var Pt=class extends M{constructor(){super(...arguments),this.tabs=[],this.focusableTabs=[],this.panels=[],this.localize=new N(this),this.hasScrollControls=!1,this.active="",this.placement="top",this.activation="auto",this.withoutScrollControls=!1}connectedCallback(){super.connectedCallback(),!!1&&(this.resizeObserver=new ResizeObserver(()=>{this.updateScrollControls()}),this.mutationObserver=new MutationObserver(t=>{t.some(o=>!["aria-labelledby","aria-controls"].includes(o.attributeName))&&setTimeout(()=>this.setAriaLabels());let e=t.filter(o=>o.target.closest("wa-tab-group")===this);if(e.some(o=>o.attributeName==="disabled"))this.syncTabsAndPanels();else if(e.some(o=>o.attributeName==="active")){let a=e.filter(r=>r.attributeName==="active"&&r.target.tagName.toLowerCase()==="wa-tab").map(r=>r.target).find(r=>r.active);a&&a.closest("wa-tab-group")===this&&this.setActiveTab(a)}}),this.updateComplete.then(()=>{this.syncTabsAndPanels(),this.mutationObserver.observe(this,{attributes:!0,childList:!0,subtree:!0}),this.resizeObserver.observe(this.nav);let t=this.getActiveTab()??this.tabs[0];this.active&&(t=this.tabs.find(o=>o.panel===this.active)??t),t&&this.setActiveTab(t,{emitEvents:!1,scroll:!1}),new IntersectionObserver((o,a)=>{o[0].intersectionRatio>0&&(this.activeTab&&["top","bottom"].includes(this.placement)&&Ne(this.activeTab,this.nav,"horizontal","auto"),a.unobserve(o[0].target))}).observe(this.tabGroup)}))}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver?.disconnect(),this.nav&&this.resizeObserver?.unobserve(this.nav)}getAllTabs(){return[...this.shadowRoot.querySelector('slot[name="nav"]').assignedElements()].filter(e=>e.tagName.toLowerCase()==="wa-tab")}getAllPanels(){return[...this.defaultSlot.assignedElements()].filter(t=>t.tagName.toLowerCase()==="wa-tab-panel")}getActiveTab(){return this.tabs.find(t=>t.active)}handleClick(t){let o=t.target.closest("wa-tab");o?.closest("wa-tab-group")===this&&o!==null&&this.setActiveTab(o,{scrollBehavior:"smooth"})}handleKeyDown(t){let o=t.target.closest("wa-tab");if(o?.closest("wa-tab-group")===this){if(["Enter"," "].includes(t.key)){o!==null&&(this.setActiveTab(o,{scrollBehavior:"smooth"}),t.preventDefault());return}if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End"].includes(t.key)){let r=this.tabs.find(c=>c.matches(":focus")),n=this.localize.dir()==="rtl",s=null;if(r?.tagName.toLowerCase()==="wa-tab"){if(t.key==="Home")s=this.focusableTabs[0];else if(t.key==="End")s=this.focusableTabs[this.focusableTabs.length-1];else if(["top","bottom"].includes(this.placement)&&t.key===(n?"ArrowRight":"ArrowLeft")||["start","end"].includes(this.placement)&&t.key==="ArrowUp"){let c=this.tabs.findIndex(d=>d===r);s=this.findNextFocusableTab(c,"backward")}else if(["top","bottom"].includes(this.placement)&&t.key===(n?"ArrowLeft":"ArrowRight")||["start","end"].includes(this.placement)&&t.key==="ArrowDown"){let c=this.tabs.findIndex(d=>d===r);s=this.findNextFocusableTab(c,"forward")}if(!s)return;s.tabIndex=0,s.focus({preventScroll:!0}),this.activation==="auto"?this.setActiveTab(s,{scrollBehavior:"smooth"}):this.tabs.forEach(c=>{c.tabIndex=c===s?0:-1}),["top","bottom"].includes(this.placement)&&Ne(s,this.nav,"horizontal"),t.preventDefault()}}}}findNextFocusableTab(t,e){let o=null,a=e==="forward"?1:-1,r=t+a;for(;t<this.tabs.length;){if(o=this.tabs[r]||null,o===null){e==="forward"?o=this.focusableTabs[0]:o=this.focusableTabs[this.focusableTabs.length-1];break}if(!o.disabled)break;r+=a}return o}handleScrollToStart(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft+this.nav.clientWidth:this.nav.scrollLeft-this.nav.clientWidth,behavior:"smooth"})}handleScrollToEnd(){this.nav.scroll({left:this.localize.dir()==="rtl"?this.nav.scrollLeft-this.nav.clientWidth:this.nav.scrollLeft+this.nav.clientWidth,behavior:"smooth"})}setActiveTab(t,e){if(e={emitEvents:!0,scrollBehavior:"auto",scroll:!0,...e},t.closest("wa-tab-group")===this&&t!==this.activeTab&&!t.disabled){let o=this.activeTab;this.active=t.panel,this.activeTab=t,this.tabs.forEach(a=>{a.active=a===this.activeTab,a.tabIndex=a===this.activeTab?0:-1}),this.panels.forEach(a=>a.active=a.name===this.activeTab?.panel),["top","bottom"].includes(this.placement)&&!e.scroll&&Ne(this.activeTab,this.nav,"horizontal",e.scrollBehavior),e.emitEvents&&(o&&this.dispatchEvent(new Tn({name:o.panel})),this.dispatchEvent(new Dn({name:this.activeTab.panel})))}}setAriaLabels(){this.tabs.forEach(t=>{let e=this.panels.find(o=>o.name===t.panel);e&&(t.setAttribute("aria-controls",e.getAttribute("id")),e.setAttribute("aria-labelledby",t.getAttribute("id")))})}syncTabsAndPanels(){this.tabs=this.getAllTabs(),this.focusableTabs=this.tabs.filter(t=>!t.disabled),this.panels=this.getAllPanels(),this.setAriaLabels(),this.updateComplete.then(()=>this.updateScrollControls())}updateActiveTab(){let t=this.tabs.find(e=>e.panel===this.active);t&&this.setActiveTab(t,{scrollBehavior:"smooth"})}updateScrollControls(){this.withoutScrollControls?this.hasScrollControls=!1:this.hasScrollControls=["top","bottom"].includes(this.placement)&&this.nav.scrollWidth>this.nav.clientWidth+1}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return g`
      <div
        part="base tab-group"
        class=${T({"tab-group":!0,"tab-group-top":this.placement==="top","tab-group-bottom":this.placement==="bottom","tab-group-start":this.placement==="start","tab-group-end":this.placement==="end","tab-group-has-scroll-controls":this.hasScrollControls})}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="nav-container" part="nav">
          ${this.hasScrollControls?g`
                <wa-button
                  part="scroll-button scroll-button-start"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  class="scroll-button scroll-button-start"
                  appearance="plain"
                  @click=${this.handleScrollToStart}
                >
                  <wa-icon
                    name=${t?"chevron-right":"chevron-left"}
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

          ${this.hasScrollControls?g`
                <wa-button
                  part="scroll-button scroll-button-end"
                  class="scroll-button scroll-button-end"
                  exportparts="base:scroll-button__base, button:scroll-button__button"
                  appearance="plain"
                  @click=${this.handleScrollToEnd}
                >
                  <wa-icon
                    name=${t?"chevron-left":"chevron-right"}
                    library="system"
                    variant="solid"
                    label=${this.localize.term("scrollToEnd")}
                  ></wa-icon>
                </wa-button>
              `:""}
        </div>

        <div part="body" class="body"><slot @slotchange=${this.syncTabsAndPanels}></slot></div>
      </div>
    `}};Pt.css=Fn;i([z(".tab-group")],Pt.prototype,"tabGroup",2);i([z(".body slot")],Pt.prototype,"defaultSlot",2);i([z(".nav")],Pt.prototype,"nav",2);i([F()],Pt.prototype,"hasScrollControls",2);i([l({reflect:!0})],Pt.prototype,"active",2);i([l()],Pt.prototype,"placement",2);i([l()],Pt.prototype,"activation",2);i([l({attribute:"without-scroll-controls",type:Boolean})],Pt.prototype,"withoutScrollControls",2);i([x("active")],Pt.prototype,"updateActiveTab",1);i([x("withoutScrollControls",{waitUntilFirstUpdate:!0})],Pt.prototype,"updateScrollControls",1);Pt=i([S("wa-tab-group")],Pt);var Pn=y`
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
`;var Il=0,$e=class extends M{constructor(){super(...arguments),this.attrId=++Il,this.componentId=`wa-tab-panel-${this.attrId}`,this.name="",this.active=!1,this.role="tabpanel"}connectedCallback(){super.connectedCallback(),this.id=(this.id||"").length>0?this.id:this.componentId}handleActiveChange(){this.setAttribute("aria-hidden",this.active?"false":"true")}render(){return g`
      <div
        part="base tab-panel"
        class=${T({"tab-panel":!0,"tab-panel-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};$e.css=Pn;i([l({reflect:!0})],$e.prototype,"name",2);i([l({type:Boolean,reflect:!0})],$e.prototype,"active",2);i([l({reflect:!0})],$e.prototype,"role",2);i([x("active")],$e.prototype,"handleActiveChange",1);$e=i([S("wa-tab-panel")],$e);var In=y`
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
`;var Rl=0,qt=class extends M{constructor(){super(...arguments),this.attrId=++Rl,this.componentId=`wa-tab-${this.attrId}`,this.panel="",this.active=!1,this.disabled=!1,this.tabIndex=0,this.slot="nav",this.role="tab"}handleActiveChange(){this.setAttribute("aria-selected",this.active?"true":"false")}handleDisabledChange(){this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.disabled&&!this.active?this.tabIndex=-1:this.tabIndex=0}render(){return this.id=this.id?.length>0?this.id:this.componentId,g`
      <div
        part="base tab"
        class=${T({tab:!0,"tab-active":this.active})}
      >
        <slot></slot>
      </div>
    `}};qt.css=In;i([z(".tab")],qt.prototype,"tab",2);i([l({reflect:!0})],qt.prototype,"panel",2);i([l({type:Boolean,reflect:!0})],qt.prototype,"active",2);i([l({type:Boolean,reflect:!0})],qt.prototype,"disabled",2);i([l({type:Number,reflect:!0})],qt.prototype,"tabIndex",2);i([l({reflect:!0})],qt.prototype,"slot",2);i([l({reflect:!0})],qt.prototype,"role",2);i([x("active")],qt.prototype,"handleActiveChange",1);i([x("disabled")],qt.prototype,"handleDisabledChange",1);qt=i([S("wa-tab")],qt);var Rn=y`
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
`;var Le=class extends M{constructor(){super(...arguments),this.variant="brand",this.appearance="accent",this.pill=!1,this.attention="none"}render(){return g`
      <span part="start">
        <slot name="start"></slot>
      </span>

      <span part="base badge" role="status">
        <slot></slot>
      </span>

      <span part="end">
        <slot name="end"></slot>
      </span>
    `}};Le.css=[te,Rn];i([l({reflect:!0})],Le.prototype,"variant",2);i([l({reflect:!0})],Le.prototype,"appearance",2);i([l({type:Boolean,reflect:!0})],Le.prototype,"pill",2);i([l({reflect:!0})],Le.prototype,"attention",2);Le=i([S("wa-badge")],Le);var On=y`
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
`;var Ut=class extends M{constructor(){super(...arguments),this.hasSlotController=new rt(this,"footer","header","media","header-actions","footer-actions","actions"),this.appearance="outlined",this.withHeader=!1,this.withMedia=!1,this.withFooter=!1,this.withHeaderActions=!1,this.withFooterActions=!1,this.orientation="vertical"}willUpdate(t){this.withHeader=this.hasSlotController.test("header","withHeader"),this.withMedia=this.hasSlotController.test("media","withMedia"),this.withFooter=this.hasSlotController.test("footer","withFooter"),super.willUpdate(t)}render(){if(this.orientation==="horizontal")return g`
        <slot name="media" part="media" class="media"></slot>
        <div part="body" class="body"><slot></slot></div>
        <slot name="actions" part="actions" class="actions"></slot>
      `;let t=this.hasSlotController.test("header-actions","withHeaderActions"),e=this.hasSlotController.test("footer-actions","withFooterActions");return g`
      <slot name="media" part="media" class="media"></slot>

      <div
        part="header"
        class=${T({header:!0,"has-actions":t})}
      >
        <slot name="header"></slot>
        <slot name="header-actions"></slot>
      </div>

      <div part="body" class="body"><slot></slot></div>

      <div
        part="footer"
        class=${T({footer:!0,"has-actions":e})}
      >
        <slot name="footer"></slot>
        <slot name="footer-actions"></slot>
      </div>
    `}};Ut.css=[Q,On];i([l({reflect:!0})],Ut.prototype,"appearance",2);i([l({attribute:"with-header",type:Boolean,reflect:!0})],Ut.prototype,"withHeader",2);i([l({attribute:"with-media",type:Boolean,reflect:!0})],Ut.prototype,"withMedia",2);i([l({attribute:"with-footer",type:Boolean,reflect:!0})],Ut.prototype,"withFooter",2);i([l({attribute:"with-header-actions",type:Boolean,reflect:!0})],Ut.prototype,"withHeaderActions",2);i([l({attribute:"with-footer-actions",type:Boolean,reflect:!0})],Ut.prototype,"withFooterActions",2);i([l({reflect:!0})],Ut.prototype,"orientation",2);Ut=i([S("wa-card")],Ut);Ut.disableWarning?.("change-in-update");var Bn=y`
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
`;var kt=class extends M{constructor(){super(...arguments),this.localize=new N(this),this.animationGeneration=0,this.isAnimating=!1,this.open=!1,this.disabled=!1,this.appearance="outlined",this.iconPlacement="end"}disconnectedCallback(){super.disconnectedCallback(),this.detailsObserver?.disconnect()}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.open?"auto":"0",this.open&&(this.details.open=!0),this.detailsObserver=new MutationObserver(e=>{for(let o of e)o.type==="attributes"&&o.attributeName==="open"&&(this.details.open?this.show():this.hide())}),this.detailsObserver.observe(this.details,{attributes:!0})}updated(t){t.has("isAnimating")&&this.customStates.set("animating",this.isAnimating)}handleSummaryClick(t){t.composedPath().some(a=>{if(!(a instanceof HTMLElement))return!1;let r=a.tagName?.toLowerCase();return["a","button","input","textarea","select"].includes(r)?!0:a instanceof K?!("disabled"in a)||!a.disabled:!1})||(t.preventDefault(),this.disabled||(this.open?this.hide():this.show(),this.header.focus()))}handleSummaryKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.open?this.hide():this.show()),(t.key==="ArrowUp"||t.key==="ArrowLeft")&&(t.preventDefault(),this.hide()),(t.key==="ArrowDown"||t.key==="ArrowRight")&&(t.preventDefault(),this.show())}closeOthersWithSameName(){if(!this.name)return;this.getRootNode().querySelectorAll(`wa-details[name="${this.name}"]`).forEach(o=>{o!==this&&o.open&&(o.open=!1)})}async handleOpenChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.open){this.details.open=!0;let e=new Mt;if(this.dispatchEvent(e),e.defaultPrevented){this.open=!1,this.details.open=!1;return}this.closeOthersWithSameName(),this.isAnimating=!0;let o=ao(getComputedStyle(this.body).getPropertyValue("--show-duration")),a=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Ee(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:o,easing:a}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new Dt)}else{let e=new _t;if(this.dispatchEvent(e),e.defaultPrevented){this.details.open=!0,this.open=!0;return}this.isAnimating=!0;let o=ao(getComputedStyle(this.body).getPropertyValue("--hide-duration")),a=getComputedStyle(this.body).getPropertyValue("--wa-transition-easing")||"ease";if(await Ee(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:o,easing:a}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.details.open=!1,this.dispatchEvent(new Tt)}}async show(){if(!(this.open||this.disabled))return this.open=!0,zt(this,"wa-after-show")}async hide(){if(!(!this.open||this.disabled))return this.open=!1,zt(this,"wa-after-hide")}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl";return g`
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
              <wa-icon library="system" variant="solid" name=${t?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
            <slot name="collapse-icon">
              <wa-icon library="system" variant="solid" name=${t?"chevron-left":"chevron-right"}></wa-icon>
            </slot>
          </span>
        </summary>

        <div
          class=${T({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="header"
        >
          <slot part="content" id="content" class="content"></slot>
        </div>
      </details>
    `}};kt.css=Bn;i([z("details")],kt.prototype,"details",2);i([z("summary")],kt.prototype,"header",2);i([z(".body")],kt.prototype,"body",2);i([z(".expand-icon-slot")],kt.prototype,"expandIconSlot",2);i([F()],kt.prototype,"isAnimating",2);i([l({type:Boolean,reflect:!0})],kt.prototype,"open",2);i([l()],kt.prototype,"summary",2);i([l({reflect:!0})],kt.prototype,"name",2);i([l({type:Boolean,reflect:!0})],kt.prototype,"disabled",2);i([l({reflect:!0})],kt.prototype,"appearance",2);i([l({attribute:"icon-placement",reflect:!0})],kt.prototype,"iconPlacement",2);i([x("open",{waitUntilFirstUpdate:!0})],kt.prototype,"handleOpenChange",1);kt=i([S("wa-details")],kt);var qn=class extends Event{constructor(t){super("wa-after-collapse",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};var Nn=class extends Event{constructor(t){super("wa-after-expand",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};var Hn=class extends Event{constructor(t){super("wa-collapse",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};var Wn=class extends Event{constructor(t){super("wa-expand",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};var Un=y`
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
`;var Vt=class extends M{constructor(){super(...arguments),this.mode="multiple",this.iconPlacement="end",this.headingLevel="3",this.appearance="outlined"}getAllItems(){return this.defaultSlot.assignedElements({flatten:!0}).filter(t=>t.tagName.toLowerCase()==="wa-accordion-item")}getFocusableItems(){return this.getAllItems().filter(t=>!t.disabled)}ownsItem(t){return t.closest("wa-accordion")===this}handleSlotChange(){if(this.didSSR){let t=[];if(this.getAllItems().forEach(e=>{e.didSSR&&!e.hasUpdated&&t.push(e.updateComplete)}),t.length>0){Promise.allSettled(t).then(()=>{this.handleSlotChange()});return}}this.syncIconPlacement(),this.syncHeadingLevel(),this.syncAppearance()}handleKeyDown(t){let e=this.getFocusableItems();if(!e.length)return;let a=t.composedPath().find(s=>s instanceof Element&&s.tagName.toLowerCase()==="wa-accordion-item");if(!a||!this.ownsItem(a))return;let r=e.findIndex(s=>s===a),n=r;switch(t.key){case"ArrowDown":t.preventDefault(),n=(r+1)%e.length;break;case"ArrowUp":t.preventDefault(),n=(r-1+e.length)%e.length;break;case"Home":t.preventDefault(),n=0;break;case"End":t.preventDefault(),n=e.length-1;break;default:return}e[n].focus()}syncIconPlacement(){this.getAllItems().forEach(t=>t.iconPlacement=this.iconPlacement)}syncHeadingLevel(){this.getAllItems().forEach(t=>t.headingLevel=this.headingLevel)}syncAppearance(){this.getAllItems().forEach(t=>t.appearance=this.appearance)}async handleItemTrigger(t){let{item:e}=t.detail;if(this.ownsItem(e)&&(t.stopPropagation(),!e.disabled))if(e.expanded){if(this.mode==="single")return;let o=new Hn({item:e});if(this.dispatchEvent(o),o.defaultPrevented)return;await e.collapse(),this.dispatchEvent(new qn({item:e}))}else{(this.mode==="single"||this.mode==="single-collapsible")&&this.getAllItems().filter(a=>a!==e&&a.expanded).forEach(a=>a.collapse());let o=new Wn({item:e});if(this.dispatchEvent(o),o.defaultPrevented)return;await e.expand(),this.dispatchEvent(new Nn({item:e}))}}expandAll(){this.mode==="single"||this.mode==="single-collapsible"||this.getAllItems().filter(t=>!t.disabled&&!t.expanded).forEach(t=>t.expand())}collapseAll(){this.getAllItems().filter(t=>t.expanded).forEach(t=>t.collapse())}render(){return g`
      <slot
        @slotchange=${this.handleSlotChange}
        @wa-accordion-item-trigger=${this.handleItemTrigger}
        @keydown=${this.handleKeyDown}
      ></slot>
    `}};Vt.css=Un;i([z("slot")],Vt.prototype,"defaultSlot",2);i([l({reflect:!0})],Vt.prototype,"mode",2);i([l({attribute:"icon-placement",reflect:!0})],Vt.prototype,"iconPlacement",2);i([l({attribute:"heading-level",reflect:!0})],Vt.prototype,"headingLevel",2);i([l({reflect:!0})],Vt.prototype,"appearance",2);i([x("iconPlacement",{waitUntilFirstUpdate:!0})],Vt.prototype,"syncIconPlacement",1);i([x("headingLevel",{waitUntilFirstUpdate:!0})],Vt.prototype,"syncHeadingLevel",1);i([x("appearance",{waitUntilFirstUpdate:!0})],Vt.prototype,"syncAppearance",1);Vt=i([S("wa-accordion")],Vt);var Vn=class extends Event{constructor(){super("wa-accordion-item-collapsed",{bubbles:!1,cancelable:!1,composed:!1})}};var jn=class extends Event{constructor(){super("wa-accordion-item-expanded",{bubbles:!1,cancelable:!1,composed:!1})}};var Kn=class extends Event{constructor(t){super("wa-accordion-item-trigger",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};var Yn=y`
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
`;var It=class extends M{constructor(){super(...arguments),this.animationGeneration=0,this.localize=new N(this),this.isAnimating=!1,this.label="",this.expanded=!1,this.disabled=!1,this.headingLevel="3",this.iconPlacement="end",this.appearance="outlined"}firstUpdated(t){super.firstUpdated(t),this.body.style.height=this.expanded?"auto":"0"}updated(){this.customStates.set("animating",this.isAnimating)}handleTriggerClick(){this.disabled||this.dispatchEvent(new Kn({item:this}))}handleTriggerKeyDown(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),this.handleTriggerClick())}async handleExpandedChange(){this.animationGeneration++;let t=this.animationGeneration;if(this.expanded){this.isAnimating=!0;let e=ao(getComputedStyle(this.body).getPropertyValue("--show-duration")||"200ms"),o=getComputedStyle(this.body).getPropertyValue("--easing")||"ease";if(await Ee(this.body,[{height:"0",opacity:"0"},{height:`${this.body.scrollHeight}px`,opacity:"1"}],{duration:e,easing:o}),this.animationGeneration!==t)return;this.body.style.height="auto",this.isAnimating=!1,this.dispatchEvent(new jn)}else{this.isAnimating=!0;let e=ao(getComputedStyle(this.body).getPropertyValue("--hide-duration")||"200ms"),o=getComputedStyle(this.body).getPropertyValue("--easing")||"ease";if(await Ee(this.body,[{height:`${this.body.scrollHeight}px`,opacity:"1"},{height:"0",opacity:"0"}],{duration:e,easing:o}),this.animationGeneration!==t)return;this.body.style.height="0",this.isAnimating=!1,this.dispatchEvent(new Vn)}}async expand(){if(!(this.expanded||this.disabled))return this.expanded=!0,zt(this,"wa-accordion-item-expanded")}async collapse(){if(!(!this.expanded||this.disabled))return this.expanded=!1,zt(this,"wa-accordion-item-collapsed")}async toggle(){return this.expanded?this.collapse():this.expand()}focus(t){this.triggerButton?.focus(t)}renderHeadingWrapper(t){let e=parseInt(this.headingLevel,10);switch(e>=1&&e<=6?e:3){case 1:return g`<h1 part="heading">${t}</h1>`;case 2:return g`<h2 part="heading">${t}</h2>`;case 4:return g`<h4 part="heading">${t}</h4>`;case 5:return g`<h5 part="heading">${t}</h5>`;case 6:return g`<h6 part="heading">${t}</h6>`;default:return g`<h3 part="heading">${t}</h3>`}}render(){let t=this.hasUpdated?this.localize.dir()==="rtl":this.dir==="rtl",e=g`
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
            <wa-icon library="system" variant="solid" name=${t?"chevron-left":"chevron-right"}></wa-icon>
          </slot>
        </span>
      </button>
    `;return g`
      <div part="base accordion-item">
        ${this.headingLevel==="none"?e:this.renderHeadingWrapper(e)}
        <div
          part="panel"
          id="panel"
          class=${T({body:!0,animating:this.isAnimating})}
          role="region"
          aria-labelledby="trigger"
        >
          <slot part="content" class="content"></slot>
        </div>
      </div>
    `}};It.css=Yn;i([z(".body")],It.prototype,"body",2);i([z('[part~="button"]')],It.prototype,"triggerButton",2);i([F()],It.prototype,"isAnimating",2);i([l()],It.prototype,"label",2);i([l({type:Boolean,reflect:!0})],It.prototype,"expanded",2);i([l({type:Boolean,reflect:!0})],It.prototype,"disabled",2);i([l({attribute:"heading-level",reflect:!0})],It.prototype,"headingLevel",2);i([l({attribute:"icon-placement",reflect:!0})],It.prototype,"iconPlacement",2);i([l({reflect:!0})],It.prototype,"appearance",2);i([x("expanded",{waitUntilFirstUpdate:!0})],It.prototype,"handleExpandedChange",1);It=i([S("wa-accordion-item")],It);var Zn=y`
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
`;var Mo=null,ba=0;function Ol(){if(ba+=1,Mo||typeof document>"u")return;let t=document.createElement("div");t.id=ce("wa-toast-live-region-"),t.setAttribute("data-wa-toast-live-region",""),t.style.cssText=`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    white-space: nowrap;
    clip-path: inset(50%);
    pointer-events: none;
    top: 0;
    left: 0;
  `,document.body.append(t),Mo=t}function Bl(){ba=Math.max(0,ba-1),!(ba>0)&&(Mo?.remove(),Mo=null)}function ql(t,e){if(typeof document>"u")return;let o=Mo;if(!o)return;let a=t.trim();if(!a)return;let r=document.createElement("div");r.setAttribute("role",e==="danger"?"alert":"status"),r.setAttribute("aria-live",e==="danger"?"assertive":"polite"),r.setAttribute("aria-atomic","true"),o.append(r),requestAnimationFrame(()=>{requestAnimationFrame(()=>{r.textContent=a})}),setTimeout(()=>r.remove(),1e3)}var lo=class extends M{constructor(){super(...arguments),this.activatedToastItems=new WeakSet,this.positionCache=new Map,this.placement="top-end",this.handleDocumentKeyDown=async t=>{if(await new Promise(e=>setTimeout(e)),t.key==="Escape"&&!t.defaultPrevented){let e=this.getToastItems();e.length>0&&(t.preventDefault(),e[e.length-1]?.hide())}},this.handleAfterHide=async t=>{let e=t.target;e.parentElement===this&&(this.capturePositions(),e.remove(),await this.animatePositions()),this.getToastItems().length===0&&this.hideStack()}}connectedCallback(){super.connectedCallback(),this.popover="manual",Ol(),document.addEventListener("keydown",this.handleDocumentKeyDown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener?.("keydown",this.handleDocumentKeyDown),Bl()}handleSlotChange(){let t=this.getToastItems(),e=[];t.forEach(o=>{this.activatedToastItems.has(o)||e.push(o)}),e.length>0&&(this.capturePositions(),e.forEach(o=>{this.activatedToastItems.add(o),this.showStack(),o.startTimer(),this.announceToastItem(o)}),requestAnimationFrame(()=>this.animatePositions()))}announceToastItem(t){ql(t.textContent??"",t.variant)}getToastItems(){return[...this.querySelectorAll(":scope > wa-toast-item")]}capturePositions(){this.positionCache.clear();for(let t of this.getToastItems())this.positionCache.set(t,t.getBoundingClientRect())}async animatePositions(){if(Fi()){this.positionCache.clear();return}let t=[];for(let e of this.getToastItems()){let o=this.positionCache.get(e);if(!o)continue;let a=e.getBoundingClientRect(),r=o.top-a.top;if(Math.abs(r)>1){let n=Ee(e,[{transform:`translateY(${r}px)`},{transform:"translateY(0)"}],{duration:200,easing:"cubic-bezier(0.2, 0, 0, 1)"});t.push(n)}}this.positionCache.clear(),await Promise.all(t)}showStack(){this.matches(":popover-open")||(this.showPopover(),this.customStates.set("visible",!0))}hideStack(){this.matches(":popover-open")&&(this.hidePopover(),this.customStates.set("visible",!1))}async create(t,e){let o={allowHtml:!1,duration:5e3,variant:"neutral",size:"m",...e},a=document.createElement("wa-toast-item");if(a.variant=o.variant,a.size=o.size,a.duration=o.duration,o.allowHtml?a.innerHTML=t:a.textContent=t,o.icon){let r=document.createElement("wa-icon");r.setAttribute("slot","icon"),typeof o.icon=="string"?r.setAttribute("name",o.icon):(r.setAttribute("name",o.icon.name),o.icon.library&&r.setAttribute("library",o.icon.library),o.icon.family&&r.setAttribute("family",o.icon.family),o.icon.variant&&r.setAttribute("variant",o.icon.variant)),a.prepend(r)}return this.activatedToastItems.add(a),this.capturePositions(),this.showStack(),this.prepend(a),await a.updateComplete,this.animatePositions(),a.startTimer(),this.announceToastItem(a),a}render(){return g`
      <div part="stack" class="stack" @wa-after-hide=${this.handleAfterHide}>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};lo.css=Zn;i([z(".stack")],lo.prototype,"stack",2);i([l({reflect:!0})],lo.prototype,"placement",2);lo=i([S("wa-toast")],lo);var Xn=y`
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
`;var Jt=class extends M{constructor(){super(...arguments),this.hasSlotController=new rt(this,"icon"),this.localize=new N(this),this.animationFrame=null,this.startTime=null,this.isHovering=!1,this.isFocused=!1,this.timeLeft=100,this.variant="neutral",this.size="m",this.duration=5e3,this.withIcon=!1,this.tick=()=>{if(!this.startTime)return;let t=performance.now()-this.startTime,e=Math.min(t/this.duration,1);this.timeLeft=100*(1-e),e<1?this.animationFrame=requestAnimationFrame(this.tick):this.hide()},this.handlePointerEnter=t=>{(t.pointerType==="mouse"||t.pointerType==="pen")&&(this.isHovering=!0,this.pauseTimer())},this.handlePointerLeave=()=>{this.isHovering&&(this.isHovering=!1,this.resumeTimer())},this.handleFocusIn=()=>{this.isFocused=!0,this.pauseTimer()},this.handleFocusOut=()=>{this.isFocused=!1,this.resumeTimer()}}handleSizeChange(){J(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.addEventListener("pointerenter",this.handlePointerEnter),this.addEventListener("pointerleave",this.handlePointerLeave)}disconnectedCallback(){super.disconnectedCallback(),this.stopTimer(),this.removeEventListener("pointerenter",this.handlePointerEnter),this.removeEventListener("pointerleave",this.handlePointerLeave)}async startTimer(){let t=new Mt;this.dispatchEvent(t),!t.defaultPrevented&&(await this.updateComplete,await tt(this.toastItemElement,"show"),this.dispatchEvent(new Dt),this.duration>0&&Number.isFinite(this.duration)&&(this.startTime=performance.now(),this.timeLeft=100,this.tick()))}stopTimer(){this.animationFrame!==null&&(cancelAnimationFrame(this.animationFrame),this.animationFrame=null)}async hide(){this.stopTimer();let t=new _t;this.dispatchEvent(t),!t.defaultPrevented&&(await tt(this.toastItemElement,"hide"),this.dispatchEvent(new Tt),this.remove())}handleCloseClick(){this.hide()}pauseTimer(){this.stopTimer(),this.timeLeft=100}resumeTimer(){!this.isHovering&&!this.isFocused&&this.duration>0&&(this.startTime=performance.now(),this.tick())}render(){let t=this.hasUpdated?this.hasSlotController.test("icon"):this.withIcon,e=this.duration>0;return g`
      <div
        part="toast-item"
        class=${T({"toast-item":!0,"toast-item--has-icon":t,"toast-item--has-duration":e})}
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
    `}};Jt.css=[Xn,te,Q];i([z(".toast-item")],Jt.prototype,"toastItemElement",2);i([F()],Jt.prototype,"timeLeft",2);i([l({reflect:!0})],Jt.prototype,"variant",2);i([l({reflect:!0})],Jt.prototype,"size",2);i([x("size")],Jt.prototype,"handleSizeChange",1);i([l({type:Number})],Jt.prototype,"duration",2);i([l({attribute:"with-icon",type:Boolean})],Jt.prototype,"withIcon",2);Jt=i([S("wa-toast-item")],Jt);var Gn=y`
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
`;var Jn="important",Nl=" !"+Jn,sr=Ce(class extends ee{constructor(t){if(super(t),t.type!==Bt.ATTRIBUTE||t.name!=="style"||t.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,o)=>{let a=t[o];return a==null?e:e+`${o=o.includes("-")?o:o.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${a};`},"")}update(t,[e]){let{style:o}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let a of this.ft)e[a]==null&&(this.ft.delete(a),a.includes("-")?o.removeProperty(a):o[a]=null);for(let a in e){let r=e[a];if(r!=null){this.ft.add(a);let n=typeof r=="string"&&r.endsWith(Nl);a.includes("-")||n?o.setProperty(a,n?r.slice(0,-11):r,n?Jn:""):o[a]=r}}return ft}});var Ae=class extends M{constructor(){super(...arguments),this.localize=new N(this),this.value=0,this.label=""}updated(t){if(super.updated(t),t.has("value")){let e=parseFloat(getComputedStyle(this.indicator).getPropertyValue("r")),o=2*Math.PI*e,a=o-this.value/100*o;this.indicatorOffset=`${a}px`}}render(){return g`
      <div
        part="base progress-ring"
        class="progress-ring"
        role="progressbar"
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-describedby="label"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${this.value}"
        style=${sr({"--percentage":this.value/100})}
      >
        <svg class="image">
          <circle part="track" class="track"></circle>
          <circle
            part="indicator"
            class="indicator"
            style=${sr({"stroke-dashoffset":this.indicatorOffset})}
          ></circle>
        </svg>

        <slot id="label" part="label" class="label"></slot>
      </div>
    `}};Ae.css=Gn;i([z(".indicator")],Ae.prototype,"indicator",2);i([F()],Ae.prototype,"indicatorOffset",2);i([l({type:Number,reflect:!0})],Ae.prototype,"value",2);i([l()],Ae.prototype,"label",2);Ae=i([S("wa-progress-ring")],Ae);Ae.disableWarning?.("change-in-update");var Qn=y`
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
`;var Me=class extends M{constructor(){super(...arguments),this.variant="brand",this.size="m"}handleSizeChange(){J(this.localName,this.size)}render(){return g`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}};Me.css=[Qn,te,Q];i([l({reflect:!0})],Me.prototype,"variant",2);i([l({reflect:!0})],Me.prototype,"appearance",2);i([l({reflect:!0})],Me.prototype,"size",2);i([x("size")],Me.prototype,"handleSizeChange",1);Me=i([S("wa-callout")],Me);var ts=y`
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
`;var Xe=class extends M{constructor(){super(...arguments),this.localize=new N(this),this.value=0,this.indeterminate=!1,this.label=""}willUpdate(t){this.style==null&&this.setStyleProperty("--percentage",`${Ze(this.value,0,100)}%`),super.willUpdate(t)}updated(t){t.has("value")&&requestAnimationFrame(()=>{this.style.setProperty("--percentage",`${Ze(this.value,0,100)}%`)}),super.updated(t)}render(){return g`
      <div
        part="base progress-bar"
        class="progress-bar"
        role="progressbar"
        title=${L(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term("progress")}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?"0":this.value}
      >
        <div part="indicator" class="indicator">
          ${this.indeterminate?"":g` <slot part="label" class="label"></slot> `}
        </div>
      </div>
    `}};Xe.css=ts;i([l({type:Number,reflect:!0})],Xe.prototype,"value",2);i([l({type:Boolean,reflect:!0})],Xe.prototype,"indeterminate",2);i([l()],Xe.prototype,"label",2);Xe=i([S("wa-progress-bar")],Xe);var es=y`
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
`;var _o=class extends M{constructor(){super(...arguments),this.effect="none"}render(){return g` <div part="indicator" class="indicator"></div> `}};_o.css=es;i([l({reflect:!0})],_o.prototype,"effect",2);_o=i([S("wa-skeleton")],_o);var os=class extends Event{constructor(t){super("wa-page-change",{bubbles:!0,cancelable:!1,composed:!0}),this.detail=t}};var as=class extends Event{constructor(t){super("wa-before-page-change",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=t}};var rs=y`
  @layer wa-component {
    :host {
      display: contents;
    }
  }

  .container {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    /* Sizing is relative to the current font size, so we use em rather than spacing tokens */
    gap: 1em;
  }

  .summary {
    font-size: 0.875em;
    color: var(--wa-color-text-quiet);
    white-space: nowrap;
  }

  /* Compact layout */
  .label {
    display: inline-flex;
    align-items: center;
    min-height: max(2.16em, 24px);
    padding-inline: 0.75em;
    color: var(--wa-color-text-normal);
    white-space: nowrap;
  }

  .pagination {
    display: flex;
  }

  .pages {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25em;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pages li {
    display: flex;
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;

    /* Guarantee a minimum 24×24px target (WCAG 2.5.8) while still scaling with font-size. */
    min-width: max(2.16em, 24px);
    min-height: max(2.16em, 24px);
    padding-inline: 0.25em;

    font: inherit;
    font-size: inherit;
    line-height: 1;
    color: var(--wa-color-text-normal);
    text-decoration: none;

    background-color: transparent;
    /* Default (outlined) appearance */
    border: solid var(--wa-border-width-s) var(--wa-color-neutral-border-quiet);
    border-radius: var(--wa-border-radius-m);
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
    transition:
      background-color var(--wa-transition-fast),
      border-color var(--wa-transition-fast),
      color var(--wa-transition-fast);
  }

  /* Ellipsis */
  .button.ellipsis {
    color: var(--wa-color-text-quiet);
    position: relative;
  }

  .button.ellipsis:hover,
  .button.ellipsis:focus-visible {
    color: var(--wa-color-text-normal);
  }

  .button:hover {
    background-color: var(--wa-color-neutral-fill-quiet);
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Current page */
  .button.current {
    font-weight: var(--wa-font-weight-bold);
    color: var(--wa-color-brand-on-loud);
    background-color: var(--wa-form-control-activated-color);
    /* Read as a solid chip: drop the outlined border so it doesn't double up against the fill. */
    border-color: transparent;
  }

  .button.current:hover {
    background-color: var(--wa-form-control-activated-color);
  }

  /* Disabled (pagination buttons use aria-disabled so they stay focusable) */
  .button[aria-disabled='true'] {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .button[aria-disabled='true']:hover {
    background-color: transparent;
  }

  wa-icon {
    font-size: 0.875em;
  }

  /* Filled */
  :host([appearance='filled']) .button {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled']) .button:hover {
    background-color: var(--wa-color-neutral-fill-normal);
  }

  :host([appearance='filled']) .button.current,
  :host([appearance='filled']) .button.current:hover {
    background-color: var(--wa-form-control-activated-color);
  }

  /* Plain */
  :host([appearance='plain']) .button {
    background-color: transparent;
    border-color: transparent;
  }

  :host([appearance='plain']) .button:hover {
    background-color: transparent;
  }

  :host([appearance='plain']) .button.current {
    color: var(--wa-color-brand-on-loud);
    background-color: var(--wa-form-control-activated-color);
  }
`;var lr=null,cr=null,Hl=7e3;function is(t){let e=document.createElement("div");return e.setAttribute("role","log"),e.setAttribute("aria-live",t),e.setAttribute("aria-relevant","additions"),Object.assign(e.style,{position:"absolute",width:"1px",height:"1px",margin:"-1px",padding:"0",border:"0",overflow:"hidden",clip:"rect(0 0 0 0)",clipPath:"inset(50%)",whiteSpace:"nowrap"}),e}function Wl(t){return t==="assertive"?(cr??(cr=document.body.appendChild(is("assertive"))),cr):(lr??(lr=document.body.appendChild(is("polite"))),lr)}function ns(t,e="polite"){if(!t)return;let o=Wl(e),a=document.createElement("div");a.textContent=t,o.appendChild(a),setTimeout(()=>a.remove(),Hl)}function wa(t,e){let o=e-t+1;return o>0?Array.from({length:o},(a,r)=>t+r):[]}function Ul(t){let e=Math.max(1,Math.trunc(t.totalPages)),o=Math.min(Math.max(1,Math.trunc(t.page)),e),a=Math.max(0,Math.trunc(t.siblingCount)),r=Math.max(0,Math.trunc(t.boundaryCount));if(a*2+r*2+3>=e)return wa(1,e).map(w=>({type:"page",value:w}));let s=r+1,c=e-r,d=o-a,u=o+a;d<s&&(u+=s-d,d=s),u>c&&(d-=u-c,u=c),d=Math.max(d,s),u=Math.min(u,c);let p=(d>s?0:1)+(u<c?0:1);for(;p>0;){if(u<c)u++;else if(d>s)d--;else break;p--}let h=d>s,v=u<c,m=[];return wa(1,r).forEach(w=>m.push({type:"page",value:w})),h&&m.push({type:"ellipsis",position:"start"}),wa(d,u).forEach(w=>m.push({type:"page",value:w})),v&&m.push({type:"ellipsis",position:"end"}),wa(e-r+1,e).forEach(w=>m.push({type:"page",value:w})),m}var ot=class extends M{constructor(){super(...arguments),this.localize=new N(this),this.total=0,this.pageSize=10,this.page=1,this.siblingCount=2,this.boundaryCount=1,this.withoutNav=!1,this.withEdges=!1,this.withSummary=!1,this.format="standard",this.hrefTemplate="",this.hideSinglePage=!1,this.label="",this.appearance="outlined",this.disabled=!1,this.shouldRestoreFocus=!1}get totalPages(){return this.pageSize<=0?1:Math.max(1,Math.ceil(this.total/this.pageSize))}handleDisabledChange(){this.customStates.set("disabled",this.disabled)}handlePageBoundsChange(){let t=Ze(Math.trunc(this.page)||1,1,this.totalPages);t!==this.page&&(this.page=t)}getHref(t){if(this.hrefTemplate)return typeof this.hrefTemplate=="function"?this.hrefTemplate(t):this.hrefTemplate.split("{page}").join(String(t))}async requestPage(t,e){let o=Ze(t,1,this.totalPages);if(this.disabled||o===this.page)return;let a=new as({page:o,pageSize:this.pageSize});this.dispatchEvent(a),!a.defaultPrevented&&(this.shouldRestoreFocus=e,this.page=o,await this.updateComplete,this.dispatchEvent(new os({page:this.page,pageSize:this.pageSize})),this.announcePage())}restoreFocusToCurrentPage(){let t=this.shadowRoot?.querySelector('[part~="page-current"]'),e=Cn();t&&e&&this.shadowRoot?.contains(e)&&t.focus()}announcePage(){ns(this.localize.term("pageXOfY",this.page,this.totalPages),"polite")}updated(){this.shouldRestoreFocus&&(this.shouldRestoreFocus=!1,this.restoreFocusToCurrentPage())}renderNavButton(t){let{part:e,targetPage:o,enabled:a,label:r,icon:n,slotName:s}=t,c=this.disabled||!a,d=this.getHref(o);return d!==void 0?g`
        <li role="listitem">
          <a
            part="button ${e}"
            class="button nav-button"
            href=${L(c?void 0:d)}
            aria-label=${r}
            aria-disabled=${c?"true":"false"}
          >
            <slot name=${s}><wa-icon library="system" name=${n}></wa-icon></slot>
          </a>
        </li>
      `:g`
      <li role="listitem">
        <button
          part="button ${e}"
          class="button nav-button"
          type="button"
          aria-label=${r}
          aria-disabled=${c?"true":"false"}
          @click=${c?null:()=>this.requestPage(o,!0)}
        >
          <slot name=${s}><wa-icon library="system" name=${n}></wa-icon></slot>
        </button>
      </li>
    `}renderPage(t){let e=t===this.page,o=this.getHref(t),a=this.localize.number(t),r=`button page${e?" page-current":""}`;return o!==void 0?g`
        <li role="listitem">
          <a
            part=${r}
            class=${T({button:!0,page:!0,current:e})}
            href=${L(e||this.disabled?void 0:o)}
            aria-current=${L(e?"page":void 0)}
            aria-disabled=${L(this.disabled?"true":void 0)}
            >${a}</a
          >
        </li>
      `:g`
      <li role="listitem">
        <button
          part=${r}
          class=${T({button:!0,page:!0,current:e})}
          type="button"
          aria-current=${L(e?"page":void 0)}
          aria-disabled=${L(this.disabled?"true":void 0)}
          @click=${this.disabled||e?null:()=>this.requestPage(t,!0)}
        >
          ${a}
        </button>
      </li>
    `}renderEllipsis(t,e){let o=ot.jumpDistance,a=t==="start",r=Ze(a?this.page-o:this.page+o,1,this.totalPages),n=this.localize.term(a?"jumpBackwardX":"jumpForwardX",o),s=this.getHref(r),c=g`
      <wa-icon class="ellipsis-default" library="system" name="ellipsis" label=${n}></wa-icon>
    `;return s!==void 0?g`
        <li role="listitem">
          <a
            part="ellipsis"
            class="button ellipsis"
            data-ellipsis=${e}
            href=${L(this.disabled?void 0:s)}
            aria-label=${n}
            aria-disabled=${L(this.disabled?"true":void 0)}
          >
            ${c}
          </a>
        </li>
      `:g`
      <li role="listitem">
        <button
          part="ellipsis"
          class="button ellipsis"
          data-ellipsis=${e}
          type="button"
          aria-label=${n}
          aria-disabled=${L(this.disabled?"true":void 0)}
          @click=${this.disabled?null:()=>this.requestPage(r,!0)}
        >
          ${c}
        </button>
      </li>
    `}render(){let t=this.totalPages;if(this.hideSinglePage&&t<=1)return g``;let e=this.localize.dir()==="rtl",o=this.page<=1,a=this.page>=t;if(this.format==="compact")return g`
        <div class="container">
          ${this.renderSummary()}
          <nav part="base pagination" class="pagination" aria-label=${this.label||this.localize.term("pagination")}>
            <ul part="pages" class="pages" role="list">
              ${this.renderNavButton({part:"previous-button",targetPage:this.page-1,enabled:!o,label:this.localize.term("previousPage"),icon:e?"chevron-right":"chevron-left",slotName:"previous-icon"})}
              <li role="listitem">
                <span part="label" class="label" aria-current="page">
                  ${this.localize.term("compactPageXOfY",this.page,t)}
                </span>
              </li>
              ${this.renderNavButton({part:"next-button",targetPage:this.page+1,enabled:!a,label:this.localize.term("nextPage"),icon:e?"chevron-left":"chevron-right",slotName:"next-icon"})}
            </ul>
          </nav>
        </div>
      `;let r=Ul({page:this.page,totalPages:t,siblingCount:this.siblingCount,boundaryCount:this.boundaryCount}),n=0;return g`
      <div class="container">
        ${this.renderSummary()}
        <nav part="base pagination" class="pagination" aria-label=${this.label||this.localize.term("pagination")}>
          <ul part="pages" class="pages" role="list">
            ${this.withEdges?this.renderNavButton({part:"first-button",targetPage:1,enabled:!o,label:this.localize.term("firstPage"),icon:e?"angles-right":"angles-left",slotName:"first-icon"}):""}
            ${this.withoutNav?"":this.renderNavButton({part:"previous-button",targetPage:this.page-1,enabled:!o,label:this.localize.term("previousPage"),icon:e?"chevron-right":"chevron-left",slotName:"previous-icon"})}
            ${r.map(s=>s.type==="ellipsis"?(n++,this.renderEllipsis(s.position,n)):this.renderPage(s.value))}
            ${this.withoutNav?"":this.renderNavButton({part:"next-button",targetPage:this.page+1,enabled:!a,label:this.localize.term("nextPage"),icon:e?"chevron-left":"chevron-right",slotName:"next-icon"})}
            ${this.withEdges?this.renderNavButton({part:"last-button",targetPage:t,enabled:!a,label:this.localize.term("lastPage"),icon:e?"angles-left":"angles-right",slotName:"last-icon"}):""}
          </ul>
        </nav>
      </div>
    `}renderSummary(){if(!this.withSummary)return"";let t=this.total===0?0:(this.page-1)*this.pageSize+1,e=Math.min(this.page*this.pageSize,this.total);return g`
      <span part="summary" class="summary"> ${this.localize.term("showingXtoYofZ",t,e,this.total)} </span>
    `}};ot.css=rs;ot.jumpDistance=5;i([l({type:Number})],ot.prototype,"total",2);i([l({attribute:"page-size",type:Number})],ot.prototype,"pageSize",2);i([l({type:Number,reflect:!0})],ot.prototype,"page",2);i([l({attribute:"sibling-count",type:Number})],ot.prototype,"siblingCount",2);i([l({attribute:"boundary-count",type:Number})],ot.prototype,"boundaryCount",2);i([l({attribute:"without-nav",type:Boolean})],ot.prototype,"withoutNav",2);i([l({attribute:"with-edges",type:Boolean})],ot.prototype,"withEdges",2);i([l({attribute:"with-summary",type:Boolean})],ot.prototype,"withSummary",2);i([l({reflect:!0})],ot.prototype,"format",2);i([l({attribute:"href-template"})],ot.prototype,"hrefTemplate",2);i([l({attribute:"hide-single-page",type:Boolean})],ot.prototype,"hideSinglePage",2);i([l()],ot.prototype,"label",2);i([l({reflect:!0})],ot.prototype,"appearance",2);i([l({type:Boolean,reflect:!0})],ot.prototype,"disabled",2);i([F()],ot.prototype,"shouldRestoreFocus",2);i([x("disabled",{waitUntilFirstUpdate:!0})],ot.prototype,"handleDisabledChange",1);i([x("page"),x("total"),x("pageSize")],ot.prototype,"handlePageBoundsChange",1);ot=i([S("wa-pagination")],ot);var ss=0,ya=class extends HTMLElement{configure({options:e,value:o,label:a,disabled:r=!1,placeholder:n="\u2014",compact:s=!1,id:c,name:d,triggerLabel:u,renderOption:p,menuWidth:h,align:v="start",menuClass:m="",search:w=null,onChange:k=()=>{}}){return this.options=e.map(b=>({...b,value:String(b.value),label:String(b.label)})),this.triggerLabel=u,this.menuWidth=h,this.align=v,this.onChange=k,this.placeholder=n,this._value="",this.classList.add("app-select"),this.classList.toggle("compact",s),this.button=document.createElement("button"),this.button.type="button",this.button.id=c||`select-${++ss}`,this.button.setAttribute("role","combobox"),this.button.setAttribute("aria-label",a),this.button.setAttribute("aria-haspopup","listbox"),this.button.setAttribute("aria-expanded","false"),this.text=document.createElement("span"),this.button.append(this.text),this.button.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>'),this.menu=document.createElement("div"),this.menu.className="app-select-menu",m&&this.menu.classList.add(m),this.menu.id=`select-menu-${++ss}`,this.menu.setAttribute("role","listbox"),this.menu.setAttribute("aria-label",a),"showPopover"in this.menu&&this.menu.setAttribute("popover","manual"),this.button.setAttribute("aria-controls",this.menu.id),this.list=this.menu,w&&(this.menu.removeAttribute("role"),this.menu.removeAttribute("aria-label"),this.search=document.createElement("input"),this.search.type="search",this.search.className="app-select-search",this.search.placeholder=w.label,this.search.setAttribute("aria-label",w.label),this.list=document.createElement("div"),this.list.id=this.menu.id+"-options",this.list.setAttribute("role","listbox"),this.list.setAttribute("aria-label",a),this.search.setAttribute("role","combobox"),this.search.setAttribute("aria-expanded","true"),this.search.setAttribute("aria-autocomplete","list"),this.search.setAttribute("aria-controls",this.list.id),this.button.setAttribute("aria-controls",this.list.id),this.empty=document.createElement("p"),this.empty.className="app-select-empty",this.empty.textContent=w.empty,this.empty.setAttribute("role","status"),this.menu.append(this.search,this.list,this.empty),this.search.addEventListener("input",()=>this.filter(w.matches)),this.search.addEventListener("keydown",b=>{if(b.key==="Tab"){this.close(),this.button.focus();return}if(["Escape","Enter","ArrowDown","ArrowUp"].includes(b.key)){if(b.preventDefault(),b.stopPropagation(),b.key==="Escape"){this.close(),this.button.focus();return}if(b.key==="Enter"){this.choose(this.active);return}this.move(b.key)}}),this.searchMatches=w.matches),this.items=this.options.map((b,A)=>{let $=document.createElement("div");return $.id=`${this.menu.id}-${A}`,$.dataset.value=b.value,$.setAttribute("role","option"),p?$.append(p(b)):$.textContent=b.label,$.addEventListener("pointermove",()=>this.activate(A,!1)),$.addEventListener("click",()=>this.choose(A)),this.list.append($),$}),this.menu.addEventListener("mousedown",b=>{b.target!==this.search&&b.preventDefault()}),this.append(this.button),d&&(this.input=document.createElement("input"),this.input.type="hidden",this.input.name=d,this.append(this.input)),this.value=o===void 0&&n==="\u2014"?this.options[0]?.value:o,this.disabled=r,this.button.addEventListener("click",()=>this.open?this.close():this.show()),this.button.addEventListener("keydown",b=>{if(!this.disabled){if(b.key==="Tab"){this.close();return}if(b.key==="Escape"){this.open&&(b.preventDefault(),b.stopPropagation(),this.close());return}if(this.search&&!this.open&&b.key.length===1&&b.key!==" "&&!b.ctrlKey&&!b.metaKey&&!b.altKey){b.preventDefault(),this.show(),this.search.value=b.key,this.filter(this.searchMatches);return}if(["Enter"," ","ArrowDown","ArrowUp","Home","End"].includes(b.key)){if(b.preventDefault(),this.open){if(["Enter"," "].includes(b.key)){this.choose(this.active);return}}else if(this.show(),this.search||["Enter"," "].includes(b.key))return;this.move(b.key)}}}),this.outside=b=>{!b.composedPath().includes(this)&&!b.composedPath().includes(this.menu)&&this.close()},this.position=()=>this.place(),this.dialogClose=()=>this.close(),this}connectedCallback(){this.menu&&(this.ownerDialog=this.closest("dialog"),(this.ownerDialog||document.body).append(this.menu),this.ownerDialog?.addEventListener("close",this.dialogClose),document.addEventListener("pointerdown",this.outside),window.addEventListener("resize",this.position),window.addEventListener("scroll",this.position,!0))}disconnectedCallback(){this.close(),this.menu?.remove(),this.ownerDialog?.removeEventListener("close",this.dialogClose),document.removeEventListener("pointerdown",this.outside),window.removeEventListener("resize",this.position),window.removeEventListener("scroll",this.position,!0)}get value(){return this._value}set value(e){this._value=this.options.find(o=>o.value===String(e))?.value??"",this.text.textContent=this.triggerLabel??this.options.find(o=>o.value===this._value)?.label??this.placeholder,this.button.value=this._value,this.input&&(this.input.value=this._value),this.items.forEach((o,a)=>o.setAttribute("aria-selected",String(this.options[a].value===this._value))),this.open&&this.activate(Math.max(0,this.options.findIndex(o=>o.value===this._value)))}get disabled(){return this.button.disabled}set disabled(e){this.button.disabled=!!e,this.input&&(this.input.disabled=!!e),e&&this.close()}show(){this.disabled||!this.items.length&&!this.search||this.open||(this.open=!0,this.menu.hidden=!1,this.menu.dataset.open="",this.menu.showPopover?.(),this.button.setAttribute("aria-expanded","true"),this.place(),this.search?(this.search.value="",this.filter(this.searchMatches),this.search.focus()):(this.activate(Math.max(0,this.options.findIndex(e=>e.value===this.value))),this.button.focus()))}close(){this.menu&&(this.open&&this.menu.hidePopover?.(),this.open=!1,this.menu.hidden=!0,delete this.menu.dataset.open,this.button.setAttribute("aria-expanded","false"),this.button.removeAttribute("aria-activedescendant"))}filter(e){this.items.forEach((a,r)=>{a.hidden=!e(this.options[r],this.search.value)});let o=this.items.findIndex(a=>!a.hidden);this.empty.hidden=o>=0,this.menu.scrollTop=0,this.activate(o,!1),this.place()}move(e){let o=this.items.flatMap((n,s)=>n.hidden?[]:[s]),a=o.indexOf(this.active),r=e==="Home"?0:e==="End"?o.length-1:a+(e==="ArrowDown"?1:-1);this.activate(o[Math.max(0,Math.min(o.length-1,r))])}activate(e,o=!0){if(!this.open)return;this.active=e,this.items.forEach((n,s)=>n.classList.toggle("is-active",s===e));let a=this.search||this.button,r=this.items[e];r?a.setAttribute("aria-activedescendant",r.id):a.removeAttribute("aria-activedescendant"),r&&o&&r.scrollIntoView({block:"nearest"})}choose(e){if(this.disabled||!this.open||!this.options[e]||this.items[e].hidden)return;let o=this.options[e].value,a=o!==this.value;this.value=o,this.close(),this.button.focus(),a&&this.onChange(o)}place(){if(!this.open)return;let e=this.button.getBoundingClientRect(),o=6,a=8,r=document.documentElement.clientWidth,n=window.innerHeight;if(e.bottom<0||e.top>n||e.right<0||e.left>r){this.close();return}this.menu.style.width=`${Math.min(Math.max(this.menuWidth||e.width,160),r-2*a)}px`;let s=n-e.bottom-o-a,c=e.top-o-a,d=s<Math.min(this.menu.scrollHeight+2,280)&&c>s;this.menu.style.maxHeight=`${Math.max(0,Math.min(280,d?c:s))}px`,this.menu.style.left=`${Math.max(a,Math.min(this.align==="end"?e.right-this.menu.getBoundingClientRect().width:e.left,r-this.menu.getBoundingClientRect().width-a))}px`,this.menu.style.top=`${d?Math.max(a,e.top-o-this.menu.getBoundingClientRect().height):e.bottom+o}px`,this.menu.dataset.direction=d?"up":"down"}};customElements.define("ht-select",ya);function dr(t){return new ya().configure(t)}function at(t){if(!/^\d{4}-\d{2}-\d{2}$/.test(t))throw new RangeError("Invalid calendar date");let[e,o,a]=t.split("-").map(Number);if(e<1)throw new RangeError("Invalid calendar date");let r=new Date(0);if(r.setUTCFullYear(e,o-1,a),r.setUTCHours(12,0,0,0),r.getUTCFullYear()!==e||r.getUTCMonth()!==o-1||r.getUTCDate()!==a)throw new RangeError("Invalid calendar date");return r}function ur(t){let e=new Intl.DateTimeFormat(t,{weekday:"short",year:"numeric",month:t==="cs-CZ"?"numeric":"short",day:"numeric",timeZone:"UTC"});return o=>e.format(at(o))}var co=(t,e)=>ur(e)(t);var pr=(t,e)=>Math.round((at(e)-at(t))/864e5)+1;function To(){let t=new Date;return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}function Lt(t,e){let o=at(t);return o.setUTCDate(o.getUTCDate()+e),o.toISOString().slice(0,10)}var Ge=t=>(t.getUTCDay()+6)%7;function Do(t,e){let o=document.querySelector("#calendar"),a=e.language,r=u=>e.t(u),n=To();try{at(t.value),n=t.value}catch{}let s=at(n);s.setUTCDate(1);let c=u=>u.toISOString().slice(0,10);function d(u){o.replaceChildren();let p=document.createElement("div");p.className="calendar-head";let h=document.createElement("strong");h.id="calendar-title",h.textContent=new Intl.DateTimeFormat(a,{month:"long",year:"numeric",timeZone:"UTC"}).format(s);let v=(k,b,A)=>{let $=document.createElement("button");return $.type="button",$.textContent=b,$.setAttribute("aria-label",r(k)),$.onclick=A,$};p.append(v("previousMonth","\u2190",()=>{s.setUTCMonth(s.getUTCMonth()-1),d()}),h,v("nextMonth","\u2192",()=>{s.setUTCMonth(s.getUTCMonth()+1),d()}),v("close","\xD7",()=>o.close()));let m=document.createElement("div");m.className="calendar-grid";for(let k=0;k<7;k++){let b=document.createElement("span");b.textContent=new Intl.DateTimeFormat(a,{weekday:"short",timeZone:"UTC"}).format(at(Lt("2026-11-09",k))),m.append(b)}for(let k=0;k<Ge(s);k++)m.append(document.createElement("span"));let w=new Date(Date.UTC(s.getUTCFullYear(),s.getUTCMonth()+1,0)).getUTCDate();for(let k=1;k<=w;k++){let b=new Date(s);b.setUTCDate(k);let A=c(b),$=document.createElement("button");$.type="button",$.textContent=String(k),$.dataset.date=A,$.setAttribute("aria-label",co(A,a)),$.setAttribute("aria-pressed",String(A===n)),$.onclick=()=>{t.value=A,t.dispatchEvent(new Event("input",{bubbles:!0})),o.close()},$.onkeydown=P=>{let Y={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[P.key];P.key==="Home"&&(Y=-Ge(b)),P.key==="End"&&(Y=6-Ge(b)),Y!==void 0&&(P.preventDefault(),n=Lt(A,Y),s=at(n),s.setUTCDate(1),d(n))},m.append($)}o.append(p,m),u&&o.querySelector(`[data-date="${u}"]`)?.focus()}d(),o.showModal(),o.querySelector(`[data-date="${n}"]`)?.focus(),o.onclose=()=>t.focus()}var Vl={cycle:'<path d="M20 7v5h-5M4 17v-5h5M6 7a7 7 0 0 1 12-1l2 3M4 15l2 3a7 7 0 0 0 12-1"/>',"trending-down":'<path d="m3 5 7 7 4-4 7 10M15 18h6v-6"/>',activity:'<path d="M2 12h5l3-8 4 16 3-8h5"/>',recovery:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15h2M14 15h2"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',pause:'<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',running:'<circle cx="15" cy="4" r="2"/><path d="m12 8 4 4 4 1M5 11l5-3 3 5-4 4-1 5M13 13l3 4h5M3 19h4"/>',cycling:'<circle cx="5" cy="17" r="4"/><circle cx="19" cy="17" r="4"/><circle cx="15" cy="3" r="2"/><path d="m12 7-4 5 5 2v7M12 7l4 5h4"/>'},hr=(t,e)=>`<svg data-icon="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${e}</svg>`,mr=Object.fromEntries(Object.entries(Vl).map(([t,e])=>[t,hr(t,e)]));var RS={training:mr.activity,rest:hr("tree-palm",'<path d="M12 8c-1 5-1 9 1 13M5 21h14M12 8C8 3 3 4 2 9c4-3 7-3 10-1M12 8c4-5 9-4 10 1-4-3-7-3-10-1M12 8c-4-5-1-7 2-6 2 1 2 3-2 6M12 8c-5-1-7 3-6 6 1-3 3-5 6-6M12 8c5-1 7 3 6 6-1-3-3-5-6-6"/>'),unknown:hr("circle-help",'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-1 .6-1.5 1-1.5 2M12 16h.01"/>')};var pt=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${t}</svg>`,fr={login:pt('<path d="M14 4h6v16h-6M3 12h12m-4-4 4 4-4 4"/>'),logout:pt('<path d="M10 4H4v16h6m-1-8h12m-4-4 4 4-4 4"/>'),compare:pt('<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><path d="M7 6h8a4 4 0 0 1 4 4v2m-3-3 3 3 3-3M17 18H9a4 4 0 0 1-4-4v-2m-3 3 3-3 3 3"/>'),repeat:pt('<path d="M4 11V7a2 2 0 0 1 2-2h13m-3-3 3 3-3 3m4 5v4a2 2 0 0 1-2 2H5m3 3-3-3 3-3"/>'),layers:pt('<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5m-18 4 9 5 9-5"/>'),timer:pt('<circle cx="12" cy="14" r="7"/><path d="M9 3h6m-3 8v3l2 2"/>'),chevron:pt('<path d="m6 9 6 6 6-6"/>'),analytics:pt('<path d="M3 3v18h18M7 17V12m5 5V7m5 10V4"/>'),edit:pt('<path d="m15 5 4 4M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z"/>'),add:pt('<path d="M12 5v14m-7-7h14"/>'),search:pt('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>'),import:pt('<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>'),overview:pt('<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'),administration:pt('<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16m-12 4h4"/>'),workouts:mr.activity,periods:pt('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M7 15h10M7 18h6"/>'),light:pt('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>'),dark:pt('<path d="M20.8 13A9 9 0 0 1 11 3.2 9 9 0 1 0 20.8 13Z"/>'),system:pt('<rect x="3" y="3" width="18" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),strength:pt('<path d="M6 5v14M3 8v8M18 5v14M21 8v8M6 12h12"/>')};var gr=globalThis.htAppearance,Fo=document.documentElement;Fo.dataset.htDesignSystem="";function cs(){let t=Fo.dataset.theme==="dark";Fo.classList.toggle("wa-dark",t),Fo.classList.toggle("wa-light",!t)}cs();new MutationObserver(cs).observe(Fo,{attributes:!0,attributeFilter:["data-theme"]});var Nt=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ls=Object.freeze({primary:'variant="brand" appearance="accent"',secondary:'variant="neutral" appearance="accent"',contextual:'variant="brand" appearance="outlined"',destructive:'variant="danger" appearance="accent"'});function Ct(t,e="secondary",o={}){if(!Object.hasOwn(ls,e))throw new TypeError("Unknown action intent");let{id:a,href:r,icon:n,disabled:s=!1,loading:c=!1}=o;return`<wa-button ${ls[e]} data-intent="${e}" ${a?`id="${Nt(a)}"`:""}
    ${r?`href="${Nt(r)}"`:'type="button"'} ${s?"disabled":""} ${c?"loading":""}
    ${n?`label="${Nt(t)}" aria-label="${Nt(t)}"`:""}>${n||Nt(t)}</wa-button>`}function vr(t,{cancel:e,confirm:o,fallback:a,onConfirm:r,onError:n,signal:s}){let c,d=!1,u=(p,h,v)=>p.addEventListener(h,v,{signal:s});return u(t,"wa-hide",p=>{d&&p.target===t&&p.preventDefault()}),u(t,"wa-after-show",p=>{p.target===t&&e.focus()}),u(t,"wa-after-hide",p=>{p.target===t&&(c?.isConnected?c:a)?.focus()}),u(e,"click",()=>{d||(t.open=!1)}),u(o,"click",async()=>{if(!d){d=o.loading=e.disabled=!0;try{await r(),d=!1,t.open=!1}catch(p){n?.(p)}finally{d=o.loading=e.disabled=!1}}}),p=>{c=p,t.open=!0}}var xa=(t,e,o,a=null)=>`<table class="ht-table" aria-label="${Nt(t)}"><thead><tr>
    ${e.map((r,n)=>n===a?.column?`<th scope="col" aria-sort="${a.direction}">
    <button id="${Nt(a.id)}" type="button">${Nt(r)} \u2195</button></th>`:`<th scope="col">${Nt(r)}</th>`).join("")}</tr></thead>
    <tbody>${o.map(r=>`<tr>${r.map(n=>`<td ${n.numeric?"data-number":""}>${n.html??Nt(n)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;var ka=(t,e,o)=>t.map((a,r)=>Math.round(a*(1-o)+e[r]*o)),ds=t=>t.map(e=>(e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4)).reduce((e,o,a)=>e+o*[.2126,.7152,.0722][a],0),Ca=(t,e)=>{let o=ds(t),a=ds(e);return(Math.max(o,a)+.05)/(Math.min(o,a)+.05)},Ea=t=>"#"+t.map(e=>e.toString(16).padStart(2,"0")).join("");function jl(t){if(!/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(t))throw new TypeError("Expected RGB hex color");let e=t.length===4?t.slice(1).split("").map(u=>u+u).join(""):t.slice(1),o=[0,2,4].map(u=>parseInt(e.slice(u,u+2),16)),a=[23,39,70],r=[255,255,255],n=Ca(o,a)>=Ca(o,r)?a:r,s=ka(o,r,.12),c=ka(o,[0,0,0],.07),d=n===a?r:[0,0,0];for(let u=0;u<80&&Ca(s,n)<4.6;u++)s=ka(s,d,.04);for(let u=0;u<80&&Ca(c,n)<4.6;u++)c=ka(c,d,.04);return{base:Ea(o),highlight:Ea(s),shade:Ea(c),ink:Ea(n)}}function us(t){let e=jl(t);return`--record-base:${e.base};--record-highlight:${e.highlight};--record-shade:${e.shade};--record-solid-ink:${e.ink}`}function Sa(t){let e=Lt(t,-Ge(at(t))),a=at(Lt(e,3)).getUTCFullYear(),r=Kl(`${a}-01-04`);return{start:e,end:Lt(e,6),number:1+Math.round((at(e)-at(r))/6048e5),year:a}}function Kl(t){return Lt(t,-Ge(at(t)))}var ps=t=>t.originalWorkoutName||t.name||t.sourceFitName||t.rawName||"",br=t=>t.subSport==="strengthTraining"||t.type==="strength"?"strength":t.sport||(t.type==="run"?"running":t.type||"unknown");var Je=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Yl=new Map([["strength","--sport-strength"],["running","--sport-running"],["cycling","--sport-cycling"]]),Zl=t=>us(getComputedStyle(document.documentElement).getPropertyValue(Yl.get(t)||"--sport-other").trim()),hs=(t,e,{selectedActivityId:o,w:a,sports:r,duration:n,date:s,time:c,i18n:d,action:u})=>{let p=Zl(br(t)),h=`<button class="workout-card ${e?"compact":""}" style="${p}" data-workout="${Je(t.id)}" aria-pressed="${t.id===o}"><strong>${Je(ps(t)||a("unnamed"))}</strong><span>${Je(r(br(t)))} \xB7 ${Je(n(t))}</span>${e?"":`<span>${Je(t.date?s(t.date):a("undated"))} ${Je(c(t))}${t.type==="run"&&typeof t.distanceKm=="number"?" \xB7 "+Je(new Intl.NumberFormat(d.language,{maximumFractionDigits:2,style:"unit",unit:"kilometer"}).format(t.distanceKm)):""}</span>`}</button>`;return u?`<div class="overview-comparable" style="${p}">${h}${u}</div>`:h};function ms(t,e,o){let a=t.timerDurationSec??(t.durationMin==null?null:t.durationMin*60);return a==null?e("unavailable"):new Intl.NumberFormat(o,{maximumFractionDigits:1,style:"unit",unit:"minute"}).format(a/60)}var be=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function fs({start:t,weekActivities:e,card:o,w:a,i18n:r}){let n=Sa(t),s=Array.from({length:7},(d,u)=>Lt(t,u)),c=d=>co(d,r.language);return`  <section aria-labelledby="week-heading"><div class="section-heading workout-toolbar"><div><h2 id="week-heading">${be(a("week",{number:n.number,year:n.year}))}</h2><p>${be(c(t))} \u2013 ${be(c(n.end))}</p></div><div class="timeline-tools"><button id="week-prev" aria-label="${be(a("previous"))}">\u2190</button><button id="week-today">${be(a("current"))}</button><button id="week-next" aria-label="${be(a("next"))}">\u2192</button><button id="week-calendar" type="button" aria-label="${be(a("chooseWeek"))}" aria-haspopup="dialog" aria-controls="calendar">\u25A6</button><input id="week-date" type="hidden" value="${t}"></div></div>
  <div class="workout-week">${s.map(d=>`<section class="workout-day ${d===To()?"is-today":""}"><h3>${be(new Intl.DateTimeFormat(r.language,{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}).format(at(d)))}</h3>${e.filter(u=>u.date===d).map(u=>o(u,!0)).join("")||`<span class="workout-no-data">${be(a("noImports"))}</span>`}</section>`).join("")}</div>
  </section>`}function gs(t,{start:e,i18n:o,onChange:a}){let r=s=>a(Sa(s).start);t.querySelector("#week-prev").onclick=()=>r(Lt(e,-7)),t.querySelector("#week-next").onclick=()=>r(Lt(e,7)),t.querySelector("#week-today").onclick=()=>r(To());let n=t.querySelector("#week-date");n.oninput=()=>r(n.value),t.querySelector("#week-calendar").onclick=()=>{Do(n,o),document.querySelector("#calendar").onclose=()=>t.querySelector("#week-calendar")?.focus()}}var za={base:1,steps:[1,2,5]},Xl=[1,2,5,10,15,20,30,60,120,180,240,300,600,900,1200,1800,3600],Gl={base:1,steps:[1,2,2.5,5]},Jl={base:.001,steps:[1,2.5,5]},Ql={volume:{base:1,steps:[1,2.5,5]},bpm:za,breaths:za,W:{base:1,steps:[1,2.5,5]},pace:{base:5,steps:[1,2,3,6]},distance:{base:10,steps:[1,2,5]}};function vs(t,{base:e,steps:o},a=!1){let r=Math.max(0,Math.floor(Math.log10(t/e))),n=[Math.max(0,r-1),r,r+1].flatMap(s=>o.map(c=>Number((c*e*10**s).toPrecision(12))));return Math.min(...n.filter(s=>s>=t&&(!a||Number.isInteger(s))))}function tc(t){let e=Xl.find(a=>a>=t),o=[2,3,4,6,8,12,24].find(a=>a*3600>=t);return e??3600*(o??vs(t/3600,za))}function bs(t,{metric:e,unit:o,zero:a=!1,height:r,locale:n,formatTime:s}){let c=1/0,d=-1/0;for(let I of t)Number.isFinite(I)&&(c=Math.min(c,I),d=Math.max(d,I));if(c===1/0)return null;a&&(c=Math.min(c,0),d=Math.max(d,0));let u=o==="kg"&&(Math.max(Math.abs(c),Math.abs(d))>=1||c===d&&c===0),p=o==="kg"?u?Gl:Jl:Ql[o]??za;if(c===d){let I=o==="time"&&e!=="setDuration"&&c>=60?60:p.base,U=Math.max(I,Math.abs(c)*.01);a||(c=c>=0?Math.max(0,c-U):c-U),d+=U}let h=Math.max(2,Math.min(6,Math.floor(r/36))),v=d-c,m=o==="time"?tc:I=>vs(I,p,u),w=m(v/h*(u?.95:1)),k=(u||o==="time"&&v>=180)&&c===0&&h===5?m(v/6):w,b=k*6===v?Math.min(k,w):w,A=Math.floor(c/b),$=Math.ceil(d/b),P=Array.from({length:$-A+1},(I,U)=>Number(((A+U)*b).toPrecision(15))),q=new Intl.NumberFormat(n,{maximumFractionDigits:6}),Y=o==="pace"||o==="time"?s:o==="distance"?I=>q.format(I/1e3):I=>q.format(I);return{min:P[0],max:P.at(-1),step:b,ticks:P,format:Y}}function wr(t){let e=t.startTime;if(typeof e!="string"||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(e))return null;try{at(e.slice(0,10))}catch{return null}let o=Date.parse(e);return Number.isFinite(o)?o:null}var we=t=>String(t??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);var ec=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"});function oc(t,e){let o=wr(e),a=o!==null?ec.format(o).split(":").map(Number):[12,0,0];return pr(t,e.date)-1+(a[0]*3600+a[1]*60+a[2])/86400}var yr=new WeakMap;function ac(t,e,o,a){return yr.has(t)||yr.set(t,[0,1].map(r=>{let n=t.filter(v=>(v.axis??0)===r);if(!n.length)return null;let s=n.flatMap(v=>v.points.flatMap(m=>e?m.sets.map(w=>v.setReading(w).value):[m.value])),{metric:c,unit:d,tick:u}=n[0],p=bs(s,{metric:c,unit:d,zero:e,height:o,locale:a,formatTime:u});if(!p)return null;let h=p.ticks.map(p.format);return{...p,labels:h,gutter:Math.max(...h.map(v=>v.length))*7+8}})),yr.get(t)}function rc(t,e,o,a,r){let n=t.reduce((p,h)=>p+h.sets.length,0),s=Math.min(r,(a-o)*.75/Math.max(1,n)),c=Math.min(6,s/3),d=t.filter(p=>p.sets.length).map(p=>({point:p,width:p.sets.length*s,anchor:e(p.row)})),u=o;for(let p of d)p.start=Math.max(u,p.anchor-p.width/2),u=p.start+p.width+c;u=a;for(let p=d.length-1;p>=0;p--){let h=d[p];h.start=Math.min(h.start,u-h.width),u=h.start-c}return new Map(d.map(p=>[p.point,{...p,step:s}]))}function ws(t,{series:e,window:o,locale:a,label:r,missing:n,sets:s=!1}){let{from:c,to:d,length:u}=o,p=Math.max(280,t.clientWidth),h=250,v=25,m=211,w=e.length>1&&e.some(_=>_.axis===1),k=ac(e,s,m-v,a),b=Math.max(s?43:62,k[0]?.gutter??0),A=p-(w?Math.max(62,k[1]?.gutter??0):12),$=A-b,P=_=>b+oc(c,_)*$/u,q=new Intl.DateTimeFormat(a,{day:"numeric",month:"short",timeZone:"UTC"}),Y=_=>q.format(at(_)),I=e.map(_=>({..._,points:_.points.filter(B=>B.row.date>=c&&B.row.date<=d)})),U=(_,B=0)=>{let{min:V,max:dt}=k[B];return m-(_-V)/(dt-V)*(m-v)},ct=Math.min(u,Math.max(2,Math.floor($/83))),Et=Array.from({length:ct},(_,B)=>{let V=Math.round(B*(u-1)/Math.max(1,ct-1)),dt=b+(V+.5)/u*$;return`<text x="${Math.max(b+14,Math.min(A-17,dt))}" y="238" text-anchor="middle">${we(Y(Lt(c,V)))}</text>`}).join(""),nt=I.some(_=>_.points.some(B=>s?B.sets.length:Number.isFinite(B.value)||B.coverage==="partial")),de=k[0]?0:1,Qt=k.map((_,B)=>_?_.ticks.map((V,dt)=>{let St=U(V,B);return(B===de?`<line class="pa-grid" x1="${b}" x2="${A}" y1="${St}" y2="${St}"/>`:"")+`<text data-axis="${B}" data-value="${V}" x="${B?A+5:b-5}" y="${St+4}" text-anchor="${B?"start":"end"}">${we(_.labels[dt])}</text>`}).join(""):"").join(""),bt=[];function ht(_,B){return`<g class="pa-mark" tabindex="0" role="button" data-reading="${bt.push(B)-1}" aria-label="${we(B)}"><title>${we(B)}</title>${_}</g>`}let Rt=new Intl.DateTimeFormat(a,{timeZone:"Europe/Prague",hour:"numeric",minute:"2-digit",second:"2-digit"}),wt=ur(a),Ot=(_,B)=>{let V=wr(_.row);return wt(_.row.date)+(V===null?"":" "+Rt.format(V))+" \xB7 "+B.label},yt=I.map(_=>{let B=_.axis??0,V=_.points,dt=s?rc(V,P,b,A,_.setLabelWidth):null,St=null;return`<g style="--pa-series:${_.color}">`+V.map(mt=>{let ue=P(mt.row),po=Ot(mt,_);if(s&&mt.sets.length){let{start:_e,step:Qe,width:$a}=dt.get(mt);return`<path class="pa-anchor" d="M${_e+$a/2},${m} L${ue},${m+7}"/>`+mt.sets.map((La,Aa)=>{let Er=_e+Aa*Qe,Te=_.setReading(La),Io=Number.isFinite(Te.value),Sr=k[0]?U(0):m,zr=Io?U(Te.value):m+8,$r=Io?Math.min(Sr,zr)-(Te.value===0?2:0):m+1,Ss=Io?Math.max(2,Math.abs(Sr-zr)):7,Lr=_.setLabel(La,Te),zs=`<rect class="${Io?Te.basis==="total"||Te.basis==="measured"?"pa-bar":"pa-load-unresolved":"pa-unknown"}" x="${Er}" y="${$r}" width="${Math.max(.2,Qe*.92)}" height="${Ss}" opacity="${1-Aa%4*.15}"/>`+(Qe>=Math.max(12,String(Lr??"\u2013").length*6)?`<text class="pa-reps" x="${Er+Qe/2}" y="${Math.min(m,$r)-5}" text-anchor="middle">${we(Lr??"\u2013")}</text>`:"");return ht(zs,`${po} \xB7 ${_.setText(La,Aa,mt.occurrence,Te)}`)}).join("")}if(!s&&Number.isFinite(mt.value)){let _e=U(mt.value,B),Qe=_.tick(mt.value),$a=St&&(!_.comparable||_.comparable(St.point,mt))?`<line class="pa-line" x1="${St.x}" y1="${St.y}" x2="${ue}" y2="${_e}"/>`:"";St={x:ue,y:_e,point:mt};let Cr=V.length<=Math.floor($/70)&&e.length===1?`<text x="${Math.max(b+21,Math.min(A-21,ue))}" y="${_e-9}" text-anchor="middle">${we(Qe)}</text>`:"";return $a+ht(`<circle class="pa-point" cx="${ue}" cy="${_e}" r="4"/>`+Cr,`${po} \xB7 ${_.readPoint?.(mt)??_.read(mt.value)}`)}St=null;let Po=mt.coverage==="partial"?`<rect class="pa-unscaled" x="${ue-3}" y="${m+3}" width="6" height="6"/>`:`<circle class="pa-unknown" cx="${ue}" cy="${m+6}" r="3"/>`;return ht(Po,`${po} \xB7 ${mt.note??n}`)}).join("")+"</g>"}).join("");t.innerHTML=`<svg width="100%" height="${h}" viewBox="0 0 ${p} ${h}" role="group" aria-label="${we(r)}">${Qt}${Et}${yt}</svg>
  <p class="chart-reading pa-reading" aria-live="polite">${nt?"&nbsp;":we(n)}</p>`;let f=t.querySelector(".pa-reading"),C=[...t.querySelectorAll("[data-reading]")],D=_=>{f.textContent=bt[_.dataset.reading]},X=t.querySelector("svg");X.onclick=_=>{if(_.target.closest("[data-reading]"))return;let B,V=12;for(let dt of C){let{left:St,right:mt,top:ue,bottom:po}=dt.firstElementChild.getBoundingClientRect(),Po=Math.hypot(Math.max(St-_.clientX,_.clientX-mt,0),Math.max(ue-_.clientY,_.clientY-po,0));Po<V&&(B=dt,V=Po)}B&&D(B)};for(let[_,B]of C.entries())B.onfocus=B.onpointerenter=B.onclick=()=>D(B),B.onkeydown=V=>{let dt={ArrowLeft:_-1,ArrowRight:_+1,Home:0,End:C.length-1}[V.key];C[dt]&&(V.preventDefault(),C[dt].focus()),["Enter"," "].includes(V.key)&&(V.preventDefault(),D(B))}}var ic=["en-US","cs-CZ"];function ys(t,e){return ic.includes(t)?t:(e?.[0]?.toLowerCase()||"").startsWith("cs")?"cs-CZ":"en-US"}function xs(){try{return localStorage.getItem("ht.locale")}catch{return null}}function ks(t){try{localStorage.setItem("ht.locale",t)}catch{}}var xr=[["appearance","Theme and appearance","Motiv a vzhled","Use the shared appearance preference.","Pou\u017Eijte spole\u010Dnou p\u0159edvolbu vzhledu."],["tokens","Design tokens","Tokeny vzhledu","Hybrid Training roles drive native and Core components.","Role Hybrid Training \u0159\xEDd\xED nativn\xED komponenty i komponenty Core."],["typography","Typography","Typografie","Use the shared type scale and readable hierarchy.","Pou\u017E\xEDvejte spole\u010Dnou typografickou \u0161k\xE1lu a \u010Ditelnou hierarchii."],["layout","Layout utilities","N\xE1stroje rozvr\u017Een\xED","Compose stacks, clusters, grids, splits and flanks.","Skl\xE1dejte sloupce, skupiny, m\u0159\xED\u017Eky a rozd\u011Blen\xE9 plochy."],["icons","Icons","Ikony","Give icon-only actions a localized accessible name.","Akce tvo\u0159en\xE9 ikonou opat\u0159ete lokalizovan\xFDm p\u0159\xEDstupn\xFDm n\xE1zvem."],["actions","Actions and buttons","Akce a tla\u010D\xEDtka","Name the command and use the intent appropriate to its consequences.","Pojmenujte p\u0159\xEDkaz a rozli\u0161te akci podle jej\xEDch d\u016Fsledk\u016F."],["controls","Form controls","Ovl\xE1dac\xED prvky formul\xE1\u0159\u016F","Label controls and associate help with the field.","Pojmenujte prvky a p\u0159i\u0159a\u010Fte n\xE1pov\u011Bdu k poli."],["selects","Select and searchable select","V\xFDb\u011Br a vyhled\xE1v\xE1n\xED","Use Core Select for short choices and AppSelect for searchable choices.","Pro kr\xE1tk\xE9 seznamy pou\u017Eijte Core Select, pro vyhled\xE1v\xE1n\xED AppSelect."],["dates","Calendar and date ranges","Kalend\xE1\u0159 a rozsahy dat","Use the shared calendar and validate date order with the form.","Pou\u017Eijte spole\u010Dn\xFD kalend\xE1\u0159 a ov\u011B\u0159te po\u0159ad\xED dat ve formul\xE1\u0159i."],["navigation","Navigation and selection","Navigace a v\xFDb\u011Br","Use links for destinations and pressed states for local selection.","Pro c\xEDle pou\u017Eijte odkazy a pro m\xEDstn\xED v\xFDb\u011Br stav stisknut\xED."],["overlays","Dialogs and overlays","Dialogy a p\u0159ekryvn\xE9 prvky","Return focus to the trigger or a meaningful fallback.","Vra\u0165te fokus na spou\u0161t\u011B\u010D nebo vhodn\xFD n\xE1hradn\xED prvek."],["feedback","Feedback and application states","Odezva a stavy aplikace","Distinguish empty, unavailable, partial, busy and error states.","Rozli\u0161ujte pr\xE1zdn\xE9, nedostupn\xE9, \u010D\xE1ste\u010Dn\xE9, prob\xEDhaj\xEDc\xED a chybov\xE9 stavy."],["metrics","Cards and metrics","Karty a metriky","Keep labels, values, units and provenance together.","Udr\u017Eujte popisky, hodnoty, jednotky i p\u016Fvod pohromad\u011B."],["tables","Tables, filters and pagination","Tabulky, filtry a str\xE1nkov\xE1n\xED","Use semantic columns and announce result changes.","Pou\u017E\xEDvejte s\xE9mantick\xE9 sloupce a oznamujte zm\u011Bny v\xFDsledk\u016F."],["analytics","Analytical data","Analytick\xE1 data","Changes show direction, with outcome left to interpretation.","Zm\u011Bny vyjad\u0159uj\xED sm\u011Br, jejich v\xFDznam z\u016Fst\xE1v\xE1 k interpretaci."],["domain","Training domain","Tr\xE9ninkov\xE1 dom\xE9na","Retain the training models and their shared rendering.","Zachovejte tr\xE9ninkov\xE9 modely a jejich spole\u010Dn\xE9 vykreslen\xED."]],Cs={en:{title:"Design System",nav:"Gallery sections",skip:"Skip to content",language:"Language",theme:"Appearance",light:"Light",dark:"Dark",system:"System",save:"Save changes",cancel:"Cancel",compare:"Compare workouts",remove:"Delete file",close:"Close",working:"Saving",input:"Period name",search:"Search exercises",emptySearch:"No matching exercises.",choice:"Choose an exercise",sport:"Activity type",all:"All activities",running:"Running",strength:"Strength training",bike:"Cycling",squat:"Barbell squat",press:"Dumbbell bench press",row:"Seated cable row",notes:"Training notes",checked:"Include archived files",switch:"Show physiological data",views:"Summary scope",start:"First day",end:"Last day",pick:"Choose a date",previousMonth:"Previous month",nextMonth:"Next month",invalid:"Enter a name and a valid date range.",saved:"Sample period saved.",overview:"Overview",details:"Details",recorded:"Recorded",corrected:"Corrected",effective:"Effective",derived:"Derived",dialog:"Open information dialog",dialogTitle:"About the sample",example:"This example uses synthetic data.",confirm:"Permanently delete this file?",consequence:"The sample archive will no longer contain this original.",deleted:"Sample file removed.",more:"More information",error:"Activities could not be loaded.",retry:"Retry",ready:"Activities loaded.",loading:"Loading activities\u2026",none:"No activities yet.",noPeriod:"No recorded data in this period.",missing:"Heart-rate measurements unavailable.",partial:"Partial coverage \xB7 2 of 3 sets",sync:"Synchronization pending",volume:"Training volume",distance:"Distance",pace:"Pace",current:"Current",reference:"Reference",change:"Change",metric:"Measurement",history:"Workout History",files:"Imported Files",activity:"Activity",duration:"Duration",source:"Acquisition source",actions:"Actions",menu:"Actions for",origin:"Manual import",noMatch:"No matching activities.",unavailable:"Unavailable",access:"Editing access",readOnly:"Read-only",signedIn:"Authenticated example",download:"Inspect original",week:"Week",minutes:"min",noImports:"No imports",unnamed:"Unnamed",undated:"Undated",set:"Set",reps:"reps",next:"Next week",previous:"Previous week",today:"This week",chooseWeek:"Choose week",note:"Changes are local to this gallery.",active:"Active filter",finished:"Processed",typographyHeading:"Section heading",typographyText:"Body text",typographyLabel:"Field label"},cs:{title:"Design syst\xE9m",nav:"Sekce galerie",skip:"P\u0159esko\u010Dit na obsah",language:"Jazyk",theme:"Vzhled",light:"Sv\u011Btl\xFD",dark:"Tmav\xFD",system:"Syst\xE9mov\xFD",save:"Ulo\u017Eit zm\u011Bny",cancel:"Zru\u0161it",compare:"Porovnat tr\xE9ninky",remove:"Smazat soubor",close:"Zav\u0159\xEDt",working:"Ukl\xE1d\xE1n\xED",input:"N\xE1zev tr\xE9ninkov\xE9ho obdob\xED",search:"Vyhledat cvik",emptySearch:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED cviky.",choice:"Vyberte cvik",sport:"Typ aktivity",all:"V\u0161echny aktivity",running:"B\u011Bh",strength:"Silov\xFD tr\xE9nink",bike:"Cyklistika",squat:"D\u0159ep s velkou \u010Dinkou",press:"Tlaky s jednoru\u010Dkami na lavici",row:"P\u0159\xEDtahy kladky vsed\u011B",notes:"Tr\xE9ninkov\xE9 pozn\xE1mky",checked:"Zahrnout archivovan\xE9 soubory",switch:"Zobrazit fyziologick\xE1 m\u011B\u0159en\xED",views:"Rozsah p\u0159ehledu",start:"Prvn\xED den obdob\xED",end:"Posledn\xED den obdob\xED",pick:"Vybrat datum",previousMonth:"P\u0159edchoz\xED m\u011Bs\xEDc",nextMonth:"N\xE1sleduj\xEDc\xED m\u011Bs\xEDc",invalid:"Zadejte n\xE1zev a platn\xFD rozsah dat.",saved:"Uk\xE1zkov\xE9 obdob\xED bylo ulo\u017Eeno.",overview:"P\u0159ehled",details:"Podrobnosti",recorded:"Zaznamenan\xE9",corrected:"Opraven\xE9",effective:"Efektivn\xED",derived:"Odvozen\xE9",dialog:"Otev\u0159\xEDt informa\u010Dn\xED dialog",dialogTitle:"O uk\xE1zce",example:"Tato uk\xE1zka pou\u017E\xEDv\xE1 syntetick\xE1 data.",confirm:"Trvale smazat tento soubor?",consequence:"Uk\xE1zkov\xFD archiv u\u017E nebude obsahovat tento origin\xE1l.",deleted:"Uk\xE1zkov\xFD soubor byl odstran\u011Bn.",more:"Dal\u0161\xED informace",error:"Aktivity se nepoda\u0159ilo na\u010D\xEDst.",retry:"Zkusit znovu",ready:"Aktivity byly na\u010Dteny.",loading:"Na\u010D\xEDt\xE1n\xED aktivit\u2026",none:"Zat\xEDm \u017E\xE1dn\xE9 aktivity.",noPeriod:"V tomto obdob\xED nejsou \u017E\xE1dn\xE1 data.",missing:"M\u011B\u0159en\xED srde\u010Dn\xED frekvence nejsou k dispozici.",partial:"\u010C\xE1ste\u010Dn\xE9 pokryt\xED \xB7 2 ze 3 s\xE9ri\xED",sync:"\u010Cek\xE1 na synchronizaci",volume:"Tr\xE9ninkov\xFD objem",distance:"Vzd\xE1lenost",pace:"Tempo",current:"Aktu\xE1ln\xED tr\xE9nink",reference:"Referen\u010Dn\xED tr\xE9nink",change:"Zm\u011Bna",metric:"M\u011B\u0159en\xED",history:"Historie tr\xE9nink\u016F",files:"Importovan\xE9 soubory",activity:"Aktivita",duration:"D\xE9lka trv\xE1n\xED",source:"Zdroj souboru",actions:"Akce",menu:"Akce pro",origin:"Ru\u010Dn\xED import",noMatch:"\u017D\xE1dn\xE9 odpov\xEDdaj\xEDc\xED aktivity.",unavailable:"Nedostupn\xE9",access:"P\u0159\xEDstup k \xFAprav\xE1m",readOnly:"Pouze pro \u010Dten\xED",signedIn:"P\u0159\xEDklad p\u0159ihl\xE1\u0161en\xE9ho u\u017Eivatele",download:"Prohl\xE9dnout origin\xE1l",week:"T\xFDden",minutes:"min",noImports:"Bez import\u016F",unnamed:"Bez n\xE1zvu",undated:"Bez data",set:"S\xE9rie",reps:"opakov\xE1n\xED",next:"Dal\u0161\xED t\xFDden",previous:"P\u0159edchoz\xED t\xFDden",today:"Tento t\xFDden",chooseWeek:"Vybrat t\xFDden",note:"Zm\u011Bny plat\xED jen v t\xE9to galerii.",active:"Aktivn\xED filtr",finished:"Zpracov\xE1no",typographyHeading:"Nadpis sekce",typographyText:"Z\xE1kladn\xED text",typographyLabel:"Popisek pole"}};var ye=[{id:"tempo",workoutName:"Tempo Run",name:"Tempo Run",type:"run",date:"2026-11-12",durationMin:44.5,sport:"running"},{id:"deadlift",workoutName:"Deadlift",name:"Deadlift",type:"strength",date:"2026-11-10",durationMin:52,sport:"strength"},{id:"ride",workoutName:"Easy Ride",name:"Easy Ride",type:"cycling",date:"2026-11-09",durationMin:36,sport:"bike"}],uo=[...ye],jt=ys(xs(),navigator.languages),kr,E=t=>document.getElementById(t),nc=["--canvas","--surface","--text","--muted","--line","--action","--focus","--danger","--selection","--sport-running","--analytics-hr"];function Es(){kr?.abort(),E("calendar").close(),kr=new AbortController;let{signal:t}=kr,e=(f,C,D)=>f.addEventListener(C,D,{signal:t}),o=(f,C)=>e(E(f),"click",C),a=jt==="cs-CZ",r=Cs[a?"cs":"en"],n=new Intl.NumberFormat(jt,{maximumFractionDigits:2}),s=(f,C)=>new Intl.NumberFormat(jt,{style:"unit",unit:C,maximumFractionDigits:2}).format(f);document.documentElement.lang=jt,E("skip").textContent=r.skip,E("masthead").innerHTML=`<div><p>Hybrid Training</p><h1>${r.title}</h1></div>
    <div class="wa-cluster"><wa-select id="language" label="${r.language}" value="${jt}">
      <wa-option value="en-US">English</wa-option><wa-option value="cs-CZ">\u010Ce\u0161tina</wa-option></wa-select>
    <wa-select id="appearance-control" label="${r.theme}" value="${gr.value}">
      ${["light","dark","system"].map(f=>`<wa-option value="${f}">${r[f]}</wa-option>`).join("")}</wa-select></div>`,E("sections").setAttribute("aria-label",r.nav),E("sections").innerHTML=xr.map(([f,C,D])=>`<a href="#${f}" data-section="${f}">${a?D:C}</a>`).join("");let c=(f,C)=>`<div class="ht-field"><label for="${f}">${r[f]}</label><div class="wa-flank:end">
    <input id="${f}" value="${C}" inputmode="numeric" placeholder="YYYY-MM-DD" aria-describedby="form-alert">
    <wa-button type="button" class="calendar-trigger" data-date-field="${f}" aria-label="${r.pick} \xB7 ${r[f]}">\u25A6</wa-button></div></div>`,d=f=>`<wa-select id="${f}" label="${r.sport}" value="all">${["all","running","strength","bike"].map(C=>`<wa-option value="${C}">${r[C]}</wa-option>`).join("")}</wa-select>`,u=(f,C,D="")=>`<div id="${f}" class="ht-table-scroll ${D}" role="region" aria-label="${C}" tabindex="0"></div>`,p=(f,C,D)=>`<wa-card class="metric"><div class="wa-stack wa-gap-2xs"><span>${f}</span>
    <strong>${C}</strong><small>${D}</small></div></wa-card>`,h=(f,C,D,X=!1)=>`<wa-dialog id="${f}" label="${C}" ${X?"":"light-dismiss"}>
    <p>${D}</p><div slot="footer" class="wa-cluster">${Ct(r.cancel,"secondary",{id:f+"-cancel"})}
    ${Ct(X?r.remove:r.close,X?"destructive":"primary",{id:f+"-confirm"})}</div></wa-dialog>`,v={appearance:`<wa-callout><strong>${r.theme}</strong><br>${r.light} \xB7 ${r.dark} \xB7 ${r.system}</wa-callout>`,tokens:`<div class="wa-grid">${nc.map(f=>`<div class="token"><span style="background:var(${f})"></span><code>${f}</code></div>`).join("")}</div>`,typography:`<div class="wa-stack wa-gap-xs"><h3>${r.typographyHeading}</h3><span>${r.typographyText}</span><small>${r.typographyLabel}</small><code>12.50 km</code></div>`,layout:`<div class="wa-stack"><div class="wa-split layout-example"><strong>${r.history}</strong>${Ct(r.compare,"contextual",{href:"#analytics"})}</div>
      <div class="wa-grid"><div class="layout-example">${r.current}</div><div class="layout-example">${r.reference}</div></div>
      <div class="wa-flank:start layout-example"><wa-badge>FIT</wa-badge><span>${r.files}</span></div></div>`,icons:`<div class="wa-cluster">${Ct(r.compare,"contextual",{id:"icon-example",icon:fr.compare})}
      <wa-tooltip for="icon-example">${r.compare}</wa-tooltip><span id="icon-feedback" role="status"></span></div>`,actions:`<div class="wa-stack"><div class="wa-cluster">${Ct(r.save,"primary",{id:"demo-save"})}${Ct(r.cancel,"secondary",{id:"demo-cancel"})}
      ${Ct(r.compare,"contextual",{href:"#analytics"})}${Ct(r.remove,"destructive",{id:"remove-example"})}
      ${Ct(r.save,"primary",{disabled:!0,id:"disabled-example"})}<span id="action-feedback" role="status"></span></div>
      <wa-switch id="access-control">${r.access}</wa-switch><div id="access-sample" class="wa-cluster"></div></div>`,controls:`<div class="wa-grid"><wa-input label="${r.input}" required></wa-input><wa-input label="${r.input}" value="2026" readonly></wa-input>
      <wa-textarea rows="2" label="${r.notes}"></wa-textarea><wa-checkbox checked>${r.checked}</wa-checkbox>
      <wa-switch>${r.switch}</wa-switch><wa-radio-group label="${r.views}" value="recorded">
      <wa-radio value="recorded">${r.recorded}</wa-radio><wa-radio value="effective">${r.effective}</wa-radio></wa-radio-group></div>`,selects:`<div class="wa-grid">${d("static-select")}<div class="ht-field"><label for="exercise-search">${r.search}</label><div id="searchable"></div></div></div>`,dates:`<form id="period" novalidate class="wa-stack"><div class="wa-grid"><wa-input id="period-name" name="name" label="${r.input}" required></wa-input>
      ${c("start","2026-11-01")}${c("end","2026-11-30")}</div><div class="wa-cluster">${Ct(r.cancel,"secondary",{id:"reset-period"})}
      <wa-button id="save-period" type="submit" variant="brand">${r.save}</wa-button></div><div id="form-alert" role="alert"></div><div id="form-status" role="status"></div></form>`,navigation:`<div class="wa-stack"><wa-tab-group><wa-tab slot="nav" panel="summary">${r.overview}</wa-tab><wa-tab slot="nav" panel="detail">${r.details}</wa-tab>
      <wa-tab-panel name="summary">${r.recorded}</wa-tab-panel><wa-tab-panel name="detail">${r.effective}</wa-tab-panel></wa-tab-group>
      <wa-button-group label="${r.views}"><wa-button aria-pressed="true" data-mode>${r.recorded}</wa-button><wa-button aria-pressed="false" data-mode>${r.effective}</wa-button></wa-button-group>
      <wa-details summary="${r.details}">${r.example}</wa-details><wa-accordion><wa-accordion-item label="${r.notes}">${r.example}</wa-accordion-item></wa-accordion></div>`,overlays:`<div class="wa-cluster">${Ct(r.dialog,"secondary",{id:"open-info"})}${Ct(r.more,"secondary",{id:"popover-trigger"})}
      <wa-popover for="popover-trigger">${r.example}</wa-popover></div>
      ${h("info",r.dialogTitle,r.example)}${h("confirm",r.confirm,r.consequence,!0)}`,feedback:`<div class="wa-stack">
      <wa-callout variant="danger"><span role="alert">${r.error}</span> ${Ct(r.retry,"secondary",{id:"retry"})}</wa-callout>
      <div id="busy-example" role="status"></div><wa-skeleton effect="pulse" aria-hidden="true"></wa-skeleton>
      <wa-progress-bar value="66" aria-label="${r.sync}"></wa-progress-bar>
      <div class="wa-cluster"><wa-badge variant="neutral">${r.sync}</wa-badge><wa-badge variant="warning">${r.partial}</wa-badge></div>
      ${Ct(r.ready,"secondary",{id:"toast-example"})}<wa-toast id="toast"></wa-toast><wa-callout>${r.none}</wa-callout><wa-callout>${r.noPeriod}</wa-callout><wa-callout variant="warning">${r.missing}</wa-callout></div>`,metrics:`<div class="wa-grid">${p(r.volume,s(3420,"kilogram"),r.effective)}${p(r.distance,s(7.5,"kilometer"),r.recorded)}
      ${p(r.pace,"5:12 / km",r.derived)}</div>`,tables:`<div class="wa-stack"><h3>${r.history}</h3><div class="wa-grid"><wa-input id="filter" type="search" label="${r.activity}" clearable></wa-input>${d("sport-filter")}</div>
      <div id="applied" class="wa-cluster"></div>${u("history-table",r.history)}<div id="result-count" role="status"></div>
      <h3 id="files-heading" tabindex="-1">${r.files}</h3>${u("files-table",r.files,"file-table")}
      <wa-pagination id="pager" total="${uo.length}" page-size="2" format="compact" label="${r.files}"></wa-pagination><div id="file-status" role="status"></div></div>`,analytics:`<div class="wa-stack">${u("comparison-table",r.compare)}
      <div class="wa-cluster">${["recorded","corrected","effective","derived"].map(f=>`<wa-tag>${r[f]}</wa-tag>`).join("")}</div>
      <wa-callout variant="warning">${r.partial}</wa-callout><div id="trend-example" class="pa-chart"></div></div>`,domain:`<div class="wa-stack"><div id="activity-card"></div><div class="week-scroll" role="region" aria-label="${r.week}" tabindex="0" id="week-sample"></div></div>`};E("content").innerHTML=xr.map(([f,C,D,X,_])=>`<section id="${f}" tabindex="-1" aria-labelledby="${f}-heading">
    <header><h2 id="${f}-heading">${a?D:C}</h2><p>${a?_:X}</p></header>${v[f]}</section>`).join(""),E("content").classList.add("wa-stack"),e(E("language"),"change",f=>{jt=f.target.value,ks(jt),Es();let C=E("language");C.updateComplete.then(()=>{C.isConnected&&C.focus()})}),e(E("appearance-control"),"change",f=>{gr.set(f.target.value)}),e(document,"click",f=>{let C=f.composedPath().find(X=>X?.matches?.('a[href^="#"],wa-button[href^="#"]'));if(!C)return;let D=E(C.getAttribute("href").slice(1));D&&(f.preventDefault(),D.focus(),D.scrollIntoView({block:"start"}))}),E("searchable").append(dr({id:"exercise-search",label:r.search,placeholder:r.choice,options:["squat","press","row"].map(f=>({value:f,label:r[f]})),search:{label:r.search,empty:r.emptySearch,matches:(f,C)=>m(f.label).includes(m(C))}}));function m(f){return String(f??"").toLocaleLowerCase(jt).normalize("NFD").replace(/\p{M}/gu,"")}let w={language:jt,t:f=>r[f]};for(let f of document.querySelectorAll(".calendar-trigger"))e(f,"click",()=>Do(E(f.dataset.dateField),w));e(E("period"),"submit",f=>{f.preventDefault();let C=E("period-name"),D=E("start"),X=E("end"),_=dt=>{try{return at(dt),!0}catch{return!1}},B=[C,D,X],V=[!String(C.value??"").trim(),!_(D.value),!_(X.value)||D.value>X.value];B.forEach((dt,St)=>{dt.toggleAttribute("data-error",V[St]),V[St]?dt.setAttribute("aria-invalid","true"):dt.removeAttribute("aria-invalid")}),C.setCustomValidity(V[0]?r.invalid:""),E("form-alert").textContent=V.includes(!0)?r.invalid:"",E("form-status").textContent=V.includes(!0)?"":r.saved,V.includes(!0)&&B[V.indexOf(!0)].focus()}),o("reset-period",()=>{E("period").reset(),E("period-name").setCustomValidity("");for(let f of E("period").querySelectorAll("[data-error]"))f.removeAttribute("data-error"),f.removeAttribute("aria-invalid");E("form-alert").textContent=E("form-status").textContent=""});let k,b=vr(E("confirm"),{cancel:E("confirm-cancel"),confirm:E("confirm-confirm"),fallback:E("files-heading"),signal:t,async onConfirm(){k&&uo.splice(uo.findIndex(f=>f.id===k),1),I(),E("file-status").textContent=r.deleted}}),A=vr(E("info"),{cancel:E("info-cancel"),confirm:E("info-confirm"),signal:t,onConfirm(){}});o("open-info",()=>A(E("open-info"))),o("remove-example",()=>{k=void 0,b(E("remove-example"))});function $(){let f=E("access-control").checked;E("access-sample").innerHTML=`<wa-badge>${f?r.signedIn:r.readOnly}</wa-badge>
      ${f?Ct(r.save,"primary",{id:"auth-save"}):""}`}e(E("access-control"),"change",$),e(E("access-sample"),"click",f=>{f.target.id==="auth-save"&&(E("action-feedback").textContent=r.saved)}),$(),o("demo-save",()=>E("action-feedback").textContent=r.saved),o("demo-cancel",()=>E("action-feedback").textContent=r.cancel),o("icon-example",()=>E("icon-feedback").textContent=r.compare);let P=[...document.querySelectorAll("[data-mode]")];for(let f of P)e(f,"click",()=>P.forEach(C=>C.setAttribute("aria-pressed",String(C===f))));o("toast-example",()=>E("toast").create(r.ready,{variant:"success"})),o("retry",()=>{let f=E("busy-example"),C=E("retry");f.innerHTML=`<wa-spinner></wa-spinner> ${r.loading}`,C.loading=!0;let D=setTimeout(()=>{f.textContent=r.ready,C.loading=!1},750);t.addEventListener("abort",()=>clearTimeout(D),{once:!0})});let q;function Y(){let f=E("filter").value,C=E("sport-filter").value,D=ye.filter(X=>(C==="all"||X.sport===C)&&m(X.name).includes(m(f)));q!==void 0&&D.sort((X,_)=>(q?1:-1)*(X.durationMin-_.durationMin)),E("history-table").innerHTML=xa(r.history,[r.activity,r.sport,r.duration],D.map(X=>[X.name,r[X.sport],{html:Nt(s(X.durationMin,"minute")),numeric:!0}]),{column:2,id:"sort-duration",direction:q===void 0?"none":q?"ascending":"descending"}),E("result-count").textContent=D.length?n.format(D.length):r.noMatch,E("applied").innerHTML=C!=="all"?`<wa-tag removable>${r[C]}</wa-tag>`:""}e(E("filter"),"input",Y),e(E("sport-filter"),"change",Y),e(E("applied"),"wa-remove",()=>{E("sport-filter").value="all",Y(),E("sport-filter").focus()}),e(E("history-table"),"click",f=>{f.target.id==="sort-duration"&&(q=!q,Y(),E("sort-duration").focus())});function I(){let f=E("pager");f.total=uo.length;let C=Math.min(f.page||1,Math.max(1,Math.ceil(uo.length/2)));f.page=C;let D=uo.slice((C-1)*2,C*2).map(X=>[X.id+".fit",r.origin,{html:`<wa-dropdown data-file="${X.id}" placement="bottom-end">
      <wa-button slot="trigger" label="${r.menu} ${X.id}.fit" aria-label="${r.menu} ${X.id}.fit">\u22EF</wa-button>
      <wa-dropdown-item value="inspect">${r.download}</wa-dropdown-item><wa-dropdown-item value="delete" variant="danger">${r.remove}</wa-dropdown-item></wa-dropdown>`}]);E("files-table").innerHTML=xa(r.files,[r.activity,r.source,r.actions],D)}e(E("pager"),"wa-page-change",I),e(E("files-table"),"wa-select",f=>{let C=f.target.closest("wa-dropdown");C&&(f.detail.item.value==="delete"?(k=C.dataset.file,b(C.querySelector("[slot=trigger]"))):E("file-status").textContent=C.dataset.file+".fit")}),Y(),I();let U=f=>({html:Nt(f),numeric:!0});E("comparison-table").innerHTML=xa(r.compare,[r.metric,r.current,r.reference,r.change],[[r.volume,U(s(3420,"kilogram")),U(s(3210,"kilogram")),U("+"+s(210,"kilogram"))],[r.distance,U(s(7.5,"kilometer")),U(s(7.8,"kilometer")),U("\u2212"+s(.3,"kilometer"))],[r.pace,U("5:12 / km"),r.unavailable,"\u2014"]]);let ct=E("trend-example"),Et=f=>s(f,"kilogram"),nt=[{metric:"volume",unit:"volume",label:r.volume,tick:Et,read:Et,color:"var(--analytics-load)",points:[{row:ye[2],value:2900},{row:ye[1],coverage:"partial",note:r.partial},{row:ye[0],value:3420}]}],de=()=>ws(ct,{series:nt,window:{from:"2026-11-09",to:"2026-11-15",length:7},locale:jt,label:r.volume,missing:r.unavailable}),Qt,bt,ht=new ResizeObserver(()=>{Qt!==ct.clientWidth&&(Qt=ct.clientWidth,cancelAnimationFrame(bt),bt=requestAnimationFrame(de))});ht.observe(ct),t.addEventListener("abort",()=>{ht.disconnect(),cancelAnimationFrame(bt)},{once:!0});let Rt=(f,C)=>f==="week"?`${r.week} ${C.number} \xB7 ${C.year}`:f==="setLabel"?`${r.set} ${C.number}`:r[f]||f,wt=ye[0].id,Ot=(f,C)=>hs(f,C,{selectedActivityId:wt,w:Rt,sports:D=>r[D]||r.bike,duration:D=>ms(D,Rt,jt),date:D=>co(D,jt),time:()=>"",i18n:w});function yt(f){E("activity-card").innerHTML=Ot(ye.find(C=>C.id===wt),!1),E("week-sample").innerHTML=fs({start:f,weekActivities:ye,card:Ot,w:Rt,i18n:w}),gs(E("week-sample"),{start:f,i18n:w,onChange:yt})}e(E("week-sample"),"click",f=>{let C=f.target.closest("[data-workout]");if(C){wt=C.dataset.workout;for(let D of E("week-sample").querySelectorAll("[data-workout]"))D.setAttribute("aria-pressed",String(D.dataset.workout===wt));E("activity-card").innerHTML=Ot(ye.find(D=>D.id===wt),!1)}}),yt("2026-11-09"),E("content").setAttribute("aria-busy","false")}await Promise.all(["wa-select","wa-pagination","wa-dialog"].map(t=>customElements.whenDefined(t)));Es();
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
@awesome.me/webawesome/dist/chunks/chunk.BXKMHNCQ.js:
@awesome.me/webawesome/dist/chunks/chunk.DITA2S5A.js:
@awesome.me/webawesome/dist/chunks/chunk.GWSUX3V5.js:
@awesome.me/webawesome/dist/chunks/chunk.4ZAKP7NY.js:
@awesome.me/webawesome/dist/chunks/chunk.MQODJ75V.js:
@awesome.me/webawesome/dist/chunks/chunk.3NKIHICW.js:
@awesome.me/webawesome/dist/chunks/chunk.PX3HMKF7.js:
@awesome.me/webawesome/dist/chunks/chunk.3H2FQERJ.js:
@awesome.me/webawesome/dist/chunks/chunk.F25QOBDY.js:
@awesome.me/webawesome/dist/chunks/chunk.JATN5J6W.js:
@awesome.me/webawesome/dist/chunks/chunk.M22PYPNQ.js:
@awesome.me/webawesome/dist/chunks/chunk.HPULLNVR.js:
@awesome.me/webawesome/dist/chunks/chunk.DC5HFJMQ.js:
@awesome.me/webawesome/dist/chunks/chunk.NTHRIVL2.js:
@awesome.me/webawesome/dist/chunks/chunk.C3KOHXUM.js:
@awesome.me/webawesome/dist/chunks/chunk.Q4VQU45W.js:
@awesome.me/webawesome/dist/chunks/chunk.ZWQCGLB5.js:
@awesome.me/webawesome/dist/chunks/chunk.HS5AYC6E.js:
@awesome.me/webawesome/dist/chunks/chunk.DC6YZU3I.js:
@awesome.me/webawesome/dist/components/select/select.js:
@awesome.me/webawesome/dist/components/option/option.js:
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
@awesome.me/webawesome/dist/chunks/chunk.2LXKNNNE.js:
@awesome.me/webawesome/dist/chunks/chunk.4LIBWWJL.js:
@awesome.me/webawesome/dist/chunks/chunk.EZGTRBXB.js:
@awesome.me/webawesome/dist/chunks/chunk.KY5LT3GJ.js:
@awesome.me/webawesome/dist/chunks/chunk.U3YAHTUK.js:
@awesome.me/webawesome/dist/chunks/chunk.AP6XQJB6.js:
@awesome.me/webawesome/dist/components/dropdown/dropdown.js:
@awesome.me/webawesome/dist/components/dropdown-item/dropdown-item.js:
@awesome.me/webawesome/dist/chunks/chunk.HKHINDC2.js:
@awesome.me/webawesome/dist/chunks/chunk.RMZ7BVDM.js:
@awesome.me/webawesome/dist/chunks/chunk.SP42P4TE.js:
@awesome.me/webawesome/dist/chunks/chunk.VEDZJMXI.js:
@awesome.me/webawesome/dist/components/dialog/dialog.js:
@awesome.me/webawesome/dist/chunks/chunk.DJLBC7Q4.js:
@awesome.me/webawesome/dist/chunks/chunk.U6U6F4KE.js:
@awesome.me/webawesome/dist/components/tooltip/tooltip.js:
@awesome.me/webawesome/dist/chunks/chunk.O62ZPKPP.js:
@awesome.me/webawesome/dist/chunks/chunk.4R4TUZGE.js:
@awesome.me/webawesome/dist/components/popover/popover.js:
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
@awesome.me/webawesome/dist/chunks/chunk.ZY7BMFLO.js:
@awesome.me/webawesome/dist/chunks/chunk.XLATYKDG.js:
@awesome.me/webawesome/dist/chunks/chunk.HJCFTRPZ.js:
@awesome.me/webawesome/dist/chunks/chunk.YQNBAO2Z.js:
@awesome.me/webawesome/dist/chunks/chunk.D44CHHM4.js:
@awesome.me/webawesome/dist/components/pagination/pagination.js:
@awesome.me/webawesome/dist/components/tag/tag.js:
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
lit-html/directives/unsafe-html.js:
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
