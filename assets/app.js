
// --- Contenu éditable dynamique (chargé depuis content/{lang}.json) ---
// Permet de mettre à jour les textes du site depuis le dashboard admin
// sans jamais avoir à re-déposer une archive sur Netlify.
(async function loadDynamicContent(){
  const lang = document.documentElement.lang || 'fr';
  try{
    const res = await fetch('content/' + lang + '.json', {cache:'no-store'});
    if(!res.ok) return;
    const data = await res.json();
    document.querySelectorAll('[data-key]').forEach(el=>{
      const key = el.getAttribute('data-key');
      if(Object.prototype.hasOwnProperty.call(data, key)){
        el.innerHTML = data[key];
      }
    });
  }catch(e){
    // en cas d'échec (hors ligne, fichier absent...), le contenu déjà présent
    // dans le HTML (valeurs d'origine) reste affiché tel quel.
    console.warn('Contenu dynamique non chargé, affichage du contenu par défaut.', e);
  }
})();

const nav=document.querySelector('.nav');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>40));
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
  t.classList.add('active');
  const g=t.dataset.group;
  document.querySelectorAll('.gitem').forEach(i=>i.style.display=(g==='all'||i.dataset.group===g)?'block':'none');
}));
const modal=document.querySelector('.modal'), modalImg=modal.querySelector('img');
document.querySelectorAll('.gitem').forEach(i=>i.addEventListener('click',()=>{modalImg.src=i.dataset.full;modal.classList.add('open')}));
modal.addEventListener('click',e=>{if(e.target===modal||e.target.tagName==='BUTTON')modal.classList.remove('open')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.remove('open')});



async function copyWifi(){
  const value=document.getElementById('wifi-password').textContent.trim();
  const status=document.getElementById('copy-status');
  try{await navigator.clipboard.writeText(value)}
  catch(e){
    const area=document.createElement('textarea');
    area.value=value;document.body.appendChild(area);area.select();document.execCommand('copy');area.remove();
  }
  const lang=document.documentElement.lang||'fr';
  const messages={fr:'Mot de passe copié ✓',en:'Password copied ✓',de:'Passwort kopiert ✓'};
  status.textContent=messages[lang]||messages.fr;
  setTimeout(()=>status.textContent='',2500);
}
