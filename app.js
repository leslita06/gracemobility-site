(function(){
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var fmt=function(n){return Math.round(n).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' ')};

  // en-tête et barre mobile
  var top=$('#top'), sticky=$('#sticky'), hero=$('#accueil');
  function onScroll(){
    var y=window.scrollY, h=hero.offsetHeight;
    top.classList.toggle('is-solid', y>h-80 || $('#nav').classList.contains('is-open'));
    var formTop=$('#essai').getBoundingClientRect().top;
    sticky.classList.toggle('is-on', y>h*0.8 && formTop>window.innerHeight*0.6);
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

  // menu
  var burger=$('#burger'), nav=$('#nav');
  burger.addEventListener('click',function(){
    var o=nav.classList.toggle('is-open'); burger.setAttribute('aria-expanded',o); onScroll();
  });
  $$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('is-open');burger.setAttribute('aria-expanded','false');onScroll();});});

  // couleurs
  $$('.sw').forEach(function(b){b.addEventListener('click',function(){
    $$('.sw').forEach(function(x){x.classList.remove('is-on');x.setAttribute('aria-checked','false')});
    b.classList.add('is-on'); b.setAttribute('aria-checked','true'); $('#swName').textContent=b.dataset.name;
  });});

  // batterie
  $$('#gamme .seg button').forEach(function(b){b.addEventListener('click',function(){
    $$('#gamme .seg button').forEach(function(x){x.classList.remove('is-on');x.setAttribute('aria-selected','false')});
    b.classList.add('is-on'); b.setAttribute('aria-selected','true');
    $$('#spec dd[data-37]').forEach(function(d){d.textContent=d.getAttribute('data-'+b.dataset.v)});
  });});

  // simulateur
  var prix=$('#prix'), apport=$('#apport'), taux=$('#taux'), mois=36;
  function sim(){
    var P=+prix.value, a=+apport.value, t=+taux.value, A=P*a/100, F=P-A, r=t/1200;
    var m=r?F*r/(1-Math.pow(1+r,-mois)):F/mois;
    var m100=Math.round(m/100)*100;
    $('#oPrix').textContent=fmt(P)+' FCFA';
    $('#oApport').textContent=a+' % · '+fmt(A)+' FCFA';
    $('#oTaux').textContent=String(t).replace('.',',')+' %';
    $('#mens').textContent=fmt(m100)+' FCFA';
    $('#detail').textContent='Montant financé '+fmt(F)+' FCFA · coût du crédit ≈ '+fmt(Math.round((m*mois-F)/100)*100)+' FCFA';
  }
  [prix,apport,taux].forEach(function(i){i.addEventListener('input',sim)});
  $$('#duree button').forEach(function(b){b.addEventListener('click',function(){
    $$('#duree button').forEach(function(x){x.classList.remove('is-on')}); b.classList.add('is-on'); mois=+b.dataset.m; sim();
  });});
  sim();

  // profil présélectionné depuis un bouton
  $$('[data-profil]').forEach(function(a){a.addEventListener('click',function(){
    var r=$('#profil input[value="'+a.dataset.profil+'"]'); if(r) r.checked=true;
    if(a.dataset.profil==='Entreprise'){ $('#form select[name=lieu]').value='Sur site (entreprises)'; }
  });});

  // formulaire : rien n'est transmis, confirmation affichée
  var form=$('#form');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true;
    ['nom','tel','date'].forEach(function(n){var i=form.elements[n]; var bad=!i.value.trim(); i.classList.toggle('err',bad); if(bad) ok=false;});
    if(!ok){ form.querySelector('.err').focus(); return; }
    var d=new Date(form.elements.date.value+'T12:00:00');
    var jour=d.toLocaleDateString('fr-FR',{weekday:'long',day:'2-digit',month:'2-digit',year:'numeric'});
    var p=form.querySelector('input[name=profil]:checked').value;
    $('#okTxt').textContent=form.elements.nom.value.trim()+' ('+p+') : essai de la Bingo Plus le '+jour+' à '+form.elements.heure.value+', '+form.elements.lieu.value+'. Un conseiller vous rappelle au '+form.elements.tel.value.trim()+'. Pensez à votre permis de conduire.';
    $('#ok').hidden=false;
    var msg='Bonjour, je suis '+form.elements.nom.value.trim()+' ('+p+'). Je souhaite confirmer un essai de la Wuling Bingo Plus le '+jour+' à '+form.elements.heure.value+', '+form.elements.lieu.value+'.';
    $('#waBtn').href='https://wa.me/2250797921457?text='+encodeURIComponent(msg);
  });
})();
