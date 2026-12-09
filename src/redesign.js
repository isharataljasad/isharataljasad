/* Researcher's Compass: visual shell and library navigation.
 * The original educational data and interactive tools remain in baseline.html.
 */
D['/src/data/researchCatalog.js']=function(require,module,exports){
  const item=(id,name,en,summary,group)=>({id,name,en,summary,group});
  exports.catalog=[
    {id:'quantitative',name:'البحث الكمي',en:'Quantitative Research',tone:'mint',lead:'القياس والعلاقات والأثر',description:'استكشف تصميمات تساعدك على وصف الظواهر، وفحص العلاقات، ودراسة أثر التدخلات.',items:[
      item('survey','البحث المسحي','Survey Research','وصف خصائص مجتمع الدراسة واتجاهاته من خلال بيانات تجمع من عينة مناسبة.','البحوث الوصفية والعلاقات'),
      item('correlational','البحث الارتباطي','Correlational Research','فحص اتجاه العلاقات بين المتغيرات وقوتها، مع مراعاة حدود الاستنتاج السببي.','البحوث الوصفية والعلاقات'),
      item('experimental','البحث التجريبي الحقيقي','True Experimental Research','دراسة أثر تدخل مع التعيين العشوائي والضبط الملائم.','البحوث التجريبية'),
      item('quasi-experimental','البحث شبه التجريبي','Quasi-Experimental Research','دراسة أثر تدخل دون تعيين عشوائي للمشاركين أو الوحدات، وتتناول الوحدة التصاميم قبل التجريبية وحدودها.','البحوث التجريبية'),
      item('longitudinal','الدراسات الطولية','Longitudinal Studies','دراسة التغير عبر الزمن.','البحوث الزمنية والتتبعية'),
      item('cross-sectional','الدراسات المستعرضة','Cross-Sectional Studies','دراسة الظاهرة في نقطة أو فترة زمنية محددة.','البحوث الزمنية والتتبعية')]
    },
    {id:'qualitative',name:'البحث النوعي',en:'Qualitative Research',tone:'lilac',lead:'السياق والخبرة والمعنى',description:'خمسة مداخل مستقلة لفهم الظواهر والخبرات في سياقاتها، دون مستويات وسيطة.',items:[
      item('naturalistic','البحث الطبيعي','Naturalistic Inquiry','دراسة الظواهر وفهمها في سياقاتها الطبيعية.'),
      item('ethnographic','المنهج الإثنوجرافي','Ethnography','فهم ثقافة الجماعات وممارساتها وأنماطها المشتركة.'),
      item('phenomenological','المنهج الظاهراتي','Phenomenology','فهم الخبرات المعيشة والمعاني المرتبطة بها.'),
      item('grounded-theory','النظرية المجذّرة','Grounded Theory','بناء نظرية تفسيرية انطلاقًا من البيانات.'),
      item('case-study','دراسة الحالة','Case Study','دراسة حالة محددة بصورة متعمقة في سياقها.')]
    },
    {id:'mixed-methods',name:'البحث المختلط',en:'Mixed Methods Research',tone:'blue',lead:'تكامل الأدلة',description:'دمج مقصود للأدلة الكمية والنوعية؛ لفهم ما يضيفه كل منهما إلى سؤال الدراسة.',items:[
      item('convergent','التصميم المتقارب','Convergent Design','دمج الأدلة الكمية والنوعية في تفسير متكامل.'),
      item('explanatory-sequential','التصميم التفسيري التتابعي','Explanatory Sequential Design','تتابع كمي ثم نوعي يساعد على تفسير النتائج.'),
      item('exploratory-sequential','التصميم الاستكشافي التتابعي','Exploratory Sequential Design','تتابع نوعي ثم كمي يتحدد وفق غرض الدراسة.')]
    },
    {id:'other-methods',name:'منهجيات وأساليب بحثية أخرى',en:'Other Research Methodologies and Approaches',tone:'coral',lead:'مدخل تنظيمي',description:'منهجيات وأساليب متنوعة جُمعت لتسهيل الوصول؛ وقد تتقاطع مع التوجهات البحثية الثلاثة.',items:[
      item('historical','البحث التاريخي','Historical Research','دراسة المصادر التاريخية وتفسيرها في سياقاتها.'),
      item('documentary','البحث الوثائقي','Documentary Research','دراسة الوثائق وفحصها وتحليلها وفق السؤال البحثي.'),
      item('content-analysis','تحليل المحتوى','Content Analysis','تحليل منظم للمحتوى، كميًا أو نوعيًا بحسب هدف الدراسة.'),
      item('action-research','البحث الإجرائي','Action Research','دراسة الممارسة وتحسينها عبر دورات من الفعل والتأمل.'),
      item('systematic-review','المراجعة المنهجية','Systematic Review','مراجعة الأدلة وفق سؤال وإجراءات محددة وشفافة.'),
      item('delphi','منهجية دلفي','Delphi Method','استطلاع الخبراء عبر جولات تتضمن تغذية راجعة منظمة.')]
    }
  ];
};

D['/src/components/Header.js']=function(require,module,exports){
 const React=require('react'),h=React.createElement,{Link,NavLink,useLocation}=require('react-router-dom');
 const nav=[['/','الرئيسية'],['/compass','البوصلة'],['/library','مكتبة المنهجيات'],['/challenge','تحدي الباحث'],['/toolkit','حقيبة الباحث'],['/about','عن المنصة']];
 exports.Header=function Header(){
  const[open,setOpen]=React.useState(false),location=useLocation();
  React.useEffect(()=>setOpen(false),[location.pathname]);
  React.useEffect(()=>{const onKey=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
  return h('header',{className:'rc-header'},h('div',{className:'rc-wrap rc-header-inner'},
   h(Link,{to:'/',className:'rc-brand','aria-label':'بوصلة الباحث — الصفحة الرئيسية'},h('span',{className:'rc-mark','aria-hidden':true},h('i'),h('i'),h('i')),h('span',null,h('strong',null,'بوصلة الباحث'),h('small',{lang:'en',dir:'ltr'},'RESEARCHER’S COMPASS'))),
   h('button',{className:'rc-menu-toggle',type:'button','aria-expanded':open,'aria-controls':'rc-navigation',onClick:()=>setOpen(v=>!v)},open?'إغلاق':'القائمة',h('span',{'aria-hidden':true},open?'×':'☰')),
   h('nav',{id:'rc-navigation',className:'rc-navigation'+(open?' is-open':''),'aria-label':'التنقل الرئيسي'},nav.map(([to,label])=>h(NavLink,{to,end:to==='/',key:to,className:({isActive})=>isActive?'is-active':''},label)))
  ));
 };
};

D['/src/components/Footer.js']=function(require,module,exports){
 const h=require('react').createElement,{Link}=require('react-router-dom');
 exports.Footer=function Footer(){return h('footer',{className:'rc-footer'},h('div',{className:'rc-wrap'},
  h('div',{className:'rc-footer-top'},h('div',null,h('p',{className:'rc-kicker'},'بوصلة الباحث'),h('h2',null,'المعرفة بداية.',h('br'),'وقرارك يصنع الاتجاه.')),h('div',null,h('p',null,'منصة عربية تفاعلية للباحثين وطلاب الدراسات العليا، بعناية خاصة بتخصص تقنيات التعليم.'),h(Link,{to:'/compass',className:'rc-button rc-button-light'},'ابدأ مع البوصلة'))),
  h('div',{className:'rc-footer-bottom'},h('nav',{'aria-label':'روابط أسفل الصفحة'},[['/','الرئيسية'],['/compass','البوصلة'],['/library','مكتبة المنهجيات'],['/challenge','تحدي الباحث'],['/toolkit','حقيبة الباحث'],['/about','عن المنصة']].map(([to,label])=>h(Link,{to,key:to},label))),h('small',null,'المحتوى إرشادي وتعليمي، ولا يغني عن الإشراف العلمي.'))
 ));};
};

D['/src/components/OriginalLayout.js']=D['/src/components/Layout.js'];
D['/src/components/Layout.js']=function(require,module,exports){
 const h=require('react').createElement,{Outlet,useLocation}=require('react-router-dom');
 const {Layout:Original}=require('./OriginalLayout'),{ScrollToTop}=require('./ScrollToTop');
 exports.Layout=function Layout(){
  return ['/','/compass','/compass/','/challenge','/challenge/','/library','/library/','/library/quantitative','/library/quantitative/','/library/qualitative','/library/qualitative/','/library/mixed-methods','/library/mixed-methods/','/library/mixed','/library/mixed/','/library/other-methods','/library/other-methods/','/library/survey','/library/survey/','/library/experimental','/library/experimental/','/library/naturalistic','/library/naturalistic/','/library/longitudinal','/library/longitudinal/','/library/ethnographic','/library/ethnographic/','/library/case-study','/library/case-study/','/library/grounded-theory','/library/grounded-theory/','/library/phenomenological','/library/phenomenological/','/library/cross-sectional','/library/cross-sectional/','/library/quasi-experimental','/library/quasi-experimental/','/library/pre-experimental','/library/pre-experimental/','/library/convergent','/library/convergent/','/library/correlational','/library/correlational/','/library/historical','/library/historical/','/library/systematic-review','/library/systematic-review/','/library/delphi','/library/delphi/','/library/action-research','/library/action-research/','/library/documentary','/library/documentary/','/library/content-analysis','/library/content-analysis/','/library/explanatory-sequential','/library/explanatory-sequential/','/library/exploratory-sequential','/library/exploratory-sequential/'].includes(useLocation().pathname)?h(ReactFragment,null,h(ScrollToTop),h(Outlet)):h(Original);
 };
 const ReactFragment=require('react').Fragment;
};

D['/src/components/StandalonePage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const React=require('react'),h=React.createElement,{useNavigate}=require('react-router-dom');
 exports.StandalonePage=function StandalonePage({className,styles,markup,setup,onIntent}){
  const host=React.useRef(null),navigate=useNavigate();
  React.useLayoutEffect(()=>{
   const shadow=host.current.shadowRoot||host.current.attachShadow({mode:'open'});
   const view=document.createElement('template');
   view.innerHTML=markup;
   const style=document.createElement('style');
   style.textContent=styles;
   shadow.replaceChildren(style,view.content);
   const header=shadow.querySelector('.rc-header'),toggle=shadow.querySelector('.rc-menu-toggle');
   const nav=shadow.querySelector('#rc-navigation'),main=shadow.querySelector('main');
   const intents=[...shadow.querySelectorAll('.rc-intent-picker button')];
   const cleanup=setup?.(shadow);
   const setMenu=open=>{
    toggle.setAttribute('aria-expanded',String(open));
    nav.classList.toggle('is-open',open);
   };
   const onScroll=()=>header.classList.toggle('is-scrolled',window.scrollY>20);
   const onKey=event=>{
    if(event.key==='Escape'&&nav.classList.contains('is-open')){
     setMenu(false);toggle.focus();
    }
   };
   const onClick=event=>{
    if(event.target.closest('.skip-link')){
     event.preventDefault();main.focus();main.scrollIntoView();return;
    }
    if(event.target.closest('.rc-menu-toggle')){
     setMenu(!nav.classList.contains('is-open'));return;
    }
    const goal=intents.indexOf(event.target.closest('button'));
    if(goal>=0){onIntent(goal);navigate('/compass');return;}
    const link=event.target.closest('a[href^="#/"]');
    if(link&&!event.defaultPrevented&&event.button===0&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey){
     event.preventDefault();setMenu(false);navigate(link.getAttribute('href').slice(1));
    }
   };
   const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in');observer.unobserve(entry.target)}});
   },{threshold:.12}):null;
   shadow.querySelectorAll('.rv').forEach(el=>observer?observer.observe(el):el.classList.add('in'));
   shadow.addEventListener('click',onClick);
   shadow.addEventListener('keydown',onKey);
   window.addEventListener('scroll',onScroll,{passive:true});
   onScroll();
   return ()=>{
    cleanup?.();
    observer?.disconnect();
    shadow.removeEventListener('click',onClick);
    shadow.removeEventListener('keydown',onKey);
    window.removeEventListener('scroll',onScroll);
   };
  },[markup,navigate,onIntent,setup,styles]);
  return h('div',{className,ref:host});
 };
};

D['/src/pages/HomePage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const React=require('react'),{StandalonePage}=require('../components/StandalonePage');
 const {useCompass}=require('../features/compass/CompassContext');
 const goals=['describe','lived-experience','effect','relationship'];
 const styles=__BAWSALA_HOME_V3_CSS__,markup=__BAWSALA_HOME_V3_HTML__;
 exports.default=function Home(){
  const compass=useCompass();
  const onIntent=React.useCallback(index=>compass.startWithGoal(goals[index]),[compass]);
  return React.createElement(StandalonePage,{className:'rc-home-v3',styles,markup,onIntent});
 };
};

const AV={'grounded-theory':['grounded-theory-introduction','grounded-theory-procedures','grounded-theory-study','grounded-theory-check'],'convergent':['convergent-introduction','convergent-procedures','convergent-study','convergent-check'],'cross-sectional':['cross-sectional-introduction','cross-sectional-procedures','cross-sectional-study','cross-sectional-check'],'case-study':['case-study-introduction','case-study-procedures','case-study-study','case-study-check'],naturalistic:['naturalistic-inquiry','naturalistic-procedures','naturalistic-study','naturalistic-check'],ethnographic:['ethnography-introduction','ethnography-procedures','ethnography-study','ethnography-check'],survey:['survey-introduction','survey-procedures','survey-study','survey-check'],experimental:['experimental-introduction','experimental-procedures','experimental-study','experimental-check'],longitudinal:['longitudinal-introduction','longitudinal-procedures','longitudinal-study','longitudinal-check'],historical:['historical-introduction','historical-procedures','historical-study','historical-check'],delphi:['delphi-introduction','delphi-procedures','delphi-study','delphi-check'],'systematic-review':['systematic-review-introduction','systematic-review-procedures','systematic-review-study','systematic-review-check'],'quasi-experimental':['quasi-experimental-introduction','quasi-experimental-procedures','quasi-experimental-study','quasi-experimental-check']},isAv=id=>id==='descriptive'||!!AV[id];const PART={};
D['/src/pages/LibraryPage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const h=require('react').createElement,{StandalonePage}=require('../components/StandalonePage');
 const {catalog}=require('../data/researchCatalog'),{METHODOLOGY_REGISTRY}=require('../data/methodologies');
 const styles=__BAWSALA_LIBRARY_CSS__,markup=__BAWSALA_LIBRARY_HTML__;
 const norm=text=>text.toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();
 function setup(shadow){
  const grid=shadow.querySelector('.rc-available-inline'),input=shadow.querySelector('.rc-search input');
  const section=shadow.querySelector('#available'),status=shadow.querySelector('.rc-search-status');
  const empty=shadow.querySelector('.rc-empty'),count=shadow.querySelector('#rc-count');
  const label=shadow.querySelector('#available h2'),bands=[...shadow.querySelectorAll('.rc-library-band')];
  const cards=[...grid.querySelectorAll('.rc-method')];
  const existing=new Map(cards.map(card=>[card.getAttribute('href').split('/').at(-1),card]));
  const entries=new Map(catalog.flatMap(category=>category.items).map(item=>[item.id,item]));
  METHODOLOGY_REGISTRY.filter(item=>item.status==='available').forEach(item=>{
   if(!entries.has(item.id))entries.set(item.id,{id:item.id,name:item.name,en:item.nameEn,summary:item.summary});
  });
  const rows=[...new Set([...existing.keys(),...entries.keys()])].map(id=>{
   const item=entries.get(id),card=existing.get(id)||cards[0].cloneNode(true);
   if(!existing.has(id)){
    card.setAttribute('href','#/library/'+id);
    delete card.dataset.q;
    card.querySelector('.rc-method-tx b').textContent=item.name;
    card.querySelector('.rc-method-tx small').textContent=item.en;
    grid.append(card);
   }
   const available=isAv(id)||!!PART[id];
   if(!isAv(id)||['case-study','cross-sectional','convergent','grounded-theory'].includes(id)){
    const badge=document.createElement('span');
    badge.className='rc-method-state';
    badge.textContent=isAv(id)?'مكتمل':'قيد التطوير';
    card.querySelector('.rc-method-tx').append(badge);
   }
   return {card,available,index:norm([card.dataset.q,card.textContent,item?.summary].filter(Boolean).join(' '))};
  });
  empty.textContent='لا توجد نتائج مطابقة. جرّب كلمة أخرى، أو تصفّح المداخل الأربعة.';
  const search=()=>{
   const q=norm(input.value);let visible=0;
   for(const row of rows){
    row.card.hidden=q?!row.index.includes(q):!row.available;
    if(!row.card.hidden)visible++;
   }
   bands.forEach(band=>band.classList.toggle('is-dim',!!q&&!norm(band.textContent).includes(q)));
   label.textContent=q?'نتائج البحث':'متاح حاليًا';
   count.textContent=visible;
   empty.classList.toggle('show',visible===0);
   status.textContent=q?(visible?visible+' من المنهجيات تطابق بحثك':'لا توجد نتائج مطابقة'):'';
  };
  const onKey=event=>{if(event.key==='Enter'){event.preventDefault();section.scrollIntoView({behavior:'smooth'});}};
  input.addEventListener('input',search);input.addEventListener('keydown',onKey);search();
  return ()=>{input.removeEventListener('input',search);input.removeEventListener('keydown',onKey);};
 }
 exports.default=function Library(){return h(StandalonePage,{className:'rc-library-v3',styles,markup,setup});};
};

D['/src/pages/OriginalModulePage.js']=D['/src/pages/ModulePage.js'];
D['/src/pages/ModulePage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const React=require('react'),h=React.createElement,{Link,useParams}=require('react-router-dom'),{catalog}=require('../data/researchCatalog'),Original=require('./OriginalModulePage').default;
 const {StandalonePage}=require('../components/StandalonePage');
 const quantitativeStyles=__BAWSALA_QUANTITATIVE_CSS__,quantitativeMarkup=__BAWSALA_QUANTITATIVE_HTML__;
 const qualitativeStyles=__BAWSALA_QUALITATIVE_CSS__,qualitativeMarkup=__BAWSALA_QUALITATIVE_HTML__;
 const mixedStyles=__BAWSALA_MIXED_CSS__,mixedMarkup=__BAWSALA_MIXED_HTML__;
 const otherStyles=__BAWSALA_OTHER_CSS__,otherMarkup=__BAWSALA_OTHER_HTML__;
 const surveyStyles=__BAWSALA_SURVEY_CSS__,surveyMarkup=__BAWSALA_SURVEY_HTML__;
 const experimentalStyles=__BAWSALA_EXPERIMENTAL_CSS__,experimentalMarkup=__BAWSALA_EXPERIMENTAL_HTML__;
 const naturalisticStyles=__BAWSALA_NATURALISTIC_CSS__,naturalisticMarkup=__BAWSALA_NATURALISTIC_HTML__;
 const longitudinalStyles=__BAWSALA_LONGITUDINAL_CSS__,longitudinalMarkup=__BAWSALA_LONGITUDINAL_HTML__;
 const ethnographyStyles=__BAWSALA_ETHNOGRAPHY_CSS__,ethnographyMarkup=__BAWSALA_ETHNOGRAPHY_HTML__;
 const caseStudyStyles=__BAWSALA_CASE_STUDY_CSS__,caseStudyMarkup=__BAWSALA_CASE_STUDY_HTML__;
 const groundedStyles=__BAWSALA_GROUNDED_CSS__,groundedMarkup=__BAWSALA_GROUNDED_HTML__;
 const phenomenologyStyles=__BAWSALA_PHENOMENOLOGY_CSS__,phenomenologyMarkup=__BAWSALA_PHENOMENOLOGY_HTML__;
 const crossSectionalStyles=__BAWSALA_CROSS_SECTIONAL_CSS__,crossSectionalMarkup=__BAWSALA_CROSS_SECTIONAL_HTML__;
 const quasiStyles=__BAWSALA_QUASI_CSS__,quasiMarkup=__BAWSALA_QUASI_HTML__;
 const convergentStyles=__BAWSALA_CONVERGENT_CSS__,convergentMarkup=__BAWSALA_CONVERGENT_HTML__;
 const correlationalStyles=__BAWSALA_CORRELATIONAL_CSS__,correlationalMarkup=__BAWSALA_CORRELATIONAL_HTML__;
 const historicalStyles=__BAWSALA_HISTORICAL_CSS__,historicalMarkup=__BAWSALA_HISTORICAL_HTML__;
 const reviewStyles=__BAWSALA_REVIEW_CSS__,reviewMarkup=__BAWSALA_REVIEW_HTML__;
 const delphiStyles=__BAWSALA_DELPHI_CSS__,delphiMarkup=__BAWSALA_DELPHI_HTML__;
 const actionStyles=__BAWSALA_ACTION_CSS__,actionMarkup=__BAWSALA_ACTION_HTML__;
 const documentaryStyles=__BAWSALA_DOCUMENTARY_CSS__,documentaryMarkup=__BAWSALA_DOCUMENTARY_HTML__;
 const contentAnalysisStyles=__BAWSALA_CONTENT_ANALYSIS_CSS__,contentAnalysisMarkup=__BAWSALA_CONTENT_ANALYSIS_HTML__;
 const explanatoryStyles=__BAWSALA_EXPLANATORY_CSS__,explanatoryMarkup=__BAWSALA_EXPLANATORY_HTML__;
 const exploratoryStyles=__BAWSALA_EXPLORATORY_CSS__,exploratoryMarkup=__BAWSALA_EXPLORATORY_HTML__;
 function setupCategoryStatus(shadow,showCompleted=true){
  shadow.querySelectorAll('.rc-method-row').forEach(row=>{
   const id=row.getAttribute('href').split('/').at(-1),status=row.querySelector('.rc-method-status');
   const available=isAv(id),complete=showCompleted&&available&&['case-study','cross-sectional','convergent','grounded-theory'].includes(id);
   status.classList.toggle('is-available',available);
   status.classList.toggle('is-done',complete);
   status.textContent=complete?'مكتمل':available?'متاح':'قيد التطوير';
  });
 }
 const setupQuantitativeStatus=shadow=>setupCategoryStatus(shadow,false);
 const moduleArtwork={
  experimental:{theme:'experimental',src:'/assets/img/experimental-hero.webp',width:1600,height:818},
  ethnographic:{theme:'ethnographic',src:'/assets/img/ethnography-hero.webp',width:1600,height:818},
  historical:{theme:'historical',src:'/assets/img/historical-hero.webp',width:1600,height:818},
  longitudinal:{theme:'longitudinal',src:'/assets/img/longitudinal-hero.webp',width:1600,height:816},
  'case-study':{theme:'case-study',src:'/assets/img/case-study-hero.webp',width:1755,height:896},
  'systematic-review':{theme:'systematic-review',src:'/assets/img/systematic-review-hero.webp',width:1755,height:896},
  delphi:{theme:'delphi',src:'/assets/img/delphi-hero.webp',width:1755,height:896},
  convergent:{theme:'convergent',src:'/assets/img/convergent-hero.webp',width:1755,height:896},
  naturalistic:{theme:'naturalistic',src:'/assets/img/naturalistic-hero.webp',width:1755,height:896}
 };
 const learningParts=[
  {title:'تعرّف على المنهج',description:'المفهوم والخصائص والأنواع.',path:'M12 6c-3-3-7-3-10-2v15c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2v15'},
  {title:'الآليات والإجراءات',description:'تصميم البحث وتنفيذه.',path:'M9 2h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 7v5m-6 4v-4h12v4'},
  {title:'دراسة تحت المجهر',description:'استكشف دراسة علمية منشورة.',path:'M8 2h5v3H8zm1 3v6h3V5m1 4a6 6 0 0 1 3 10M6 15h7m-4 0v3m-4 4h15M7 22v-2h11v2'},
  {title:'تحقّق من فهمك',description:'طبّق ما تعلمته.',path:'M4 6l2 2 4-4m3 3h7M4 13l2 2 4-4m3 3h7M4 20l2 2 4-4m3 3h7'}
 ];
 function ModuleHero({item,artwork:{theme,...image}}){
  return h('header',{className:'rc-module-hero rc-module-hero--'+theme},
   h('div',{className:'rc-wrap rc-module-hero-inner'},
    h('div',{className:'rc-module-hero-copy'},h('h1',null,item.name),
     h('p',{className:'rc-module-hero-english',lang:'en',dir:'ltr'},item.en),
     h('p',{className:'rc-module-hero-description'},item.summary)),
    h('img',{...image,alt:'',decoding:'async'})));
 }
 function ModulePartCards({files=[]}){
  return h('nav',{className:'rc-module-card-grid','aria-label':'أجزاء الوحدة'},
   learningParts.map((part,index)=>{
    const file=files[index];
    const attrs=file?{href:'/assets/modules/'+file}:{role:'link','aria-disabled':true};
    return h(file?'a':'span',{...attrs,key:part.title,className:'rc-module-card'},
     h('div',{className:'rc-module-card-top'},
      h('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:part.path})),
      h('span',{className:'rc-module-card-number','aria-hidden':true},'٠١٢٣٤'[index+1])),
     h('h2',null,part.title),h('p',null,part.description),
     file?h('svg',{className:'rc-module-card-arrow',viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.75,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:'M19 12H5m6-6-6 6 6 6'})):h('small',{className:'rc-module-card-status'},'قيد الإعداد'));
   }));
 }
 exports.default=function ModuleOrCategory(){const{id:rawId}=useParams();const id=rawId==='mixed'?'mixed-methods':rawId==='pre-experimental'?'quasi-experimental':rawId;const category=catalog.find(c=>c.id===id);const item=catalog.flatMap(c=>c.items).find(i=>i.id===id);if(id==='descriptive'||(!category&&!item))return h(Original);
  if(category?.id==='quantitative')return h(StandalonePage,{className:'rc-quantitative-page',styles:quantitativeStyles,markup:quantitativeMarkup,setup:setupQuantitativeStatus});
  if(category?.id==='qualitative')return h(StandalonePage,{className:'rc-qualitative-page',styles:qualitativeStyles,markup:qualitativeMarkup,setup:setupCategoryStatus});
  if(category?.id==='mixed-methods')return h(StandalonePage,{className:'rc-mixed-page',styles:mixedStyles,markup:mixedMarkup,setup:setupCategoryStatus});
  if(category?.id==='other-methods')return h(StandalonePage,{className:'rc-other-methods-page',styles:otherStyles,markup:otherMarkup,setup:setupCategoryStatus});
  const breadcrumbs=h('nav',{className:'rc-breadcrumbs','aria-label':'مسار التنقل'},h(Link,{to:'/library'},'مكتبة المنهجيات'),h('span',null,'/'),h('span',null,category?category.name:item.name));
  const back=h(Link,{to:'/library',className:'rc-text-link rc-back'},'العودة إلى مكتبة المنهجيات');
  const files=AV[id]||PART[id];
  if(id==='survey')return h(StandalonePage,{className:'rc-survey-page',styles:surveyStyles,markup:surveyMarkup});
  if(id==='experimental')return h(StandalonePage,{className:'rc-experimental-page',styles:experimentalStyles,markup:experimentalMarkup});
  if(id==='naturalistic')return h(StandalonePage,{className:'rc-naturalistic-page',styles:naturalisticStyles,markup:naturalisticMarkup});
  if(id==='longitudinal')return h(StandalonePage,{className:'rc-longitudinal-page',styles:longitudinalStyles,markup:longitudinalMarkup});
  if(id==='ethnographic')return h(StandalonePage,{className:'rc-ethnographic-page',styles:ethnographyStyles,markup:ethnographyMarkup});
  if(id==='case-study')return h(StandalonePage,{className:'rc-case-study-page',styles:caseStudyStyles,markup:caseStudyMarkup});
  if(id==='grounded-theory')return h(StandalonePage,{className:'rc-grounded-theory-page',styles:groundedStyles,markup:groundedMarkup});
  if(id==='phenomenological')return h(StandalonePage,{className:'rc-phenomenology-page',styles:phenomenologyStyles,markup:phenomenologyMarkup});
  if(id==='cross-sectional')return h(StandalonePage,{className:'rc-cross-sectional-page',styles:crossSectionalStyles,markup:crossSectionalMarkup});
  if(id==='quasi-experimental')return h(StandalonePage,{className:'rc-quasi-experimental-page',styles:quasiStyles,markup:quasiMarkup});
  if(id==='convergent')return h(StandalonePage,{className:'rc-convergent-page',styles:convergentStyles,markup:convergentMarkup});
  if(id==='correlational')return h(StandalonePage,{className:'rc-correlational-page',styles:correlationalStyles,markup:correlationalMarkup});
  if(id==='historical')return h(StandalonePage,{className:'rc-historical-page',styles:historicalStyles,markup:historicalMarkup});
  if(id==='systematic-review')return h(StandalonePage,{className:'rc-systematic-review-page',styles:reviewStyles,markup:reviewMarkup});
  if(id==='delphi')return h(StandalonePage,{className:'rc-delphi-page',styles:delphiStyles,markup:delphiMarkup});
  if(id==='action-research')return h(StandalonePage,{className:'rc-action-research-page',styles:actionStyles,markup:actionMarkup});
  if(id==='documentary')return h(StandalonePage,{className:'rc-documentary-page',styles:documentaryStyles,markup:documentaryMarkup});
  if(id==='content-analysis')return h(StandalonePage,{className:'rc-content-analysis-page',styles:contentAnalysisStyles,markup:contentAnalysisMarkup});
  if(id==='explanatory-sequential')return h(StandalonePage,{className:'rc-explanatory-sequential-page',styles:explanatoryStyles,markup:explanatoryMarkup});
  if(id==='exploratory-sequential')return h(StandalonePage,{className:'rc-exploratory-sequential-page',styles:exploratoryStyles,markup:exploratoryMarkup});
  const artwork=moduleArtwork[id];
  const scientificNote=id==='naturalistic'&&h('p',{className:'rc-scientific-note'},'البحث الطبيعي توجه بحثي أوسع من التصميمات النوعية المحددة. تخصيص مدخل مستقل له يخدم تنظيم التعلم في المكتبة.');
  if(artwork)return h('section',{className:'rc-illustrated-module'},
   h('div',{className:'rc-wrap rc-module-trail'},breadcrumbs),h(ModuleHero,{item,artwork}),
   h('div',{className:'rc-wrap rc-module-content'},h(ModulePartCards,{files}),scientificNote,back));
  return h('div',{className:'rc-category-page rc-wrap'},breadcrumbs,category?h(React.Fragment,null,
   h('div',{className:'rc-category-intro rc-tone-'+category.tone},h('small',{lang:'en',dir:'ltr'},category.en),h('h1',null,category.name),h('p',null,category.description),h('span',{className:'rc-chapter-shape shape-'+catalog.indexOf(category),'aria-hidden':true},h('i'),h('i'),h('i'))),
   category.id==='quantitative'&&h('div',{className:'rc-available-inline'},h('span',null,'محتوى متاح من الإصدار الحالي'),h(Link,{to:'/library/descriptive'},'المنهج الوصفي'),h(Link,{to:'/library/quasi-experimental'},'المنهج شبه التجريبي')),
   h('div',{className:'rc-method-list'},category.items.map((i,index)=>h(React.Fragment,{key:i.id},i.group&&i.group!==category.items[index-1]?.group&&h('h2',{className:'rc-group-title'},i.group),h(Link,{to:'/library/'+i.id,className:'rc-method-row'},h('div',null,h('h2',null,i.name),h('small',{lang:'en',dir:'ltr'},i.en)),h('p',null,i.summary),h('span',{className:'rc-method-status'+(isAv(i.id)?' is-available':'')},(i.id==='case-study'||i.id==='cross-sectional'||i.id==='convergent'||i.id==='grounded-theory')?'مكتمل':isAv(i.id)?'متاح':'قيد التطوير'))))),
   category.id==='other-methods'&&h('p',{className:'rc-scientific-note'},'هذا مدخل تنظيمي، وليس توجهًا بحثيًا رابعًا موازيًا للكمي والنوعي والمختلط.')
  ):h('section',{className:'rc-planned-module'},
   h('p',{className:'rc-kicker'},AV[id]?'منهجية متاحة':'مدخل ضمن تطوير المكتبة'),
   h('small',{lang:'en',dir:'ltr'},item.en),h('h1',null,item.name),h('p',{className:'rc-planned-definition'},item.summary),
   !files&&h('p',{className:'rc-development-note'},'المحتوى التعليمي لهذا الموديول قيد التطوير والمراجعة العلمية. يمكنك حاليًا استكشاف المنهجيات المتاحة في المكتبة.'),
   h(ModulePartCards,{files}),
   !files&&h('div',{className:'rc-action-row'},
    h(Link,{to:'/library/descriptive',className:'rc-button rc-button-purple'},'وحدة المنهج الوصفي'),
    h(Link,{to:'/library/quasi-experimental',className:'rc-button rc-button-plain'},'وحدة المنهج شبه التجريبي')),back));
 };
};

D['/src/pages/CompassPage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const React=require('react'),h=React.createElement,{StandalonePage}=require('../components/StandalonePage');
 const {useCompass}=require('../features/compass/CompassContext');
 const {visibleQuestions,nextUnanswered}=require('../features/compass/engine');
 const {METHODOLOGY_BY_ID}=require('../data/methodologies');
 const {secondaryRelationNote}=require('../data/methodologyRelations');
 const {catalog}=require('../data/researchCatalog');
 const styles=__BAWSALA_COMPASS_CSS__,markup=__BAWSALA_COMPASS_HTML__;
 const number=n=>n.toLocaleString('ar-SA');
 const known=new Set(['descriptive',...catalog.flatMap(category=>[category.id,...category.items.map(item=>item.id)])]);
 const target=id=>known.has(id)?'#/library/'+id:id==='mixed'?'#/library/mixed-methods':'#/library';
 const colors=['#d6f36a','#d8c9f7','#a9c6ff','#f4c5b5','#9fe3d0','#f5e6a3'];
 const headingIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="m15.8 8.2-2.1 5.5-5.5 2.1 2.1-5.5z" fill="currentColor"/></svg>';
 const append=(parent,tag,text,className)=>{
  const node=document.createElement(tag);
  if(className)node.className=className;
  if(text)node.textContent=text;
  parent.append(node);return node;
 };
 function bindCompass(shadow,model,refresh){
  const $=id=>shadow.getElementById(id);
  const input=$('cp-text'),options=$('cp-opts'),next=$('cp-next'),questionTitle=$('cp-q');
  const main=shadow.querySelector('.cp'),resultTitle=$('cp-res-name');
  const resultExtra=append(shadow.querySelector('.cp-why'),'div','','cp-result-extra');
  const controller=new AbortController(),listener={signal:controller.signal};
  let started=Object.keys(model.current.answers).length>0;
  let displayedQuestion,selected,pendingFocus=false;
  input.value=model.current.idea;
  questionTitle.tabIndex=-1;resultTitle.tabIndex=-1;
  options.setAttribute('aria-labelledby','cp-q');
  const state=value=>{
   main.dataset.state=value;
   for(const part of ['intro','quiz','result'])$('cp-'+part).hidden=part!==value;
  };
  function choose(button,focus=false){
   selected=button.dataset.option;next.disabled=false;
   for(const item of options.children){
    item.tabIndex=item===button?0:-1;
    item.setAttribute('aria-checked',String(item===button));
   }
   if(focus)button.focus();
  }
  function renderQuestion(answers){
   const question=nextUnanswered(answers);
   if(!question)return;
   if(displayedQuestion!==question.id){
    displayedQuestion=question.id;selected=undefined;next.disabled=true;
    questionTitle.textContent=question.title;
    $('cp-question-help').textContent=question.help||'';
    options.replaceChildren();
    question.options.forEach((option,index)=>{
     const b=append(options,'button','','cp-opt');
     b.type='button';b.dataset.option=option.id;b.tabIndex=index===0?0:-1;
     b.setAttribute('role','radio');b.setAttribute('aria-checked','false');
     b.style.setProperty('--c',colors[index%colors.length]);
     append(b,'span','','cp-opt-ic').innerHTML=headingIcon;
     const text=append(b,'span');append(text,'b',option.label);
     if(option.hint)append(text,'small',option.hint);
    });
   }
   const questions=visibleQuestions(answers),current=questions.findIndex(q=>q.id===question.id);
   const total=Math.max(current+1,questions.length,4),steps=$('cp-steps');
   steps.replaceChildren();
   for(let i=0;i<total;i++){
    const n=append(steps,'li',i<current?'✓':number(i+1),i<current?'done':i===current?'now':'');
    if(i===current)n.innerHTML=headingIcon;
   }
   $('cp-trail-fill').style.width=(current/(total-1)*100)+'%';
   $('cp-step-label').textContent='المحطة '+number(current+1);
   if(pendingFocus){questionTitle.focus({preventScroll:true});pendingFocus=false;}
  }
  function renderResult(result,answers){
   const mainMethod=METHODOLOGY_BY_ID[result.primary],alternative=METHODOLOGY_BY_ID[result.secondary];
   resultTitle.textContent=mainMethod?.name||'لم تتضح إشارة منهجية كافية بعد';
   $('cp-res-cat').textContent=mainMethod?.family||'النتيجة غير حاسمة';
   const link=$('cp-res-link');
   link.setAttribute('href',mainMethod?target(mainMethod.id):'#/toolkit?item=questions');
   link.textContent=mainMethod?(target(mainMethod.id)==='#/library'?'تصفّح المكتبة':'استكشف هذه المنهجية'):'راجع صياغة سؤالك البحثي';
   const why=$('cp-why');why.replaceChildren();
   for(const reason of result.reasons)append(why,'li',reason);
   resultExtra.replaceChildren();
   if(mainMethod)append(resultExtra,'p',mainMethod.summary);
   if(result.lowConfidence)append(resultExtra,'p','إجاباتك تحتمل أكثر من اتجاه منهجي. راجع صياغة سؤالك أو ناقشه مع مشرفك.');
   if(mainMethod&&alternative){
    const p=append(resultExtra,'p');
    const a=append(p,'a','استكشف أيضًا: '+alternative.name);
    a.setAttribute('href',target(alternative.id));
    append(resultExtra,'p',secondaryRelationNote(mainMethod.id,alternative.id));
   }
   append(resultExtra,'p',result.disclaimer);
   const summary=append(resultExtra,'details');
   append(summary,'summary','خلاصة إجاباتك');
   const list=append(summary,'dl');
   for(const q of visibleQuestions(answers)){
    const option=q.options.find(o=>o.id===answers[q.id]);
    if(option){append(list,'dt',q.title);append(list,'dd',option.label);}
   }
   if(pendingFocus){resultTitle.focus({preventScroll:true});pendingFocus=false;}
  }
  const render=()=>{
   const {idea,answers,result}=model.current;
   const view=started?(result?'result':'quiz'):'intro';
   state(view);
   $('cp-pinned').hidden=!idea.trim();$('cp-pinned-text').textContent=idea.trim();
   if(view==='quiz')renderQuestion(answers);
   if(view==='result')renderResult(result,answers);
  };
  input.addEventListener('input',()=>model.current.setIdea(input.value),listener);
  $('cp-start').addEventListener('click',()=>{
   started=true;pendingFocus=true;render();
  },listener);
  options.addEventListener('click',event=>{
   const button=event.target.closest('button[data-option]');
   if(button)choose(button);
  },listener);
  options.addEventListener('keydown',event=>{
   const directions={ArrowRight:-1,ArrowLeft:1,ArrowUp:-1,ArrowDown:1};
   const buttons=[...options.children],index=buttons.indexOf(event.target);
   if(index<0||!(event.key in directions))return;
   event.preventDefault();
   choose(buttons[(index+directions[event.key]+buttons.length)%buttons.length],true);
  },listener);
  next.addEventListener('click',()=>{
   const q=nextUnanswered(model.current.answers);
   if(q&&selected){pendingFocus=true;model.current.answer(q.id,selected);}
  },listener);
  $('cp-prev').addEventListener('click',()=>{
   const {answers,undo}=model.current;
   const previous=visibleQuestions(answers).filter(q=>answers[q.id]).at(-1);
   if(previous){pendingFocus=true;undo(previous.id);}
   else{started=false;render();$('cp-start').focus();}
  },listener);
  $('cp-restart').addEventListener('click',()=>{
   started=false;displayedQuestion=undefined;selected=undefined;input.value='';
   model.current.reset();state('intro');input.focus();
  },listener);
  refresh.current=render;render();
  return ()=>{controller.abort();refresh.current=null;};
 }
 exports.default=function Compass(){
  const compass=useCompass(),model=React.useRef(compass),refresh=React.useRef();
  model.current=compass;
  const setup=React.useCallback(shadow=>bindCompass(shadow,model,refresh),[]);
  React.useLayoutEffect(()=>refresh.current?.(),[compass]);
  return h(StandalonePage,{className:'rc-compass-page',styles,markup,setup});
 };
};

D['/src/pages/ChallengePage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const {createElement:h}=require('react');
 const {StandalonePage}=require('../components/StandalonePage');
 const {PICK_CHALLENGES,SPOT_ERROR_CHALLENGES}=require('../data/challenges');
 const {challengeSolvedKey,addSolvedCase}=require('../features/challenges/session');
 const styles=__BAWSALA_CHALLENGE_CSS__, markup=__BAWSALA_CHALLENGE_HTML__;
 const modes={
  choose:{key:'pick',cases:PICK_CHALLENGES,title:'اختر المنهجية الأقرب'},
  error:{key:'spot-error',cases:SPOT_ERROR_CHALLENGES,title:'اكتشف الخطأ'}
 };
 function setup(shadow){
  const $=id=>shadow.getElementById(id);
  const controller=new AbortController(), listener={signal:controller.signal};
  const modeButtons=[...shadow.querySelectorAll('.ch-mode')];
  const letters=['أ','ب','ج','د','هـ'];
  let mode='choose',index=0,selected=null,solved=new Set();
  const current=()=>modes[mode].cases[index];
  const number=n=>n.toLocaleString('ar-EG');
  function drawProgress(){
   const total=modes[mode].cases.length;
   $('ch-counter').textContent=Math.min(index+1,total)+' / '+total;
   $('ch-stations').replaceChildren(...Array.from({length:total},(_,position)=>{
    const item=document.createElement('li'),badge=document.createElement('span');
    item.className=position<index?'done':position===index?'now':'';
    badge.className='ch-st';badge.textContent=position<index?'✓':number(position+1);
    item.append(badge);return item;
   }));
  }
  function drawCase(moveFocus=false){
   selected=null;
   const item=current(),spot=item.kind==='spot-error';
   drawProgress();
   $('ch-play').hidden=false;$('ch-done').hidden=true;
   $('ch-case-tag').textContent=spot?'الموقف البحثي':'السؤال البحثي';
   $('ch-facts').hidden=!spot;
   $('ch-research-question').textContent=item.researchQuestion??'';
   $('ch-chosen-method').textContent=item.chosenMethodology??'';
   $('ch-prompt').textContent=item.prompt;
   $('ch-hint').hidden=spot;
   $('ch-fb').hidden=true;$('ch-actions').hidden=true;
   $('ch-opts').replaceChildren(...item.options.map((option,position)=>{
    const button=$('ch-option-template').content.firstElementChild.cloneNode(true);
    button.dataset.option=option.id;
    button.querySelector('.option__marker').dataset.l=letters[position]??number(position+1);
    button.querySelector('.option__label').textContent=option.label;
    return button;
   }));
   if(moveFocus)$('ch-prompt').focus();
  }
  function setMode(next){
   mode=next;index=0;
   for(const button of modeButtons){
    const active=button.dataset.mode===mode;
    button.classList.toggle('is-active',active);
    button.setAttribute('aria-pressed',String(active));
   }
   drawCase(true);
  }
  $('ch-opts').addEventListener('click',event=>{
   const button=event.target.closest('button[data-option]');
   if(!button||selected)return;
   const item=current(),answer=item.options.find(option=>option.id===button.dataset.option);
   selected=answer.id;
   for(const [position,option] of item.options.entries()){
    const control=$('ch-opts').children[position],picked=option.id===selected;
    control.disabled=true;control.setAttribute('aria-pressed',String(picked));
    control.classList.add(option.correct?'is-right':picked?'is-picked-wrong':'is-dim');
   }
   if(answer.correct)solved=addSolvedCase(solved,challengeSolvedKey(modes[mode].key,item.id));
   $('ch-tally-n').textContent=solved.size;
   $('ch-fb').className='ch-fb '+(answer.correct?'ok':'warm');
   $('ch-fb-icon').textContent=answer.correct?'✓':'!';
   $('ch-fb-title').textContent=answer.correct?'تمييز دقيق':'ليست الإجابة المقصودة';
   $('ch-fb-text').textContent=answer.feedback;
   $('ch-takeaway').textContent=item.takeaway??'';
   $('ch-takeaway').hidden=!item.takeaway;
   $('ch-fb').hidden=false;$('ch-actions').hidden=false;
   $('ch-next').textContent=index+1<modes[mode].cases.length?'الحالة التالية':'إنهاء النشاط';
   $('ch-next').focus({preventScroll:true});
  },listener);
  $('ch-next').addEventListener('click',()=>{
   index++;
   if(current()){drawCase(true);return;}
   drawProgress();
   $('ch-play').hidden=true;$('ch-done').hidden=false;
   $('ch-done-sum').textContent='عدد الحالات في نشاط «'+modes[mode].title+'»: '+number(index)+'.';
   $('ch-done-title').focus();
  },listener);
  $('ch-retry').addEventListener('click',()=>drawCase(true),listener);
  $('ch-again').addEventListener('click',()=>{index=0;drawCase(true);},listener);
  $('ch-switch').addEventListener('click',()=>setMode(mode==='choose'?'error':'choose'),listener);
  for(const button of modeButtons){
   button.addEventListener('click',()=>setMode(button.dataset.mode),listener);
  }
  drawCase();
  return ()=>controller.abort();
 }
 exports.default=function ChallengePage(){
  return h(StandalonePage,{className:'rc-challenge-page',styles,markup,setup});
 };
};
