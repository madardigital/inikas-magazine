
/* Enhancements limited to figures included with newly supplied materials. */
window.initImportedArticle=function(root){
 var body=root.querySelector('.imported-body');if(!body)return;
 body.querySelectorAll('[data-animate]').forEach(function(f){f.dataset.visible='true'});
 body.querySelectorAll('.metric-panel').forEach(function(f){f.classList.add('is-visible')});
 body.querySelectorAll('.chart-detail').forEach(function(btn){btn.onclick=function(){var panel=btn.nextElementSibling,open=btn.getAttribute('aria-expanded')==='true';panel.hidden=open;btn.setAttribute('aria-expanded',String(!open))}});
 var steps=['يبدأ المسار بالتقدم إلى المنشأة الصحية المعنية أو الشؤون الصحية ذات العلاقة.','تخضع الشكوى لمراجعة مختصين لإبداء الرأي الطبي في تفاصيل الحالة.','قد تُطرح التسوية الودية بين الأطراف ضمن إجراءات النظر في الشكوى.','إذا تعذرت التسوية، تُحال الدعوى إلى القضاء المختص؛ ولا يعني التقديم ثبوت الخطأ أو التعويض تلقائيًا.'];
 body.querySelectorAll('.process-step').forEach(function(btn){btn.onclick=function(){var fig=btn.closest('figure');fig.querySelectorAll('.process-step').forEach(function(b){b.setAttribute('aria-pressed','false')});btn.setAttribute('aria-pressed','true');fig.querySelector('.step-explain').textContent=steps[Number(btn.dataset.step)]}});
 var metrics=[].slice.call(body.querySelectorAll('.metric-panel .metric'));
 metrics.forEach(function(card,i){var label=card.querySelector('span'),val=card.querySelector('strong'),src=card.closest('figure').querySelector('.metric-src'),note=document.createElement('div');note.className='metric-details';note.id='import-metric-'+i;note.hidden=true;note.textContent=(val?val.textContent:'')+' — '+(label?label.textContent:'')+(src?' — '+src.textContent:'');card.appendChild(note);card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-controls',note.id);card.setAttribute('aria-expanded','false');function toggle(){note.hidden=!note.hidden;card.setAttribute('aria-expanded',String(!note.hidden));card.classList.toggle('active',!note.hidden)}card.onclick=toggle;card.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}}});
 body.querySelectorAll('[data-chart-target]').forEach(function(s){function activate(e){e.preventDefault();var c=s.closest('figure').querySelectorAll('.metric--donut-item')[Number(s.dataset.chartTarget)];if(c)c.click()}s.onclick=activate;s.onkeydown=function(e){if(e.key==='Enter'||e.key===' ')activate(e)}});
 // Source photographs open in a native modal with Escape and backdrop dismissal.
 body.querySelectorAll('[data-lightbox]').forEach(function(btn){btn.onclick=function(){var image=btn.querySelector('img');if(!image)return;var dlg=document.createElement('dialog');dlg.className='import-lightbox';var close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','إغلاق الصورة');var large=document.createElement('img');large.src=image.src;large.alt=image.alt;dlg.append(close,large);document.body.appendChild(dlg);function finish(){dlg.close();dlg.remove();btn.focus()}close.onclick=finish;dlg.onclick=function(e){if(e.target===dlg)finish()};dlg.addEventListener('cancel',function(e){e.preventDefault();finish()});dlg.showModal()}});
};


/* Keep the visual waves synchronized with user-initiated video playback. */
(function(){
 var prior=window.initImportedArticle;
 window.initImportedArticle=function(root){
  if(prior)prior(root);
  root.querySelectorAll('.dialogue-player').forEach(function(player){
   var media=player.querySelector('video');if(!media)return;
   function sync(){player.classList.toggle('is-playing',!media.paused&&!media.ended&&!media.seeking&&!document.hidden)}
   ['play','playing','pause','ended','seeking','seeked','waiting','error'].forEach(function(name){media.addEventListener(name,name==='waiting'?function(){player.classList.remove('is-playing')}:sync)});
   document.addEventListener('visibilitychange',sync);sync();
   window.addEventListener('hashchange',function cleanup(){media.pause();document.removeEventListener('visibilitychange',sync);window.removeEventListener('hashchange',cleanup)},{once:true});
  });
 };
})();
