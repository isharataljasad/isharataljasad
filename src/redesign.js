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

D['/src/pages/HomePage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const React=require('react'),h=React.createElement,{Link,useNavigate}=require('react-router-dom'),{useCompass}=require('../features/compass/CompassContext'),{catalog}=require('../data/researchCatalog');
 const intents=[{id:'describe',name:'أصف الواقع',word:'وصف',x:112,y:90},{id:'lived-experience',name:'أفهم المعنى',word:'معنى',x:445,y:118},{id:'effect',name:'أدرس الأثر',word:'أثر',x:420,y:402},{id:'relationship',name:'أفحص العلاقات',word:'علاقة',x:100,y:380}];
 exports.default=function Home(){
  const[active,setActive]=React.useState(0),navigate=useNavigate(),compass=useCompass();
  const begin=id=>{compass.startWithGoal(id);navigate('/compass');};
  return h(React.Fragment,null,
   h('section',{className:'rc-hero rc-hero-v2'},
    h('picture',{className:'rc-hero-media'},h('source',{type:'image/webp',srcSet:'/assets/img/hero-800.webp 800w, /assets/img/hero-1200.webp 1200w, /assets/img/hero-1672.webp 1672w',sizes:'(min-width:1100px) 60vw, 100vw'}),h('img',{src:'/assets/img/hero-1200.webp',alt:'',width:1672,height:941,decoding:'async',fetchpriority:'high'})),
    h('div',{className:'rc-wrap rc-hero-grid'},
    h('div',{className:'rc-hero-copy'},h('p',{className:'rc-kicker'},'منصة عربية للمعرفة البحثية'),h('h1',null,'للسؤال',h('br'),'أكثر من ',h('em',null,'اتجاه.')),h('p',{className:'rc-hero-lead'},'استكشف المناهج، واقترب من منطقها، وابنِ قراراتك البحثية على فهم أعمق.'),h('div',{className:'rc-action-row'},h(Link,{to:'/library',className:'rc-button rc-button-lime'},'اكتشف مكتبة المنهجيات'),h(Link,{to:'/compass',className:'rc-button rc-button-outline'},'ابدأ مع البوصلة')),
     h('div',{className:'rc-hero-intents'},h('p',{className:'rc-art-hint'},'اختر هدفًا لبدء البوصلة من النقطة الأقرب لفكرتك.'),h('div',{className:'rc-intent-picker','aria-label':'ابدأ البوصلة بهدف بحثي'},intents.map((v,i)=>h('button',{key:v.id,type:'button','aria-pressed':i===active,onFocus:()=>setActive(i),onMouseEnter:()=>setActive(i),onClick:()=>begin(v.id)},v.name)))),
     h('span',{className:'rc-hero-caption'},'للباحثين وطلاب الماجستير والدكتوراه'))
    ),h('div',{className:'rc-wrap rc-hero-base'},h('span',null,'وجّه فكرتك. اكتشف منهجيتك. ابدأ بحثك.'),h('span',{lang:'en',dir:'ltr'},'RESEARCHER’S COMPASS'))),
   h('section',{className:'rc-manifesto rc-wrap'},h('p',{className:'rc-kicker'},'من المعرفة إلى القرار'),h('div',{className:'rc-manifesto-grid'},h('h2',null,'افهم ما وراء',h('br'),h('em',null,'اختيار المنهج.')),h('div',null,h('p',null,'ليس اسم المنهج نقطة النهاية. الفهم يبدأ حين تربط سؤالك بطبيعة البيانات والسياق، وتعرف ما تسمح به قراراتك وما تحدّه.'),h(Link,{to:'/about',className:'rc-text-link'},'تعرّف على بوصلة الباحث')))),
   h('section',{className:'rc-home-library'},h('div',{className:'rc-wrap'},h('div',{className:'rc-section-head'},h('div',null,h('p',{className:'rc-kicker'},'مكتبة المنهجيات'),h('h2',null,'أربعة مداخل.',h('br'),'وآفاق تتسع.')),h(Link,{to:'/library',className:'rc-text-link'},'استكشف المكتبة')),
    h('div',{className:'rc-chapter-index'},catalog.map((c,i)=>h(Link,{to:'/library/'+c.id,key:c.id,className:'rc-chapter rc-tone-'+c.tone},h('span',{className:'rc-chapter-en',lang:'en',dir:'ltr'},c.en),h('h3',null,c.name),h('p',null,c.lead),h('span',{className:'rc-chapter-shape shape-'+i,'aria-hidden':true},h('i'),h('i'),h('i'))))),h('p',{className:'rc-library-note'},'ثلاثة توجهات بحثية، ومدخل تنظيمي لمنهجيات وأساليب أخرى.'))),
   h('section',{className:'rc-home-tools rc-wrap'},h('div',{className:'rc-tools-heading'},h('p',{className:'rc-kicker'},'تعلّم يستجيب لاحتياجك'),h('h2',null,'استكشف. تأمّل.',h('br'),h('em',null,'ثم اتخذ قرارك.'))),h('div',{className:'rc-tool-links'},
    h(Link,{to:'/compass',className:'rc-tool-link'},h('span',null,h('h3',null,'البوصلة'),h('p',null,'ابدأ من هدف دراستك، وافهم الاتجاه المقترح ومبرراته.')),h('span',{className:'rc-tool-symbol','aria-hidden':true},'＋')),
    h(Link,{to:'/compare',className:'rc-tool-link'},h('span',null,h('h3',null,'قارن بين منهجيتين'),h('p',null,'اقترب من الفروق العملية في الأهداف والبيانات وحدود الاستنتاج.')),h('span',{className:'rc-tool-symbol','aria-hidden':true},'＋')),
    h(Link,{to:'/challenge',className:'rc-tool-link'},h('span',null,h('h3',null,'تحدي الباحث'),h('p',null,'اختبر حكمك المنهجي في مواقف بحثية مع تغذية راجعة تفسيرية.')),h('span',{className:'rc-tool-symbol','aria-hidden':true},'＋'))
   )),
   h('section',{className:'rc-featured'},h('div',{className:'rc-wrap rc-featured-grid'},h('div',{className:'rc-featured-title'},h('p',{className:'rc-kicker'},'تعلّم وطبّق'),h('h2',null,'معرفة تكتمل',h('br'),'بالتجربة.'),h('p',null,'ابدأ بإحدى الوحدتين المتاحتين، واستكشف أمثلة ومواقف وخطوات تطبيقية.')),h('div',{className:'rc-featured-units'},
      h(Link,{to:'/library/descriptive',className:'rc-featured-unit'},h('small',null,'وحدة متاحة'),h('h3',null,'المنهج الوصفي'),h('p',null,'افهم الظاهرة كما هي'),h('span',null,'ادخل الوحدة')),
      h(Link,{to:'/library/quasi-experimental',className:'rc-featured-unit'},h('small',null,'وحدة متاحة'),h('h3',null,'المنهج شبه التجريبي'),h('p',null,'قِس الأثر حين يتعذّر التعيين العشوائي'),h('span',null,'ادخل الوحدة'))
   ))),
   h('section',{className:'rc-home-kit rc-wrap'},h('div',null,h('p',{className:'rc-kicker'},'حقيبة الباحث'),h('h2',null,'المعرفة المناسبة،',h('br'),h('em',null,'في لحظة الحاجة.'))),h('div',null,h('p',null,'من صياغة الأسئلة إلى المجتمع والعينة؛ موارد مساندة تعود إليها أثناء بناء خطتك البحثية.'),h('div',{className:'rc-kit-pills'},h(Link,{to:'/toolkit?item=questions'},'أسئلة البحث'),h(Link,{to:'/toolkit?item=sample'},'المجتمع والعينة')),h(Link,{to:'/toolkit',className:'rc-text-link'},'استكشف حقيبة الباحث')))
  );
 };
};

const AV={'cross-sectional':['cross-sectional-introduction','cross-sectional-procedures','cross-sectional-study','cross-sectional-check'],'case-study':['case-study-introduction','case-study-procedures','case-study-study','case-study-check'],naturalistic:['naturalistic-inquiry','naturalistic-procedures','naturalistic-study','naturalistic-check'],ethnographic:['ethnography-introduction','ethnography-procedures','ethnography-study','ethnography-check'],survey:['survey-introduction','survey-procedures','survey-study','survey-check'],experimental:['experimental-introduction','experimental-procedures','experimental-study','experimental-check'],longitudinal:['longitudinal-introduction','longitudinal-procedures','longitudinal-study','longitudinal-check'],historical:['historical-introduction','historical-procedures','historical-study','historical-check'],delphi:['delphi-introduction','delphi-procedures','delphi-study','delphi-check'],'systematic-review':['systematic-review-introduction','systematic-review-procedures','systematic-review-study','systematic-review-check'],'quasi-experimental':['quasi-experimental-introduction','quasi-experimental-procedures','quasi-experimental-study','quasi-experimental-check']},isAv=id=>id==='descriptive'||!!AV[id];const PART={'convergent':['convergent-introduction','convergent-procedures','convergent-study']};
D['/src/pages/LibraryPage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const React=require('react'),h=React.createElement,{Link}=require('react-router-dom'),{catalog}=require('../data/researchCatalog'),{METHODOLOGY_REGISTRY}=require('../data/methodologies');
 exports.default=function Library(){const[q,setQ]=React.useState('');const needle=q.trim().toLowerCase();const entries=[...catalog.flatMap(c=>c.items.map(i=>({...i,category:c.name}))),...METHODOLOGY_REGISTRY.filter(i=>i.status==='available').map(i=>({id:i.id,name:i.name,en:i.nameEn,summary:i.summary,category:'وحدات متاحة'}))];const all=entries.filter((item,index)=>entries.findIndex(other=>other.id===item.id)===index);const results=all.filter(i=>(i.name+' '+i.en+' '+i.summary).toLowerCase().includes(needle));return h('div',{className:'rc-library-page rc-wrap'},
  h('div',{className:'rc-page-intro'},h('p',{className:'rc-kicker'},'مكتبة المنهجيات'),h('h1',null,'ما المدخل الأقرب',h('br'),h('em',null,'إلى سؤالك؟')),h('p',null,'استكشف المداخل الأربعة، أو ابحث مباشرة عن منهج أو تصميم.'),h('label',{className:'rc-search'},h('span',null,'البحث في المكتبة'),h('input',{type:'search',value:q,onChange:e=>setQ(e.target.value),placeholder:'اسم المنهج بالعربية أو الإنجليزية','aria-label':'ابحث عن منهج أو تصميم'}))),
  needle?h('section',{'aria-label':'نتائج البحث','aria-live':'polite',className:'rc-method-list'},h('p',{className:'rc-result-count'},results.length?'نتائج البحث':'لا توجد نتائج مطابقة. جرّب مصطلحًا آخر.'),results.map((i,k)=>h(Link,{key:i.id+k,to:'/library/'+i.id,className:'rc-method-row'},h('div',null,h('h2',null,i.name),h('small',{lang:'en',dir:'ltr'},i.en)),h('p',null,i.summary),h('span',{className:'rc-method-status'+(isAv(i.id)?' is-available':'')},(i.id==='case-study'||i.id==='cross-sectional')?'مكتمل':isAv(i.id)?'متاح':'قيد التطوير')))):
  h('div',{className:'rc-library-bands'},catalog.map(c=>h(Link,{to:'/library/'+c.id,key:c.id,className:'rc-library-band rc-tone-'+c.tone},h('div',null,h('small',{lang:'en',dir:'ltr'},c.en),h('h2',null,c.name)),h('p',null,c.description),h('span',{className:'rc-band-cue'},'استكشف المدخل'),h('span',{className:'rc-chapter-shape shape-'+catalog.indexOf(c),'aria-hidden':true},h('i'),h('i'),h('i'))))),
  h('p',{className:'rc-scientific-note'},'هذه هيكلة تنظيمية وتعليمية؛ بعض المنهجيات والأساليب تتقاطع مع أكثر من توجه بحثي.'),h('div',{className:'rc-available-inline'},h('span',null,'متاح حاليًا'),h(Link,{to:'/library/descriptive'},'المنهج الوصفي'),catalog.flatMap(c=>c.items).filter(i=>AV[i.id]).map(i=>h(Link,{key:i.id,to:'/library/'+i.id},i.name)))
 );};
};

D['/src/pages/OriginalModulePage.js']=D['/src/pages/ModulePage.js'];
D['/src/pages/ModulePage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const React=require('react'),h=React.createElement,{Link,useParams}=require('react-router-dom'),{catalog}=require('../data/researchCatalog'),Original=require('./OriginalModulePage').default;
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
  const breadcrumbs=h('nav',{className:'rc-breadcrumbs','aria-label':'مسار التنقل'},h(Link,{to:'/library'},'مكتبة المنهجيات'),h('span',null,'/'),h('span',null,category?category.name:item.name));
  const back=h(Link,{to:'/library',className:'rc-text-link rc-back'},'العودة إلى مكتبة المنهجيات');
  const files=AV[id]||PART[id];
  const artwork=moduleArtwork[id];
  const scientificNote=id==='naturalistic'&&h('p',{className:'rc-scientific-note'},'البحث الطبيعي توجه بحثي أوسع من التصميمات النوعية المحددة. تخصيص مدخل مستقل له يخدم تنظيم التعلم في المكتبة.');
  if(artwork)return h('section',{className:'rc-illustrated-module'},
   h('div',{className:'rc-wrap rc-module-trail'},breadcrumbs),h(ModuleHero,{item,artwork}),
   h('div',{className:'rc-wrap rc-module-content'},h(ModulePartCards,{files}),scientificNote,back));
  return h('div',{className:'rc-category-page rc-wrap'},breadcrumbs,category?h(React.Fragment,null,
   h('div',{className:'rc-category-intro rc-tone-'+category.tone},h('small',{lang:'en',dir:'ltr'},category.en),h('h1',null,category.name),h('p',null,category.description),h('span',{className:'rc-chapter-shape shape-'+catalog.indexOf(category),'aria-hidden':true},h('i'),h('i'),h('i'))),
   category.id==='quantitative'&&h('div',{className:'rc-available-inline'},h('span',null,'محتوى متاح من الإصدار الحالي'),h(Link,{to:'/library/descriptive'},'المنهج الوصفي'),h(Link,{to:'/library/quasi-experimental'},'المنهج شبه التجريبي')),
   h('div',{className:'rc-method-list'},category.items.map((i,index)=>h(React.Fragment,{key:i.id},i.group&&i.group!==category.items[index-1]?.group&&h('h2',{className:'rc-group-title'},i.group),h(Link,{to:'/library/'+i.id,className:'rc-method-row'},h('div',null,h('h2',null,i.name),h('small',{lang:'en',dir:'ltr'},i.en)),h('p',null,i.summary),h('span',{className:'rc-method-status'+(isAv(i.id)?' is-available':'')},(i.id==='case-study'||i.id==='cross-sectional')?'مكتمل':isAv(i.id)?'متاح':'قيد التطوير'))))),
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
