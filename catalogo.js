/* Catalogo dinamico Academy — vanilla, prefisso na- */
(function(){
  var WA='https://wa.me/393299695400';
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  function slug(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
  window.initCatalog=function(container,data,mode){
    data=(data||[]).filter(function(c){return c.visibile!==false});
    if(!data.length)return false;
    var cats=[];data.forEach(function(c){if(cats.indexOf(c.categoria)<0)cats.push(c.categoria)});
    var active='Tutti',list=data,openIdx=-1,lastFocus=null,cards=[];
    container.textContent='';container.className='na-cat';
    var pills=el('div','na-pills');pills.setAttribute('role','group');pills.setAttribute('aria-label','Categorie');
    var count=el('p','na-count');count.setAttribute('aria-live','polite');
    var grid=el('div','na-grid');
    ['Tutti'].concat(cats).forEach(function(n){
      var b=el('button','na-pill',n);b.type='button';b.setAttribute('aria-pressed',String(n===active));b.dataset.cat=n;
      b.addEventListener('click',function(){setCat(n)});pills.appendChild(b)});
    container.appendChild(pills);container.appendChild(count);container.appendChild(grid);
    function setCat(n){
      active=n;[].forEach.call(pills.children,function(b){b.setAttribute('aria-pressed',String(b.dataset.cat===n))});
      list=n==='Tutti'?data:data.filter(function(c){return c.categoria===n});render()}
    function render(){
      grid.textContent='';cards=[];
      count.textContent=list.length+(list.length===1?' corso':' corsi')+(active==='Tutti'?'':' · '+active);
      list.forEach(function(c,i){
        var b=el('button','na-card');b.type='button';b.style.animationDelay=(RM?0:Math.min(i,8)*40)+'ms';
        b.setAttribute('aria-haspopup','dialog');
        b.appendChild(el('span','na-k',c.categoria));b.appendChild(el('h3',null,c.titolo));
        if(c.sottotitolo)b.appendChild(el('p','na-s',c.sottotitolo));
        var m=el('div','na-m');m.appendChild(el('span',null,c.durata||''));m.appendChild(el('b',null,c.quota||'Su richiesta'));b.appendChild(m);
        b.addEventListener('click',function(){openPanel(i)});grid.appendChild(b);cards.push(b)});
    }
    var ov=null,panel=null;
    function build(){
      ov=el('div','na-ov');ov.hidden=true;panel=el('div','na-panel');panel.hidden=true;
      panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.tabIndex=-1;
      ov.addEventListener('click',closePanel);
      document.body.appendChild(ov);document.body.appendChild(panel);
      var sx=0;panel.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
      panel.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>90)go(d<0?1:-1)},{passive:true});
      document.addEventListener('keydown',function(e){
        if(openIdx<0)return;
        if(e.key==='Escape'){closePanel();return}
        if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1);
        if(e.key==='Tab'){var f=panel.querySelectorAll('button,a[href]');if(!f.length)return;var a=f[0],z=f[f.length-1];
          if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
    }
    function fill(c){
      panel.textContent='';panel.setAttribute('aria-label',c.titolo);
      var x=el('button','na-x','×');x.type='button';x.setAttribute('aria-label','Chiudi');x.addEventListener('click',closePanel);panel.appendChild(x);
      panel.appendChild(el('span','na-k',c.categoria));panel.appendChild(el('h2',null,c.titolo));
      if(c.sottotitolo)panel.appendChild(el('p','na-s',c.sottotitolo));
      if(c.descrizione)panel.appendChild(el('p','na-d',c.descrizione));
      var f=el('div','na-facts');
      [['Durata',c.durata],['Quota',c.quota||'Su richiesta'],['Kit',c.kit],['Posti',c.max?'Max '+c.max+' allieve':'']].forEach(function(p){
        if(!p[1])return;var d=el('div');d.appendChild(el('b',null,p[0]));d.appendChild(document.createTextNode(p[1]));f.appendChild(d)});
      panel.appendChild(f);
      if(c.include&&c.include.length){panel.appendChild(el('h4',null,'Incluso'));var ul=el('ul');c.include.forEach(function(t){ul.appendChild(el('li',null,t))});panel.appendChild(ul)}
      if(c.note)panel.appendChild(el('p','na-d',c.note));
      var a=el('div','na-act');
      if(c.pdf){var p=el('a','btn',"Scarica il programma (PDF)");p.href=c.pdf;p.target='_blank';p.rel='noopener';a.appendChild(p)}
      var w=el('a','btn solid','Richiedi informazioni su WhatsApp');
      w.href=WA+'?text='+encodeURIComponent('Ciao, sono interessata ad avere informazioni sul corso '+c.titolo+'.');w.target='_blank';w.rel='noopener';a.appendChild(w);
      panel.appendChild(a);
      var n=el('div','na-nav'),pv=el('button',null,'← Precedente'),nx=el('button',null,'Successivo →');
      pv.type=nx.type='button';pv.disabled=openIdx<=0;nx.disabled=openIdx>=list.length-1;
      pv.addEventListener('click',function(){go(-1)});nx.addEventListener('click',function(){go(1)});n.appendChild(pv);n.appendChild(nx);panel.appendChild(n);
    }
    function go(d){var i=openIdx+d;if(i<0||i>=list.length)return;openIdx=i;fill(list[i]);panel.scrollTop=0;panel.focus()}
    function openPanel(i){
      if(!panel)build();lastFocus=document.activeElement;openIdx=i;fill(list[i]);
      ov.hidden=panel.hidden=false;document.body.classList.add('na-lock');void panel.offsetWidth;ov.classList.add('on');panel.classList.add('on');
      panel.scrollTop=0;panel.focus({preventScroll:true});
    }
    function closePanel(){
      if(openIdx<0)return;var i=openIdx;openIdx=-1;ov.classList.remove('on');panel.classList.remove('on');
      document.body.classList.remove('na-lock');
      setTimeout(function(){ov.hidden=panel.hidden=true},RM?0:420);
      var b=cards[i]||lastFocus;if(b&&b.focus)b.focus({preventScroll:true});
    }
    render();return true;
  };
})();
