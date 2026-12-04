const philosophyCollections=[{id:'roadmap',noteId:'platonism-roadmap',ru:'Дорожная карта',en:'Roadmap',image:'assets/roadmap-busts.jpeg',imagePosition:'center 46%',ruDesc:'Маршруты чтения и изучения философии.',enDesc:'Routes through philosophical reading and study.'}];
const religionCollections=[
  {id:'christianity',section:'religion',ru:'Христианство',en:'Christianity',image:'assets/christianity-cover.jpeg',imagePosition:'center 28%',ruDesc:'Тексты, конспекты и заметки по христианству.',enDesc:'Texts, reading notes, and reflections on Christianity.'},
  {id:'islam',section:'religion',ru:'Ислам',en:'Islam',image:'assets/islam-cover.jpeg',imagePosition:'center 17%',ruDesc:'Тексты, конспекты и заметки по исламу.',enDesc:'Texts, reading notes, and reflections on Islam.'},
  {id:'judaism',section:'religion',ru:'Иудаизм',en:'Judaism',image:'assets/judaism-cover.jpeg',imagePosition:'center 40%',ruDesc:'Тексты, конспекты и заметки по иудаизму.',enDesc:'Texts, reading notes, and reflections on Judaism.'},
  {id:'buddhism',section:'religion',ru:'Буддизм',en:'Buddhism',image:'assets/taoism-cover.jpeg',imagePosition:'center 20%',ruDesc:'Тексты, конспекты и заметки по буддизму.',enDesc:'Texts, reading notes, and reflections on Buddhism.'},
  {id:'confucianism',section:'religion',ru:'Конфуцианство',en:'Confucianism',image:'assets/confucianism-cover.jpeg',imagePosition:'center 40%',ruDesc:'Тексты, конспекты и заметки по конфуцианству.',enDesc:'Texts, reading notes, and reflections on Confucianism.'},
  {id:'taoism',section:'religion',ru:'Даосизм',en:'Taoism',image:'assets/taoism-ink-cover.jpeg',imagePosition:'center 5%',ruDesc:'Тексты, конспекты и заметки по даосизму.',enDesc:'Texts, reading notes, and reflections on Taoism.'},
  {id:'shinto',section:'religion',ru:'Синтоизм',en:'Shinto',image:'assets/shinto-cover.jpeg',imagePosition:'48% 49%',ruDesc:'Тексты, конспекты и заметки по синтоизму.',enDesc:'Texts, reading notes, and reflections on Shinto.'},
  {id:'zoroastrianism',section:'religion',ru:'Зороастризм',en:'Zoroastrianism',image:'assets/zoroastrianism-cover.svg',imagePosition:'center center',ruDesc:'Тексты, конспекты и заметки о зороастризме.',enDesc:'Texts, reading notes, and reflections on Zoroastrianism.'}
];
const literatureCollections=[
  {id:'literature-antiquity',section:'literature',ru:'Античность',en:'Classical Antiquity',image:'assets/antiquity-literature-epicurus.jpeg',imagePosition:'center 28%',ruDesc:'Произведения и авторы Древней Греции и Рима.',enDesc:'Works and authors of ancient Greece and Rome.'},
  {id:'literature-french',section:'literature',ru:'Французская литература',en:'French Literature',image:'assets/french-literature-proust.jpeg',imagePosition:'center 28%',ruDesc:'Произведения и авторы французской литературы.',enDesc:'Works and authors of French literature.'},
  {id:'literature-english',section:'literature',ru:'Английская литература',en:'English Literature',image:'assets/english-literature-joyce.jpeg',imagePosition:'center 8%',ruDesc:'Произведения и авторы английской литературы.',enDesc:'Works and authors of English literature.'},
  {id:'literature-german',section:'literature',ru:'Немецкая литература',en:'German Literature',image:'assets/german-literature-hesse.jpg',imagePosition:'center 87%',ruDesc:'Произведения и авторы немецкой литературы.',enDesc:'Works and authors of German literature.'},
  {id:'literature-italian',section:'literature',ru:'Итальянская литература',en:'Italian Literature',image:'assets/italian-literature-bassani.jpeg',imagePosition:'center 43%',ruDesc:'Произведения и авторы итальянской литературы.',enDesc:'Works and authors of Italian literature.'},
  {id:'literature-american',section:'literature',ru:'Американская литература',en:'American Literature',image:'assets/american-literature-faulkner.jpeg',imagePosition:'center 19%',ruDesc:'Произведения и авторы американской литературы.',enDesc:'Works and authors of American literature.'},
  {id:'literature-spanish',section:'literature',ru:'Испанская литература',en:'Spanish Literature',image:'assets/spanish-literature-vargas-llosa.jpeg',imagePosition:'center 73%',ruDesc:'Произведения и авторы испанской литературы.',enDesc:'Works and authors of Spanish literature.'},
  {id:'literature-russian',section:'literature',ru:'Русская литература',en:'Russian Literature',image:'assets/russian-literature-portrait.jpg',imagePosition:'center 32%',ruDesc:'Произведения и авторы русской литературы.',enDesc:'Works and authors of Russian literature.'}
];
const literatureAuthors=[
  {id:'american-frank-herbert',parent:'literature-american',section:'literature',ru:'Фрэнк Герберт',en:'Frank Herbert',ruDesc:'Произведения Фрэнка Герберта.',enDesc:'Works by Frank Herbert.'},
  {id:'american-theodore-dreiser',parent:'literature-american',section:'literature',ru:'Теодор Драйзер',en:'Theodore Dreiser',ruDesc:'Произведения Теодора Драйзера.',enDesc:'Works by Theodore Dreiser.'},
  {id:'american-washington-irving',parent:'literature-american',section:'literature',ru:'Вашингтон Ирвинг',en:'Washington Irving',ruDesc:'Произведения Вашингтона Ирвинга.',enDesc:'Works by Washington Irving.'},
  {id:'american-james-fenimore-cooper',parent:'literature-american',section:'literature',ru:'Джеймс Фенимор Купер',en:'James Fenimore Cooper',ruDesc:'Произведения Джеймса Фенимора Купера.',enDesc:'Works by James Fenimore Cooper.'},
  {id:'american-nathaniel-hawthorne',parent:'literature-american',section:'literature',ru:'Натаниэль Готорн',en:'Nathaniel Hawthorne',ruDesc:'Произведения Натаниэля Готорна.',enDesc:'Works by Nathaniel Hawthorne.'},
  {id:'american-herman-melville',parent:'literature-american',section:'literature',ru:'Герман Мелвилл',en:'Herman Melville',ruDesc:'Произведения Германа Мелвилла.',enDesc:'Works by Herman Melville.'},
  {id:'american-henry-david-thoreau',parent:'literature-american',section:'literature',ru:'Генри Торо',en:'Henry David Thoreau',ruDesc:'Произведения Генри Торо.',enDesc:'Works by Henry David Thoreau.'},
  {id:'american-edgar-allan-poe',parent:'literature-american',section:'literature',ru:'Эдгар Аллан По',en:'Edgar Allan Poe',ruDesc:'Произведения Эдгара Аллана По.',enDesc:'Works by Edgar Allan Poe.'},
  {id:'american-mark-twain',parent:'literature-american',section:'literature',ru:'Марк Твен',en:'Mark Twain',ruDesc:'Произведения Марка Твена.',enDesc:'Works by Mark Twain.'},
  {id:'american-o-henry',parent:'literature-american',section:'literature',ru:'О. Генри',en:'O. Henry',ruDesc:'Произведения О. Генри.',enDesc:'Works by O. Henry.'},
  {id:'american-jack-london',parent:'literature-american',section:'literature',ru:'Джек Лондон',en:'Jack London',ruDesc:'Произведения Джека Лондона.',enDesc:'Works by Jack London.'},
  {id:'american-ernest-hemingway',parent:'literature-american',section:'literature',ru:'Эрнест Хемингуэй',en:'Ernest Hemingway',ruDesc:'Произведения Эрнеста Хемингуэя.',enDesc:'Works by Ernest Hemingway.'},
  {id:'american-william-faulkner',parent:'literature-american',section:'literature',ru:'Уильям Фолкнер',en:'William Faulkner',image:'assets/american-literature-faulkner.jpeg',imagePosition:'center 19%',ruDesc:'Произведения Уильяма Фолкнера.',enDesc:'Works by William Faulkner.'}
];
literatureAuthors.push(
  {id:'french-francois-rabelais',parent:'literature-french',section:'literature',ru:'Франсуа Рабле',en:'François Rabelais',ruDesc:'Произведения Франсуа Рабле.',enDesc:'Works by François Rabelais.'},
  {id:'french-michel-de-montaigne',parent:'literature-french',section:'literature',ru:'Мишель де Монтень',en:'Michel de Montaigne',ruDesc:'Произведения Мишеля де Монтеня.',enDesc:'Works by Michel de Montaigne.'},
  {id:'french-marguerite-de-navarre',parent:'literature-french',section:'literature',ru:'Маргарита Наваррская',en:'Marguerite de Navarre',ruDesc:'Произведения Маргариты Наваррской.',enDesc:'Works by Marguerite de Navarre.'},
  {id:'french-moliere',parent:'literature-french',section:'literature',ru:'Мольер',en:'Molière',ruDesc:'Произведения Мольера.',enDesc:'Works by Molière.'},
  {id:'french-jean-racine',parent:'literature-french',section:'literature',ru:'Жан Расин',en:'Jean Racine',ruDesc:'Произведения Жана Расина.',enDesc:'Works by Jean Racine.'},
  {id:'french-jean-de-la-fontaine',parent:'literature-french',section:'literature',ru:'Жан де Лафонтен',en:'Jean de La Fontaine',ruDesc:'Произведения Жана де Лафонтена.',enDesc:'Works by Jean de La Fontaine.'},
  {id:'french-voltaire',parent:'literature-french',section:'literature',ru:'Вольтер',en:'Voltaire',ruDesc:'Произведения Вольтера.',enDesc:'Works by Voltaire.'},
  {id:'french-jean-jacques-rousseau',parent:'literature-french',section:'literature',ru:'Жан-Жак Руссо',en:'Jean-Jacques Rousseau',ruDesc:'Произведения Жан-Жака Руссо.',enDesc:'Works by Jean-Jacques Rousseau.'},
  {id:'french-denis-diderot',parent:'literature-french',section:'literature',ru:'Дени Дидро',en:'Denis Diderot',ruDesc:'Произведения Дени Дидро.',enDesc:'Works by Denis Diderot.'},
  {id:'french-pierre-choderlos-de-laclos',parent:'literature-french',section:'literature',ru:'Пьер Шодерло де Лакло',en:'Pierre Choderlos de Laclos',ruDesc:'Произведения Пьера Шодерло де Лакло.',enDesc:'Works by Pierre Choderlos de Laclos.'},
  {id:'french-victor-hugo',parent:'literature-french',section:'literature',ru:'Виктор Гюго',en:'Victor Hugo',ruDesc:'Произведения Виктора Гюго.',enDesc:'Works by Victor Hugo.'},
  {id:'french-simone-de-beauvoir',parent:'literature-french',section:'literature',ru:'Симона де Бовуар',en:'Simone de Beauvoir',ruDesc:'Произведения Симоны де Бовуар.',enDesc:'Works by Simone de Beauvoir.'},
  {id:'french-gustave-flaubert',parent:'literature-french',section:'literature',ru:'Гюстав Флобер',en:'Gustave Flaubert',ruDesc:'Произведения Гюстава Флобера.',enDesc:'Works by Gustave Flaubert.'},
  {id:'french-honore-de-balzac',parent:'literature-french',section:'literature',ru:'Оноре де Бальзак',en:'Honoré de Balzac',ruDesc:'Произведения Оноре де Бальзака.',enDesc:'Works by Honoré de Balzac.'},
  {id:'french-albert-camus',parent:'literature-french',section:'literature',ru:'Альбер Камю',en:'Albert Camus',ruDesc:'Произведения Альбера Камю.',enDesc:'Works by Albert Camus.'},
  {id:'french-jean-paul-sartre',parent:'literature-french',section:'literature',ru:'Жан-Поль Сартр',en:'Jean-Paul Sartre',ruDesc:'Произведения Жана-Поля Сартра.',enDesc:'Works by Jean-Paul Sartre.'},
  {id:'french-alfred-de-vigny',parent:'literature-french',section:'literature',ru:'Альфред де Виньи',en:'Alfred de Vigny',ruDesc:'Произведения Альфреда де Виньи.',enDesc:'Works by Alfred de Vigny.'},
  {id:'french-marcel-proust',parent:'literature-french',section:'literature',ru:'Марсель Пруст',en:'Marcel Proust',image:'assets/french-literature-proust.jpeg',imagePosition:'center 28%',ruDesc:'Произведения Марселя Пруста.',enDesc:'Works by Marcel Proust.'},
  {id:'french-francoise-sagan',parent:'literature-french',section:'literature',ru:'Франсуаза Саган',en:'Françoise Sagan',ruDesc:'Произведения Франсуазы Саган.',enDesc:'Works by Françoise Sagan.'},
  {id:'french-stendhal',parent:'literature-french',section:'literature',ru:'Стендаль',en:'Stendhal',ruDesc:'Произведения Стендаля.',enDesc:'Works by Stendhal.'},
  {id:'french-george-sand',parent:'literature-french',section:'literature',ru:'Жорж Санд',en:'George Sand',ruDesc:'Произведения Жорж Санд.',enDesc:'Works by George Sand.'},
  {id:'french-alexandre-dumas',parent:'literature-french',section:'literature',ru:'Александр Дюма',en:'Alexandre Dumas',ruDesc:'Произведения Александра Дюма.',enDesc:'Works by Alexandre Dumas.'},
  {id:'french-theophile-gautier',parent:'literature-french',section:'literature',ru:'Теофиль Готье',en:'Théophile Gautier',ruDesc:'Произведения Теофиля Готье.',enDesc:'Works by Théophile Gautier.'},
  {id:'french-jules-verne',parent:'literature-french',section:'literature',ru:'Жюль Верн',en:'Jules Verne',ruDesc:'Произведения Жюля Верна.',enDesc:'Works by Jules Verne.'},
  {id:'french-guy-de-maupassant',parent:'literature-french',section:'literature',ru:'Ги де Мопассан',en:'Guy de Maupassant',ruDesc:'Произведения Ги де Мопассана.',enDesc:'Works by Guy de Maupassant.'},
  {id:'french-emile-zola',parent:'literature-french',section:'literature',ru:'Эмиль Золя',en:'Émile Zola',ruDesc:'Произведения Эмиля Золя.',enDesc:'Works by Émile Zola.'},
  {id:'french-henri-de-regnier',parent:'literature-french',section:'literature',ru:'Анри де Ренье',en:'Henri de Régnier',ruDesc:'Произведения Анри де Ренье.',enDesc:'Works by Henri de Régnier.'}
);
const archiveCollections=()=>[...philosophyCollections,...historyCollections,...religionCollections,...literatureCollections,...literatureAuthors];
const collectionHref=collection=>collection.noteId?`#/note/${collection.noteId}`:`#/collection/${collection.id}`;
const platoDialogues=[
  {id:'apology',ru:'Апология Сократа',en:'Apology of Socrates'},
  {id:'crito',ru:'Критон',en:'Crito'},
  {id:'theages',ru:'Феаг',en:'Theages'},
  {id:'alcibiades-ii',ru:'Алкивиад II',en:'Alcibiades II'},
  {id:'menexenus',ru:'Менексен',en:'Menexenus'},
  {id:'euthydemus',ru:'Евтидем',en:'Euthydemus'},
  {id:'lesser-hippias',ru:'Гиппий Меньший',en:'Lesser Hippias'},
  {id:'alcibiades-i',ru:'Алкивиад I',en:'Alcibiades I'},
  {id:'laches',ru:'Лахет',en:'Laches'},
  {id:'euthyphro',ru:'Евтифрон',en:'Euthyphro'},
  {id:'lysis',ru:'Лисид',en:'Lysis'},
  {id:'charmides',ru:'Хармид',en:'Charmides'},
  {id:'ion',ru:'Ион',en:'Ion'},
  {id:'greater-hippias',ru:'Гиппий Больший',en:'Greater Hippias'},
  {id:'protagoras',ru:'Протагор',en:'Protagoras'},
  {id:'gorgias',ru:'Горгий',en:'Gorgias'},
  {id:'meno',ru:'Менон',en:'Meno'},
  {id:'cratylus',ru:'Кратил',en:'Cratylus'},
  {id:'phaedo',ru:'Федон',en:'Phaedo'},
  {id:'symposium',ru:'Пир',en:'Symposium'},
  {id:'phaedrus',ru:'Федр',en:'Phaedrus'},
  {id:'theaetetus',ru:'Теэтет',en:'Theaetetus'},
  {id:'sophist',ru:'Софист',en:'Sophist'},
  {id:'parmenides',ru:'Парменид',en:'Parmenides'},
  {id:'philebus',ru:'Филеб',en:'Philebus'},
  {id:'republic',ru:'Государство',en:'Republic'},
  {id:'timaeus',ru:'Тимей',en:'Timaeus'},
  {id:'critias',ru:'Критий',en:'Critias'},
  {id:'statesman',ru:'Политик',en:'Statesman'},
  {id:'laws',ru:'Законы',en:'Laws'},
  {id:'epinomis',ru:'Послезаконие',en:'Epinomis'}
];
const republicBooks=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
const libraryCopy={
  ru:{collections:'Подразделы',dialogues:'Диалоги Платона',dialogueShort:'ДИАЛ.',books:'Книги',bookShort:'КНИГ',book:'Книга',allDialogues:'Все диалоги',allBooks:'Все книги',dialogueEmpty:'Здесь появятся конспекты и заметки по этому диалогу.',bookEmpty:'Здесь появятся конспекты и заметки по этой книге.',previous:'Предыдущий диалог',next:'Следующий диалог',search:'Поиск по дорожной карте',placeholder:'Автор, труд, термин или школа…',found:'Найдено разделов'},
  en:{collections:'Collections',dialogues:'Plato’s dialogues',dialogueShort:'DIALOGUES',books:'Books',bookShort:'BOOKS',book:'Book',allDialogues:'All dialogues',allBooks:'All books',dialogueEmpty:'Notes on this dialogue will appear here.',bookEmpty:'Notes on this book will appear here.',previous:'Previous dialogue',next:'Next dialogue',search:'Search the roadmap',placeholder:'Author, work, term, or school…',found:'Matching sections'}
};
const libraryText=key=>libraryCopy[language][key];
function materialList(items){return renderArchiveBlocks(items.map(note=>({...note,note,meta:`RU · ${noteArrow(note)}`})))}
function collectionSectionPage(section,collections){
  const cards=collections.map(collection=>({...collection,href:collectionHref(collection),meta:`${notes.filter(note=>note.collection===collection.id).length} ${text('materialShort')}`}));
  main.innerHTML=`<section class="subpage ${section.id}-page"><a class="back-link" href="#/"><span aria-hidden="true">←</span>${text('home')}</a><div class="eyebrow">${text('sections')} — ${String(sections.indexOf(section)+1).padStart(2,'0')} / ${sections.length} · ${count(section.id)} ${text('materialShort')}</div><h1>${label(section)}</h1><p class="section-description">${desc(section)}</p>${renderArchiveBlocks(cards)}${sectionNavigation(section)}</section>`;
  document.title=`${label(section)} — ARCHIVUM`;
}
function collectionPage(id){
  const collection=archiveCollections().find(item=>item.id===id);
  if(!collection){main.innerHTML=`<section class="subpage"><h1>${text('notFound')}</h1><a class="underlined-link" href="#/">${text('home')}</a></section>`;return}
  if(collection.noteId){location.replace(collectionHref(collection));return}
  const section=sections.find(item=>item.id===(collection.section||'philosophy'));
  const parent=collection.parent?archiveCollections().find(item=>item.id===collection.parent):null;
  const backHref=parent?collectionHref(parent):`#/section/${section.id}`,backLabel=parent?label(parent):label(section);
  const authors=historians.filter(item=>item.collection===id),items=notes.filter(note=>note.collection===id&&!note.historian);
  const childAuthors=literatureAuthors.filter(item=>item.parent===id);
  const cards=[...items.map(note=>({...note,note,meta:`RU · ${noteArrow(note)}`})),...authors.map(author=>({...author,href:`#/historian/${author.id}`,meta:`${historianNotes(author.id).length} ${text('materialShort')}`})),...childAuthors.map(author=>({...author,href:collectionHref(author),meta:`${notes.filter(note=>note.collection===author.id).length} ${text('materialShort')}`}))];
  main.innerHTML=`<section class="subpage collection-page"><a class="back-link" href="${backHref}"><span aria-hidden="true">←</span>${backLabel}</a><div class="eyebrow">${label(section)} · ${notes.filter(note=>note.collection===id).length} ${text('materialShort')}</div><h1>${label(collection)}</h1><p class="section-description">${desc(collection)}</p>${cards.length?renderArchiveBlocks(cards):`<div class="empty-section"><span class="diamond" aria-hidden="true">◆</span><h2>${philosophyText('emptyTitle')}</h2><p>${text('emptyText')}</p><a class="underlined-link" href="${backHref}">${backLabel}</a></div>`}</section>`;
  document.title=`${label(collection)} — ARCHIVUM`;
}
const dialogueNotes=id=>notes.filter(note=>note.dialogue===id);
function platoPage(){
  const plato=philosophers.find(item=>item.id==='plato'),index=philosophers.indexOf(plato);
  const previous=philosophers[(index+philosophers.length-1)%philosophers.length],next=philosophers[(index+1)%philosophers.length];
  const cards=platoDialogues.map(dialogue=>{const items=dialogueNotes(dialogue.id);return {...dialogue,href:dialogue.id!=='republic'&&items.length===1&&localNoteIds.has(items[0].id)?`#/note/${items[0].id}`:`#/dialogue/${dialogue.id}`,meta:dialogue.id==='republic'?`10 ${libraryText('bookShort')}`:`${items.length} ${text('materialShort')}`}});
  main.innerHTML=`<section class="subpage philosopher-page ink-page">${renderInkBackground(true)}<a class="back-link" href="#/section/philosophy"><span aria-hidden="true">←</span>${label(sections.find(item=>item.id==='philosophy'))}</a><div class="eyebrow">${philosophyText('philosophers')} — ${String(index+1).padStart(2,'0')} / ${philosophers.length} · ${platoDialogues.length} ${libraryText('dialogueShort')}</div><h1>${label(plato)}</h1><p class="section-description">${libraryText('dialogues')}</p>${renderArchiveBlocks(cards)}<nav class="section-navigation" aria-label="${philosophyText('philosophers')}"><a href="#/philosopher/${previous.id}"><span class="nav-caption">${philosophyText('previous')}</span>← ${label(previous)}</a><a href="#/philosopher/${next.id}"><span class="nav-caption">${philosophyText('next')}</span>${label(next)} →</a></nav></section>`;
  mountInkBackground();
  document.title=`${label(plato)} — ARCHIVUM`;
}
function dialoguePage(id,bookNumber){
  const dialogue=platoDialogues.find(item=>item.id===id),number=Number(bookNumber);
  if(!dialogue||(bookNumber&&(id!=='republic'||!Number.isInteger(number)||number<1||number>10))){main.innerHTML=`<section class="subpage"><h1>${text('notFound')}</h1><a class="underlined-link" href="#/philosopher/plato">${libraryText('allDialogues')}</a></section>`;return}
  const index=platoDialogues.indexOf(dialogue),isBook=!!bookNumber;
  const title=isBook?`${label(dialogue)} — ${libraryText('book')} ${republicBooks[number-1]}`:label(dialogue);
  const parent=isBook?'#/dialogue/republic':'#/philosopher/plato',parentName=isBook?label(dialogue):label(philosophers.find(item=>item.id==='plato'));
  const books=id==='republic'&&!isBook,items=isBook?[]:dialogueNotes(id);
  const previous=platoDialogues[(index+platoDialogues.length-1)%platoDialogues.length],next=platoDialogues[(index+1)%platoDialogues.length];
  main.innerHTML=`<section class="subpage dialogue-page ink-page">${renderInkBackground(true)}<a class="back-link" href="${parent}"><span aria-hidden="true">←</span>${parentName}</a><div class="eyebrow">${libraryText('dialogues')} · ${isBook?`${libraryText('book')} ${republicBooks[number-1]}`:`${String(index+1).padStart(2,'0')} / ${platoDialogues.length}`}</div><h1>${title}</h1>${books?`<p class="section-description">${libraryText('books')} I–X</p>${renderArchiveBlocks(republicBooks.map((roman,i)=>{const item=notes.find(note=>note.dialogue==='republic'&&note.book===i+1&&localNoteIds.has(note.id));return {ru:`Книга ${roman}`,en:`Book ${roman}`,href:item?`#/note/${item.id}`:`#/dialogue/republic/${i+1}`,meta:`${item?1:0} ${text('materialShort')}`}}))}`:items.length?materialList(items):`<div class="empty-section"><span class="diamond" aria-hidden="true">◆</span><h2>${philosophyText('emptyTitle')}</h2><p>${libraryText(isBook?'bookEmpty':'dialogueEmpty')}</p><a class="underlined-link" href="${parent}">${libraryText(isBook?'allBooks':'allDialogues')}</a></div>`}${isBook?'':`<nav class="section-navigation" aria-label="${libraryText('dialogues')}"><a href="#/dialogue/${previous.id}"><span class="nav-caption">${libraryText('previous')}</span>← ${label(previous)}</a><a href="#/dialogue/${next.id}"><span class="nav-caption">${libraryText('next')}</span>${label(next)} →</a></nav>`}</section>`;
  mountInkBackground();
  document.title=`${title} — ARCHIVUM`;
}
let resetRoadmapSearch=null;
function installRoadmapSearch(article){
  if(!article.querySelector('.roadmap-card'))return;
  const toolbar=document.createElement('div');toolbar.className='roadmap-search';
  toolbar.innerHTML=`<label for="roadmap-search">${libraryText('search')}</label><input id="roadmap-search" type="search" placeholder="${libraryText('placeholder')}" autocomplete="off"><p class="roadmap-search-status" aria-live="polite"></p>`;
  article.prepend(toolbar);const input=toolbar.querySelector('input'),status=toolbar.querySelector('p'),cards=[...article.querySelectorAll('.roadmap-card')];let timer;
  function clear(card){card.querySelectorAll('mark.roadmap-hit').forEach(mark=>{const parent=mark.parentNode;mark.replaceWith(document.createTextNode(mark.textContent));parent.normalize()})}
  function apply(){
    const term=input.value.trim().toLocaleLowerCase(),query=normalize(term);let found=0;
    for(const card of cards){
      clear(card);card.hidden=!!query&&!normalize(card.textContent).includes(query);if(card.hidden)continue;++found;
      if(query){
        const walker=document.createTreeWalker(card,NodeFilter.SHOW_TEXT),nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
        for(const node of nodes){const value=node.textContent,lower=normalize(value);if(!lower.includes(query))continue;const text=node.textContent.toLocaleLowerCase().replace(/ё/g,'е'),needle=term.replace(/ё/g,'е');let start=0,index;const fragment=document.createDocumentFragment();while((index=text.indexOf(needle,start))!==-1){fragment.append(document.createTextNode(value.slice(start,index)));const mark=document.createElement('mark');mark.className='roadmap-hit';mark.textContent=value.slice(index,index+needle.length);fragment.append(mark);start=index+needle.length}fragment.append(document.createTextNode(value.slice(start)));node.replaceWith(fragment)}
        card.querySelectorAll('details').forEach(detail=>{if(normalize(detail.textContent).includes(query)&&!detail.open){detail.dataset.roadmapSearchOpened='true';detail.open=true}});
      }else card.querySelectorAll('details[data-roadmap-search-opened]').forEach(detail=>{detail.open=false;delete detail.dataset.roadmapSearchOpened});
    }
    if(!query)article.querySelectorAll('details[data-roadmap-search-opened]').forEach(detail=>{detail.open=false;delete detail.dataset.roadmapSearchOpened});
    status.textContent=query?`${libraryText('found')}: ${found} / ${cards.length}`:'';
  }
  input.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(apply,120)});
  resetRoadmapSearch=()=>{clearTimeout(timer);input.value='';apply()};
}

