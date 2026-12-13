function enhanceDetail(){
 const container=document.getElementById('modal-content');
 document.querySelector('.read-progress')?.remove();
 const leadImage=container.querySelector(':scope > img');
 if(!leadImage){
  const progress=document.createElement('div');progress.className='read-progress';progress.innerHTML='<span></span>';dialog.prepend(progress);
  const update=()=>{const max=dialog.scrollHeight-dialog.clientHeight;progress.firstChild.style.width=(max>0?Math.min(100,dialog.scrollTop/max*100):100)+'%'};
  dialog.onscroll=update;requestAnimationFrame(update);return;
 }
 dialog.onscroll=null;
 const detailSpecs=container.querySelector('.specs');
 const src=leadImage.src;const alt=leadImage.alt;
 const tabs=document.createElement('div');tabs.className='detail-tabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Objekt erkunden');
 const panels=['Geschichte','Details','Galerie'].map((label,i)=>{
  const button=document.createElement('button');button.type='button';button.id='detail-tab-'+i;button.textContent=label;button.setAttribute('role','tab');button.setAttribute('aria-controls','detail-panel-'+i);button.setAttribute('aria-selected',i===0?'true':'false');button.tabIndex=i===0?0:-1;tabs.append(button);
  const panel=document.createElement('div');panel.className='detail-panel';panel.id='detail-panel-'+i;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',button.id);panel.hidden=i!==0;return panel;
 });
 const afterImage=[];for(let n=leadImage.nextElementSibling;n;n=n.nextElementSibling)afterImage.push(n);
 afterImage.forEach(n=>panels[n===detailSpecs?1:0].append(n));
 if(!detailSpecs)panels[1].textContent='Weitere Angaben folgen mit dem Originalobjekt.';
 panels[2].innerHTML='<div class="gallery-frame" data-crop="false"><img alt=""></div><div class="gallery-tools" aria-label="Bildausschnitt"><button type="button" aria-pressed="true">Gesamtansicht</button><button type="button" aria-pressed="false">Bildausschnitt</button></div><div class="gallery-caption" aria-live="polite">Symbolbild · Gesamtansicht</div>';
 panels[2].querySelector('img').src=src;panels[2].querySelector('img').alt=alt;
 leadImage.after(tabs);panels.forEach(p=>container.append(p));
 const buttons=Array.from(tabs.children);
 const activate=i=>{buttons.forEach((b,j)=>{b.setAttribute('aria-selected',i===j?'true':'false');b.tabIndex=i===j?0:-1;panels[j].hidden=i!==j});leadImage.hidden=i===2;};
 buttons.forEach((b,i)=>{b.onclick=()=>activate(i);b.onkeydown=e=>{let next=i;if(e.key==='ArrowRight')next=(i+1)%3;else if(e.key==='ArrowLeft')next=(i+2)%3;else if(e.key==='Home')next=0;else if(e.key==='End')next=2;else return;e.preventDefault();activate(next);buttons[next].focus()}});
 let crop=false;const cropButtons=panels[2].querySelectorAll('.gallery-tools button');
 function setCrop(value){crop=value;panels[2].querySelector('.gallery-frame').dataset.crop=String(value);cropButtons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(value))));panels[2].querySelector('.gallery-caption').textContent=value?'Symbolbild · Vergrößerter Ausschnitt derselben Aufnahme':'Symbolbild · Gesamtansicht'}
 cropButtons.forEach((b,i)=>b.onclick=()=>setCrop(i===1));
 let startX=0,startY=0;const frame=panels[2].querySelector('.gallery-frame');
 frame.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;startY=e.changedTouches[0].clientY},{passive:true});
 frame.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX,dy=e.changedTouches[0].clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))setCrop(!crop)},{passive:true});
}
dialog.addEventListener('close',()=>{dialog.onscroll=null;document.querySelector('.read-progress')?.remove()});
