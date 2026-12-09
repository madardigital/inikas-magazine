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
 const refs={
 'harm':[['حقوق المريض في المؤسسات الصحية الخاصة','حقوق المريض'],['خدمات 937','937']],
 'offers':[['صلاحية تسجيل الممارس الصحي','التسجيل المهني'],['ضوابط المحتوى الإعلاني','العروض الترويجية']],
 'influencers':[['https://pubmed.ncbi.nlm.nih.gov/38864039/','تأثير منصات التواصل الاجتماعي']],
 };
 const inside={
 harm:[['المضاعفات','cosmetic-complications-studies'],['المتابعة الطبية','postoperative-recovery']],
 offers:[['التكاليف الإضافية','beauty-bill'],['الإعلان','influencers']],
 stereotype:[['معايير الجمال','beauty-one-template'],['صورة الجسم','self']],
 influencers:[['فيلر الشفاه','hadeer-safe-cosmetic-decision'],['الإعلانات','offers']],
 'beauty-bill':[['سلامته','harm'],['عيادات التجميل','offers']],
 'postoperative-recovery':[['المضاعفات','cosmetic-complications-studies'],['التعافي','rimas']],
 'non-surgery':[['التجميل غير الجراحي','tech'],['المضاعفات','rf']],
 patient:[['التقييم','hadeer-safe-cosmetic-decision'],['الأسعار','beauty-bill']],
 health:[['سلامة الإجراءات','harm'],['الآثار الجانبية','cosmetic-complications-studies']],
 ai:[['مستحضرات التجميل','tech']],reach:[['التقنيات','tech']],stats:[['إجراءات التجميل','non-surgery']],
 travel:[['المضاعفات','cosmetic-complications-studies']],tech:[['الميكرونيدلينغ','rf']],rf:[['التجميل غير الجراحي','non-surgery']],
 'pink-tax-beauty':[['الأسعار','beauty-bill']], 'cosmetic-complications-studies':[['المتابعة','postoperative-recovery']],
 'self-acceptance':[['تقبل الذات','self']],ageing:[['معايير الجمال','beauty']], 'social-pressure':[['التجميل','cosmetic-choice-or-conformity']],
 rimas:[['التعافي','postoperative-recovery']],beauty:[['معايير الجمال','beauty-one-template']],self:[['الجمال','self-acceptance']],
 'dalia-reconstructive-surgery':[['الترميم','doctor-experience-impact']], 'cosmetic-choice-or-conformity':[['المؤثرين','influencers']],
 'beauty-one-template':[['معايير الجمال','stereotype']], 'hadeer-safe-cosmetic-decision':[['القرار','harm']]
 };
 const ext={
 'self-acceptance':[['Alwulaii','https://doi.org/10.3389/fpsyg.2026.1794123'],['صحيح مسلم','https://sunnah.com/muslim/45/42']],
 ageing:[['منظمة الصحة العالمية','https://www.who.int/ar/news-room/questions-and-answers/item/ageing-ageism']],
 stereotype:[['منظمة الصحة العالمية','https://www.who.int/news-room/questions-and-answers/item/radiation-the-known-health-effects-of-ultraviolet-radiation']],
 offers:[['وزارة الصحة',url.rules],['الهيئة السعودية للتخصصات الصحية',url.license]],
 harm:[['وزارة الصحة','https://www.moh.gov.sa/HealthAwareness/Rights/Pages/26.aspx'],['937','https://www.moh.gov.sa/937/Pages/default.aspx']],
 'non-surgery':[['الجمعية الدولية لجراحة التجميل','https://www.isaps.org/discover/about-isaps/global-statistics/'],['صحيفة عكاظ','https://www.okaz.com.sa/investigation/na/2270992']],
 patient:[['كليفلاند كلينك','https://my.clevelandclinic.org/health/treatments/8312-botulinum-toxin-injections']],
 'pink-tax-beauty':[['نيويورك','https://www1.nyc.gov/assets/dca/downloads/pdf/partners/Study-of-Gender-Pricing-in-NYC.pdf'],['جامعة بنسلفانيا','https://pennmedicine.org/news/news-releases/2017/june/retailers-charging-women-more-than-men-for-common-hair-loss-medication']],
 'cosmetic-choice-or-conformity':[['Holland','https://pubmed.ncbi.nlm.nih.gov/26995158/']],
 'beauty-one-template':[['جامعة عمار ثليجي','https://dspace.lagh-univ.dz/items/11e5ecd4-36be-4862-a3dd-c24188cbe99c'],['Fioravanti','https://doi.org/10.1007/s40894-022-00179-4']],
 ai:[['الهيئة العامة للغذاء والدواء السعودية','https://nabd.com/s/165207078-16ec0e']],tech:[['الجزيرة نت','https://www.aljazeera.net/health/2026/9/5/تقنيات-غير-جراحية-لنضارة-البشرة-وشدها']],health:[['وزارة الصحة',url.health],['مركز اتصال الصحة (937)','https://www.moh.gov.sa/937/Pages/default.aspx']],
 reach:[['مؤتمر',url.reach]],stats:[['المسح العالمي',url.stats]],travel:[['المراكز الأمريكية لمكافحة الأمراض والوقاية منها',url.travel]],
 rf:[['مجلة Dermatologic Surgery',url.rf],['إدارة الغذاء والدواء الأمريكية (FDA)',url.fda]],
 influencers:[['Taishan et al. (2024)',url.social],['المرفق رقم 10',url.rules]],
 'beauty-bill':[['عيادات وجن','https://wajanclinic2.com/offers/'],['عيادات كيوبيلا','https://qbella.sa/ar/prices'],['البنك المركزي السعودي','https://rulebook.sama.gov.sa/ar/قواعد-تنظيم-شركات-الدفع-الآجل-bnpl-0']],
 'cosmetic-complications-studies':[['Annals of Plastic Surgery','https://pubmed.ncbi.nlm.nih.gov/37962261/'],['المركز الأمريكي لمكافحة الأمراض والوقاية منها (CDC)',url.travel],['نظام مزاولة المهن الصحية','https://laws.boe.gov.sa/BoeLaws/Laws/LawDetails/f1de206c-eef4-4a76-904a-a9a700f2899a/1']],
 'postoperative-recovery':[['ERAS','https://pmc.ncbi.nlm.nih.gov/articles/PMC9074892/'],['Sauro','https://pmc.ncbi.nlm.nih.gov/articles/PMC11195621/']]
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
 const sourceNames={
 'https://www.nimh.nih.gov/health/publications/eating-disorders':'المعهد الوطني للصحة النفسية: اضطرابات الأكل',
 'https://www.who.int/news-room/questions-and-answers/item/radiation-the-known-health-effects-of-ultraviolet-radiation':'منظمة الصحة العالمية: الآثار الصحية للأشعة فوق البنفسجية',
 'https://www.fda.gov/radiation-emitting-products/tanning/tanning-products':'إدارة الغذاء والدواء الأمريكية: منتجات التسمير',
 'https://sfda.gov.sa/ar/warnings':'الهيئة العامة للغذاء والدواء: تحذيرات السلامة',
 'https://www.fda.gov/medical-devices/aesthetic-cosmetic-devices/dermal-fillers-soft-tissue-fillers':'إدارة الغذاء والدواء الأمريكية: الفيلر وحقن الأنسجة الرخوة',
 'https://www.youtube.com/watch?v=M402GHXlCnM':'فيديو عيادات ڤيتالي: تجربة فيلر الشفاه',
 [url.fda]:'تحذير إدارة الغذاء والدواء الأمريكية',
 [url.rf]:'دراسة مضاعفات الميكرونيدلينغ بالترددات الراديوية',
 [url.health]:'وزارة الصحة: حملة الرقابة على عيادات التجميل'
 };
 function enhanceReferences(root){
  // Replace source-only URL rows by linking the preceding descriptive title.
  root.querySelectorAll('a[href]').forEach(a=>{
   const u=a.getAttribute('href');if(!/^https?:/.test(u))return;
   if(!/^https?:\/\//.test(a.textContent.trim()))return;
   const p=a.parentElement, prev=p.previousElementSibling;
   const duplicate=Array.from(p.querySelectorAll('a')).find(x=>x!==a&&x.getAttribute('href')===u&&!/^https?:/.test(x.textContent.trim()));
   if(duplicate){const br=a.previousElementSibling;if(br&&br.tagName==='BR')br.remove();a.remove();return;}
   if(p.tagName==='LI'&&p.querySelectorAll('a').length===1){const label=p.textContent.replace(a.textContent,'').trim().replace(/^\[[٠-٩0-9]+\]\s*/, '');if(label.length>5){p.innerHTML=link(u,label);return}}
   if(p.tagName==='LI'&&p.querySelector('strong')){const title=p.querySelector('strong');title.innerHTML=link(u,title.textContent);a.remove();return}
   if(p.textContent.trim().startsWith('رابط الدراسة:')&&prev&&prev.tagName==='P'){prev.innerHTML=link(u,prev.textContent);p.remove();return}
   if(p.textContent.trim()===a.textContent.trim()&&prev&&/^(P|LI)$/.test(prev.tagName)&&!prev.querySelector('a')&&prev.textContent.trim().length>5){
    const label=prev.textContent.trim();prev.innerHTML=link(u,label);p.remove();
   }else if(prev&&prev.querySelector('a[href="'+CSS.escape(u)+'"]')){p.remove()}
   else {a.textContent=sourceNames[u]||'المصدر: '+new URL(u).hostname.replace(/^www\./,'');}
  });
  root.querySelectorAll('p').forEach(p=>{if(p.childElementCount)return;let t=p.textContent.trim();if(!/^https?:\/\/\S+$/.test(t))return;const prev=p.previousElementSibling;if(prev&&prev.tagName==='P'&&!prev.querySelector('a')){prev.innerHTML=link(t,prev.textContent.trim());p.remove()}else p.innerHTML=link(t,sourceNames[t]||'المصدر: '+new URL(t).hostname)});
 }
 const interviewDocs={
 offers:[['جمانة الحازمي — تجربة الاستفادة من عرض تجميلي','https://docs.google.com/document/d/104Wr644VTPW4Xu9zVDzyrnWobPrhkREDewjBzLr43DE/edit'],['إيمان أحمد — مقابلة موظفة الاستقبال','https://docs.google.com/document/d/17SzkYCowkkiyCHkzjcVvjT_q1rFxWX-X/edit']],
 influencers:[['مها عبد الرحيم — مقابلة مختصة التسويق الرقمي','https://docs.google.com/document/d/1P0Ie5qnWXqVCyUr5zTcwJRmFGy4VWSp8/edit'],['رزان الحربي — توثيق التجربة الشخصية','https://drive.google.com/file/d/1rbl7h2iBMNw5Z7urvmvrELNob68c-EKB/view']],
 stereotype:[['ملف توثيق مقابلات تحقيق الصورة النمطية','https://drive.google.com/file/d/1C5IH1KqDZhvBRGZBY0IW6NoxdLOrAko4/view']]
 };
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
 function mergeInterviewSources(body,a){const docs=interviewDocs[a.id];if(!docs)return;
  const heading=[...body.querySelectorAll('h2')].find(h=>/^(?:المصادر|المراجع)(?:[\s:：]|$)/.test(h.textContent.trim()));if(!heading)return;
  if(a.id==='offers'){const next=heading.parentElement.querySelectorAll('p.ref');docs.forEach((r,i)=>{if(next[i])next[i].innerHTML=link(r[1],r[0])});}
  else if(a.id==='influencers'){let p=heading.nextElementSibling;if(p&&p.textContent.includes('المقابلتان')){p.innerHTML='1. '+docs.map((r,i)=>link(r[1],r[0])).join(' · ');}}
  else {heading.textContent='المصادر والمراجع';let list=heading.nextElementSibling;if(list&&list.tagName==='OL')list.insertAdjacentHTML('afterbegin',docs.map(r=>'<li>'+link(r[1],r[0])+'</li>').join(''));}
 }
 function chart(title,rows,note){const max=Math.max(...rows.map(r=>r[1]));return '<figure class="interactive-box editorial-chart"><figcaption><h2>'+title+'</h2></figcaption>'+rows.map(r=>'<div class="bar-row"><span>'+r[0]+'</span><div class="bar-track"><i style="width:'+(r[1]/max*100)+'%"></i></div><strong>'+r[1].toLocaleString('en-US')+'</strong></div>').join('')+'<p class="chart-note">'+note+'</p></figure>';}
 function media(id,label,src,poster){return '<figure class="interactive-box inline-media"><figcaption><h2>'+label+'</h2></figcaption><video controls playsinline preload="metadata" poster="'+poster+'"><source src="'+src+'" type="video/mp4"></video><p>'+link('#/a/'+id,'الحوار الكامل: '+get(id).title)+'</p></figure>';}
 M.enhanceArticle=(root,a)=>{
  const body=root.querySelector('.art-body');if(!body)return;
  // fix generic source destinations
  if(a.id==='rf'){body.querySelectorAll('a').forEach(x=>{const old=x.getAttribute('href')||'';if(old.endsWith('/safety-communications'))x.setAttribute('href',url.fda);if(old==='https://pubmed.ncbi.nlm.nih.gov/')x.setAttribute('href',url.rf);if(old==='https://www.aad.org/')x.setAttribute('href','https://www.aad.org/news/statement-on-fda-rf-microneedling-risks');});}
  enhanceReferences(body);
  const replacement={'https://doi.org/10.1016/j.bodyim.2016.02.008':'https://pubmed.ncbi.nlm.nih.gov/26995158/','https://jamanetwork.com/journals/jamadermatology/fullarticle/2629702':'https://pubmed.ncbi.nlm.nih.gov/28593214/','https://www.moj.gov.sa/Documents/MedicalJudiciaryFAQ.pdf':'https://moj.gov.sa/Documents/MedicalJudiciaryFAQ.pdf#page=1','https://sfda.gov.sa/ar/medical-equipment-list':'https://www.sfda.gov.sa/ar/medical-equipment-list','https://sfda.gov.sa/ar/warnings':'https://oldsfda.sfda.gov.sa/ar/warnings/1310','https://gh.bmj.com/content/3/2/e000694':'https://pubmed.ncbi.nlm.nih.gov/29662696/'};
  body.querySelectorAll('a').forEach(x=>{let u=x.getAttribute('href');if(replacement[u])x.href=replacement[u]});

  (ext[a.id]||[]).forEach(r=>insertText(body,r[0],r[1]));
  (inside[a.id]||[]).forEach(r=>insertText(body,r[0],'#/a/'+r[1]));
  if(a.id==='beauty'){body.querySelectorAll('p,li').forEach(p=>{if(p.childElementCount)return;const t=p.textContent;if(t.includes('موقع «الحدث»'))p.innerHTML=link('https://www.alhadath.net/maghreb/2023/02/14/هل-تعرف-أن-السمنة-تعد-مقياسا-لجمال-المرأة-في-هذا-البلد؟',t);if(t.includes('ELLE العربية'))p.innerHTML=link('https://ellearabia.com/كيف-تطورت-موضة-الحواجب-عبر-الزمن-حقائق',t)});}
  if(a.id==='health'){const list=body.querySelector('ul');if(list)list.innerHTML='<li>'+link(url.health,'وزارة الصحة: حملة رقابية على عيادات التجميل')+'</li>';}
  if(a.id==='ai'){const list=body.querySelector('ul');if(list)list.innerHTML='<li>'+link('https://nabd.com/s/165207078-16ec0e','الهيئة العامة للغذاء والدواء عبر نبض: التحول الرقمي في سلامة الأدوية ومستحضرات التجميل')+'</li><li>'+link('https://ashjan-fn.com/الغذاء-والدواء-تقود-التحول-الرقمي-في/','صحيفة أشجان: الغذاء والدواء تقود التحول الرقمي في تنظيم سلامة الأدوية ومستحضرات التجميل')+'</li>';}
  if(a.id==='tech')body.insertAdjacentHTML('beforeend','<p>'+link('https://www.aljazeera.net/health/2026/9/5/تقنيات-غير-جراحية-لنضارة-البشرة-وشدها','الجزيرة نت: تقنيات تجديد البشرة.. هل تحقق وعودها؟')+'</p>');
  if(a.id==='influencers'){body.querySelectorAll('p').forEach(p=>{let text=p.textContent;if(text.includes('وزارة التجارة السعودية. دليل الإفصاح'))p.innerHTML=link('https://mc.gov.sa/ar/guides/MerchantGuide/Documents/MCIDoc.pdf#page=8',text);if(text.includes('الهيئة العامة لتنظيم الإعلام. ترخيص'))p.innerHTML=link('https://gmedia.gov.sa/ar/services/licensing-for-providing-advertising-content-through-social-media-platforms-trusted',text);if(text.includes('المرفق رقم 10: ضوابط'))p.innerHTML=link(url.rules,text);if(text.includes('Taishan et al. (2024)'))p.innerHTML=link(url.social,text);});}
  if(a.id==='reach'){const list=body.querySelector('ul');if(list)list.innerHTML='<li>'+link(url.reach,'الموقع الرسمي لمؤتمر REACH 2026')+'</li><li>'+link('https://sabq.org/article/ekTGJ90','صحيفة سبق: استضافة جدة لمؤتمر ريتش')+'</li><li>'+link('https://alraynews.net/6759573.htm','صحيفة الرأي: نجاح المؤتمر ومشاركة أكثر من 1000 متخصص')+'</li>';}
  if(['stats','travel'].includes(a.id))body.insertAdjacentHTML('beforeend','<p class="source-note">'+link(url[a.id],a.id==='stats'?'الجمعية السعودية لجراحة التجميل: نتائج المسح':'CDC: دراسة مضاعفات السياحة التجميلية')+'</p>');
  let extra='';
  function inlineAfter(phrase,html){let p=Array.from(body.querySelectorAll('p,h2')).find(x=>x.textContent.includes(phrase)&&!x.closest('.refs'));if(p)p.insertAdjacentHTML('afterend',html);else body.insertAdjacentHTML('beforeend',html)}
  if(a.id==='offers')inlineAfter('جمانة الحازمي','<aside class="interactive-box source-excerpt"><h2>جمانة الحازمي</h2><blockquote>«لم تكن تفاصيل الخدمة والتكلفة النهائية واضحة قبل الحجز».</blockquote></aside>');
  if(a.id==='influencers')inlineAfter('مها عبد الرحيم','<aside class="interactive-box source-excerpt"><h2>مها عبد الرحيم — مختصة تسويق رقمي</h2><blockquote>«المتابع يقدر يميز من خلال بعض العلامات، مثل وجود عبارة إعلان أو تعاون إعلاني أو توضيح أن المحتوى برعاية عيادة معينة».</blockquote></aside>');
  mergeInterviewSources(body,a);
  if(['harm','offers','health','hadeer-safe-cosmetic-decision','postoperative-recovery','non-surgery','rf','influencers'].includes(a.id)){
   const phrases=['ترخيص الممارس الصحي','ترخيص الممارس','مؤهلات الطبيب وترخيصه','التأكد من الترخيص','مؤهلات الممارس الصحي','الممارس المؤهل'];
   let placed=phrases.some(v=>insertText(body,v,url.license));if(!placed){const p=[...body.querySelectorAll('p')].find(x=>/طبيب|ممارس|عيادة/.test(x.textContent)&&!x.closest('.refs'));if(p)p.insertAdjacentHTML('afterend','<p>ويمكن للقارئ الرجوع إلى '+link(url.license,'خدمة التحقق من صلاحية تسجيل الممارس الصحي')+' لدى الهيئة السعودية للتخصصات الصحية.</p>');}
  }
  if(a.id==='influencers'){let heading=[...body.querySelectorAll('h2')].find(h=>h.textContent.includes('المصادر'));if(heading)heading.insertAdjacentHTML('beforebegin',M.quizHTML());else extra+=M.quizHTML();}
  if(a.id==='beauty-bill')inlineAfter('عيادات كيوبيلا',chart('أمثلة أسعار الإجراءات التجميلية بالريال السعودي',[['فيلر جوفيديرم 1 مل',699],['بوتوكس الوجه',899],['ليزر كامل الجسم',1400],['فيلر 1 مل',1850],['بوتوكس التجاعيد',2000]],'أسعار منشورة في نوفمبر 2026 بحسب التقرير؛ تختلف حسب العيادة والخدمة ولا تمثل متوسطًا للسوق.'));
  if(a.id==='cosmetic-complications-studies')inlineAfter('لا تمثل هذه الأرقام','<figure class="interactive-box editorial-chart"><h2>ماذا رصدت الدراسات؟</h2><div class="stat-pair"><div><strong>589</strong><p>حالة مضاعفات في مراجعة 44 دراسة (2023)</p>'+link('https://pubmed.ncbi.nlm.nih.gov/37962261/','المراجعة العلمية')+'</div><div><strong>145</strong><p>مريضًا في استشارات CDC (2014–2024)</p>'+link(url.travel,'دراسة CDC')+'</div></div><p class="chart-note">عينتان مستقلتان لا تصلحان للمقارنة المباشرة أو لحساب نسبة حدوث المضاعفات.</p></figure>');
  // full relevant dialogue embedded alongside the written material; no fabricated excerpts.
  if(a.id==='stereotype')inlineAfter('معايير الجمال',media('maram-alsulami-dialogue','استمع إلى بداية حوار الأخصائية الاجتماعية','assets/media/maram-opening.mp4','assets/images/dialogue-maram.jpg'));
  if(a.id==='dalia-reconstructive-surgery'||a.id==='harm')inlineAfter(a.id==='harm'?'المضاعفات':'الترميم',media('doctor-experience-impact','شاهد بداية الحوار مع الدكتور محمد الأيوبي','assets/media/rawan-opening.mp4','assets/images/dialogue-rawan.jpg'));
  if(extra)body.insertAdjacentHTML('beforeend','<div class="editorial-extras">'+extra+'</div>');
  const rel=root.querySelector('.related');if(rel){rel.insertAdjacentHTML('beforebegin',readerHTML(a));initReader(root,a)}
  M.initQuiz(root);
  // Topic tags let users navigate without duplicate publishing.
  const tags=topics.filter(t=>t.ids.includes(a.id));
  root.querySelector('.hdr').insertAdjacentHTML('beforeend','<div class="topic-tags">'+tags.map(t=>link('#/topic/'+t.id,t.t)).join('')+'</div>');
 };
 M.related=a=>M.articles.filter(x=>x!==a).map(x=>({x,n:topics.reduce((s,t)=>s+(t.ids.includes(a.id)&&t.ids.includes(x.id)?1:0),0)*10+(inside[a.id]||[]).some(r=>r[1]===x.id)*100})).sort((a,b)=>b.n-a.n).slice(0,4).map(o=>o.x);
})();

