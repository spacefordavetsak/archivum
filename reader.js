const localNoteIds = new Set(['95870a2a-ae02-4622-8287-2e677c46fdad','e7839d1e-9989-4fd2-b7c0-9ad1b2e1b215','64cf4f3d-13e9-47a3-9911-9f92e5b2a57e','platonism-roadmap','machiavelli-discourses','plato-crito-analysis','plato-euthyphro-analysis','plato-parmenides-analysis','plato-sophist-analysis','plato-philebus-analysis','plato-republic-1-analysis','plato-republic-2-analysis','plato-republic-3-analysis','plato-republic-4-analysis','plato-republic-5-analysis','plato-apology-analysis','plato-alcibiades-ii-analysis','plato-theages-analysis','painting-favourites','plato-menexenus-analysis','plato-euthydemus-analysis','plato-ion-analysis','plato-greater-hippias-analysis','plato-protagoras-analysis','plato-gorgias-analysis','plato-meno-analysis','plato-cratylus-analysis','plato-phaedo-analysis','plato-phaedrus-analysis','plato-theaetetus-analysis','plato-lesser-hippias-analysis','plato-laches-analysis','plato-lysis-analysis','plato-charmides-analysis','horace-to-romans','zhukovsky-familiar-genius','zhukovsky-country-churchyard','akhmatova-in-memory-of-bulgakov','akhmatova-dark-veil','akhmatova-twenty-first-night-monday','akhmatova-seaside-sonnet','akhmatova-you-thought','akhmatova-native-land','akhmatova-my-letter','balmont-fading-shadows','balmont-yes-and-no','balmont-i-came-into-this-world','balmont-wordlessness','balmont-russian-speech','balmont-i-want','balmont-among-monsters','balmont-i-love-you','balmont-i-hate-humanity','balmont-covenant-of-being','balmont-i-know-no-wisdom','balmont-why-so-stifling','balmont-voice-of-the-devil','balmont-god-and-the-devil','balmont-to-helena','balmont-not-a-day','balmont-i-cannot-understand-hate','balmont-free-wind','balmont-love-games','balmont-festival-of-freedom','balmont-joy-and-love','balmont-return-to-the-sun','balmont-scythians','balmont-again','balmont-believe-me','horace-to-melpomene','derzhavin-meshchersky','derzhavin-velmozha','derzhavin-plamide','derzhavin-river-of-time','derzhavin-separation','derzhavin-philosophers','derzhavin-gift','derzhavin-crown-of-immortality','derzhavin-sappho','origin-of-evil-essay',bronzeReferenceId]);
localNoteIds.add('my-poem-beginnings');
['batyushkov-lais','batyushkov-friendship','batyushkov-greek-anthology','batyushkov-malvina','batyushkov-vyazemsky','batyushkov-my-genius','batyushkov-to-turgenev','batyushkov-french-women','boratynsky-razuverenie','boratynsky-ona','boratynsky-priznanie','boratynsky-moi-dar-ubog','boratynsky-muza','boratynsky-lyubov-i-druzhba','boratynsky-smert','boratynsky-potselui','boratynsky-uverenie','boratynsky-vse-mysl-da-mysl','boratynsky-ty-byl-li-gordyi-rim','boratynsky-doroga-zhizni','boratynsky-v-glushi-lesov-schastliv-odin','boratynsky-kogda-ditya-i-strasti-i-somnenya'].forEach(id=>localNoteIds.add(id));
['bryusov-first-snow', 'bryusov-vsem', 'bryusov-u-sebya', 'bryusov-moy-dukh-ne-iznemog', 'bryusov-my', 'bryusov-vo-mne', 'bryusov-sonet-k-forme', 'bryusov-ya-lyublyu-tebya-i-nebo', 'bryusov-demon-samoubiystva', 'bryusov-poetu', 'bryusov-mir-elektrona', 'bryusov-starodavnyaya-moskva', 'bryusov-ya-znal-tebya-moskva', 'bryusov-poeziya', 'bryusov-ee-koleni', 'bryusov-yunomu-poetu', 'bryusov-ya-vyrastal-v-glukhoe-vremya', 'bryusov-ya-lyublyu-drugogo', 'bryusov-ya-mnogo-lgal', 'bryusov-eto-bylo-neuzheli', 'bryusov-zhenshchine'].forEach(id=>localNoteIds.add(id));
['bunin-beznadezhnost','bunin-beru-tvoyu-ruku','bunin-bledeet-noch','bunin-boginya','bunin-v-gorakh','bunin-v-dachnom-kresle','bunin-ne-pugay-menya-grozoj','bunin-my-ryadom-shli','bunin-nastanet-den','bunin-prizraki','bunin-rodine','bunin-magomet-v-izgnanii'].forEach(id=>localNoteIds.add(id));
['gamzatov-cranes','gamzatov-ballad-of-woman','gamzatov-cherish-friends','gamzatov-eternal-youth','gamzatov-thousand-men','gamzatov-three-songs','gamzatov-no-mother-except-mother','gamzatov-my-poems','gamzatov-love-of-woman','gamzatov-three-sonnets'].forEach(id=>localNoteIds.add(id));
['gaft-hooligans','gaft-bridges','gaft-dog','gaft-butterfly','gaft-water','gaft-giraffe','gaft-mole','gaft-music','gaft-gabrilovich','gaft-knife','gaft-to-pasternak','gaft-lying-secret','gaft-faina-ranevskaya','gaft-lantern','gaft-chains','gaft-you-and-i','gaft-epigram-boyarsky','gaft-epigram-gundareva','gaft-epigram-mikhalkovs','gaft-to-vizbor'].forEach(id=>localNoteIds.add(id));
const readingCache = new Map();
const noteContentVersions = new Map([
  [bronzeReferenceId, 'overview-2'],
  ...['batyushkov-lais','batyushkov-friendship','batyushkov-greek-anthology','batyushkov-malvina','batyushkov-vyazemsky','batyushkov-my-genius','batyushkov-to-turgenev','batyushkov-french-women','boratynsky-razuverenie','boratynsky-ona','boratynsky-priznanie','boratynsky-moi-dar-ubog','boratynsky-muza','boratynsky-lyubov-i-druzhba','boratynsky-smert','boratynsky-potselui','boratynsky-uverenie','boratynsky-vse-mysl-da-mysl','boratynsky-ty-byl-li-gordyi-rim','boratynsky-doroga-zhizni','boratynsky-v-glushi-lesov-schastliv-odin','boratynsky-kogda-ditya-i-strasti-i-somnenya'].map(id=>[id,'1']),
  ...['gamzatov-cranes','gamzatov-ballad-of-woman','gamzatov-cherish-friends','gamzatov-eternal-youth','gamzatov-thousand-men','gamzatov-three-songs','gamzatov-no-mother-except-mother','gamzatov-my-poems','gamzatov-love-of-woman','gamzatov-three-sonnets'].map(id=>[id,'1']),
  ...['gaft-hooligans','gaft-bridges','gaft-dog','gaft-butterfly','gaft-water','gaft-giraffe','gaft-mole','gaft-music','gaft-gabrilovich','gaft-knife','gaft-to-pasternak','gaft-lying-secret','gaft-faina-ranevskaya','gaft-lantern','gaft-chains','gaft-you-and-i','gaft-epigram-boyarsky','gaft-epigram-gundareva','gaft-epigram-mikhalkovs','gaft-to-vizbor'].map(id=>[id,'1']),
  ...['derzhavin-crown-of-immortality','derzhavin-gift','bryusov-yunomu-poetu','bryusov-sonet-k-forme','bryusov-demon-samoubiystva','painting-favourites'].map(id=>[id,'corrections-2026-12-04']),
  ['my-poem-beginnings', '1'],
  ['plato-republic-5-analysis', 'full-1'],
  ['plato-sophist-analysis', 'original-restored-1'],
]);
let readerRenderNumber = 0;
const readerCopy = {
  ru:{read:'Читать конспект',contents:'Содержание',findChapter:'Найти главу или имя…',chapterSearch:'Поиск в оглавлении',nothing:'Совпадений в оглавлении нет',loading:'Загружаем конспект…',error:'Не удалось загрузить текст',tryAgain:'Повторить загрузку',minutes:'мин чтения',parts:'разделов',fullText:'Полный текст',start:'В начало конспекта',back:'Вернуться в раздел',previous:'Предыдущий материал',next:'Следующий материал',originalLanguage:'Текст на русском языке'},
  en:{read:'Read the notes',contents:'Contents',findChapter:'Find a chapter or name…',chapterSearch:'Search contents',nothing:'No matching headings',loading:'Loading the notes…',error:'The text could not be loaded',tryAgain:'Try again',minutes:'min read',parts:'sections',fullText:'Full text',start:'Back to the beginning',back:'Back to the section',previous:'Previous material',next:'Next material',originalLanguage:'Text in Russian'}
};
const readerText=key=>readerCopy[language][key];
function readerPartCount(count){if(language==='en')return `${count} sections`;const end=count%10,lastTwo=count%100;return `${count} ${end===1&&lastTwo!==11?'раздел':end>=2&&end<=4&&(lastTwo<12||lastTwo>14)?'раздела':'разделов'}`}
function noteLinkAttributes(note){return `href="#/note/${note.id}"`}
function noteAction(note){return readerText('read')}
function noteArrow(note){return '→'}
function readerRoute(){const parts=location.hash.replace(/^#\/?/,'').split('/');return {type:parts[0],id:parts[1],anchor:parts[2]}}

function drawContents(note,data,query='',target='reader-toc-links'){
  const normalized=normalize(query);
  const source=normalized&&data.searchToc?data.searchToc:data.toc;
  const matches=source.filter(entry=>normalized?normalize(entry.title).includes(normalized):entry.level===2);
  const entries=normalized&&data.searchToc?matches.slice(0,120):matches;
  const current=readerRoute().anchor;
  document.getElementById(target).innerHTML=entries.length?entries.map(entry=>`<li${entry.level===3?' class="toc-subheading"':''}><a href="#/note/${note.id}/${entry.id}"${current===entry.id?' aria-current="location"':''}>${escapeHTML(entry.title)}</a></li>`).join(''):`<li class="toc-empty">${readerText('nothing')}</li>`;
}
function scrollReaderAnchor(){
  const route=readerRoute();
  if(route.type!=='note'||main.dataset.noteId!==route.id||!document.getElementById('reader-body'))return false;
  if(route.id===bronzeReferenceId&&main.dataset.noteChapter!==String(bronzeReferenceChapter(route.anchor)))return false;
  if(!route.anchor){window.scrollTo({top:0,behavior:'instant'});return true}
  if(!/^s-\d+$/.test(route.anchor)&&!(route.id==='painting-favourites'&&/^art-[a-z0-9-]+$/.test(route.anchor)))return false;
  let heading=document.getElementById(route.anchor);
  if(!heading)return false;
  if(route.id===bronzeReferenceId&&heading.matches('.note-bronze-banner'))heading=document.querySelector('#reader-body h2')||heading;
  if(document.getElementById('roadmap-search')?.value&&resetRoadmapSearch)resetRoadmapSearch();
  if(heading.tagName==='DETAILS')heading.open=true;
  const details=[];
  for(let parent=heading.parentElement;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')details.push(parent);
  details.forEach(detail=>detail.open=true);
  heading.setAttribute('tabindex','-1');
  if(route.id===bronzeReferenceId){
    const margin=parseFloat(getComputedStyle(heading).scrollMarginTop)||85;
    window.scrollTo({top:window.scrollY+heading.getBoundingClientRect().top-margin,behavior:'instant'});
  }else heading.scrollIntoView({block:'start',behavior:'instant'});
  heading.focus({preventScroll:true});
  document.querySelectorAll('#reader-toc-links a').forEach(link=>{if(link.getAttribute('href')===`#/note/${route.id}/${route.anchor}`)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
  return true;
}
async function getNoteContent(id){
  if(!readingCache.has(id)){
    const version=noteContentVersions.get(id);
    const request=fetch(`notes/${id}.json${version?`?v=${version}`:''}`).then(response=>{if(!response.ok)throw new Error('Note unavailable');return response.json()}).catch(error=>{readingCache.delete(id);throw error});
    readingCache.set(id,request);
  }
  return readingCache.get(id);
}
async function notePage(id){
  const bronze=id===bronzeReferenceId;
  const anchor=readerRoute().anchor;
  const note=notes.find(item=>item.id===id&&localNoteIds.has(id));
  if(!note){delete main.dataset.noteId;main.innerHTML=`<section class="subpage"><h1>${text('notFound')}</h1><a class="underlined-link" href="#/">${text('back')}</a></section>`;return}
  const languageLabel=id==='horace-to-melpomene'?'RU · LA':'RU';
  const renderNumber=++readerRenderNumber;
  main.dataset.noteId=id;
  delete main.dataset.noteChapter;
  const section=sections.find(item=>item.id===note.section);
  const collection=noteCollection(note);
  const siblings=notes.filter(item=>item.section===note.section&&item.philosopher===note.philosopher&&item.dialogue===note.dialogue&&item.collection===note.collection&&item.historian===note.historian&&item.poet===note.poet&&localNoteIds.has(item.id));
  const noteIndex=siblings.indexOf(note),previous=siblings[noteIndex-1],next=siblings[noteIndex+1];
  const atmospheric=Boolean(note.poet)||note.philosopher==='plato';
  const startLabel=bronze?(language==='ru'?'К оглавлению справочника':'Back to the reference index'):note.section==='essays'&&language==='ru'?'В начало эссе':readerText('start');
  main.innerHTML=`<section class="reader-page${atmospheric?' reader-page--atmospheric':''}">${atmospheric?renderInkBackground():''}<header class="reader-header"><a class="back-link" href="${collection.href}"><span aria-hidden="true">←</span>${collection.name}</a><div class="eyebrow">${label(section)} <span aria-hidden="true">·</span> ${languageLabel} <span aria-hidden="true">·</span> <span>${readerText('fullText')}</span></div><h1>${label(note)}</h1><p class="reader-description">${desc(note)}</p><div class="reader-meta" id="reader-meta"><span>${readerText('originalLanguage')}</span></div></header><div id="reader-content" aria-live="polite"><p class="reader-status">${note.section==='essays'?(language==='ru'?'Загружаем эссе…':'Loading the essay…'):readerText('loading')}</p></div><nav class="reader-end" aria-label="${text('materials')}">${previous?`<a ${noteLinkAttributes(previous)}><span class="nav-caption">${readerText('previous')}</span>← ${label(previous)}</a>`:`<a href="${collection.href}"><span class="nav-caption">${readerText('back')}</span>← ${collection.name}</a>`}${next?`<a ${noteLinkAttributes(next)}><span class="nav-caption">${readerText('next')}</span>${label(next)} →</a>`:`<a href="#/note/${id}">${startLabel} ↑</a>`}</nav></section>`;
  document.title=`${label(note)} — ARCHIVUM`;
  try{
    const data=await (bronze?getBronzeReference(anchor):getNoteContent(id));
    if(renderNumber!==readerRenderNumber||readerRoute().type!=='note'||readerRoute().id!==id)return;
    if(bronze)main.dataset.noteChapter=String(data.chapter);
    const parts=data.toc.filter(entry=>entry.level===2).length;
    const showContents=note.section!=='poetry'||parts>1;
    document.getElementById('reader-meta').innerHTML=`<span>${id==='horace-to-melpomene'?(language==='ru'?'Русский и латинский':'Russian and Latin'):readerText('originalLanguage')}</span><span>${Math.ceil(data.words/200)} ${readerText('minutes')}</span>${showContents?`<span>${readerPartCount(parts)}</span>`:''}`;
    if(bronze){
      bronzeReferenceHeader(data);
      if(!data.chapter)document.getElementById('reader-meta').innerHTML=`<span>${readerText('originalLanguage')}</span><span>${data.documents.length} ${language==='ru'?'документов':'documents'}</span><span>${data.images} ${language==='ru'?'карт':'maps'}</span>`;
      if(data.chapter)main.querySelector('.reader-end').innerHTML=bronzeReferenceNavigation(data);
    }
    const sidebar=showContents?`<aside class="reader-sidebar"><details class="reader-contents"${matchMedia('(min-width: 901px)').matches?' open':''}><summary>${readerText('contents')}<span aria-hidden="true">＋</span></summary><div class="reader-contents-inner"><input type="search" id="reader-toc-search" placeholder="${readerText('findChapter')}" aria-label="${readerText('chapterSearch')}" autocomplete="off"><nav aria-label="${readerText('contents')}"><ul id="reader-toc-links"></ul></nav></div></details><a class="reader-top-link" href="#/note/${id}">${startLabel} ↑</a></aside>`:'';
    document.getElementById('reader-content').innerHTML=`<div class="reader-layout${showContents?'':' reader-layout--single'}">${sidebar}<article id="reader-body" class="note-body${bronze?' note-body--bronze':''}" lang="ru" aria-label="${escapeHTML(note.ru)}">${data.html}</article></div>`;
    if(note.id!=='painting-favourites')enhanceNoteVisuals(document.getElementById('reader-body'));
    installRoadmapSearch(document.getElementById('reader-body'));
    installArtGallery(document.getElementById('reader-body'),note,data);
    if(showContents){
      drawContents(note,data);
      document.getElementById('reader-toc-search').addEventListener('input',event=>drawContents(note,data,event.target.value));
    }
    installReaderMobileTools(note,data,showContents);
    scrollReaderAnchor();
    if(bronze&&anchor)requestAnimationFrame(()=>{
      if(renderNumber===readerRenderNumber&&readerRoute().id===id&&readerRoute().anchor===anchor)scrollReaderAnchor();
    });
  }catch{
    if(renderNumber!==readerRenderNumber||readerRoute().id!==id)return;
    document.getElementById('reader-content').innerHTML=`<div class="reader-load-error"><p>${readerText('error')}</p><button class="underlined-link" id="reader-retry">${readerText('tryAgain')}</button></div>`;
    document.getElementById('reader-retry').addEventListener('click',()=>notePage(id));
  }
}

let mobileContentsDialog=null;
function installReaderMobileTools(note,data,showContents){
  const tools=document.createElement('nav');tools.className='reader-mobile-tools';tools.setAttribute('aria-label',readerText(showContents?'contents':'start'));
  tools.innerHTML=`${showContents?`<button type="button" data-reader-contents><span aria-hidden="true">☷</span>${readerText('contents')}</button>`:''}<button type="button" data-reader-top>${language==='ru'?'Наверх':'Top'}<span aria-hidden="true">↑</span></button>`;
  main.querySelector('.reader-page').append(tools);
  tools.querySelector('[data-reader-contents]')?.addEventListener('click',()=>openMobileContents(note,data));
  tools.querySelector('[data-reader-top]').addEventListener('click',()=>{if(note.id!==bronzeReferenceId&&readerRoute().anchor)location.hash=`#/note/${note.id}`;window.scrollTo({top:0,behavior:'instant'})});
}
function openMobileContents(note,data){
  if(!mobileContentsDialog){mobileContentsDialog=document.createElement('dialog');mobileContentsDialog.className='reader-toc-dialog reader-overlay';mobileContentsDialog.setAttribute('aria-labelledby','mobile-contents-title');document.body.append(mobileContentsDialog)}
  const dialog=mobileContentsDialog;
  dialog.innerHTML=`<div class="dialog-top"><h2 class="eyebrow" id="mobile-contents-title">${readerText('contents')}</h2><button class="icon-button" aria-label="${text('close')}" autofocus>×</button></div><div class="reader-contents-inner"><input type="search" id="mobile-contents-search" placeholder="${readerText('findChapter')}" aria-label="${readerText('chapterSearch')}" autocomplete="off"><nav aria-label="${readerText('contents')}"><ul id="mobile-reader-toc"></ul></nav></div>`;
  dialog.querySelector('.icon-button').addEventListener('click',()=>dialog.close());
  dialog.querySelector('input').addEventListener('input',event=>drawContents(note,data,event.target.value,'mobile-reader-toc'));
  dialog.querySelector('nav').addEventListener('click',event=>{if(event.target.closest('a'))dialog.close()});
  drawContents(note,data,'','mobile-reader-toc');dialog.showModal();
}
