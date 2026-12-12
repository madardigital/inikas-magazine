/* Editorial cross-index: original articles stay at their existing URLs. */
(function(){
 const M=window.MAG;
 const topics=[
 {id:'safety',t:'الصحة والسلامة',d:'حقوق المريض والمضاعفات والتعافي والقرارات الآمنة.',ids:['harm','postoperative-recovery','cosmetic-complications-studies','patient','health','travel','hadeer-safe-cosmetic-decision','rimas','rf']},
 {id:'medicine',t:'التطور الطبي والتقنيات التجميلية',d:'من الجراحة الترميمية إلى التقنيات غير الجراحية.',ids:['dalia-reconstructive-surgery','non-surgery','tech','ai','reach','rf','doctor-experience-impact','stats']},
 {id:'advertising',t:'المؤثرون والإعلانات',d:'التجارب الشخصية والإفصاح والتأثير التسويقي.',ids:['influencers','offers','cosmetic-choice-or-conformity','hadeer-safe-cosmetic-decision','social-pressure']},
 {id:'economy',t:'اقتصاد الجمال',d:'الأسعار والعروض والتمويل والفروق في التسعير.',ids:['beauty-bill','offers','pink-tax-beauty','stats','patient']},
 {id:'society',t:'الجمال والمجتمع',d:'صورة الذات والمعايير الاجتماعية وتغير مفهوم الجمال.',ids:['stereotype','maram-alsulami-dialogue','beauty-one-template','self','self-acceptance','ageing','social-pressure','beauty','cosmetic-choice-or-conformity','influencers','rimas']}
 ];
 M.topics=topics;
 const get=id=>M.articles.find(a=>a.id===id);
 const escape=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
 const link=(url,label)=>'<a href="'+escape(url)+'"'+(url.startsWith('#')?'':' target="_blank" rel="noopener noreferrer"')+'>'+escape(label)+'</a>';
 const url={
 license:'https://scfhs.org.sa/ar/E-Services/regvaliddescription',health:'https://www.moh.gov.sa/ministry/mediacenter/news/pages/news-2026-03-05-001.aspx',
 stats:'https://plasticsurgery.sa/NewsDetails.html?slug=2026-10-03-saudi-arabia-included-in-the-isaps-global-survey-for-the-second-consecutive-year',
 travel:'https://wwwnc.cdc.gov/eid/article/32/6/25-1883_article',reach:'https://www.reach.academy/',
 rf:'https://pubmed.ncbi.nlm.nih.gov/42430734/',fda:'https://www.fda.gov/medical-devices/safety-communications/potential-risks-certain-uses-radiofrequency-rf-microneedling-fda-safety-communication',
 social:'https://pubmed.ncbi.nlm.nih.gov/38864039/',rules:'https://www.moh.gov.sa/eServices/Licences/Documents/10.pdf'
 };
 const inside={
 'doctor-experience-impact':[['جودة الإجراء','patient']], 'maram-alsulami-dialogue':[['معايير الجمال','stereotype']],
 harm:[['المضاعفات','cosmetic-complications-studies'],['المتابعة الطبية','postoperative-recovery']],
 offers:[['التكاليف الإضافية','beauty-bill'],['الإعلان','influencers']],
 stereotype:[['معايير الجمال','beauty-one-template'],['صورة الجسم','self']],
 influencers:[['فيلر الشفاه','hadeer-safe-cosmetic-decision'],['الإعلان الإلكتروني','offers']],
 'beauty-bill':[['الاستشارة الطبية','harm'],['عيادات التجميل','offers']],
 'postoperative-recovery':[['المضاعفات','cosmetic-complications-studies'],['التعافي','rimas']],
 'non-surgery':[['التجميل غير الجراحي','tech'],['العروض السعرية','offers']],
 patient:[['الاستشارة الأولية','hadeer-safe-cosmetic-decision'],['فترة التعافي','postoperative-recovery']],
 health:[['سلامة الإجراءات','harm'],['الآثار الجانبية','cosmetic-complications-studies']],
 ai:[['المنتجات المغشوشة','stereotype']],reach:[['التقنيات','tech']],stats:[['إجراءات التجميل','non-surgery']],
 travel:[['المضاعفات','cosmetic-complications-studies']],tech:[['الميكرونيدلينغ','rf']],rf:[['التجميل غير الجراحي','non-surgery']],
 'pink-tax-beauty':[['الأسعار','beauty-bill']], 'cosmetic-complications-studies':[['المتابعة','postoperative-recovery']],
 'self-acceptance':[['تقبل الذات','self']],ageing:[['معايير الجمال','beauty']], 'social-pressure':[['اختيارًا شخصيًا','cosmetic-choice-or-conformity']],
 rimas:[['التعافي','postoperative-recovery']],beauty:[['معايير الجمال','beauty-one-template']],self:[['تغيير ملامحه','self-acceptance']],
 'dalia-reconstructive-surgery':[['الترميم','doctor-experience-impact']], 'cosmetic-choice-or-conformity':[['تجارب أشخاص','influencers']],
 'beauty-one-template':[['معايير الجمال','stereotype']], 'hadeer-safe-cosmetic-decision':[['المضاعفات','harm']]
 };
 get('cosmetic-complications-studies').src[0][1]='https://pubmed.ncbi.nlm.nih.gov/37962261/';
 get('postoperative-recovery').title='ما بعد الجراحة التجميلية: التعافي يصنع الفارق والرحلة الحقيقية تبدأ خارج غرفة العمليات';
 get('reach').title='بمشاركة أكثر من 1000 طبيب ومتخصص.. اختتام مؤتمر REACH 2026 للتجميل بجدة';
 get('maram-alsulami-dialogue').title='الجمال من زاوية اجتماعية: حوار مع مرام السلمي';
 function insertText(root,phrase,dest){
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while(n=w.nextNode()){if(n.parentElement.closest('a,figure,button,script,style,h2,h3,.refs,.editorial-extras'))continue;const i=n.data.indexOf(phrase);if(i<0)continue;const span=document.createElement('span');span.innerHTML=link(dest,phrase);n.replaceWith(document.createTextNode(n.data.slice(0,i)),span.firstChild,document.createTextNode(n.data.slice(i+phrase.length)));return true}
  return false;
 }
 const qs=[
 ['قدم المؤثر تجربته بعد حصوله على جلسة مجانية مقابل النشر. ما التصنيف؟',['تجربة مستقلة','تعاون إعلاني','لا يمكن أن تكون إعلانًا'],1,'الخدمة المجانية مقابل النشر علاقة تجارية ينبغي الإفصاح عنها.'],
 ['ينشر شخص مراجعة دون مقابل أو اتفاق مسبق. ما الأقرب؟',['تجربة شخصية','إعلان مدفوع مؤكد','دليل طبي على فعالية الإجراء'],0,'غياب الاتفاق والمقابل يجعلها أقرب إلى تجربة شخصية، وليست دليلًا طبيًا.'],
 ['المؤثر يعرض رمز خصم خاصًا به دون توضيح علاقته بالعيادة. ماذا تفعل؟',['أحجز فورًا','أفترض أن النتيجة مضمونة','أبحث عن الإفصاح وأتحقق من العلاقة'],2,'رمز الخصم مؤشر يستدعي التحقق، ولا يكفي وحده للجزم بطبيعة العلاقة.'],
 ['هل الرضا عن نتيجة الإجراء ينفي أن المنشور إعلان؟',['نعم','لا'],1,'قد تكون التجربة حقيقية وفي الوقت نفسه جزءًا من تعاون إعلاني.'],
 ['قبل اتخاذ قرار تجميلي بناء على فيديو، ما التصرف الأنسب؟',['التحقق من التسجيل المهني واستشارة مختص','الاعتماد على المشاهدات','تقليد النتيجة الظاهرة'],0,'التقييم الطبي الفردي والتحقق من مؤهلات الممارس أهم من المقطع.']
 ];
 M.quizHTML=()=>'<section class="interactive-box quiz editorial-quiz" id="ad-quiz" aria-labelledby="quiz-title"><div class="quiz-top"><span class="kd">اختبار انعكاس</span><span class="quiz-count" aria-live="polite"></span></div><h2 id="quiz-title">تجربة شخصية أم إعلان؟</h2><p>خمس مواقف واقعية لاختبار قدرتك على التمييز بين المحتوى الشخصي والإعلاني.</p><div class="quiz-progress" aria-hidden="true"><i></i></div><div class="quiz-stage"></div><p class="quiz-result" role="status" aria-live="polite"></p><div class="quiz-actions"><button type="button" class="btn quiz-submit">تحقق من الإجابة</button><button type="button" class="quiz-reset" hidden>إعادة الاختبار</button></div><p class="quiz-credit">من تحقيق '+link('#/a/influencers','المؤثرون وعمليات التجميل')+'</p></section>';
 M.initQuiz=root=>{
  const q=root.querySelector('.quiz');if(!q)return;
  let i=0,score=0,answered=false;const stage=q.querySelector('.quiz-stage'),status=q.querySelector('.quiz-result'),submit=q.querySelector('.quiz-submit'),reset=q.querySelector('.quiz-reset'),count=q.querySelector('.quiz-count'),bar=q.querySelector('.quiz-progress i');
  function draw(){answered=false;count.textContent='السؤال '+(i+1)+' من '+qs.length;bar.style.width=((i+1)/qs.length*100)+'%';status.textContent='';submit.hidden=false;submit.textContent='تحقق من الإجابة';submit.disabled=false;reset.hidden=true;
   stage.innerHTML='<fieldset><legend>'+qs[i][0]+'</legend>'+qs[i][1].map((v,j)=>'<label class="quiz-option"><input type="radio" name="answer" value="'+j+'"><span>'+escape(v)+'</span></label>').join('')+'</fieldset><div class="quiz-feedback" role="status" hidden></div>';
  }
  submit.onclick=()=>{if(answered){i++;if(i<qs.length){draw();stage.querySelector('input').focus()}else{count.textContent='اكتمل الاختبار';bar.style.width='100%';stage.innerHTML='<div class="quiz-final"><strong>'+score+' / '+qs.length+'</strong><p>'+ (score===qs.length?'أحسنت! ميّزت جميع الحالات بدقة.':'راجع التفسير الذي ظهر بعد كل إجابة، وجرّب الاختبار مرة أخرى.')+'</p></div>';status.textContent='نتيجتك: '+score+' من '+qs.length;submit.hidden=true;reset.hidden=false;reset.focus()}return}
   const input=stage.querySelector('input:checked');if(!input){status.textContent='اختر إجابة قبل المتابعة.';stage.querySelector('input').focus();return}status.textContent='';answered=true;const ok=Number(input.value)===qs[i][2];score+=ok?1:0;
   stage.querySelectorAll('input').forEach(x=>{x.disabled=true;const l=x.closest('label');if(Number(x.value)===qs[i][2])l.classList.add('correct');else if(x.checked)l.classList.add('incorrect')});
   const f=stage.querySelector('.quiz-feedback');f.hidden=false;f.textContent=(ok?'إجابة صحيحة. ':'الإجابة الأنسب: '+qs[i][1][qs[i][2]]+'. ')+qs[i][3];submit.textContent=i===qs.length-1?'عرض النتيجة':'السؤال التالي';
  };reset.onclick=()=>{i=0;score=0;draw();stage.querySelector('input').focus()};draw();
 };
 const readerQuestions={
 'self-acceptance':'ما الذي يساعدك على تقبّل اختلاف مظهرك عن الصور المثالية المنتشرة؟',
 'beauty-bill':'هل تضع ميزانية محددة للإجراءات التجميلية؟ وما الذي يؤثر في قرارك؟',
 ageing:'كيف تغيّر نظرة المجتمع إلى علامات التقدم في العمر؟',
 'social-pressure':'في رأيك، أين ينتهي الاختيار الشخصي ويبدأ الضغط الاجتماعي؟',
 rimas:'ما المعلومات التي كنت ترغب في معرفتها قبل خوض تجربة تجميلية؟',
 harm:'ما المعلومات التي ترى ضرورة توضيحها للمراجع قبل الموافقة على الإجراء؟',
 offers:'ما التفاصيل التي تتوقع أن يوضحها الإعلان عن العرض التجميلي؟',
 stereotype:'ما أكثر معيار جمالي تشعر أن المجتمع يروج له بصورة نمطية؟',
 beauty:'هل ترى أن معايير الجمال تتغير مع الزمن أم تبقى ثابتة؟',
 'non-surgery':'ما الأسئلة التي تتوقع أن تجيب عنها المعلومات الطبية قبل إجراء تجميلي؟',
 patient:'ما الذي يجعل تجربة المريض في عيادة التجميل أكثر إيجابية؟',
 influencers:'هل تجد الإفصاح عن الإعلانات واضحًا في محتوى المؤثرين؟',
 self:'كيف يمكن أن نتعامل مع المقارنات المتكررة على منصات التواصل؟',
 health:'ما المعلومة التي تحتاج إليها لتعرف حقوقك في عيادة التجميل؟',
 ai:'كيف يمكن للتقنيات الرقمية أن تساعد في توعية المستهلك؟',
 reach:'أي جانب من التطورات التجميلية ترغب في معرفة المزيد عنه؟',
 stats:'ما الذي تريد أن توضحه الإحصاءات عن انتشار الإجراءات التجميلية؟',
 travel:'ما المعلومات التي تحتاج إليها قبل اتخاذ قرار السفر للعلاج؟',
 tech:'أي تقنية تجميلية تود أن تعرف عنها أكثر؟',
 rf:'ما التساؤلات التي أثارتها هذه المادة لديك عن سلامة التقنيات الحديثة؟',
 'postoperative-recovery':'ما أكثر ما يحتاج إليه المراجع من معلومات عن فترة التعافي؟',
 'dalia-reconstructive-surgery':'كيف غيّر الحوار نظرتك للجراحة الترميمية؟',
 'doctor-experience-impact':'ما السؤال الذي تود طرحه على أحد المختصين في هذا المجال؟',
 'cosmetic-choice-or-conformity':'ما الذي يميز القرار الشخصي عن تقليد الآخرين في رأيك؟',
 'maram-alsulami-dialogue':'كيف يمكن للمجتمع أن يعزز الثقة بالنفس بعيدًا عن القوالب الجمالية؟',
 'beauty-one-template':'هل لاحظت تشابه المعايير الجمالية على وسائل التواصل؟',
 'pink-tax-beauty':'هل لاحظت اختلافًا في أسعار المنتجات المتشابهة؟ شارك ملاحظتك.',
 'hadeer-safe-cosmetic-decision':'أي معلومة في المقابلة ترى أنها الأكثر أهمية لاتخاذ قرار واعٍ؟',
 'cosmetic-complications-studies':'ما الذي ترغب في معرفته عن أرقام الدراسات ومصادرها؟'
 };
 function readerHTML(a){return '<section class="reader-participation" aria-labelledby="reader-title"><div class="reader-heading"><h2 id="reader-title">شارك برأيك</h2></div><p class="reader-question">'+escape(readerQuestions[a.id]||'ما رأيك في هذه المادة؟')+'</p><form class="reader-form"><div class="reader-types" role="group" aria-label="نوع المشاركة"><label><input type="radio" name="kind" value="تعليق" checked><span>تعليق</span></label><label><input type="radio" name="kind" value="استفسار"><span>استفسار</span></label><label><input type="radio" name="kind" value="اقتراح"><span>اقتراح</span></label></div><label for="reader-name">الاسم (اختياري)</label><input id="reader-name" name="displayName" type="text" maxlength="80" autocomplete="name" placeholder="اسمك…"><label for="reader-message">مشاركتك</label><textarea id="reader-message" name="message" aria-describedby="reader-counter" rows="4" maxlength="1000" required placeholder="اكتب رأيك أو سؤالك…"></textarea><div class="reader-meta"><small id="reader-counter" class="reader-counter">0 / 1000</small><button type="submit" class="btn">إرسال عبر البريد</button></div><p class="reader-status" role="status" aria-live="polite"></p></form></section>'}
 function initReader(root,a){const form=root.querySelector('.reader-form');if(!form)return;const msg=form.querySelector('textarea'),status=form.querySelector('.reader-status'),counter=form.querySelector('.reader-counter');
  msg.addEventListener('input',()=>{counter.textContent=msg.value.length+' / 1000';status.textContent='';msg.setCustomValidity('')});
  form.addEventListener('submit',e=>{e.preventDefault();const text=msg.value.trim();if(!text){msg.setCustomValidity('اكتب مشاركتك أولًا.');msg.reportValidity();return}const kind=form.querySelector('input[name="kind"]:checked').value,name=form.querySelector('[name="displayName"]').value.trim();const subject=kind+' على مادة انعكاس: '+a.title;const content=(name?'الاسم: '+name+'\n':'')+'نوع المشاركة: '+kind+'\nالمادة: '+a.title+'\nhttps://madardigital.github.io/inikas-magazine/#/a/'+a.id+'\n\n'+text;status.textContent='سيفتح تطبيق البريد لإتمام الإرسال. إذا لم يفتح، راسلنا على info.inekaasaesthetic@yahoo.com.';location.href='mailto:info.inekaasaesthetic@yahoo.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(content);});
 }
 const intro={
 'doctor-experience-impact':'كيف يقيّم الطبيب جودة الإجراء التجميلي؟ يعود الدكتور محمد الأيوبي، استشاري الأمراض الجلدية والتجميلية، إلى بدايات اهتمامه بالتجميل وتأسيس عياداته. ويتحدث عن تغيّر التقنيات خلال مسيرته، وحالة تركت أثرًا فيه، وما ينصح به من يفكر في إجراء تجميلي.',
 'maram-alsulami-dialogue':'أين تنتهي الرغبة الشخصية في تغيير المظهر ويبدأ ضغط الآخرين؟ تناقش مرام السلمي، أخصائية اجتماعية أولى، أثر معايير الجمال وتعليقات المحيطين في نظرة الإنسان إلى نفسه، والدوافع النفسية والاجتماعية وراء الإقبال على التجميل، وكيف يميّز الفرد بين قناعته وتوقعات الآخرين.'
 };
 const travelLead='كشفت دراسة علمية نُشرت في يونيو ٢٠٢٦ بمجلة الأمراض المعدية الناشئة التابعة للمراكز الأمريكية لمكافحة الأمراض والوقاية منها (CDC)، عن مخاطر صحية مرتبطة بالسفر لإجراء عمليات التجميل، وذلك بعد مراجعة سجلات المضاعفات الصحية لدى أشخاص مقيمين في الولايات المتحدة خلال الفترة من ٢٠١٤ إلى ٢٠٢٤.';
 const external={
  travel:['دراسة علمية'],ai:[,, 'الهيئة العامة للغذاء والدواء السعودية','eCosma','معالجة اللغة الطبيعية','أتمتة العمليات الروبوتية','الرؤية الحاسوبية'],
  beauty:['موقع «الحدث»','مجلة ELLE العربية'],health:['وزارة الصحة','مركز اتصال الصحة (937)'],stats:['المسح العالمي'],reach:['REACH'],tech:['الجزيرة نت'],
  harm:['حقوق المرضى','937',,,,'القضاء المختص'],
  offers:['جمانة الحازمي','إيمان أحمد','وزارة الصحة','أعادت وزارة الصحة التذكير','مجمع عيادات عالم الطب','عيادات حُسن',,'الأجهزة الطبية'],
  influencers:['مها عبد الرحيم','رزان الحربي','دليل وزارة التجارة للإفصاح الإعلاني','موثوق','ضوابط وزارة الصحة','دراسة سعودية نُشرت في مجلة Cureus','عيادات ڤيتالي','عيادات حياة','رادار المؤثرين'],
  stereotype:[,'اضطرابات الأكل','منظمة الصحة العالمية','التان',,'الفيلر','أزهار محمد علالي','غادة عماد','منى هلال','هناء مسعد','سمية عبدالله'],
  'non-surgery':['المسح العالمي للجمعية الدولية لجراحة التجميل','صحيفة «عكاظ»','حقن البوتوكس','الفيلر','الموافقة المستنيرة'],
  patient:['دراسة سعودية مسحية مقطعية','كليفلاند كلينك','صحيفة "اليوم"','صحيفة "الاقتصادية"','صحيفة "عكاظ"','دراسة نوعية','دراسة تجريبية','قياس تجربة المرضى','رواد الأداء','FACE-Q','حقن الفيلر'],
  'postoperative-recovery':['التعافي المعزز بعد الجراحة',,'Journal of Reconstructive Microsurgery','Aesthetic Surgery Journal','الجمعية الأوروبية للتغذية السريرية والأيض','عدوى','الجلطات الوريدية العميقة','JAMA Network Open','التسكين متعدد الوسائط','الإحباط المؤقت','ضيق التنفس المفاجئ'],
  'beauty-bill':['صلاح بن فهد الشلهوب','صحيفة «الاقتصادية»','البنك المركزي السعودي','وزارة الصحة السعودية','عيادات وجن','عيادات كيوبيلا'],
  'pink-tax-beauty':['نيويورك','المينوكسيديل','جامعة بنسلفانيا',,,,'Dhaval Bhanusali','الأمراض الجلدية السريرية والتجميلية','الاقتصادية','سارة موشاري',,,'جندر إشوز'],
  'self-acceptance':['دراسة نوعية سعودية','روى مسلم'],self:['الرضا عن النفس'],ageing:['منظمة الصحة العالمية'],'social-pressure':['المقارنات'],
  'cosmetic-choice-or-conformity':['مجلة Body Image'],'beauty-one-template':['صورة الفرد عن جسده','43 دراسة تجريبية'],
  'cosmetic-complications-studies':['Annals of Plastic Surgery','المركز الأمريكي لمكافحة الأمراض والوقاية منها (CDC)','نظام مزاولة المهن الصحية'],
  rf:['إدارة الغذاء والدواء الأمريكية (FDA)','مجلة Dermatologic Surgery','الأكاديمية الأمريكية للأمراض الجلدية'],
  'dalia-reconstructive-surgery':['الندوب العميقة'],rimas:['الندبة'],'hadeer-safe-cosmetic-decision':['الفيلر']
 };
 // Keep the supplied manuscripts intact. Remove their source blocks before linking prose.
 for(const a of M.articles){
  const box=document.createElement('template');
  box.innerHTML=a.bodyHtml||'';
  const content=box.content;
  const cut=content.querySelector('.refs')||[...content.querySelectorAll('h2')].find(h=>/^المصادر|^المراجع/.test(h.textContent.trim()));
  if(cut){while(cut.nextSibling)cut.nextSibling.remove();cut.remove()}
  if(a.id==='travel'){content.querySelector('p').textContent=travelLead;a.excerpt=travelLead}
  if(intro[a.id]){
   const p=document.createElement('p');p.className='dialogue-intro';p.textContent=intro[a.id];content.prepend(p);a.excerpt=p.textContent
  }
  if(a.id==='influencers'){
   const bar=[...content.querySelectorAll('p')].find(p=>p.textContent.includes('█'));
   if(bar){bar.previousElementSibling.remove();bar.nextElementSibling.remove();bar.replaceWith(document.createElement('figure'));content.querySelector('figure').className='survey-result'}
  }
  if(a.bodyHtml){a.bodyHtml=box.innerHTML;a.searchText=content.textContent}
  a.src=null;
 }
 function prepare(body,a){
  const refs=M.references[a.id];
  (external[a.id]||[]).forEach((term,i)=>{if(term&&refs[i]?.[1])insertText(body,term,refs[i][1])});
 }
 function checklist(grid){
  const icons=['M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5','M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18 M8 15l3 3 5-5','M5 2h14v20H5z M8 5h8v4H8z M9 13h.1m3 0h.1m3 0h.1 M9 17h.1m3 0h.1m3 0h.1','M12 2l9 4v6q0 6-9 10-9-4-9-10V6z M8 12l3 3 5-6'];
  const titles=['نطاق العرض','عدد الجلسات','الفاتورة النهائية','الممارس والسلامة'];
  const rows=[...grid.querySelectorAll('span')].map((p,i)=>'<li><svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[i]+'"/></svg><div><strong>'+titles[i]+'</strong><span>'+escape(p.textContent)+'</span></div></li>').join('');
  grid.previousElementSibling.remove();
  grid.outerHTML='<figure class="booking"><figcaption>قبل حجز العرض <b>٤ أسئلة للعيادة</b></figcaption><ol>'+rows+'</ol></figure>'
 }
 function finish(root,body,a){
  const id=a.id, refs=M.references[id];
  body.querySelector('.quiz-credit')?.remove();
  const source=(i,label)=>link(refs[i][1],label);
  const after=(text,html)=>[...body.querySelectorAll(':scope > p')].find(p=>p.textContent.includes(text))?.insertAdjacentHTML('afterend',html);
  const photo=(key,alt)=>'<figure class="inline-photo"><img src="assets/images/'+key+'" loading="lazy" decoding="async" alt="'+alt+'"><figcaption>صورة توضيحية</figcaption></figure>';
  if(id==='offers')checklist(body.querySelector('.action-grid'));
  if(id==='influencers'&&body.querySelector('.survey-result'))body.querySelector('.survey-result').innerHTML='<figcaption>كيف أثّرت إعلانات الجرّاحين في القرار؟</figcaption><div><b dir="ltr">42.6%</b><span><strong>٢٤٢ من أصل ٥٦٨ امرأة في السعودية</strong>ذكرن أن إعلانات جرّاحي التجميل عن أعمالهم أثّرت في قرارهن أو تفكيرهن في إجراء جراحة تجميلية للوجه.</span></div><small>السؤال عن إعلانات الجرّاحين تحديدًا، ولا يقيس أثر المؤثرين وحدهم. '+source(5,'Taishan وآخرون، Cureus، ٢٠٢٤')+'</small>';
  if(id==='non-surgery'){
   after('17.3','<figure class="procedure-bars"><figcaption>الإجراءات التجميلية حول العالم في ٢٠٢٥</figcaption><div>جراحية <b>١٧٫٩ مليون</b></div><meter max="20" value="17.9">17.9</meter><div>غير جراحية <b>١٧٫٣ مليون</b></div><meter max="20" value="17.3">17.3</meter><small>تقديرات لعدد الإجراءات التي أجراها جرّاحو التجميل، وفق '+source(0,'المسح العالمي للجمعية الدولية لجراحة التجميل')+'.</small></figure>');
   after('الفواصل الزمنية',photo('harm-0.webp','استخدام جهاز الليزر على الجلد'))
  }
  if(id==='patient'){
   after('1171','<figure class="voices"><figcaption>ماذا يقيس سؤال الرضا؟</figcaption><div><section><strong>تجربة الخدمة</strong>هل فهمت التعليمات؟ وهل استطعت التواصل مع الطبيب عند الحاجة؟</section><section><strong>نتيجة الإجراء</strong>بعد أن اتضحت النتيجة، كيف وجدتها مقارنة بما توقعته؟</section></div><small>سؤالان توضيحيان من مضمون التقرير. شملت '+source(0,'الدراسة السعودية (٢٠٢٤)')+' ١٬١٧١ مشاركًا خضعوا لإجراءات غير جراحية للوجه.</small></figure>');
   after('محمد نايف الصبحي',photo('interview-rimas.jpg','مراجعة تناقش مع الطبيبة تفاصيل الرعاية'))
  }
  if(id==='postoperative-recovery'){
   after('74 تجربة','<figure class="recovery-data"><figcaption>ماذا تغيّر مع مسارات التعافي المعزّز؟</figcaption><dl><div><dt>٢٧٪</dt><dd>انخفاض نسبي في خطر المضاعفات خلال ٣٠ يومًا</dd></div><div><dt>١٫٨٨ يوم</dt><dd>متوسط النقص في مدة الإقامة بالمستشفى</dd></div></dl><small>مقارنة بالرعاية المعتادة. شملت المراجعة تخصصات جراحية متعددة، وتختلف النتائج بحسب العملية. '+source(7,'Sauro وآخرون، JAMA Network Open، ٢٠٢٤')+'</small></figure>');
   after('المسكنات الأفيونية',photo('report-cosmetic-complications.jpg','أدوات جراحية على غطاء معقّم'))
  }
  if(refs.length){
   const ordered=id==='ai'?[...refs.slice(2),...refs.slice(0,2)]:refs;
   const entries=ordered.filter(Boolean).map(([text,u,kind])=>'<li>'+(kind?'<strong>'+kind+'</strong> ':'')+escape(text)+(u?' '+link(u,kind==='مقابلة'?'نص المقابلة':kind==='فيديو'?'مشاهدة المقطع':'فتح المصدر'):'')+'</li>').join('');
   body.insertAdjacentHTML('afterend','<section class="srcs bibliography" id="refs"><h2>المصادر والمراجع</h2><ol>'+entries+'</ol></section>')
  }
 }

 function chart(title,rows,note){const max=Math.max(...rows.map(r=>r[1]));return '<figure class="interactive-box editorial-chart"><figcaption><h2>'+title+'</h2></figcaption>'+rows.map(r=>'<div class="bar-row"><span>'+r[0]+'</span><div class="bar-track"><i style="width:'+(r[1]/max*100)+'%"></i></div><strong>'+r[1].toLocaleString('en-US')+'</strong></div>').join('')+'<p class="chart-note">'+note+'</p></figure>';}
 function media(id,label,src,poster){return '<figure class="interactive-box inline-media"><figcaption><h2>'+label+'</h2></figcaption><video controls playsinline preload="metadata" poster="'+poster+'"><source src="'+src+'" type="video/mp4"></video><p>'+link('#/a/'+id,'الحوار الكامل: '+get(id).title)+'</p></figure>';}
 M.enhanceArticle=(root,a)=>{
  const body=root.querySelector('.art-body');if(!body)return;
  prepare(body,a);
  (inside[a.id]||[]).forEach(r=>insertText(body,r[0],'#/a/'+r[1]));
  let extra='';
  function inlineAfter(phrase,html){let p=Array.from(body.querySelectorAll('p,h2')).find(x=>x.textContent.includes(phrase)&&!x.closest('.refs'));if(p)p.insertAdjacentHTML('afterend',html);else body.insertAdjacentHTML('beforeend',html)}
  if(a.id==='offers')inlineAfter('جمانة الحازمي','<aside class="interactive-box source-excerpt"><h2>جمانة الحازمي</h2><blockquote>«لم تكن تفاصيل الخدمة والتكلفة النهائية واضحة قبل الحجز».</blockquote></aside>');
  if(a.id==='influencers')inlineAfter('مها عبد الرحيم','<aside class="interactive-box source-excerpt"><h2>مها عبد الرحيم — مختصة تسويق رقمي</h2><blockquote>«المتابع يقدر يميز من خلال بعض العلامات، مثل وجود عبارة إعلان أو تعاون إعلاني أو توضيح أن المحتوى برعاية عيادة معينة».</blockquote></aside>');

  if(['harm','offers','health','hadeer-safe-cosmetic-decision','postoperative-recovery','non-surgery','rf','influencers'].includes(a.id)){
   const phrases=['ترخيص الممارس الصحي','ترخيص الممارس','مؤهلات الطبيب وترخيصه','التأكد من الترخيص','مؤهلات الممارس الصحي','الممارس المؤهل'];
   let placed=phrases.some(v=>insertText(body,v,url.license));if(!placed){const p=[...body.querySelectorAll('p')].find(x=>/طبيب|ممارس|عيادة/.test(x.textContent)&&!x.closest('.refs'));if(p)p.insertAdjacentHTML('afterend','<p>ويمكن للقارئ الرجوع إلى '+link(url.license,'خدمة التحقق من صلاحية تسجيل الممارس الصحي')+' لدى الهيئة السعودية للتخصصات الصحية.</p>');}
  }
  if(a.id==='influencers'){let heading=[...body.querySelectorAll('h2')].find(h=>h.textContent.includes('المصادر'));if(heading)heading.insertAdjacentHTML('beforebegin',M.quizHTML());else extra+=M.quizHTML();}
  if(a.id==='beauty-bill')inlineAfter('عيادات كيوبيلا',chart('أمثلة أسعار الإجراءات التجميلية بالريال السعودي',[['فيلر جوفيديرم 1 مل',699],['بوتوكس الوجه',899],['ليزر كامل الجسم',1400],['فيلر 1 مل',1850],['بوتوكس التجاعيد',2000]],'أسعار منشورة في نوفمبر 2026 بحسب التقرير؛ تختلف حسب العيادة والخدمة ولا تمثل متوسطًا للسوق.'));
  if(a.id==='cosmetic-complications-studies')inlineAfter('لا تمثل هذه الأرقام','<figure class="interactive-box editorial-chart"><h2>ماذا رصدت الدراسات؟</h2><div class="stat-pair"><div><strong>589</strong><p>حالة مضاعفات في مراجعة 44 دراسة (2023)</p>'+link('https://pubmed.ncbi.nlm.nih.gov/37962261/','المراجعة العلمية')+'</div><div><strong>145</strong><p>مريضًا في استشارات CDC (2014–2024)</p>'+link(url.travel,'دراسة CDC')+'</div></div><p class="chart-note">عينتان مستقلتان لا تصلحان للمقارنة المباشرة أو لحساب نسبة حدوث المضاعفات.</p></figure>');
  // full relevant dialogue embedded alongside the written material; no fabricated excerpts.
  if(a.id==='stereotype')inlineAfter('معايير الجمال',media('maram-alsulami-dialogue','استمع إلى بداية حوار الأخصائية الاجتماعية','assets/media/maram-opening.mp4','assets/images/dialogue-maram.jpg'));
  if(a.id==='dalia-reconstructive-surgery')inlineAfter('الترميم',media('doctor-experience-impact','شاهد بداية الحوار مع الدكتور محمد الأيوبي','assets/media/rawan-opening.mp4','assets/images/dialogue-rawan.jpg'));
  if(extra)body.insertAdjacentHTML('beforeend','<div class="editorial-extras">'+extra+'</div>');
  finish(root,body,a);
  const rel=root.querySelector('.related');if(rel){rel.insertAdjacentHTML('beforebegin',readerHTML(a));initReader(root,a)}
  M.initQuiz(root);
  // Topic tags let users navigate without duplicate publishing.
  const tags=topics.filter(t=>t.ids.includes(a.id));
  root.querySelector('.hdr').insertAdjacentHTML('beforeend','<div class="topic-tags">'+tags.map(t=>link('#/topic/'+t.id,t.t)).join('')+'</div>');
 };
 M.related=a=>M.articles.filter(x=>x!==a).map(x=>({x,n:topics.reduce((s,t)=>s+(t.ids.includes(a.id)&&t.ids.includes(x.id)?1:0),0)*10+(inside[a.id]||[]).some(r=>r[1]===x.id)*100})).sort((a,b)=>b.n-a.n).slice(0,4).map(o=>o.x);
})();

