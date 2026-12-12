(function(){
  var d=document,root=d.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  root.classList.add('js');
  function $(q){return d.querySelector(q)}

  /* countries */
  var sel=$('#country');
  'Afghanistan,Albania,Algeria,Andorra,Angola,Argentina,Armenia,Australia,Austria,Azerbaijan,Bahamas,Bahrain,Bangladesh,Barbados,Belarus,Belgium,Belize,Benin,Bhutan,Bolivia,Bosnia and Herzegovina,Botswana,Brazil,Brunei,Bulgaria,Burkina Faso,Burundi,Cambodia,Cameroon,Canada,Cape Verde,Chad,Chile,China,Colombia,Comoros,Congo,Costa Rica,Croatia,Cuba,Cyprus,Czechia,Denmark,Djibouti,Dominican Republic,Ecuador,Egypt,El Salvador,Eritrea,Estonia,Eswatini,Ethiopia,Fiji,Finland,France,Gabon,Gambia,Georgia,Germany,Ghana,Greece,Guatemala,Guinea,Guyana,Haiti,Honduras,Hungary,Iceland,India,Indonesia,Iran,Iraq,Ireland,Italy,Ivory Coast,Jamaica,Japan,Jordan,Kazakhstan,Kenya,Kosovo,Kuwait,Kyrgyzstan,Laos,Latvia,Lebanon,Lesotho,Liberia,Libya,Lithuania,Luxembourg,Madagascar,Malawi,Malaysia,Maldives,Mali,Malta,Mauritania,Mauritius,Mexico,Moldova,Monaco,Mongolia,Montenegro,Morocco,Mozambique,Myanmar,Namibia,Nepal,Netherlands,New Zealand,Nicaragua,Niger,Nigeria,North Macedonia,Norway,Oman,Pakistan,Palestine,Panama,Paraguay,Peru,Philippines,Poland,Portugal,Qatar,Romania,Russia,Rwanda,Saudi Arabia,Senegal,Serbia,Singapore,Slovakia,Slovenia,Somalia,South Africa,South Korea,South Sudan,Spain,Sri Lanka,Sudan,Suriname,Sweden,Switzerland,Syria,Taiwan,Tajikistan,Tanzania,Thailand,Togo,Trinidad and Tobago,Tunisia,Turkey,Turkmenistan,Uganda,Ukraine,United Arab Emirates,United Kingdom,United States,Uruguay,Uzbekistan,Venezuela,Vietnam,Yemen,Zambia,Zimbabwe'.split(',').forEach(function(c){var o=d.createElement('option');o.value=o.textContent=c;sel.appendChild(o);});

  /* Paste the Google Apps Script web-app URL here (see README). While empty, the form uses FormSubmit instead. */
  var FORM_ENDPOINT='';

  /* project form view */
  var fview=$('#view'),pf=$('#pf'),done=$('#done'),btn=$('#send'),fail=$('#fail'),last=null,MAX=10*1024*1024;
  var pview=$('#pview'),oview=$('#oview'),pgrid=$('#pgrid'),stack=[],z=20,noHist=false;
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
    "img/projects/production/mr-eslam-radwan-ad.webp"
  ];
  /* Projects are listed newest first, same order as Behance. Add each new project at the TOP: the thumbnail shows the first 3 (left to right) and the buttons follow the same order. */
  var PROJ={
    summer:{n:'AL Morshedy Summer Ads',h:'AL Morshedy<br>Summer Ads',p:'A summer campaign for Al Morshedy Marts: ten social media designs.',a:'Al Morshedy summer ad',c:5,items:[[0,.8],[1,.8],[2,.8],[3,.8],[4,.8],[5,.8],[6,.8],[7,.8],[8,.8],[9,.8]]},
    boxing:{n:'AL Morshedy Boxing Day 2025',h:'AL Morshedy<br>Boxing Day 2025',p:'Outdoor designs for the Boxing Day Sale.',a:'Al Morshedy Boxing Day outdoor ad',c:10,o:'55% 50%',items:[[10,2],[11,2]]},
    oronamin:{n:'Oronamin-C Visuals',h:'Oronamin-C<br>Visuals',p:'Key visuals for Oronamin C Drink: the Japanese drink, now in Egypt.',a:'Oronamin C key visual',c:12,o:'0% 50%',items:[[12,2],[13,2]]}
  };
  var mos=$('#mos'),og=$('#ogrid'),keys=Object.keys(PROJ);
  function cover(P){var im=d.createElement('img');im.alt='';im.src=IMGS[P.c!=null?P.c:P.items[0][0]];if(P.o)im.style.objectPosition=P.o;return im;}
  keys.slice(0,3).forEach(function(k){
    var f=d.createElement('figure'),c=d.createElement('figcaption');
    c.textContent=PROJ[k].n;f.appendChild(cover(PROJ[k]));f.appendChild(c);mos.appendChild(f);
  });
  keys.forEach(function(k,i){
    var P=PROJ[k],a=d.createElement('a'),ci=d.createElement('div'),h=d.createElement('h3'),m=d.createElement('small');
    a.className='oc rv';a.href='#project';a.setAttribute('data-project',k);a.style.setProperty('--d',(0.5+i*0.1)+'s');
    ci.className='ci';ci.appendChild(cover(P));h.textContent=P.n;
    m.innerHTML='<span>'+P.items.length+' designs</span><span aria-hidden="true">→</span>';
    a.appendChild(ci);a.appendChild(h);a.appendChild(m);og.appendChild(a);
  });
  /* Videos: newest first. t = index of the thumbnail in IMGS, id = Vimeo video id */
  var VIDS=[{n:'Mr Eslam Radwan AD',id:'1252900432',u:'https://vimeo.com/1252900432',l:'Vimeo',t:14}];
  /* For YouTube or Drive, add src:'<embed url>' to the entry (and change u and l); otherwise the Vimeo player is used. */
  var vview=$('#vview'),vlist=$('#vlist'),mos2=$('#mos2');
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
    c.appendChild(box);c.appendChild(m);
  }
  VIDS.forEach(function(v,i){
    var c=d.createElement('div');c.className='rv';c.style.setProperty('--d',(0.5+i*0.1)+'s');c._v=v;drawVid(c,false);vlist.appendChild(c);
  });
  function resetVideos(){[].forEach.call(vlist.children,function(c){if(c._playing)drawVid(c,false);});}
  var gimgs=[];
  /* near-square (1:1, 4:5, 3:4) sit two per row; wide or tall formats get a full row */
  function buildProject(k){
    var P=PROJ[k],half=0;
    $('#pvh').innerHTML=P.h;$('#pvp').textContent=P.p;pgrid.innerHTML='';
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
    if(bk)bk.textContent=!prev?'← Back to home':(v===pview&&prev===oview?'← Back to projects':'← Back');
    v.classList.remove('nt');v.style.zIndex=++z;v.scrollTop=0;v.classList.add('open');
    root.classList.add('lock');stack.push(v);
    try{history.pushState({d:stack.length},'');}catch(x){noHist=true;}
    setTimeout(function(){if(stack[stack.length-1]===v&&bk)bk.focus({preventScroll:true});},750);
    if(v===pview)setTimeout(armGrid,450);
  }
  /* Every view is a history entry, so the phone's back swipe (or the browser's back button) closes the top view instead of leaving the site. */
  var ownBack=false,coarse=window.matchMedia&&matchMedia('(pointer:coarse)').matches;
  function closeTo(n,anim){
    if(stack.length<=n)return;
    var closing=stack.splice(n),top=closing.pop(),instant=closing.slice();
    /* A back swipe on a phone already plays the browser's own transition, so close instantly then (no second animation). */
    if(!anim)instant.push(top);
    instant.forEach(function(v){v.classList.add('nt');v.classList.remove('open');});
    if(top===vview||closing.indexOf(vview)>-1)resetVideos();
    top.classList.remove('open');
    if(!stack.length){root.classList.remove('lock');if(last&&last.focus)last.focus({preventScroll:true});}
    setTimeout(function(){instant.forEach(function(v){v.classList.remove('nt');});},80);
  }
  function goBack(){if(!stack.length)return;if(noHist)closeTo(stack.length-1,true);else{ownBack=true;history.back();}}
  function closeAll(){if(!stack.length)return;if(noHist)closeTo(0,true);else{ownBack=true;history.go(-stack.length);}}
  window.addEventListener('popstate',function(e){var anim=ownBack||!coarse;ownBack=false;closeTo((e.state&&e.state.d)||0,anim);});
  [].forEach.call(d.querySelectorAll('a[href="#start"]'),function(a){a.addEventListener('click',function(e){e.preventDefault();openV(fview);});});
  [].forEach.call(d.querySelectorAll('a[data-project]'),function(a){a.addEventListener('click',function(e){e.preventDefault();buildProject(a.getAttribute('data-project'));openV(pview);});});
  [].forEach.call(d.querySelectorAll('.back'),function(b){b.addEventListener('click',goBack);});
  $('#back2').addEventListener('click',closeAll);
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&stack.length)goBack();});

  function check(el){
    var f=el.closest('.f'),m=f.querySelector('.msg'),v=el.value.trim(),t='';
    if(el.required&&(el.type==='file'?!el.files.length:!v))t='This field is required';
    else if(el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))t='Enter a valid email address';
    else if(el.type==='tel'&&!/^\+?[0-9\s()\-]{7,20}$/.test(v))t='Enter a valid phone number';
    else if(el.type==='file'&&el.files[0]&&el.files[0].size>MAX)t='This file is larger than 10 MB';
    f.classList.toggle('err',!!t);if(m)m.textContent=t;el.setAttribute('aria-invalid',t?'true':'false');
    return !t;
  }
  var fields=[].slice.call(pf.querySelectorAll('[name]:not([name^="_"])'));
  pf.addEventListener('input',function(e){if(e.target.closest('.f.err'))check(e.target);});
  $('#brief').addEventListener('change',function(){
    var fl=this.files[0];$('#dt').textContent=fl?fl.name:'Choose a file to attach';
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
    pf.reset();$('#dt').textContent='Choose a file to attach';btn.disabled=false;btn.textContent='Send request';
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
    fail.hidden=true;btn.disabled=true;btn.textContent='Sending…';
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
      clearTimeout(tm);btn.disabled=false;btn.textContent='Send request';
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
    trk.style.transform='translate3d('+(-Math.min(cur*w,max))+'px,0,0)';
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
    if(dx<-50)go(cur+1);else if(dx>50)go(cur-1);
  });
  view.addEventListener('pointercancel',function(){sx=null;});
  function bindSlide(el,idx,target){
    function open(){
      if(dragged){dragged=false;return;}
      if(!el.classList.contains('active')){go(idx);return;}
      openV(target);
    }
    el.addEventListener('click',open);
    el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
  }
  bindSlide(s1,0,oview);bindSlide($('#s2'),1,vview);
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

  /* split About into words */
  var words=[];
  (function split(node,grey){
    Array.prototype.slice.call(node.childNodes).forEach(function(n){
      if(n.nodeType===3){
        var f=d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function(t){
          if(!t)return;
          if(/^\s+$/.test(t)){f.appendChild(d.createTextNode(t));return;}
          var w=d.createElement('span');w.className='w';w.textContent=t;f.appendChild(w);words.push(w);
        });
        n.parentNode.replaceChild(f,n);
      }else if(n.nodeType===1&&!n.classList.contains('w')){split(n);}
    });
  })($('.about p'));

  /* split headings into masked words */
  var heads=[].slice.call(d.querySelectorAll('[data-split]'));
  heads.forEach(function(h){
    var t=h.textContent.trim().split(/\s+/);h.textContent='';
    t.forEach(function(w,i){
      var m=d.createElement('span');m.className='m';
      var s=d.createElement('span');s.className='i';s.textContent=w;s.style.transitionDelay=(i*70)+'ms';
      m.appendChild(s);h.appendChild(m);h.appendChild(d.createTextNode(' '));
    });
  });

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
    else if(Math.abs(dy)>1){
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
