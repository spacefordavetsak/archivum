const sections = [
  { id:'philosophy',ru:'Философия',en:'Philosophy',image:true,ruDesc:'Идеи, формирующие взгляд на мир. Трактаты, мыслители и конспекты философских трудов.',enDesc:'Ideas that shape our view of the world. Treatises, thinkers, and notes on philosophical works.' },
  { id:'religion',ru:'Религия',en:'Religion',image:true,ruDesc:'Религии, традиции и тексты. Конспекты и заметки о духовной культуре.',enDesc:'Religions, traditions, and texts. Notes on spiritual culture.' },
  { id:'history',ru:'История',en:'History',image:true,ruDesc:'События, эпохи и личности. Академические справочники и исторические сочинения.',enDesc:'Events, eras, and people. Academic references and historical writings.' },
  { id:'literature',ru:'Художественная литература',en:'Literature',image:true,ruDesc:'Произведения, к которым хочется возвращаться. Заметки о книгах, авторах и литературных мирах.',enDesc:'Works worth returning to. Notes on books, authors, and literary worlds.' },
  { id:'essays',ru:'Рассуждения',en:'Reflections',image:'essays-writing.jpg',ruDesc:'Мысли на полях прочитанного. Наблюдения, вопросы и личные размышления.',enDesc:'Thoughts in the margins. Observations, questions, and personal reflections.' },
  { id:'architecture',ru:'Архитектура',en:'Architecture',image:true,ruDesc:'Искусство пространства. Архитектурные стили, памятники и история зодчества.',enDesc:'The art of space. Architectural styles, monuments, and the history of building.' },
  { id:'painting',ru:'Живопись',en:'Painting',image:true,ruDesc:'Взгляд сквозь цвет и форму. Художники, полотна и направления изобразительного искусства.',enDesc:'A view through colour and form. Artists, paintings, and movements in visual art.' },
  { id:'sculpture',ru:'Скульптура',en:'Sculpture',image:true,ruDesc:'Искусство объёма и пластики. Скульпторы, произведения и история скульптуры.',enDesc:'The art of volume and form. Sculptors, works, and the history of sculpture.' },
  { id:'poetry',ru:'Поэзия',en:'Poetry',image:true,ruDesc:'Слово, ритм и образ. Стихотворения, поэты и размышления о поэтическом искусстве.',enDesc:'Word, rhythm, and imagery. Poems, poets, and reflections on the poetic art.' },
  { id:'music',ru:'Музыка',en:'Music',image:true,ruDesc:'Искусство звука. Композиторы, произведения и музыкальные открытия.',enDesc:'The art of sound. Composers, works, and musical discoveries.' },
  { id:'films',ru:'Фильмы',en:'Films',image:true,ruDesc:'Истории на экране. Фильмы, режиссёры и заметки о языке кино.',enDesc:'Stories on screen. Films, directors, and notes on the language of cinema.' },
  { id:'anime',ru:'Аниме',en:'Anime',image:true,ruDesc:'Миры японской анимации. Истории, авторы и впечатления от просмотра.',enDesc:'Worlds of Japanese animation. Stories, creators, and viewing notes.' },
  { id:'alania',ru:'Алания',en:'Alania',image:true,ruDesc:'Материалы, заметки и исследования об Алании.',enDesc:'Materials, notes, and studies on Alania.' },
  { id:'science',ru:'Наука',en:'Science',image:true,ruDesc:'Научные идеи, открытия и направления. Конспекты и материалы об устройстве мира.',enDesc:'Scientific ideas, discoveries, and fields. Notes on how the world works.' },
  { id:'my-poems',ru:'Мои стихотворения',en:'My poems',image:true,ruDesc:'Личная поэтическая тетрадь. Слова, которые обретают собственный ритм.',enDesc:'A personal poetry notebook. Words finding a rhythm of their own.' }
];
const notes = [
  {section:'essays',id:'origin-of-evil-essay',ru:'О происхождении зла',en:'On the Origin of Evil',ruDesc:'От единства бытия к ответственности Творца · Философское эссе · Д. А. Цакоти · 2026',enDesc:'From the Unity of Being to the Responsibility of the Creator · Philosophical essay · D. A. Tsakoti · 2026'},
  {section:'my-poems',id:'my-poem-beginnings',ru:'Я касался твоих начал',en:'I Touched Your Beginnings',ruDesc:'Авторское стихотворение.',enDesc:'Original poem.'},
  {section:'poetry',poet:'derzhavin',id:'derzhavin-sappho',ru:'Сафо',en:'Sappho',ruDesc:'Гавриил Романович Державин.',enDesc:'Gavriil Romanovich Derzhavin.'},
  {section:'poetry',poet:'derzhavin',id:'derzhavin-crown-of-immortality',ru:'Венец бессмертия',en:'The Crown of Immortality',ruDesc:'Гавриил Романович Державин · 1793.',enDesc:'Gavriil Romanovich Derzhavin · 1793.'},
  {section:'poetry',poet:'derzhavin',id:'derzhavin-gift',ru:'Дар',en:'The Gift',ruDesc:'Гавриил Романович Державин · 1797.',enDesc:'Gavriil Romanovich Derzhavin · 1797.'},
  {section:'poetry',poet:'derzhavin',id:'derzhavin-philosophers',ru:'Философы, пьяный и трезвый',en:'The Philosophers, Drunk and Sober',ruDesc:'Гавриил Романович Державин · 1789.',enDesc:'Gavriil Romanovich Derzhavin · 1789.'},
  {section:'poetry',poet:'derzhavin',id:'derzhavin-separation',ru:'Разлука',en:'Separation',ruDesc:'Гавриил Романович Державин · 1776.',enDesc:'Gavriil Romanovich Derzhavin · 1776.'},
  {section:'poetry',poet:'derzhavin',id:'derzhavin-river-of-time',ru:'Река времён в своём стремленьи',en:'The River of Time',ruDesc:'Гавриил Романович Державин · 1816.',enDesc:'Gavriil Romanovich Derzhavin · 1816.'},
  {section:'poetry',poet:'derzhavin',id:'derzhavin-plamide',ru:'Пламиде',en:'To Plamida',ruDesc:'Гавриил Романович Державин.',enDesc:'Gavriil Romanovich Derzhavin.'},
  {section:'poetry',poet:'derzhavin',id:'derzhavin-velmozha',ru:'Вельможа',en:'The Grandee',ruDesc:'Гавриил Романович Державин · 1794.',enDesc:'Gavriil Romanovich Derzhavin · 1794.'},
  {section:'poetry',poet:'derzhavin',id:'derzhavin-meshchersky',ru:'На смерть князя Мещерского',en:'On the Death of Prince Meshchersky',ruDesc:'Гавриил Романович Державин.',enDesc:'Gavriil Romanovich Derzhavin.'},
  {section:'poetry',poet:'horace',id:'horace-to-melpomene',ru:'К Мельпомене',en:'To Melpomene',ruDesc:'Квинт Гораций Флак. Русский перевод и латинский оригинал.',enDesc:'Quintus Horatius Flaccus. Russian translation and Latin original.'},
  {section:'poetry',poet:'horace',id:'horace-to-romans',ru:'К римлянам',en:'To the Romans',ruDesc:'Квинт Гораций Флак. Перевод Афанасия Фета.',enDesc:'Quintus Horatius Flaccus. Translated into Russian by Afanasy Fet.'},
  {section:'poetry',poet:'akhmatova',id:'akhmatova-in-memory-of-bulgakov',ru:'Вот это я тебе, взамен могильных роз…',en:'In Memory of Mikhail Bulgakov',ruDesc:'Анна Ахматова · Памяти М. Булгакова · 1940.',enDesc:'Anna Akhmatova · 1940.'},
  {section:'poetry',poet:'akhmatova',id:'akhmatova-dark-veil',ru:"Сжала руки под темной вуалью…",en:"I Clasped My Hands Beneath the Dark Veil",ruDesc:"Анна Ахматова · 1911.",enDesc:"Anna Akhmatova · 1911."},
  {section:'poetry',poet:'akhmatova',id:'akhmatova-twenty-first-night-monday',ru:"Двадцать первое. Ночь. Понедельник…",en:"The Twenty-First. Night. Monday",ruDesc:"Анна Ахматова · 1917.",enDesc:"Anna Akhmatova · 1917."},
  {section:'poetry',poet:'akhmatova',id:'akhmatova-seaside-sonnet',ru:"Приморский сонет",en:"Seaside Sonnet",ruDesc:"Анна Ахматова · 1958.",enDesc:"Anna Akhmatova · 1958."},
  {section:'poetry',poet:'akhmatova',id:'akhmatova-you-thought',ru:"А, ты думал — я тоже такая…",en:"Ah, You Thought I Was Like the Others",ruDesc:"Анна Ахматова · 1921.",enDesc:"Anna Akhmatova · 1921."},
  {section:'poetry',poet:'akhmatova',id:'akhmatova-native-land',ru:"Родная земля",en:"Native Land",ruDesc:"Анна Ахматова · 1961.",enDesc:"Anna Akhmatova · 1961."},
  {section:'poetry',poet:'akhmatova',id:'akhmatova-my-letter',ru:"Ты письмо мое, милый, не комкай…",en:"Do Not Crumple My Letter, Dear",ruDesc:"Анна Ахматова · 1912.",enDesc:"Anna Akhmatova · 1912."},
  {section:'poetry',poet:'balmont',id:'balmont-fading-shadows',ru:"Я мечтою ловил уходящие тени…",en:"In a Dream I Caught the Fading Shadows",ruDesc:"Константин Бальмонт · 1894.",enDesc:"Konstantin Balmont · 1894."},
  {section:'poetry',poet:'balmont',id:'balmont-yes-and-no',ru:"И да, и нет — здесь все мое…",en:"Both Yes and No Are Mine Here",ruDesc:"Константин Бальмонт · Фрагмент цикла «И да, и нет».",enDesc:"Konstantin Balmont · An excerpt from Both Yes and No."},
  {section:'poetry',poet:'balmont',id:'balmont-i-came-into-this-world',ru:"Я в этот мир пришел",en:"I Came Into This World",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-wordlessness',ru:"Безглагольность",en:"Wordlessness",ruDesc:"Константин Бальмонт · 1900.",enDesc:"Konstantin Balmont · 1900."},
  {section:'poetry',poet:'balmont',id:'balmont-russian-speech',ru:"Я — изысканность русской медлительной речи…",en:"I Am the Refinement of Slow Russian Speech",ruDesc:"Константин Бальмонт · 1903.",enDesc:"Konstantin Balmont · 1903."},
  {section:'poetry',poet:'balmont',id:'balmont-i-want',ru:"Хочу",en:"I Want",ruDesc:"Константин Бальмонт · 1903.",enDesc:"Konstantin Balmont · 1903."},
  {section:'poetry',poet:'balmont',id:'balmont-among-monsters',ru:"У чудищ",en:"Among Monsters",ruDesc:"Константин Бальмонт · 1905.",enDesc:"Konstantin Balmont · 1905."},
  {section:'poetry',poet:'balmont',id:'balmont-i-love-you',ru:"Я люблю тебя",en:"I Love You",ruDesc:"Константин Бальмонт · 1932.",enDesc:"Konstantin Balmont · 1932."},
  {section:'poetry',poet:'balmont',id:'balmont-i-hate-humanity',ru:"Я ненавижу человечество…",en:"I Hate Humanity",ruDesc:"Константин Бальмонт · 1903.",enDesc:"Konstantin Balmont · 1903."},
  {section:'poetry',poet:'balmont',id:'balmont-covenant-of-being',ru:"Завет бытия",en:"The Covenant of Being",ruDesc:"Константин Бальмонт · 1903.",enDesc:"Konstantin Balmont · 1903."},
  {section:'poetry',poet:'balmont',id:'balmont-i-know-no-wisdom',ru:"Я не знаю мудрости",en:"I Know No Wisdom",ruDesc:"Константин Бальмонт · 1902.",enDesc:"Konstantin Balmont · 1902."},
  {section:'poetry',poet:'balmont',id:'balmont-why-so-stifling',ru:"Отчего мне так душно? Отчего мне так скучно?..",en:"Why Do I Feel So Stifled? Why Am I So Bored?",ruDesc:"Константин Бальмонт · 1903.",enDesc:"Konstantin Balmont · 1903."},
  {section:'poetry',poet:'balmont',id:'balmont-voice-of-the-devil',ru:"Голос дьявола",en:"The Voice of the Devil",ruDesc:"Константин Бальмонт · 1903.",enDesc:"Konstantin Balmont · 1903."},
  {section:'poetry',poet:'balmont',id:'balmont-god-and-the-devil',ru:"Бог и Дьявол",en:"God and the Devil",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-to-helena',ru:"К Елене",en:"To Helena",ruDesc:"Константин Бальмонт · 1903.",enDesc:"Konstantin Balmont · 1903."},
  {section:'poetry',poet:'balmont',id:'balmont-not-a-day',ru:"Нет дня, чтоб я не думал о тебе…",en:"Not a Day Goes by Without Thinking of You",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-i-cannot-understand-hate',ru:"Я не могу понять, как можно ненавидеть…",en:"I Cannot Understand How One Can Hate",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-free-wind',ru:"Я вольный ветер",en:"I Am the Free Wind",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-love-games',ru:"Играющей в игры любовные",en:"To Her Who Plays the Games of Love",ruDesc:"Константин Бальмонт · 1901.",enDesc:"Konstantin Balmont · 1901."},
  {section:'poetry',poet:'balmont',id:'balmont-festival-of-freedom',ru:"Праздник свободы",en:"Festival of Freedom",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-joy-and-love',ru:"Мой друг, есть радость и любовь…",en:"My Friend, There Is Joy and Love",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-return-to-the-sun',ru:"Люди Солнце разлюбили, надо к Солнцу их вернуть…",en:"People Have Stopped Loving the Sun",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-scythians',ru:"Скифы",en:"The Scythians",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-again',ru:"Опять",en:"Again",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'balmont',id:'balmont-believe-me',ru:"Верьте мне, обманутые люди…",en:"Believe Me, You Who Have Been Deceived",ruDesc:"Константин Бальмонт.",enDesc:"Konstantin Balmont."},
  {section:'poetry',poet:'zhukovsky',id:'zhukovsky-familiar-genius',ru:'К мимопролетевшему знакомому гению',en:'To a Familiar Genius Flying By',ruDesc:'Василий Андреевич Жуковский. Стихотворение 1819 года.',enDesc:'Vasily Andreyevich Zhukovsky. A poem from 1819.'},
  {section:'poetry',poet:'zhukovsky',id:'zhukovsky-country-churchyard',ru:'Сельское кладбище',en:'Elegy Written in a Country Churchyard',ruDesc:'Элегия Томаса Грея в вольном переводе Василия Жуковского. 1802 год.',enDesc:'Thomas Gray’s elegy in Vasily Zhukovsky’s 1802 Russian translation.'},
  {section:'philosophy',philosopher:'plato',dialogue:'menexenus',id:'plato-menexenus-analysis',ru:'Менексен — Критический анализ',en:'Menexenus — Critical analysis',ruDesc:'Критический анализ диалога «Менексен».',enDesc:'A critical analysis of Menexenus.'},
  {section:'philosophy',philosopher:'plato',dialogue:'euthydemus',id:'plato-euthydemus-analysis',ru:'Евтидем — Критический анализ',en:'Euthydemus — Critical analysis',ruDesc:'Критический анализ диалога «Евтидем».',enDesc:'A critical analysis of Euthydemus.'},
  {section:'philosophy',philosopher:'plato',dialogue:'ion',id:'plato-ion-analysis',ru:'Ион — Критический анализ',en:'Ion — Critical analysis',ruDesc:'Критический анализ диалога «Ион»: поэтическое вдохновение и знание.',enDesc:'A critical analysis of Ion: poetic inspiration and knowledge.'},
  {section:'philosophy',philosopher:'plato',dialogue:'greater-hippias',id:'plato-greater-hippias-analysis',ru:'Гиппий Больший — Критический анализ',en:'Greater Hippias — Critical analysis',ruDesc:'Критический анализ диалога «Гиппий Больший»: поиск определения прекрасного.',enDesc:'A critical analysis of Greater Hippias: the search for a definition of beauty.'},
  {section:'philosophy',philosopher:'plato',dialogue:'protagoras',id:'plato-protagoras-analysis',ru:'Протагор — Критический анализ',en:'Protagoras — Critical analysis',ruDesc:'Критический анализ диалога «Протагор»: можно ли научить добродетели и как она связана со знанием.',enDesc:'A critical analysis of Protagoras: whether virtue can be taught and how it relates to knowledge.'},
  {section:'philosophy',philosopher:'plato',dialogue:'gorgias',id:'plato-gorgias-analysis',ru:'Горгий — Критический анализ',en:'Gorgias — Critical analysis',ruDesc:'Критический анализ диалога о риторике, справедливости и благой жизни.',enDesc:'A critical analysis of the dialogue on rhetoric, justice, and the good life.'},
  {section:'philosophy',philosopher:'plato',dialogue:'meno',id:'plato-meno-analysis',ru:'Менон — Критический анализ',en:'Meno — Critical analysis',ruDesc:'Критический анализ диалога о добродетели, припоминании и различии между знанием и верным мнением.',enDesc:'A critical analysis of the dialogue on virtue, recollection, and the distinction between knowledge and true opinion.'},
  {section:'philosophy',philosopher:'plato',dialogue:'cratylus',id:'plato-cratylus-analysis',ru:'Кратил — Критический анализ',en:'Cratylus — Critical analysis',ruDesc:'Критический анализ диалога о правильности имён и связи языка с познанием.',enDesc:'A critical analysis of the dialogue on the correctness of names and the relation between language and knowledge.'},
  {section:'philosophy',philosopher:'plato',dialogue:'phaedo',id:'plato-phaedo-analysis',ru:'Федон — Критический анализ',en:'Phaedo — Critical analysis',ruDesc:'Последние часы Сократа и разбор доводов о бессмертии души.',enDesc:'Socrates’ final hours and an analysis of the arguments for the immortality of the soul.'},
  {section:'philosophy',philosopher:'plato',dialogue:'phaedrus',id:'plato-phaedrus-analysis',ru:'Федр — Критический анализ',en:'Phaedrus — Critical analysis',ruDesc:'Три речи о любви, колесница души, риторика и письмо.',enDesc:'Three speeches on love, the chariot of the soul, rhetoric, and writing.'},
  {section:'philosophy',philosopher:'plato',dialogue:'theaetetus',id:'plato-theaetetus-analysis',ru:'Теэтет — Критический анализ',en:'Theaetetus — Critical analysis',ruDesc:'Три определения знания и разбор проблемы ложного мнения.',enDesc:'Three definitions of knowledge and an analysis of the problem of false belief.'},
  {section:'philosophy',philosopher:'plato',dialogue:'lesser-hippias',id:'plato-lesser-hippias-analysis',ru:'Гиппий Меньший — Критический анализ',en:'Lesser Hippias — Critical analysis',ruDesc:'Критический анализ диалога «Гиппий Меньший».',enDesc:'A critical analysis of Lesser Hippias.'},
  {section:'philosophy',philosopher:'plato',dialogue:'laches',id:'plato-laches-analysis',ru:'Лахет — Критический анализ',en:'Laches — Critical analysis',ruDesc:'Критический анализ диалога «Лахет».',enDesc:'A critical analysis of Laches.'},
  {section:'philosophy',philosopher:'plato',dialogue:'lysis',id:'plato-lysis-analysis',ru:'Лисид — Критический анализ',en:'Lysis — Critical analysis',ruDesc:'Критический анализ диалога «Лисид».',enDesc:'A critical analysis of Lysis.'},
  {section:'philosophy',philosopher:'plato',dialogue:'charmides',id:'plato-charmides-analysis',ru:'Хармид — Критический анализ',en:'Charmides — Critical analysis',ruDesc:'Критический анализ диалога «Хармид».',enDesc:'A critical analysis of Charmides.'},
  {section:'philosophy',philosopher:'plato',dialogue:'theages',id:'plato-theages-analysis',ru:'Феаг — Критический анализ',en:'Theages — Critical analysis',ruDesc:'Критический анализ диалога «Феаг».',enDesc:'A critical analysis of Theages.'},
  {section:'philosophy',philosopher:'plato',dialogue:'apology',id:'plato-apology-analysis',ru:'Апология Сократа — Критический анализ',en:'Apology of Socrates — Critical analysis',ruDesc:'Критический анализ «Апологии Сократа» Платона.',enDesc:'A critical analysis of Plato’s Apology of Socrates.'},
  {section:'philosophy',philosopher:'plato',dialogue:'alcibiades-ii',id:'plato-alcibiades-ii-analysis',ru:'Алкивиад II — Критический анализ',en:'Alcibiades II — Critical analysis',ruDesc:'Критический анализ диалога «Алкивиад II».',enDesc:'A critical analysis of Alcibiades II.'},
  {section:'philosophy',philosopher:'plato',dialogue:'republic',book:1,id:'plato-republic-1-analysis',ru:'Государство — Книга I. Критический анализ',en:'Republic — Book I. Critical analysis',ruDesc:'Критический анализ первой книги «Государства» Платона.',enDesc:'A critical analysis of Book I of Plato’s Republic.'},
  {section:'philosophy',philosopher:'plato',dialogue:'republic',book:2,id:'plato-republic-2-analysis',ru:'Государство — Книга II. Критический анализ',en:'Republic — Book II. Critical analysis',ruDesc:'Критический анализ второй книги «Государства» Платона.',enDesc:'A critical analysis of Book II of Plato’s Republic.'},
  {section:'philosophy',philosopher:'plato',dialogue:'republic',book:3,id:'plato-republic-3-analysis',ru:'Государство — Книга III. Критический анализ',en:'Republic — Book III. Critical analysis',ruDesc:'Критический анализ третьей книги «Государства» Платона.',enDesc:'A critical analysis of Book III of Plato’s Republic.'},
  {section:'philosophy',philosopher:'plato',dialogue:'republic',book:4,id:'plato-republic-4-analysis',ru:'Государство — Книга IV. Критический анализ',en:'Republic — Book IV. Critical analysis',ruDesc:'Критический анализ четвёртой книги «Государства» Платона.',enDesc:'A critical analysis of Book IV of Plato’s Republic.'},
  {section:'philosophy',philosopher:'plato',dialogue:'republic',book:5,id:'plato-republic-5-analysis',ru:'Государство — Книга V. Критический анализ',en:'Republic — Book V. Critical analysis',ruDesc:'Критический анализ пятой книги «Государства» Платона.',enDesc:'A critical analysis of Book V of Plato’s Republic.'},
  {section:'philosophy',philosopher:'plato',dialogue:'parmenides',id:'plato-parmenides-analysis',ru:'Парменид — Критический анализ',en:'Parmenides — Critical analysis',ruDesc:'Идеи, единое и многое. Полный анализ диалога с апориями, гипотезами и схемами.',enDesc:'Forms, the one and the many. Complete analysis with aporias, hypotheses, and diagrams.'},
  {section:'philosophy',philosopher:'plato',dialogue:'sophist',id:'plato-sophist-analysis',ru:'Софист — Критический анализ',en:'Sophist — Critical analysis',ruDesc:'Бытие, небытие и речь. Полный анализ диалога с диэрезами, таблицами и схемами.',enDesc:'Being, non-being, and discourse. Complete analysis with divisions, tables, and diagrams.'},
  {section:'philosophy',philosopher:'plato',dialogue:'philebus',id:'plato-philebus-analysis',ru:'Филеб — Критический анализ',en:'Philebus — Critical analysis',ruDesc:'Наслаждение, разум и благо. Аналитическая карта 42 глав с пояснениями и схемами.',enDesc:'Pleasure, reason, and the good. An analytical map of 42 chapters with explanations and diagrams.'},
  {section:'philosophy',philosopher:'plato',dialogue:'crito',id:'plato-crito-analysis',ru:'Критон — Критический анализ',en:'Crito — Critical analysis',ruDesc:'Справедливость, законы и решение Сократа. Полный разбор диалога, греческий лексикон, апории и источники.',enDesc:'Justice, laws, and Socrates’ decision. Complete dialogue analysis, Greek lexicon, aporias, and sources.'},
  {section:'philosophy',philosopher:'plato',dialogue:'euthyphro',id:'plato-euthyphro-analysis',ru:'Евтифрон — Критический анализ',en:'Euthyphro — Critical analysis',ruDesc:'Благочестие, божественное одобрение и основания поступка. Полный разбор диалога, греческий лексикон, апории и источники.',enDesc:'Piety, divine approval, and reasons for action. Complete dialogue analysis, Greek lexicon, aporias, and sources.'},
  {section:'philosophy',collection:'roadmap',id:'platonism-roadmap',ru:'Платонизм и неоплатонизм. Исправленная дорожная карта',en:'Platonism and Neoplatonism. Revised roadmap',ruDesc:'От Платона к Симпликию. Вводный круг, углублённое изучение и исследовательские ответвления.',enDesc:'From Plato to Simplicius. Introductory reading, advanced study, and research routes.'},
  {section:'philosophy',philosopher:'machiavelli',id:'95870a2a-ae02-4622-8287-2e677c46fdad',ru:'Никколо Макиавелли. Государь. Полный конспект',en:'Niccolò Machiavelli. The Prince. Complete notes',ruDesc:'Полный конспект трактата «Государь» Никколо Макиавелли.',enDesc:'Complete notes on Niccolò Machiavelli’s treatise The Prince.'},
  {section:'philosophy',philosopher:'machiavelli',id:'machiavelli-discourses',ru:'Никколо Макиавелли. Рассуждения о первой декаде Тита Ливия. Полный конспект',en:'Niccolò Machiavelli. Discourses on Livy. Complete notes',ruDesc:'Конспект книг I–III: республика, свобода, римская история и политическая доблесть.',enDesc:'Notes on Books I–III: republics, liberty, Roman history, and political virtue.'},
  {section:'history',id:'bronze-age-reference',ru:'Бронзовый век — академический справочник',en:'The Bronze Age — An Academic Reference',ruDesc:'Цивилизации, государства и системы обмена. 27 документов и 19 карт.',enDesc:'Civilizations, states, and exchange networks. 27 documents and 19 maps.',image:'notes/bronze-art-nearEast.png'},
  {section:'history',collection:'ancient-greece',id:'e7839d1e-9989-4fd2-b7c0-9ad1b2e1b215',ru:'Выдающиеся личности античной Греции. Академический справочник',en:'Notable figures of ancient Greece. An academic reference',ruDesc:'Академический справочник о выдающихся деятелях Древней Греции.',enDesc:'An academic reference on notable figures of ancient Greece.'},
  {section:'history',collection:'rome',historian:'livy',id:'64cf4f3d-13e9-47a3-9911-9f92e5b2a57e',ru:'Тит Ливий. Полное собрание. Декады I–VI, Книги I–LX',en:'Livy. Collected works. Decades I–VI, Books I–LX',ruDesc:'Полное собрание конспектов по шести декадам труда Тита Ливия. Утраченные части реконструированы и отмечены.',enDesc:'Complete notes on Livy’s six decades. The lost sections have been reconstructed and marked.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-razuverenie',ru:"Разуверение",en:"Разуверение",ruDesc:'Евгений Абрамович Боратынский · 1821.',enDesc:'Yevgeny Abramovich Boratynsky · 1821.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-ona',ru:"Она",en:"Она",ruDesc:'Евгений Абрамович Боратынский · 1826.',enDesc:'Yevgeny Abramovich Boratynsky · 1826.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-priznanie',ru:"Признание",en:"Признание",ruDesc:'Евгений Абрамович Боратынский · 1823.',enDesc:'Yevgeny Abramovich Boratynsky · 1823.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-moi-dar-ubog',ru:"Мой дар убог",en:"Мой дар убог",ruDesc:'Евгений Абрамович Боратынский · 1828.',enDesc:'Yevgeny Abramovich Boratynsky · 1828.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-muza',ru:"Муза",en:"Муза",ruDesc:'Евгений Абрамович Боратынский · 1829.',enDesc:'Yevgeny Abramovich Boratynsky · 1829.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-lyubov-i-druzhba',ru:"Любовь и дружба",en:"Любовь и дружба",ruDesc:'Евгений Абрамович Боратынский · 1819.',enDesc:'Yevgeny Abramovich Boratynsky · 1819.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-smert',ru:"Смерть",en:"Смерть",ruDesc:'Евгений Абрамович Боратынский · 1828.',enDesc:'Yevgeny Abramovich Boratynsky · 1828.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-potselui',ru:"Поцелуй",en:"Поцелуй",ruDesc:'Евгений Абрамович Боратынский · 1822.',enDesc:'Yevgeny Abramovich Boratynsky · 1822.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-uverenie',ru:"Уверение",en:"Уверение",ruDesc:'Евгений Абрамович Боратынский · 1824.',enDesc:'Yevgeny Abramovich Boratynsky · 1824.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-vse-mysl-da-mysl',ru:"Всё мысль да мысль!..",en:"Всё мысль да мысль!..",ruDesc:'Евгений Абрамович Боратынский · 1840.',enDesc:'Yevgeny Abramovich Boratynsky · 1840.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-ty-byl-li-gordyi-rim',ru:"Ты был ли, гордый Рим…",en:"Ты был ли, гордый Рим…",ruDesc:'Евгений Абрамович Боратынский · 1821.',enDesc:'Yevgeny Abramovich Boratynsky · 1821.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-doroga-zhizni',ru:"Дорога жизни",en:"Дорога жизни",ruDesc:'Евгений Абрамович Боратынский · 1825.',enDesc:'Yevgeny Abramovich Boratynsky · 1825.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-v-glushi-lesov-schastliv-odin',ru:"В глуши лесов счастлив один…",en:"В глуши лесов счастлив один…",ruDesc:'Евгений Абрамович Боратынский · 1824.',enDesc:'Yevgeny Abramovich Boratynsky · 1824.'},
  {section:'poetry',poet:'boratynsky',id:'boratynsky-kogda-ditya-i-strasti-i-somnenya',ru:"Когда, дитя и страсти и сомненья…",en:"Когда, дитя и страсти и сомненья…",ruDesc:'Евгений Абрамович Боратынский · 1844.',enDesc:'Yevgeny Abramovich Boratynsky · 1844.'},
  {section:'painting',id:'painting-favourites',ru:'Избранное',en:'Favourites',ruDesc:'Личная коллекция живописи. Художники, картины и размышления об искусстве.',enDesc:'A personal collection of paintings, artists, and reflections on art.'},
  {section:'poetry',poet:'batyushkov',id:'batyushkov-lais',ru:'В Лаисе',en:'To Lais',ruDesc:'Константин Николаевич Батюшков.',enDesc:'Konstantin Nikolayevich Batyushkov.'},
  {section:'poetry',poet:'batyushkov',id:'batyushkov-friendship',ru:'Дружество',en:'Friendship',ruDesc:'Константин Николаевич Батюшков · 1811 или начало 1812 года.',enDesc:'Konstantin Nikolayevich Batyushkov · 1811 or early 1812.'},
  {section:'poetry',poet:'batyushkov',id:'batyushkov-greek-anthology',ru:'Из греческой антологии',en:'From the Greek Anthology',ruDesc:'Константин Николаевич Батюшков.',enDesc:'Konstantin Nikolayevich Batyushkov.'},
  {section:'poetry',poet:'batyushkov',id:'batyushkov-malvina',ru:'К Мальвине',en:'To Malvina',ruDesc:'Константин Николаевич Батюшков · <1805>.',enDesc:'Konstantin Nikolayevich Batyushkov · before 1805.'},
  {section:'poetry',poet:'batyushkov',id:'batyushkov-vyazemsky',ru:'К Вяземскому',en:'To Vyazemsky',ruDesc:'Константин Николаевич Батюшков · 9 марта 1817 года.',enDesc:'Konstantin Nikolayevich Batyushkov · 9 March 1817.'},
  {section:'poetry',poet:'batyushkov',id:'batyushkov-my-genius',ru:'Мой гений',en:'My Genius',ruDesc:'Константин Николаевич Батюшков · 1815.',enDesc:'Konstantin Nikolayevich Batyushkov · 1815.'},
  {section:'poetry',poet:'batyushkov',id:'batyushkov-to-turgenev',ru:'Тургеневу',en:'To Turgenev',ruDesc:'Константин Николаевич Батюшков · первая половина 1812 года (?)',enDesc:'Konstantin Nikolayevich Batyushkov · first half of 1812 (?)'},
  {section:'poetry',poet:'batyushkov',id:'batyushkov-french-women',ru:'О французских женщинах',en:'On French Women',ruDesc:'Константин Николаевич Батюшков · 25 апреля 1814 года.',enDesc:'Konstantin Nikolayevich Batyushkov · 25 April 1814.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-first-snow',ru:'Первый снег',en:'The First Snow',ruDesc:'Валерий Яковлевич Брюсов · 1895.',enDesc:'Valery Yakovlevich Bryusov · 1895.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-vsem',ru:'Всем',en:'To Everyone',ruDesc:'Валерий Яковлевич Брюсов · 1915.',enDesc:'Valery Yakovlevich Bryusov · 1915.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-u-sebya',ru:'У себя',en:'At Home',ruDesc:'Валерий Яковлевич Брюсов · 1901.',enDesc:'Valery Yakovlevich Bryusov · 1901.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-moy-dukh-ne-iznemog',ru:'Мой дух не изнемог',en:'My Spirit Did Not Weaken',ruDesc:'Валерий Яковлевич Брюсов · 1899.',enDesc:'Valery Yakovlevich Bryusov · 1899.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-my',ru:'Мы',en:'We',ruDesc:'Валерий Яковлевич Брюсов · 1899.',enDesc:'Valery Yakovlevich Bryusov · 1899.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-vo-mne',ru:'Во мне',en:'Within Me',ruDesc:'Валерий Яковлевич Брюсов · 1920.',enDesc:'Valery Yakovlevich Bryusov · 1920.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-sonet-k-forme',ru:'Сонет к форме',en:'Sonnet to Form',ruDesc:'Валерий Яковлевич Брюсов · 1895.',enDesc:'Valery Yakovlevich Bryusov · 1895.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-ya-lyublyu-tebya-i-nebo',ru:'Я люблю тебя и небо',en:'I Love You and the Sky',ruDesc:'Валерий Яковлевич Брюсов.',enDesc:'Valery Yakovlevich Bryusov.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-demon-samoubiystva',ru:'Демон самоубийства',en:'The Demon of Suicide',ruDesc:'Валерий Яковлевич Брюсов · 1910.',enDesc:'Valery Yakovlevich Bryusov · 1910.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-poetu',ru:'Поэту',en:'To the Poet',ruDesc:'Валерий Яковлевич Брюсов · 1907.',enDesc:'Valery Yakovlevich Bryusov · 1907.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-mir-elektrona',ru:'Мир электрона',en:'The World of the Electron',ruDesc:'Валерий Яковлевич Брюсов · 1922.',enDesc:'Valery Yakovlevich Bryusov · 1922.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-starodavnyaya-moskva',ru:'Стародавняя Москва',en:'Old Moscow',ruDesc:'Валерий Яковлевич Брюсов.',enDesc:'Valery Yakovlevich Bryusov.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-ya-znal-tebya-moskva',ru:'Я знал тебя, Москва, еще невзрачно-скромной…',en:'I Knew You, Moscow, When You Were Modest',ruDesc:'Валерий Яковлевич Брюсов · 1909.',enDesc:'Valery Yakovlevich Bryusov · 1909.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-poeziya',ru:'Поэзия',en:'Poetry',ruDesc:'Валерий Яковлевич Брюсов · 1891.',enDesc:'Valery Yakovlevich Bryusov · 1891.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-ee-koleni',ru:'Ее колени…',en:'Her Knees',ruDesc:'Валерий Яковлевич Брюсов · 1908.',enDesc:'Valery Yakovlevich Bryusov · 1908.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-yunomu-poetu',ru:'Юному поэту',en:'To a Young Poet',ruDesc:'Валерий Яковлевич Брюсов · 15 июля 1896.',enDesc:'Valery Yakovlevich Bryusov · 15 July 1896.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-ya-vyrastal-v-glukhoe-vremya',ru:'Я вырастал в глухое время…',en:'I Grew Up in a Deaf Time',ruDesc:'Валерий Яковлевич Брюсов · Март 1920.',enDesc:'Valery Yakovlevich Bryusov · March 1920.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-ya-lyublyu-drugogo',ru:'Я люблю другого',en:'I Love Another',ruDesc:'Валерий Яковлевич Брюсов.',enDesc:'Valery Yakovlevich Bryusov.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-ya-mnogo-lgal',ru:'Я много лгал и лицемерил…',en:'I Lied and Was Hypocritical',ruDesc:'Валерий Яковлевич Брюсов · 16 апреля 1902.',enDesc:'Valery Yakovlevich Bryusov · 16 April 1902.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-eto-bylo-neuzheli',ru:'Это было? Неужели?',en:'Was It So? Can It Be?',ruDesc:'Валерий Яковлевич Брюсов · 1893.',enDesc:'Valery Yakovlevich Bryusov · 1893.'},
  {section:'poetry',poet:'bryusov',id:'bryusov-zhenshchine',ru:'Женщине',en:'To Woman',ruDesc:'Валерий Яковлевич Брюсов · 11 августа 1899.',enDesc:'Valery Yakovlevich Bryusov · 11 August 1899.'},
  {section:'poetry',poet:'bunin',id:'bunin-beznadezhnost',ru:'Безнадежность',en:'Hopelessness',ruDesc:'Иван Алексеевич Бунин.',enDesc:'Ivan Alekseyevich Bunin.'},
  {section:'poetry',poet:'bunin',id:'bunin-beru-tvoyu-ruku',ru:'Беру твою руку и долго смотрю на неё...',en:'I Take Your Hand and Gaze at It for a Long Time…',ruDesc:'Иван Алексеевич Бунин.',enDesc:'Ivan Alekseyevich Bunin.'},
  {section:'poetry',poet:'bunin',id:'bunin-bledeet-noch',ru:'Бледнеет ночь... Туманов пелена...',en:'The Night Grows Pale…',ruDesc:'Иван Алексеевич Бунин · 1888.',enDesc:'Ivan Alekseyevich Bunin · 1888.'},
  {section:'poetry',poet:'bunin',id:'bunin-boginya',ru:'Богиня',en:'The Goddess',ruDesc:'Иван Алексеевич Бунин.',enDesc:'Ivan Alekseyevich Bunin.'},
  {section:'poetry',poet:'bunin',id:'bunin-v-gorakh',ru:'В горах',en:'In the Mountains',ruDesc:'Иван Алексеевич Бунин.',enDesc:'Ivan Alekseyevich Bunin.'},
  {section:'poetry',poet:'bunin',id:'bunin-v-dachnom-kresle',ru:'В дачном кресле, ночью, на балконе...',en:'In the Summer-Cottage Chair, at Night, on the Balcony…',ruDesc:'Иван Алексеевич Бунин · 9.VII.18.',enDesc:'Ivan Alekseyevich Bunin · 9.VII.18.'},
  {section:'poetry',poet:'bunin',id:'bunin-ne-pugay-menya-grozoj',ru:'Не пугай меня грозою...',en:'Do Not Frighten Me with the Storm…',ruDesc:'Иван Алексеевич Бунин.',enDesc:'Ivan Alekseyevich Bunin.'},
  {section:'poetry',poet:'bunin',id:'bunin-my-ryadom-shli',ru:'Мы рядом шли...',en:'We Walked Side by Side…',ruDesc:'Иван Алексеевич Бунин · 1917.',enDesc:'Ivan Alekseyevich Bunin · 1917.'},
  {section:'poetry',poet:'bunin',id:'bunin-nastanet-den',ru:'Настанет день — исчезну я...',en:'The Day Will Come — I Shall Disappear…',ruDesc:'Иван Алексеевич Бунин · 1916.',enDesc:'Ivan Alekseyevich Bunin · 1916.'},
  {section:'poetry',poet:'bunin',id:'bunin-prizraki',ru:'Призраки',en:'Phantoms',ruDesc:'Иван Алексеевич Бунин.',enDesc:'Ivan Alekseyevich Bunin.'},
  {section:'poetry',poet:'bunin',id:'bunin-rodine',ru:'Родине',en:'To the Motherland',ruDesc:'Иван Алексеевич Бунин · 1891.',enDesc:'Ivan Alekseyevich Bunin · 1891.'},
  {section:'poetry',poet:'bunin',id:'bunin-magomet-v-izgnanii',ru:'Магомет в изгнании',en:'Muhammad in Exile',ruDesc:'Иван Алексеевич Бунин · 1906.',enDesc:'Ivan Alekseyevich Bunin · 1906.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-cranes',ru:'Журавли',en:'Cranes',ruDesc:'Расул Гамзатов · 1965. Перевод Наума Гребнева.',enDesc:'Rasul Gamzatov · 1965. Translated by Naum Grebnev.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-ballad-of-woman',ru:'Баллада о женщине, спасшей поэта',en:'Ballad of the Woman Who Saved the Poet',ruDesc:'Расул Гамзатов. Перевод Якова Козловского.',enDesc:'Rasul Gamzatov. Translated by Yakov Kozlovsky.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-cherish-friends',ru:'Берегите друзей',en:'Cherish Your Friends',ruDesc:'Расул Гамзатов · 1977. Перевод Наума Гребнева.',enDesc:'Rasul Gamzatov · 1977. Translated by Naum Grebnev.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-eternal-youth',ru:'Вечная молодость',en:'Eternal Youth',ruDesc:'Расул Гамзатов · 1979. Эпиграф — А. С. Пушкин.',enDesc:'Rasul Gamzatov · 1979. Epigraph by A. S. Pushkin.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-thousand-men',ru:'Если в мире тысяча мужчин...',en:'If There Are a Thousand Men in the World…',ruDesc:'Расул Гамзатов · 1977. Перевод Якова Козловского.',enDesc:'Rasul Gamzatov · 1977. Translated by Yakov Kozlovsky.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-three-songs',ru:'Есть три заветных песни у людей...',en:'People Have Three Cherished Songs…',ruDesc:'Расул Гамзатов. Перевод Наума Гребнева.',enDesc:'Rasul Gamzatov. Translated by Naum Grebnev.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-no-mother-except-mother',ru:'Изрек пророк',en:'The Prophet Spoke',ruDesc:'Расул Гамзатов · 1977. Перевод Якова Козловского.',enDesc:'Rasul Gamzatov · 1977. Translated by Yakov Kozlovsky.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-my-poems',ru:'Мои стихи не я вынашивал...',en:'I Did Not Bear My Poems…',ruDesc:'Расул Гамзатов · 1977. Перевод Наума Гребнева.',enDesc:'Rasul Gamzatov · 1977. Translated by Naum Grebnev.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-love-of-woman',ru:'Скажи, каким огнем был рад...',en:'Tell Me, What Fire Did You Love…',ruDesc:'Расул Гамзатов · 1977. Перевод Якова Козловского.',enDesc:'Rasul Gamzatov · 1977. Translated by Yakov Kozlovsky.'},
  {section:'poetry',poet:'gamzatov',id:'gamzatov-three-sonnets',ru:'Три сонета',en:'Three Sonnets',ruDesc:'Расул Гамзатов · 1979.',enDesc:'Rasul Gamzatov · 1979.'},
  {section:'poetry',poet:'gaft',id:'gaft-hooligans',ru:'Хулиганы',en:'Hooligans',ruDesc:'Валентин Гафт · Посвящение Владимиру Высоцкому.',enDesc:'Valentin Gaft · Dedicated to Vladimir Vysotsky.'},
  {section:'poetry',poet:'gaft',id:'gaft-bridges',ru:'Мосты',en:'Bridges',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-dog',ru:'Пёс',en:'The Dog',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-butterfly',ru:'Бабочка',en:'The Butterfly',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-water',ru:'Вода',en:'Water',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-giraffe',ru:'Жираф',en:'The Giraffe',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-mole',ru:'Крот',en:'The Mole',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-music',ru:'Музыка',en:'Music',ruDesc:'Валентин Гафт · Посвящение Евгению Светланову.',enDesc:'Valentin Gaft · Dedicated to Yevgeny Svetlanov.'},
  {section:'poetry',poet:'gaft',id:'gaft-gabrilovich',ru:'На смерть Алексея Габриловича',en:'On the Death of Alexei Gabrilovich',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-knife',ru:'Нож',en:'The Knife',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-to-pasternak',ru:'Пастернаку',en:'To Pasternak',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-lying-secret',ru:'У лживой тайны нет секрета',en:'A Lying Secret Has No Mystery',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-faina-ranevskaya',ru:'Фаина Раневская',en:'Faina Ranevskaya',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-lantern',ru:'Фонарь',en:'The Lantern',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-chains',ru:'Цепи',en:'Chains',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-you-and-i',ru:'Я и ты...',en:'You and I…',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-epigram-boyarsky',ru:'Эпиграмма М. Боярскому',en:'Epigram to M. Boyarsky',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-epigram-gundareva',ru:'Эпиграмма Гундаревой',en:'Epigram to Gundareva',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-epigram-mikhalkovs',ru:'Эпиграмма Михалковым',en:'Epigram to the Mikhalkovs',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
  {section:'poetry',poet:'gaft',id:'gaft-to-vizbor',ru:'Юрию Визбору',en:'To Yuri Vizbor',ruDesc:'Валентин Гафт.',enDesc:'Valentin Gaft.'},
];
const copy = {
ru:{search:'Поиск',login:'Вход',footer:'Личный архив знаний',eyebrow:'Личный архив знаний — MMXXVI',intro:'Собрание конспектов и академических справочников по направлениям развития',sections:'Разделы',materialShort:'МАТ.',home:'Главная',countLabel:'материалов',emptyTitle:'Этот раздел ещё впереди',emptyText:'Здесь появятся новые материалы и заметки.',allSections:'Все разделы',previous:'Предыдущий раздел',next:'Следующий раздел',source:'Читать в исходном архиве ↗',searchArchive:'Поиск по архиву',searchPlaceholder:'Раздел, автор или название…',searchHint:'Поиск по разделам, авторам и материалам',materials:'Материалы',noResults:'Ничего не найдено. Попробуйте другой запрос.',loginAction:'Перейти к входу',close:'Закрыть',back:'На главную',notFound:'Раздел не найден'},
en:{search:'Search',login:'Sign in',footer:'A personal archive of knowledge',eyebrow:'A personal archive of knowledge — MMXXVI',intro:'A collection of notes and academic references across fields of knowledge',sections:'Sections',materialShort:'ITEMS',home:'Home',countLabel:'materials',emptyTitle:'A chapter yet to be written',emptyText:'New materials and notes will appear here.',allSections:'All sections',previous:'Previous section',next:'Next section',source:'Read in the original archive ↗',searchArchive:'Search the archive',searchPlaceholder:'Section, author, or title…',searchHint:'Search sections, authors, and materials',materials:'Materials',noResults:'No results. Try another search.',loginAction:'Continue to sign in',close:'Close',back:'Back home',notFound:'Section not found'}
};
function readLanguage(){try{return localStorage.getItem('archivum-language')==='en'?'en':'ru'}catch{return 'ru'}}
let language=readLanguage();
const text=(key)=>copy[language][key];
const label=(item)=>item[language];
const desc=(item)=>item[language+'Desc'];
const count=(id)=>notes.filter(note=>note.section===id).length;
const escapeHTML=(value)=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const main=document.getElementById('main-content');
const searchDialog=document.getElementById('search-dialog');
const searchInput=document.getElementById('search-input');

function homePrologue(){
  const ru=language==='ru';
  const opening=ru?'Проект являет собою последовательную и структурированную карту для человека, осмелившегося пойти самой тернистой и непредсказуемой, но оттого и прекрасной дорогой, перманентным состоянием которой служит':'The project offers a coherent, structured map for a person who has dared to take the most thorny and unpredictable, yet all the more beautiful road, whose abiding state is';
  const wonder=ru?'Изумление':'Wonder';
  const closing=ru?'Именно оно есть начало философии, начало формирования индивидуальной вселенной в глубинах души путника.':'It is the beginning of philosophy, the beginning of an individual universe taking shape in the depths of the traveller’s soul.';
  return `<section class="home-prologue" id="project-prologue" aria-label="${ru?'О проекте':'About the project'}" lang="${language}"><div class="prologue-ornament" aria-hidden="true"><span>◆</span></div><div class="prologue-copy"><p>${opening} <em>${wonder}</em>.</p><p class="prologue-closing">${closing}</p></div></section>`;
}
function home(){
  main.innerHTML=`${archiveIntro.html()}${homePrologue()}<section class="home-library" aria-labelledby="sections-heading"><h2 id="sections-heading" class="section-rule">${text('sections')}</h2><div class="archive-grid mosaic-grid">${sections.map((section,index)=>`<a class="section-card card-${section.id}${section.image?' has-image':''}" href="#/section/${section.id}" style="${archiveBlockLayout(index)}" aria-label="${escapeHTML(label(section))}">${section.image?`<img src="assets/${typeof section.image==='string'?section.image:section.id+'.jpg'}" alt="" ${index>3?'loading="lazy"':'fetchpriority="high"'} width="900" height="600">`:''}<div class="card-meta"><span>${String(index+1).padStart(2,'0')}</span><span>${count(section.id)} ${text('materialShort')}</span></div><h2>${label(section)}</h2></a>`).join('')}</div></section>`;
  archiveIntro.mount();
  archivePrologue.mount();
  document.title=language==='ru'?'ARCHIVUM — личный архив знаний':'ARCHIVUM — a personal archive of knowledge';
}
function sectionPage(id){
  const section=sections.find(item=>item.id===id);
  if(!section){main.innerHTML=`<section class="subpage"><h1>${text('notFound')}</h1><a class="underlined-link" href="#/">${text('back')}</a></section>`;return}
  if(id==='philosophy'){philosophyPage(section);return}
  if(id==='history'){historyPage(section);return}
  if(id==='poetry'){poetryPage(section);return}
  if(id==='religion'){collectionSectionPage(section,religionCollections);return}
  if(id==='literature'){collectionSectionPage(section,literatureCollections);return}
  const index=sections.indexOf(section),items=notes.filter(note=>note.section===id);
  const science=id==='science';
  const previous=sections[(index+sections.length-1)%sections.length],next=sections[(index+1)%sections.length];
  main.innerHTML=`${science?archiveScience.html():''}<section class="subpage${science?' science-page':''}"><a class="back-link" href="#/"><span aria-hidden="true">←</span>${text('home')}</a><div class="eyebrow">${text('sections')} — ${String(index+1).padStart(2,'0')} / ${String(sections.length)} · ${items.length} ${text('materialShort')}</div><h1>${label(section)}</h1><p class="section-description">${desc(section)}</p>${items.length?materialList(items):`<div class="empty-section"><span class="diamond" aria-hidden="true">◆</span><h2>${text('emptyTitle')}</h2><p>${text('emptyText')}</p><a class="underlined-link" href="#/">${text('allSections')}</a></div>`}<nav class="section-navigation" aria-label="${text('sections')}"><a href="#/section/${previous.id}"><span class="nav-caption">${text('previous')}</span>← ${label(previous)}</a><a href="#/section/${next.id}"><span class="nav-caption">${text('next')}</span>${label(next)} →</a></nav></section>`;
  document.title=`${label(section)} — ARCHIVUM`;
  if(science)archiveScience.mount();
}
function render(){
  archiveIntro.stop();
  archivePrologue.stop();
  archiveScience.stop();
  closeReaderOverlays();
  document.documentElement.lang=language;
  document.querySelectorAll('[data-i18n]').forEach(element=>element.textContent=text(element.dataset.i18n));
  document.querySelectorAll('[data-close]').forEach(button=>button.setAttribute('aria-label',text('close')));
  document.querySelector('.brand').setAttribute('aria-label',`ARCHIVUM — ${text('home')}`);
  document.querySelector('.header-inner').setAttribute('aria-label',language==='ru'?'Основная навигация':'Main navigation');
  document.getElementById('open-search').setAttribute('aria-label',text('search'));
  const toggle=document.getElementById('language-toggle');toggle.textContent=language==='ru'?'EN':'RU';toggle.setAttribute('aria-label',language==='ru'?'Switch to English':'Переключить на русский');
  searchInput.placeholder=text('searchPlaceholder');searchInput.setAttribute('aria-label',text('search'));
  const route=location.hash.replace(/^#\/?/,'').split('/');
  document.body.classList.toggle('is-reading',route[0]==='note');
  document.body.classList.toggle('is-science',route[0]==='section'&&route[1]==='science');
  document.body.classList.toggle('is-home',!['note','section','philosopher','collection','dialogue','historian','poet','poem'].includes(route[0]));
  if(route[0]==='note')notePage(route[1]);else {delete main.dataset.noteId;if(route[0]==='section')sectionPage(route[1]);else if(route[0]==='philosopher')philosopherPage(route[1]);else if(route[0]==='collection')collectionPage(route[1]);else if(route[0]==='dialogue')dialoguePage(route[1],route[2]);else if(route[0]==='historian')historianPage(route[1]);else if(route[0]==='poet')poetPage(route[1]);else if(route[0]==='poem'&&route[1]==='derzhavin')derzhavinWorkPage(route[2]);else home();}
  if(searchDialog.open)renderSearch();
}
function normalize(value){return value.toLocaleLowerCase().replace(/ё/g,'е').normalize('NFKC').trim()}
function matches(item,query){return normalize([item.ru,item.en,item.ruDesc||'',item.enDesc||''].join(' ')).includes(query)}
function renderSearch(){
  const query=normalize(searchInput.value);
  const foundSections=sections.filter(item=>!query||matches(item,query));
  const foundCollections=query?archiveCollections().filter(item=>matches(item,query)):[];
  const foundPhilosophers=query?philosophers.filter(item=>matches(item,query)):[];
  const foundDialogues=query?platoDialogues.filter(item=>matches(item,query)):[];
  const foundNotes=query?notes.filter(item=>matches(item,query)):[];
  const foundHistorians=query?historians.filter(item=>matches(item,query)):[];
  const foundPoets=query?poets.filter(item=>matches(item,query)):[];
  const group=(title,items,renderItem)=>items.length?`<div class="result-group-title">${title} · ${items.length}</div>${items.map(renderItem).join('')}`:'';
  const results=[
    group(text('sections'),foundSections,item=>`<a class="search-result" href="#/section/${item.id}"><span>${label(item)}</span><small>${count(item.id)} ${text('materialShort')} →</small></a>`),
    group(libraryText('collections'),foundCollections,item=>`<a class="search-result" href="${collectionHref(item)}"><span>${label(item)}</span><small>→</small></a>`),
    group(philosophyText('philosophers'),foundPhilosophers,item=>`<a class="search-result" href="#/philosopher/${item.id}"><span>${label(item)}</span><small>${item.id==='plato'?`${platoDialogues.length} ${libraryText('dialogueShort')}`:`${philosopherNotes(item.id).length} ${text('materialShort')}`} →</small></a>`),
    group(historyText('authors'),foundHistorians,item=>`<a class="search-result" href="#/historian/${item.id}"><span>${label(item)}</span><small>${historianNotes(item.id).length} ${text('materialShort')} →</small></a>`),
    group(poetryText('poets'),foundPoets,item=>`<a class="search-result" href="#/poet/${item.id}"><span>${label(item)}</span><small>${poetNotes(item.id).length} ${text('materialShort')} →</small></a>`),
    group(libraryText('dialogues'),foundDialogues,item=>`<a class="search-result" href="#/dialogue/${item.id}"><span>${label(item)}</span><small>→</small></a>`),
    group(text('materials'),foundNotes,item=>`<a class="search-result" ${noteLinkAttributes(item)}><span>${label(item)}</span><small>${noteArrow(item)}</small></a>`)
  ].join('');
  document.getElementById('search-results').innerHTML=results||`<p class="no-results">${text('noResults')}</p>`;
}

document.getElementById('open-search').addEventListener('click',()=>{searchInput.value='';renderSearch();searchDialog.showModal();searchInput.focus()});
searchInput.addEventListener('input',renderSearch);
document.getElementById('search-results').addEventListener('click',event=>{if(event.target.closest('a'))searchDialog.close()});
document.getElementById('language-toggle').addEventListener('click',()=>{language=language==='ru'?'en':'ru';try{localStorage.setItem('archivum-language',language)}catch{}render()});
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close()})});
window.addEventListener('hashchange',()=>{closeReaderOverlays();if(scrollReaderAnchor())return;render();window.scrollTo({top:0,behavior:'instant'});main.focus({preventScroll:true})});
document.addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(!searchDialog.open){searchInput.value='';renderSearch();searchDialog.showModal();searchInput.focus()}}});
render();

