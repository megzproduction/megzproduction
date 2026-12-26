(function(){
  var d=document,root=d.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  root.classList.add('js');
  function $(q){return d.querySelector(q)}

  /* ---------- language (EN / AR) ---------- */
  var lang='en';
  try{lang=localStorage.getItem('megz-lang')==='ar'?'ar':'en';}catch(x){}
  var AR={
 "Home": "الرئيسية",
 "About": "من أنا",
 "Services": "الخدمات",
 "Work": "أعمالي",
 "Contact": "تواصل معي",
 "I’m Ahmed Magdy, a senior graphic designer from Egypt. I help brands become unforgettable.": "أنا أحمد مجدي، مصمم جرافيك سينيور من مصر. أساعد العلامات التجارية على أن تبقى في الذاكرة.",
 "Brand identity": "الهوية البصرية",
 "Social media": "السوشيال ميديا",
 "Packaging": "التغليف",
 "Print & editorial": "المطبوعات والتحرير",
 "MEGZ — Ahmed Magdy, graphic designer from Egypt": "MEGZ — أحمد مجدي، مصمم جرافيك من مصر",
 "Print": "الطباعة",
 "Motion": "الموشن",
 "Illustration": "الرسوم التوضيحية",
 "What I design": "ماذا أصمم",
 "Three areas of work, from the first idea to the final file.": "ثلاثة مجالات عمل، من الفكرة الأولى حتى الملف النهائي.",
 "↗": "↖",
 "←": "→",
 "→": "←",
 "Printing & Packaging": "الطباعة والتغليف",
 "Print and packaging that look as good in the hand as on screen.": "مطبوعات وتغليف يبدو رائعاً في اليد كما يبدو على الشاشة.",
 "Labels": "الملصقات",
 "Brochures & menus": "البروشورات والمنيوهات",
 "Posters & stationery": "البوسترات والمطبوعات المكتبية",
 "Social media & Ads": "السوشيال ميديا والإعلانات",
 "Production": "الإنتاج",
 "Let’s make them remember you": "لنجعلهم يتذكرونك",
 "Start a project": "ابدأ مشروعك",
 "Every pixel has a purpose.": "لكل بكسل غاية.",
 "WhatsApp": "واتساب",
 "Egypt": "مصر",
 "Follow": "تابعني",
 "Behance": "بيهانس",
 "Instagram": "إنستجرام",
 "LinkedIn": "لينكد إن",
 "© 2026 Megz Production": "© 2026 ميجز برودكشن",
 "Designed by Ahmed Magdy": "تصميم أحمد مجدي",
 "← Back to home": "→ العودة للرئيسية",
 "← Back to projects": "→ العودة للمشاريع",
 "← Back": "→ رجوع",
 "Let’s make them remember you.": "لنجعلهم يتذكرونك.",
 "Tell me about your project and attach your brief. I’ll read it and reply to you by email.": "أخبرني عن مشروعك وأرفق ملف الطلب (البريف). سأقرؤه وأرد عليك عبر البريد الإلكتروني.",
 "Full name": "الاسم الكامل",
 "Email": "البريد الإلكتروني",
 "Phone number": "رقم الهاتف",
 "Country": "الدولة",
 "Select your country": "اختر دولتك",
 "Project brief": "ملف المشروع (البريف)",
 "Choose a file to attach": "اختر ملفاً لإرفاقه",
 "PDF, Word, PowerPoint, image or ZIP · max 10 MB": "PDF أو Word أو PowerPoint أو صورة أو ZIP · الحد الأقصى 10 ميجا",
 "Notes": "ملاحظات",
 "(optional)": "(اختياري)",
 "Send request": "إرسال الطلب",
 "Sending…": "جارٍ الإرسال…",
 "Sorry, the request couldn’t be sent. Please email me directly at ahmedmagdy.visual@gmail.com.": "عذراً، تعذر إرسال الطلب. يرجى مراسلتي مباشرة على ahmedmagdy.visual@gmail.com.",
 "Fields marked * are required.": "الحقول المميزة بعلامة * إجبارية.",
 "Thank you.": "شكراً لك.",
 "Thank you for registering. I’ll get in touch with you very soon.": "شكراً لتسجيلك. سأتواصل معك قريباً جداً.",
 "Back to home": "العودة للرئيسية",
 "This field is required": "هذا الحقل مطلوب",
 "Enter a valid email address": "أدخل بريداً إلكترونياً صحيحاً",
 "Enter a valid phone number": "أدخل رقم هاتف صحيحاً",
 "This file is larger than 10 MB": "حجم الملف أكبر من 10 ميجا",
 "Press play to watch.": "اضغط تشغيل للمشاهدة.",
 "& Ads": "والإعلانات",
 "Pick a project to see all of its designs.": "اختر مشروعاً لمشاهدة كل تصاميمه.",
 "AL Morshedy": "المرشدي",
 "Summer Ads": "إعلانات الصيف",
 "Boxing Day 2025": "بوكسينج داي 2025",
 "Oronamin-C": "أورونامين-سي",
 "Visuals": "كي فيجوال",
 "AL Morshedy Summer Ads": "المرشدي – إعلانات الصيف",
 "AL Morshedy Boxing Day 2025": "المرشدي – بوكسينج داي 2025",
 "Oronamin-C Visuals": "أورونامين-سي – كي فيجوال",
 "A summer campaign for Al Morshedy Marts: ten social media designs.": "حملة صيفية لمرشدي ماركتس: عشرة تصاميم للسوشيال ميديا.",
 "Outdoor designs for the Boxing Day Sale.": "تصاميم إعلانات خارجية (Outdoor) لحملة تخفيضات بوكسينج داي.",
 "Key visuals for Oronamin C Drink: the Japanese drink, now in Egypt.": "كي فيجوال لمشروب أورونامين سي: المشروب الياباني، الآن في مصر.",
 "Mr Eslam Radwan AD": "إعلان الأستاذ إسلام رضوان",
 "Printing":"الطباعة","& Packaging":"والتغليف","AL Morshedy Flyers":"المرشدي – فلايرز","Flyers":"فلايرز","Printed flyers for Al Morshedy Marts.":"فلايرز مطبوعة لمرشدي ماركتس.","Abu Hamdan Menu":"أبو حمدان – منيو","Abu Hamdan":"أبو حمدان","Menu":"منيو","Menu designs for Abou Hamdan Coffee.":"تصاميم منيو لقهوة أبو حمدان.","More about me": "المزيد عنّي",
  "Ahmed Magdy": "أحمد مجدي",
  "Tools I use": "الأدوات التي أستخدمها",
  "Vision": "الرؤية",
  "Goals": "الأهداف",
  "Hover over a tool, or tap it, to light it up.": "مرّر الماوس على أي أداة، أو اضغط عليها، لتضيء.",
  "About me": "من أنا",
  "I’m Ahmed Magdy, born in 1999 and raised in Cairo, Egypt. Growing up in one of the city’s humble neighborhoods, I developed an early passion for photography and the art of creating visuals that tell stories, evoke emotions, and leave a lasting impression.": "أنا أحمد مجدي، من مواليد 1999، من القاهرة. نشأت في أحد أحيائها البسيطة، ومن صغري كان عندي شغف بالتصوير وتكوين المشاهد اللي بتحكي قصص، وتنقل مشاعر ومعاني بتفضل عالقة في الذاكرة.",
  "Over time, I realized that photography was about much more than capturing a beautiful scene or creating an impactful image. It opened my eyes to the power of visual storytelling — the ability to communicate a message, convey meaning, and create a genuine emotional connection. That realization introduced me to a much bigger world: design.": "ومع الوقت، اكتشفت إن التصوير أكبر بكتير من مجرد تكوين مشهد شكله حلو أو صورة مؤثرة. بدأت أشوف الصورة كوسيلة لنقل رسالة، وصناعة معنى، وترك أثر حقيقي. ومن هنا اتفتح قدامي عالم أكبر، وهو عالم التصميم.",
  "To me, design has never been just about beautiful visuals, carefully arranged typography, or a well-balanced color palette. It’s a form of art with a real purpose. It’s about communicating ideas, connecting with people on an emotional level, and influencing decisions that can genuinely make their lives easier and better.": "بالنسبة لي، التصميم عمره ما كان مجرد صورة حلوة، أو شوية ألوان وكلام مترتب بشكل جذاب؛ هو فن حقيقي، بنستخدمه علشان نوصل أفكار، نلمس مشاعر الناس، ونساعدهم ياخدوا قرارات ممكن تغيّر في حياتهم، وتخليها أسهل وأفضل.",
  "This passion eventually led me to pursue a degree in Mass Communication, specializing in Radio and Television, where I began exploring visual media from a deeper perspective and understanding its power to connect with audiences.": "الشغف ده كان واحد من أهم الأسباب اللي وجهتني لدراسة الإعلام، وتحديدًا تخصص الإذاعة والتليفزيون، وهناك بدأت رحلتي في اكتشاف الصورة بشكل أعمق، وفهم تأثيرها وقدرتها على التواصل مع الناس.",
  "Throughout my professional journey, I’ve had the opportunity to work with a wide range of brands across different industries and scales. Each experience has brought new challenges, valuable lessons, and perspectives that have shaped both my professional approach and the person I’ve become.": "على مدار رحلتي المهنية، اشتغلت مع براندات كتير، في مجالات وصناعات مختلفة وعلى مستويات متعددة. كل تجربة كانت فرصة أتعلم حاجة جديدة، وأكتسب خبرات ساهمت في تشكيل شخصيتي وتطوير رؤيتي المهنية والعملية.",
  "I’m here to help you connect with people, tell your story in a way that truly matters, and create something they’ll remember.": "أنا هنا علشان أساعدك توصل للناس، تحكي قصتك بالطريقة الصح، وتسيب أثر يخليهم يفتكروك دايمًا.",
  "Creating designs that go beyond the visual to leave a real impact and meaning.": "خلق تصاميم تتجاوز الجانب الجمالي لتترك أثرًا ومعنى حقيقيًا.",
  "Giving design a role in building meaningful human connections between a brand and its audience.": "أن يكون للتصميم دور في بناء روابط إنسانية مؤثرة بين البراند والجمهور.",
  "Helping brands deliver their messages and connect with their audience visually.": "مساعدة البراندات على إيصال رسائلها والتواصل مع جمهورها بصريًا.",
  "Turning ideas into powerful visual experiences that help people make better decisions.": "تحويل الأفكار إلى تجارب بصرية مؤثرة تساعد الناس على اتخاذ قرارات أفضل.",
  "Crafting creative solutions that combine visual impact with real purpose.": "ابتكار حلول إبداعية تجمع بين التأثير البصري والهدف الحقيقي.",
  "Our Clients": "عملاؤنا",
  "Like what you see?": "أعجبك ما رأيت؟",
 "Main": "القائمة الرئيسية",
 "MEGZ, back to top": "MEGZ، العودة للأعلى",
 "Social media and Ads: view projects": "السوشيال ميديا والإعلانات: عرض المشاريع",
 "Production: watch videos": "الإنتاج: مشاهدة الفيديوهات",
 "Social media and Ads": "السوشيال ميديا والإعلانات",
 "Printing and Packaging": "الطباعة والتغليف",
 "Previous": "السابق",
 "Next": "التالي",
 "Production videos": "فيديوهات الإنتاج",
 "Social media and Ads projects": "مشاريع السوشيال ميديا والإعلانات",
 "Project": "مشروع",
 "Your full name": "اسمك الكامل",
 "Anything else I should know?": "هل هناك أي شيء آخر يجب أن أعرفه؟"
};
  var ABOUT_AR="أنا مصمم جرافيك سينيور، وأؤمن أنه لا شيء يمنح العلامة التجارية قيمة أكبر مما يقوله الناس عنها. <span class=\"g\">لذلك أصمم الطريقة التي تُذكر بها: هويات واضحة، وبصريات جريئة، وأعمال يتحدث عنها الناس.</span>";
  var EN_TITLE=d.title,AR_TITLE='MEGZ — أحمد مجدي، مصمم جرافيك';
  function cnt(n){return n===1?'تصميم واحد':n===2?'تصميمان':n<=10?n+' تصاميم':n+' تصميماً';}
  /* returns the Arabic text for an English string, or null (stay in English) */
  function tx(k){
    if(lang!=='ar')return null;
    if(Object.prototype.hasOwnProperty.call(AR,k))return AR[k];
    var m=k.match(/^(\d+) designs$/);if(m)return cnt(+m[1]);
    m=k.match(/^Watch on (.+?) ↗$/);if(m)return 'شاهد على '+m[1]+' ↖';
    return null;
  }
  function trNode(n){
    var p=n.parentElement;if(!p||!n.nodeValue.trim())return;
    if(p.closest('script,style,svg,[data-split],.about p'))return;
    if(p.tagName==='OPTION'&&p.value!=='')return;
    if(n._en===undefined)n._en=n.nodeValue;
    var key=n._en.trim(),out=tx(key);
    n.nodeValue=out!=null?n._en.replace(key,out):n._en;
  }
  /* translate (or restore) every text node under el; call it after JS writes English text into the page */
  function tr(el){
    if(!el)return;var w=d.createTreeWalker(el,NodeFilter.SHOW_TEXT),n,list=[];
    while(n=w.nextNode())list.push(n);list.forEach(trNode);
  }

  /* countries (names come from the browser, in English or Arabic) */
  var sel=$('#country');
  var CC='AD AE AF AG AI AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FR GA GB GD GE GH GM GN GQ GR GT GW GY HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NZ OM PA PE PG PH PK PL PS PT PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TR TT TW TZ UA UG US UY UZ VA VC VE VN VU WS XK YE ZA ZM ZW'.split(' ');
  function buildCountries(){
    var keep=sel.value;while(sel.options.length>1)sel.remove(1);
    var dn,dnA;try{dn=new Intl.DisplayNames(['en'],{type:'region'});dnA=new Intl.DisplayNames(['ar'],{type:'region'});}catch(x){}
    if(!dn)return;
    CC.map(function(c){return{en:dn.of(c),ar:dnA.of(c)};}).filter(function(x){return x.en;})
      .sort(function(p,q){return p[lang].localeCompare(q[lang],lang);})
      .forEach(function(x){var o=d.createElement('option');o.value=x.en;o.textContent=x[lang];sel.appendChild(o);});
    if(keep)sel.value=keep;
  }
  buildCountries();

  /* Paste the Google Apps Script web-app URL here (see README). While empty, the form uses FormSubmit instead. */
  var FORM_ENDPOINT='';

  /* project form view */
  var fview=$('#view'),pf=$('#pf'),done=$('#done'),btn=$('#send'),fail=$('#fail'),last=null,MAX=10*1024*1024;
  var pview=$('#pview'),oview=$('#oview'),pgrid=$('#pgrid'),stack=[],z=20,noHist=false,quietUntil=0,ownBack=false;
  var IMGS=[
    "img/projects/summer-ads/01.webp",
    "img/projects/summer-ads/02.webp",
    "img/projects/summer-ads/03.webp",
    "img/projects/summer-ads/04.webp",
    "img/projects/summer-ads/05.webp",
    "img/projects/summer-ads/06.webp",
    "img/projects/summer-ads/07.webp",
    "img/projects/summer-ads/08.webp",
    "img/projects/summer-ads/09.webp",
    "img/projects/summer-ads/10.webp",
    "img/projects/boxing-day-2025/01.webp",
    "img/projects/boxing-day-2025/02.webp",
    "img/projects/oronamin-c-visuals/01.webp",
    "img/projects/oronamin-c-visuals/02.webp",
    "img/projects/production/mr-eslam-radwan-ad.webp",
    "img/projects/al-morshedy-flyers/thumb.webp",
    "img/projects/al-morshedy-flyers/01.webp",
    "img/projects/al-morshedy-flyers/02.webp",
    "img/projects/al-morshedy-flyers/03.webp",
    "img/projects/abu-hamdan-menu/thumb.webp",
    "img/projects/abu-hamdan-menu/01.webp",
    "img/projects/abu-hamdan-menu/02.webp",
    "img/projects/abu-hamdan-menu/03.webp",
    "img/projects/abu-hamdan-menu/04.webp",
    "img/projects/abu-hamdan-menu/05.webp"
  ];
  /* Projects are listed newest first, same order as Behance. Add each new project at the TOP: the thumbnail shows the first 3 (left to right) and the buttons follow the same order. */
  var PROJ={
    summer:{cat:'social',n:'AL Morshedy Summer Ads',h:'AL Morshedy<br>Summer Ads',p:'A summer campaign for Al Morshedy Marts: ten social media designs.',a:'Al Morshedy summer ad',c:5,items:[[0,.8],[1,.8],[2,.8],[3,.8],[4,.8],[5,.8],[6,.8],[7,.8],[8,.8],[9,.8]]},
    boxing:{cat:'social',n:'AL Morshedy Boxing Day 2025',h:'AL Morshedy<br>Boxing Day 2025',p:'Outdoor designs for the Boxing Day Sale.',a:'Al Morshedy Boxing Day outdoor ad',c:10,o:'55% 50%',items:[[10,2],[11,2]]},
    oronamin:{cat:'social',n:'Oronamin-C Visuals',h:'Oronamin-C<br>Visuals',p:'Key visuals for Oronamin C Drink: the Japanese drink, now in Egypt.',a:'Oronamin C key visual',c:12,o:'0% 50%',items:[[12,2],[13,2]]},
    menu:{cat:'print',n:'Abu Hamdan Menu',h:'Abu Hamdan<br>Menu',p:'Menu designs for Abou Hamdan Coffee.',a:'Abu Hamdan menu',c:19,items:[[20,1.415],[21,1.415],[22,1.415],[23,1.5],[24,1.5]]},
    flyers:{cat:'print',n:'AL Morshedy Flyers',h:'AL Morshedy<br>Flyers',p:'Printed flyers for Al Morshedy Marts.',a:'Al Morshedy flyer',c:15,items:[[16,1.415],[17,1.415],[18,1.415]]}
  };
  /* The Thumbnail file of each project is only its cover (slide + project list); it is not part of the project's own pages. */
  var CATS={
    social:{h:'Social media<br>& Ads',label:'Social media & Ads',mos:'#mos'},
    print:{h:'Printing<br>& Packaging',label:'Printing & Packaging',mos:'#mos3'}
  };
  var og=$('#ogrid');
  function catKeys(cat){return Object.keys(PROJ).filter(function(k){return PROJ[k].cat===cat;});}
  function cover(P){var im=d.createElement('img');im.alt='';im.src=IMGS[P.c!=null?P.c:P.items[0][0]];if(P.o)im.style.objectPosition=P.o;return im;}
  Object.keys(CATS).forEach(function(cat){
    var mos=$(CATS[cat].mos);
    catKeys(cat).slice(0,3).forEach(function(k){
      var f=d.createElement('figure'),c=d.createElement('figcaption');
      c.textContent=PROJ[k].n;f.appendChild(cover(PROJ[k]));f.appendChild(c);mos.appendChild(f);
    });
  });
  /* project list of one category (built when its slide is opened) */
  function renderOverview(cat){
    og.innerHTML='';$('#ovh').innerHTML=CATS[cat].h;oview.setAttribute('aria-label',CATS[cat].label+' projects');
    catKeys(cat).forEach(function(k,i){
      var P=PROJ[k],a=d.createElement('a'),ci=d.createElement('div'),h=d.createElement('h3'),m=d.createElement('small');
      a.className='oc rv';a.href='#project';a.style.setProperty('--d',(0.5+i*0.1)+'s');
      ci.className='ci';ci.appendChild(cover(P));h.textContent=P.n;
      m.innerHTML='<span>'+P.items.length+' designs</span><span aria-hidden="true">→</span>';
      a.appendChild(ci);a.appendChild(h);a.appendChild(m);og.appendChild(a);
      a.addEventListener('click',function(e){e.preventDefault();buildProject(k);openV(pview);});
    });
    tr(oview);
  }
  /* Videos: newest first. t = index of the thumbnail in IMGS, id = Vimeo video id */
  var VIDS=[{n:'Mr Eslam Radwan AD',id:'1252900432',u:'https://vimeo.com/1252900432',l:'Vimeo',t:14}];
  /* For YouTube or Drive, add src:'<embed url>' to the entry (and change u and l); otherwise the Vimeo player is used. */
  var vview=$('#vview'),vlist=$('#vlist'),mos2=$('#mos2'),aview=$('#aview');
  VIDS.slice(0,3).forEach(function(v){
    var f=d.createElement('figure'),im=d.createElement('img'),c=d.createElement('figcaption');
    im.alt='';im.src=IMGS[v.t];c.textContent=v.n;f.appendChild(im);f.appendChild(c);mos2.appendChild(f);
  });
  function drawVid(c,play){
    var v=c._v;c._playing=play;c.innerHTML='';
    var box=d.createElement('div');
    if(play){
      box.className='vframe';
      var fr=d.createElement('iframe');
      fr.src=v.src||('https://player.vimeo.com/video/'+v.id+'?autoplay=1&title=0&byline=0&portrait=0&dnt=1');
      fr.allow='autoplay; fullscreen; picture-in-picture';fr.setAttribute('allowfullscreen','');fr.title=v.n;
      box.appendChild(fr);
    }else{
      var b=d.createElement('button'),im=d.createElement('img');
      b.className='vthumb';b.type='button';b.setAttribute('aria-label','Play '+v.n);
      im.alt='';im.src=IMGS[v.t];b.appendChild(im);
      b.insertAdjacentHTML('beforeend','<span class="play" aria-hidden="true"><span><svg width="28" height="28" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#231f20"/></svg></span></span>');
      b.addEventListener('click',function(){drawVid(c,true);});
      box.appendChild(b);
    }
    var m=d.createElement('div'),h=d.createElement('h3');
    m.className='vmeta';h.textContent=v.n;m.appendChild(h);
    var a=d.createElement('a');a.className='vlink';a.href=v.u;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Watch on '+(v.l||'Vimeo')+' ↗';m.appendChild(a);
    c.appendChild(box);c.appendChild(m);tr(c);
  }
  VIDS.forEach(function(v,i){
    var c=d.createElement('div');c.className='rv';c.style.setProperty('--d',(0.5+i*0.1)+'s');c._v=v;drawVid(c,false);vlist.appendChild(c);
  });
  function resetVideos(){[].forEach.call(vlist.children,function(c){if(c._playing)drawVid(c,false);});}
  var gimgs=[];
  /* near-square (1:1, 4:5, 3:4) sit two per row; wide or tall formats get a full row */
  function buildProject(k){
    var P=PROJ[k],half=0;
    $('#pvh').innerHTML=P.h;$('#pvp').textContent=P.p;$('#pvl').textContent=CATS[P.cat].label;tr($('#pvh'));tr($('#pvp'));tr($('#pvl'));pgrid.innerHTML='';
    if(!P._imgs)P._imgs=P.items.map(function(it,i){
      var r=it[1],im=d.createElement('img');
      im.decoding='async';im.src=IMGS[it[0]];im.alt=P.a+', design '+(i+1);im.style.aspectRatio=r;
      if(r>=.7&&r<=1.15){im.style.transitionDelay=(half%2?'.12s':'0s');half++;}
      else{im.className=r<.7?'full tall':'full';half=0;}
      return im;
    });
    P._imgs.forEach(function(im){im.classList.remove('in');pgrid.appendChild(im);});
    gimgs=P._imgs;
  }
  var gio=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;var im=e.target;gio.unobserve(im);
    (im.decode?im.decode():Promise.resolve()).catch(function(){}).then(function(){requestAnimationFrame(function(){im.classList.add('in');});});
  });},{root:pview,threshold:.12});
  function armGrid(){gimgs.forEach(function(im){if(!im.classList.contains('in'))gio.observe(im);});}
  /* Views stack on top of each other: a new one slides up over the current one, which stays underneath. */
  function openV(v){
    if(stack.indexOf(v)>-1)return;
    var prev=stack[stack.length-1]||null;
    if(!prev)last=d.activeElement;
    if(prev===vview)resetVideos();
    if(v===fview&&!done.hidden)resetForm();
    var bk=v.querySelector('.back');
    if(bk){bk.textContent=!prev?'← Back to home':(v===pview&&prev===oview?'← Back to projects':'← Back');tr(bk);}
    v.classList.remove('nt');v.style.zIndex=++z;v.scrollTop=0;v.classList.add('open');
    root.classList.add('lock');stack.push(v);quietUntil=performance.now()+1000;
    if(prev===aview)stopAuto();
    syncNav();
    if(v===aview)setTimeout(function(){if(stack[stack.length-1]===aview)startAuto();},700);
    try{history.pushState({d:stack.length},'',v===aview?'#about-me':undefined);}catch(x){noHist=true;}
    setTimeout(function(){if(stack[stack.length-1]===v&&bk)bk.focus({preventScroll:true});},750);
    if(v===pview)setTimeout(armGrid,450);
  }
  try{history.scrollRestoration='manual';}catch(x){}
  /* Every view is a history entry, so the phone's back swipe (or the browser's back button) closes the top view instead of leaving the site. */
  function closeTo(n,anim){
    if(stack.length<=n)return;
    var closing=stack.splice(n),top=closing.pop(),instant=closing.slice();
    if(closing.indexOf(aview)>-1||top===aview)stopAuto();
    syncNav();
    if(stack[stack.length-1]===aview)startAuto();
    if(!anim)instant.push(top);
    quietUntil=performance.now()+1000;
    instant.forEach(function(v){v.classList.add('nt');v.classList.remove('open');});
    if(top===vview||closing.indexOf(vview)>-1)resetVideos();
    top.classList.remove('open');
    if(!stack.length){root.classList.remove('lock');if(last&&last.focus)last.focus({preventScroll:true});}
    setTimeout(function(){instant.forEach(function(v){v.classList.remove('nt');});},80);
  }
  function goBack(){if(!stack.length)return;if(noHist)closeTo(stack.length-1,true);else{ownBack=true;setTimeout(function(){ownBack=false;},700);history.back();}}
  function closeAll(){if(!stack.length)return;if(noHist)closeTo(0,true);else{ownBack=true;setTimeout(function(){ownBack=false;},700);history.go(-stack.length);}}
  window.addEventListener('popstate',function(e){var anim=ownBack;ownBack=false;closeTo((e.state&&e.state.d)||0,anim);});
  [].forEach.call(d.querySelectorAll('a[href="#about-me"]'),function(a){a.addEventListener('click',function(e){e.preventDefault();openV(aview);});});
  /* header on the About page: it is the real site header, kept above the page */
  var navEl=$('nav'),menuLinks=[].slice.call(d.querySelectorAll('.menu a'));
  function syncNav(){
    var on=stack[stack.length-1]===aview;
    root.classList.toggle('about-on',on);
    menuLinks.forEach(function(a){var h=a.getAttribute('href');a.classList.toggle('on',on?h==='#about':h==='#home');});
    navEl.classList.remove('hide');
  }
  menuLinks.forEach(function(a){
    a.addEventListener('click',function(e){
      if(!stack.length)return;
      e.preventDefault();
      var h=a.getAttribute('href');
      if(stack[stack.length-1]===aview&&h==='#about')return;
      var tg=h==='#home'?null:d.querySelector(h);
      window.scrollTo({top:tg?tg.getBoundingClientRect().top+window.pageYOffset:0,left:0,behavior:'instant'});
      closeAll();
    });
  });
  var aT;
  aview.addEventListener('scroll',function(){
    if(aview.scrollTop<60){clearTimeout(aT);navEl.classList.remove('hide');return;}
    navEl.classList.add('hide');clearTimeout(aT);
    aT=setTimeout(function(){navEl.classList.remove('hide');},280);
  },{passive:true});

  /* tools: one lights up softly by itself for 2 seconds, then another random one.
     Hovering (mouse) or tapping (touch) a tool lights that one instead. */
  var toolsBox=$('#tools'),toolEls=[].slice.call(d.querySelectorAll('.tool')),autoT=null,lastAuto=-1,hoverOn=false,tapOn=false,tapT=null;
  function clearLit(){toolEls.forEach(function(o){o.classList.remove('lit');});}
  function tick(){
    if(hoverOn||tapOn)return;
    clearLit();var i;
    do{i=Math.floor(Math.random()*toolEls.length);}while(i===lastAuto&&toolEls.length>1);
    lastAuto=i;toolEls[i].classList.add('lit');
  }
  function startAuto(delay){
    if(reduce)return;clearInterval(autoT);toolsBox.classList.add('cycling');
    setTimeout(tick,delay||900);autoT=setInterval(tick,2000);
  }
  function stopAuto(){clearInterval(autoT);autoT=null;clearLit();toolsBox.classList.remove('cycling');}
  toolEls.forEach(function(t){
    t.addEventListener('pointerenter',function(e){if(e.pointerType!=='mouse')return;hoverOn=true;clearLit();});
    t.addEventListener('pointerleave',function(e){if(e.pointerType!=='mouse')return;hoverOn=false;if(autoT)startAuto(500);});
    t.addEventListener('pointerup',function(e){
      if(e.pointerType==='mouse')return;
      tapOn=true;clearLit();toolEls.forEach(function(o){o.classList.remove('on');});t.classList.add('on');
      clearTimeout(tapT);tapT=setTimeout(function(){t.classList.remove('on');tapOn=false;if(autoT)startAuto(400);},2000);
    });
  });
  [].forEach.call(d.querySelectorAll('a[href="#start"]'),function(a){a.addEventListener('click',function(e){e.preventDefault();openV(fview);});});
  [].forEach.call(d.querySelectorAll('.back'),function(b){b.addEventListener('click',goBack);});
  $('#back2').addEventListener('click',closeAll);
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&stack.length)goBack();});

  function check(el){
    var f=el.closest('.f'),m=f.querySelector('.msg'),v=el.value.trim(),t='';
    if(el.required&&(el.type==='file'?!el.files.length:!v))t='This field is required';
    else if(el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))t='Enter a valid email address';
    else if(el.type==='tel'&&!/^\+?[0-9\s()\-]{7,20}$/.test(v))t='Enter a valid phone number';
    else if(el.type==='file'&&el.files[0]&&el.files[0].size>MAX)t='This file is larger than 10 MB';
    f.classList.toggle('err',!!t);if(m){m.textContent=t;tr(m);}el.setAttribute('aria-invalid',t?'true':'false');
    return !t;
  }
  var fields=[].slice.call(pf.querySelectorAll('[name]:not([name^="_"])'));
  pf.addEventListener('input',function(e){if(e.target.closest('.f.err'))check(e.target);});
  $('#brief').addEventListener('change',function(){
    var fl=this.files[0];$('#dt').textContent=fl?fl.name:'Choose a file to attach';tr($('#dt'));
    if(fl||this.closest('.f').classList.contains('err'))check(this);
  });
  pf.addEventListener('submit',function(e){
    var bad=null;
    fields.forEach(function(el){if(!check(el)&&!bad)bad=el;});
    if(bad){e.preventDefault();bad.focus();return;}
    e.preventDefault();
    if(FORM_ENDPOINT){sendViaScript();return;}
    /* TODO: no backend is connected yet, so this only shows the thank-you message and nothing is delivered. */
    showDone();
  });
  function resetForm(){
    pf.reset();$('#dt').textContent='Choose a file to attach';btn.disabled=false;btn.textContent='Send request';tr($('#dt'));tr(btn);
    fail.hidden=true;pf.hidden=false;done.hidden=true;
    [].forEach.call(pf.querySelectorAll('.f.err'),function(f){f.classList.remove('err');});
  }
  function showDone(){pf.hidden=true;done.hidden=false;fview.scrollTop=0;}
  function fileToBase64(f){
    return new Promise(function(res,rej){
      var r=new FileReader();
      r.onload=function(){res(String(r.result).split(',')[1]);};
      r.onerror=rej;r.readAsDataURL(f);
    });
  }
  /* Fast path: posts to the owner's Google Apps Script (see README). Resolves only when the script confirms it sent the email. */
  function sendViaScript(){
    fail.hidden=true;btn.disabled=true;btn.textContent='Sending…';tr(btn);
    var fl=$('#brief').files[0],data={},tm;
    fields.forEach(function(el){if(el.type!=='file')data[el.name]=el.value.trim();});
    data._honey=pf.querySelector('[name="_honey"]').value;
    var ctl=new AbortController();tm=setTimeout(function(){ctl.abort();},90000);
    fileToBase64(fl).then(function(b64){
      data.file={name:fl.name,type:fl.type,data:b64};
      return fetch(FORM_ENDPOINT,{method:'POST',body:JSON.stringify(data),signal:ctl.signal});
    }).then(function(r){
      if(!r.ok)throw new Error('HTTP '+r.status);
      return r.text();
    }).then(function(txt){
      var j;try{j=JSON.parse(txt);}catch(x){throw new Error('the server did not answer with JSON: check that the script is deployed for "Anyone"');}
      if(!j.ok)throw new Error('server: '+(j.error||'rejected'));
      clearTimeout(tm);showDone();
    }).catch(function(err){
      clearTimeout(tm);btn.disabled=false;btn.textContent='Send request';tr(btn);
      fail.textContent='Sorry, the request couldn’t be sent. Please email me directly at ahmedmagdy.visual@gmail.com ('+(err&&err.message?err.message:'unknown error')+')';
      fail.hidden=false;
    });
  }

  /* work slider */
  var tabs=[].slice.call(d.querySelectorAll('.tab')),sl=[].slice.call(d.querySelectorAll('.slide')),
      trk=$('#trk'),wg=$('#wg'),view=$('#sl'),cur=0;
  function go(n){
    cur=(n+sl.length)%sl.length;
    var w=sl[0].offsetWidth+16,max=trk.scrollWidth-view.offsetWidth;
    trk.style.transform='translate3d('+((lang==='ar'?1:-1)*Math.min(cur*w,max))+'px,0,0)';
    sl.forEach(function(e,i){e.classList.toggle('active',i===cur);});
    tabs.forEach(function(t,i){t.classList.toggle('on',i===cur);t.setAttribute('aria-current',i===cur);});
  }
  tabs.forEach(function(t,i){
    t.addEventListener('click',function(){if(i!==cur)go(i);});
    t.querySelector('i').addEventListener('animationend',function(){if(t.classList.contains('on'))go(cur+1);});
  });
  $('#next').onclick=function(){go(cur+1)};
  $('#prev').onclick=function(){go(cur-1)};
  var sx=null;
  view.addEventListener('pointerdown',function(e){sx=e.clientX;});
  var dragged=false,s1=$('#s1');
  view.addEventListener('pointerup',function(e){
    if(sx===null)return;var dx=e.clientX-sx;sx=null;dragged=Math.abs(dx)>10;
    if(lang==='ar')dx=-dx;
    if(dx<-50)go(cur+1);else if(dx>50)go(cur-1);
  });
  view.addEventListener('pointercancel',function(){sx=null;});
  function bindSlide(el,idx,target,before){
    function open(){
      if(dragged){dragged=false;return;}
      if(!el.classList.contains('active')){go(idx);return;}
      if(before)before();
      openV(target);
    }
    el.addEventListener('click',open);
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
  }
  bindSlide(s1,0,oview,function(){renderOverview('social');});
  bindSlide($('#s2'),1,vview);
  bindSlide($('#s3'),2,oview,function(){renderOverview('print');});
  function goTop(e){
    e.preventDefault();
    if(stack.length){
      /* inside a view: jump the page to the top at once, then slide the view away, so nothing scrolls behind it */
      window.scrollTo({top:0,left:0,behavior:'instant'});
      closeAll();
    }else window.scrollTo({top:0,behavior:'smooth'});
  }
  [].forEach.call(d.querySelectorAll('a.logo'),function(a){a.addEventListener('click',goTop);});
  [].forEach.call(d.querySelectorAll('.ptop img,.vtop img'),function(i){i.style.cursor='pointer';i.addEventListener('click',goTop);});
  window.addEventListener('resize',function(){go(cur);});
  wg.addEventListener('mouseenter',function(){wg.classList.add('paused');});
  wg.addEventListener('mouseleave',function(){wg.classList.remove('paused');});
  new IntersectionObserver(function(es){wg.classList.toggle('paused',!es[0].isIntersecting);},{threshold:.2}).observe(wg);

  /* client logos: the list is doubled so the loop has no gap */
  /* name, file, width and gap-after, measured on the approved reference strip (so every logo keeps its size and spacing) */
  var CLIENTS=[['Mabani Al-Watan','mabani',435,36],['Amore','amore',168,47],['El Zenouki','el-zenouki',174,47],['Lava','lava',210,54],['Neoflam','neoflam',260,48],['Pyrex','pyrex',240,30],['Nouval','nouval',284,31],['Top Chef','topchef',239,42],['Al Morshedy Marts','al-morshedy',339,67],['Cookin Aboud','cookin',200,63],['Master','master',316,43],['Zinox','zinox',319,36],['Vileda','vileda',194,27],['Aloha','aloha',336,34],['MF Supplements','mf-supplements',469,34],['Cardoo','cardo',205,30],['WIS Marketing','wis',136,42]];
  var clTrack=$('#cltrack');
  [0,1].forEach(function(k){
    CLIENTS.forEach(function(c){
      var box=d.createElement('div'),im=d.createElement('img');
      box.className='cl';box.style.setProperty('--w',c[2]);box.style.setProperty('--g',c[3]);
      im.src='img/clients/'+c[1]+'.webp';im.alt=k?'':c[0];im.decoding='async';
      if(k)box.setAttribute('aria-hidden','true');
      box.appendChild(im);clTrack.appendChild(box);
    });
  });

  /* split About into words */
  var words=[],aboutP=$('.about p'),aboutEN=aboutP.innerHTML;
  function splitWords(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var f=d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function(t){
          if(!t)return;
          if(/^\s+$/.test(t)){f.appendChild(d.createTextNode(t));return;}
          var w=d.createElement('span');w.className='w';w.textContent=t;f.appendChild(w);words.push(w);
        });
        n.parentNode.replaceChild(f,n);
      }else if(n.nodeType===1&&!n.classList.contains('w')){splitWords(n);}
    });
  }
  splitWords(aboutP);

  /* split headings into masked words */
  var heads=[].slice.call(d.querySelectorAll('[data-split]'));
  function buildHead(h,text){
    h.textContent='';
    text.trim().split(/\s+/).forEach(function(w,i){
      var m=d.createElement('span');m.className='m';
      var s=d.createElement('span');s.className='i';s.textContent=w;s.style.transitionDelay=(i*70)+'ms';
      m.appendChild(s);h.appendChild(m);h.appendChild(d.createTextNode(' '));
    });
  }
  heads.forEach(function(h){h._en=h.textContent.trim();buildHead(h,h._en);});

  /* reveal on enter */
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var el=e.target;io.unobserve(el);
      if(el.classList.contains('card')){
        el.style.transitionDelay=(Math.min(el._i,3)*110)+'ms';el.classList.add('in');
        setTimeout(function(){el.style.transitionDelay='';el.classList.add('done');},1300);
      }else{el.classList.add('in');if(el.matches('h2')&&el.closest('.cta'))el.closest('.cta').classList.add('in-pill');}
    });
  },{threshold:.25});
  [].forEach.call(d.querySelectorAll('.card'),function(c,i){c._i=i;io.observe(c);});
  heads.forEach(function(h){io.observe(h);});

  /* ---------- switch language ---------- */
  var langBtns=[].slice.call(d.querySelectorAll('.lang'));
  function applyLang(l){
    lang=l;root.lang=l;root.dir=l==='ar'?'rtl':'ltr';
    try{localStorage.setItem('megz-lang',l);}catch(x){}
    langBtns.forEach(function(b){b.textContent=l==='ar'?'EN':'عربي';b.setAttribute('aria-label',l==='ar'?'Switch to English':'التبديل إلى العربية');});
    d.title=l==='ar'?AR_TITLE:EN_TITLE;
    buildCountries();
    tr(d.body);
    [].forEach.call(d.querySelectorAll('[aria-label],[placeholder]'),function(e){
      if(e.classList.contains('lang'))return;
      ['aria-label','placeholder'].forEach(function(a){
        var v=e.getAttribute(a);if(v==null)return;var k='_en_'+a;
        if(e[k]===undefined)e[k]=v;var o=tx(e[k]);e.setAttribute(a,o!=null?o:e[k]);
      });
    });
    aboutP.innerHTML=l==='ar'?ABOUT_AR:aboutEN;words.length=0;splitWords(aboutP);
    heads.forEach(function(h){var out=tx(h._en);buildHead(h,out!=null?out:h._en);});
    go(cur);
    window.dispatchEvent(new Event('scroll'));
  }
  langBtns.forEach(function(b){b.addEventListener('click',function(){applyLang(lang==='ar'?'en':'ar');b.blur();});});
  if(lang==='ar')applyLang('ar');
  if(location.hash==='#about-me'){try{history.replaceState(null,'',location.pathname+location.search);}catch(x){}openV(aview);}

  if(reduce)return;

  /* scroll-linked motion */
  var bar=$('#bar'),nav=$('nav'),hero=$('.hero'),copy=$('.hero-copy'),tags=$('.hero-tags'),
      about=$('.about p'),track=$('.track'),last=0,navT=0,ticking=false;
  function clamp(v){return Math.max(0,Math.min(1,v));}
  function onScroll(){
    var y=window.pageYOffset,vh=window.innerHeight,max=root.scrollHeight-vh;
    bar.style.transform='scaleX('+(max>0?y/max:0)+')';

    if(y<vh*1.3){
      hero.style.setProperty('--z',1+(y/vh)*.12);
      var o=1-clamp(y/(vh*.45));
      copy.style.opacity=o;copy.style.transform='translate3d(0,'+(-y*.18)+'px,0)';
      tags.style.opacity=o;tags.style.transform='translate3d(0,'+(-y*.18)+'px,0)';
    }

    nav.classList.toggle('solid',y>vh*.85);
    var dy=y-last;last=y;
    if(y<80){clearTimeout(navT);nav.classList.remove('hide');}
    else if(Math.abs(dy)>1&&!stack.length&&performance.now()>quietUntil){
      nav.classList.add('hide');clearTimeout(navT);
      navT=setTimeout(function(){nav.classList.remove('hide');},280);
    }

    var r=about.getBoundingClientRect(),t=clamp((vh*.9-r.top)/(vh*.25+r.height*.5)),n=Math.round(t*words.length);
    for(var i=0;i<words.length;i++)words[i].classList.toggle('on',i<n);
    ticking=false;
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
  onScroll();
  d.addEventListener('mousemove',function(e){if(e.clientY<70)nav.classList.remove('hide');},{passive:true});
  nav.addEventListener('focusin',function(){nav.classList.remove('hide');});

  /* marquee: speed and direction follow the scroll */
  var x=0,v=0,py=window.pageYOffset,dir=1;
  function loop(){
    var cy=window.pageYOffset,dv=cy-py;py=cy;
    if(dv>2)dir=1;else if(dv<-2)dir=-1;
    v+=(Math.abs(dv)-v)*.1;
    x-=dir*(.7+Math.min(v,40)*.3);
    var half=track.scrollWidth/2;
    if(x<=-half)x+=half;if(x>0)x-=half;
    track.style.transform='translate3d('+x+'px,0,0)';
    requestAnimationFrame(loop);
  }
  loop();
})();
