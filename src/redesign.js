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
      item('quasi-experimental','البحث شبه التجريبي','Quasi-Experimental Research','دراسة أثر تدخل عندما لا يتحقق التعيين العشوائي الكامل.','البحوث التجريبية'),
      item('pre-experimental','البحث قبل التجريبي','Pre-Experimental Research','تصميمات أولية محدودة الضبط تستلزم الحذر في تفسير النتائج.','البحوث التجريبية'),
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
   h('section',{className:'rc-hero'},h('div',{className:'rc-wrap rc-hero-grid'},
    h('div',{className:'rc-hero-copy'},h('p',{className:'rc-kicker'},'منصة عربية للمعرفة البحثية'),h('h1',null,'للسؤال',h('br'),'أكثر من ',h('em',null,'اتجاه.')),h('p',{className:'rc-hero-lead'},'استكشف المناهج، واقترب من منطقها، وابنِ قراراتك البحثية على فهم أعمق.'),h('div',{className:'rc-action-row'},h(Link,{to:'/library',className:'rc-button rc-button-lime'},'اكتشف مكتبة المنهجيات'),h(Link,{to:'/compass',className:'rc-button rc-button-outline'},'ابدأ مع البوصلة')),h('span',{className:'rc-hero-caption'},'للباحثين وطلاب الماجستير والدكتوراه')),
    h('div',{className:'rc-question-art'},h('span',{className:'rc-art-label',lang:'en'},'EVERY QUESTION OPENS A POSSIBILITY'),h('svg',{viewBox:'0 0 560 500',className:'rc-question-graphic',role:'img','aria-label':'سؤال بحثي تتصل به أربعة أهداف: الوصف والمعنى والأثر والعلاقة'},
      h('defs',null,h('pattern',{id:'rc-dots',width:26,height:26,patternUnits:'userSpaceOnUse'},h('circle',{cx:2,cy:2,r:1,fill:'#bdb0e6'}))),
      h('rect',{width:560,height:500,fill:'url(#rc-dots)',opacity:.32}),
      h('ellipse',{cx:280,cy:250,rx:210,ry:155,fill:'none',stroke:'#bdb0e6',strokeWidth:1,transform:'rotate(-25 280 250)',opacity:.55}),
      h('ellipse',{cx:280,cy:250,rx:155,ry:210,fill:'none',stroke:'#bdb0e6',strokeWidth:1,transform:'rotate(-25 280 250)',opacity:.3}),
      intents.map((v,i)=>h('path',{key:v.id,d:`M280 250 Q${i%2?430:110} ${i<2?210:320} ${v.x} ${v.y}`,fill:'none',stroke:i===active?'#dcff72':'#8e71d2',strokeWidth:i===active?4:1.2,className:'rc-art-path'})),
      h('rect',{x:197,y:165,width:166,height:166,rx:49,fill:'#f8f5ff',transform:'rotate(-13 280 250)'}),
      h('rect',{x:211,y:179,width:138,height:138,rx:43,fill:'#d9c6ff',transform:'rotate(8 280 250)'}),
      h('text',{x:280,y:275,textAnchor:'middle',fontSize:82,fill:'#3a196f',fontFamily:'IBM Plex Sans Arabic'},'؟'),
      intents.map((v,i)=>h('g',{key:v.id},h('circle',{cx:v.x,cy:v.y,r:i===active?42:33,fill:i===active?'#dcff72':i===1?'#ff9c89':'#59319d',stroke:i===active?'none':'#c9b5f1',strokeWidth:1}),h('text',{x:v.x,y:v.y+6,textAnchor:'middle',fontSize:17,fill:i===active||i===1?'#24143f':'#ffffff'},v.word)))),
      h('div',{className:'rc-intent-picker','aria-label':'ابدأ البوصلة بهدف بحثي'},intents.map((v,i)=>h('button',{key:v.id,type:'button','aria-pressed':i===active,onFocus:()=>setActive(i),onMouseEnter:()=>setActive(i),onClick:()=>begin(v.id)},v.name))),h('p',{className:'rc-art-hint'},'اختر هدفًا لبدء البوصلة من النقطة الأقرب لفكرتك.')
    )),h('div',{className:'rc-wrap rc-hero-base'},h('span',null,'وجّه فكرتك. اكتشف منهجيتك. ابدأ بحثك.'),h('span',{lang:'en',dir:'ltr'},'RESEARCHER’S COMPASS'))),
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
      h(Link,{to:'/library/quasi-experimental',className:'rc-featured-unit'},h('small',null,'وحدة متاحة'),h('h3',null,'المنهج شبه التجريبي'),h('p',null,'قِس الأثر حين يتعذّر التوزيع العشوائي'),h('span',null,'ادخل الوحدة'))
   ))),
   h('section',{className:'rc-home-kit rc-wrap'},h('div',null,h('p',{className:'rc-kicker'},'حقيبة الباحث'),h('h2',null,'المعرفة المناسبة،',h('br'),h('em',null,'في لحظة الحاجة.'))),h('div',null,h('p',null,'من صياغة الأسئلة إلى المجتمع والعينة؛ موارد مساندة تعود إليها أثناء بناء خطتك البحثية.'),h('div',{className:'rc-kit-pills'},h(Link,{to:'/toolkit?item=questions'},'أسئلة البحث'),h(Link,{to:'/toolkit?item=sample'},'المجتمع والعينة')),h(Link,{to:'/toolkit',className:'rc-text-link'},'استكشف حقيبة الباحث')))
  );
 };
};

D['/src/pages/LibraryPage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const React=require('react'),h=React.createElement,{Link}=require('react-router-dom'),{catalog}=require('../data/researchCatalog'),{METHODOLOGY_REGISTRY}=require('../data/methodologies');
 exports.default=function Library(){const[q,setQ]=React.useState('');const needle=q.trim().toLowerCase();const entries=[...catalog.flatMap(c=>c.items.map(i=>({...i,category:c.name}))),...METHODOLOGY_REGISTRY.filter(i=>i.status==='available').map(i=>({id:i.id,name:i.name,en:i.nameEn,summary:i.summary,category:'وحدات متاحة'}))];const all=entries.filter((item,index)=>entries.findIndex(other=>other.id===item.id)===index);const results=all.filter(i=>(i.name+' '+i.en+' '+i.summary).toLowerCase().includes(needle));return h('div',{className:'rc-library-page rc-wrap'},
  h('div',{className:'rc-page-intro'},h('p',{className:'rc-kicker'},'مكتبة المنهجيات'),h('h1',null,'ما المدخل الأقرب',h('br'),h('em',null,'إلى سؤالك؟')),h('p',null,'استكشف المداخل الأربعة، أو ابحث مباشرة عن منهج أو تصميم.'),h('label',{className:'rc-search'},h('span',null,'البحث في المكتبة'),h('input',{type:'search',value:q,onChange:e=>setQ(e.target.value),placeholder:'اسم المنهج بالعربية أو الإنجليزية','aria-label':'ابحث عن منهج أو تصميم'}))),
  needle?h('section',{'aria-label':'نتائج البحث','aria-live':'polite',className:'rc-method-list'},h('p',{className:'rc-result-count'},results.length?'نتائج البحث':'لا توجد نتائج مطابقة. جرّب مصطلحًا آخر.'),results.map((i,k)=>h(Link,{key:i.id+k,to:'/library/'+i.id,className:'rc-method-row'},h('div',null,h('h2',null,i.name),h('small',{lang:'en',dir:'ltr'},i.en)),h('p',null,i.summary),h('span',{className:'rc-method-status'},i.id==='descriptive'||i.id==='quasi-experimental'?'متاح':'قيد التطوير')))):
  h('div',{className:'rc-library-bands'},catalog.map(c=>h(Link,{to:'/library/'+c.id,key:c.id,className:'rc-library-band rc-tone-'+c.tone},h('div',null,h('small',{lang:'en',dir:'ltr'},c.en),h('h2',null,c.name)),h('p',null,c.description),h('span',{className:'rc-band-cue'},'استكشف المدخل')))),
  h('p',{className:'rc-scientific-note'},'هذه هيكلة تنظيمية وتعليمية؛ بعض المنهجيات والأساليب تتقاطع مع أكثر من توجه بحثي.'),h('div',{className:'rc-available-inline'},h('span',null,'متاح حاليًا'),h(Link,{to:'/library/descriptive'},'المنهج الوصفي'),h(Link,{to:'/library/quasi-experimental'},'المنهج شبه التجريبي'))
 );};
};

D['/src/pages/OriginalModulePage.js']=D['/src/pages/ModulePage.js'];
D['/src/pages/ModulePage.js']=function(require,module,exports){
 Object.defineProperty(exports,'__esModule',{value:true});
 const React=require('react'),h=React.createElement,{Link,useParams}=require('react-router-dom'),{catalog}=require('../data/researchCatalog'),Original=require('./OriginalModulePage').default;
 exports.default=function ModuleOrCategory(){const{id:rawId}=useParams();const id=rawId==='mixed'?'mixed-methods':rawId;const category=catalog.find(c=>c.id===id);const item=catalog.flatMap(c=>c.items).find(i=>i.id===id);if(id==='descriptive'||id==='quasi-experimental'||(!category&&!item))return h(Original);
  return h('div',{className:'rc-category-page rc-wrap'},h('nav',{className:'rc-breadcrumbs','aria-label':'مسار التنقل'},h(Link,{to:'/library'},'مكتبة المنهجيات'),h('span',null,'/'),h('span',null,category?category.name:item.name)),category?h(React.Fragment,null,
   h('div',{className:'rc-category-intro rc-tone-'+category.tone},h('small',{lang:'en',dir:'ltr'},category.en),h('h1',null,category.name),h('p',null,category.description)),
   category.id==='quantitative'&&h('div',{className:'rc-available-inline'},h('span',null,'محتوى متاح من الإصدار الحالي'),h(Link,{to:'/library/descriptive'},'المنهج الوصفي'),h(Link,{to:'/library/quasi-experimental'},'المنهج شبه التجريبي')),
   h('div',{className:'rc-method-list'},category.items.map((i,index)=>h(React.Fragment,{key:i.id},i.group&&i.group!==category.items[index-1]?.group&&h('h2',{className:'rc-group-title'},i.group),h(Link,{to:'/library/'+i.id,className:'rc-method-row'},h('div',null,h('h2',null,i.name),h('small',{lang:'en',dir:'ltr'},i.en)),h('p',null,i.summary),h('span',{className:'rc-method-status'},i.id==='quasi-experimental'?'متاح':'قيد التطوير'))))),
   category.id==='other-methods'&&h('p',{className:'rc-scientific-note'},'هذا مدخل تنظيمي، وليس توجهًا بحثيًا رابعًا موازيًا للكمي والنوعي والمختلط.')
  ):h('section',{className:'rc-planned-module'},h('p',{className:'rc-kicker'},'مدخل ضمن تطوير المكتبة'),h('small',{lang:'en',dir:'ltr'},item.en),h('h1',null,item.name),h('p',{className:'rc-planned-definition'},item.summary),id==='naturalistic'&&h('p',{className:'rc-scientific-note'},'البحث الطبيعي توجه بحثي أوسع من التصميمات النوعية المحددة. تخصيص مدخل مستقل له يخدم تنظيم التعلم في المكتبة.'),h('p',{className:'rc-development-note'},'المحتوى التعليمي لهذا الموديول قيد التطوير والمراجعة العلمية. يمكنك حاليًا استكشاف الوحدتين المتاحتين في المكتبة.'),id==='naturalistic'&&h('div',{className:'rc-action-row'},h('a',{href:'/assets/modules/naturalistic-inquiry',className:'rc-button rc-button-purple'},'ابدأ: تعرّف على المنهج')),id==='ethnographic'&&h('div',{className:'rc-action-row'},h('a',{href:'/assets/modules/ethnography-introduction',className:'rc-button rc-button-purple'},'ابدأ: تعرّف على المنهج')),id==='survey'&&h('div',{className:'rc-action-row'},h('a',{href:'/assets/modules/survey-introduction',className:'rc-button rc-button-purple'},'ابدأ: تعرّف على المنهج')),id==='experimental'&&h('div',{className:'rc-action-row'},h('a',{href:'/assets/modules/experimental-introduction',className:'rc-button rc-button-purple'},'ابدأ: تعرّف على المنهج')),id==='longitudinal'&&h('div',{className:'rc-action-row'},h('a',{href:'/assets/modules/longitudinal-introduction',className:'rc-button rc-button-purple'},'ابدأ: تعرّف على المنهج')),h('div',{className:'rc-action-row'},h(Link,{to:'/library/descriptive',className:'rc-button rc-button-purple'},'وحدة المنهج الوصفي'),h(Link,{to:'/library/quasi-experimental',className:'rc-button rc-button-plain'},'وحدة المنهج شبه التجريبي'))),h(Link,{to:'/library',className:'rc-text-link rc-back'},'العودة إلى مكتبة المنهجيات'));
 };
};
