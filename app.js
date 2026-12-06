const poster = path => `https://image.tmdb.org/t/p/w500/${path}`;
const FEATURED_MOVIE_ID = -1;

const initialMovies = [
  {id:1,title:'Дюна: Часть вторая',year:2024,type:'Фильм',genre:'Фантастика',genres:['Фантастика','Приключения','Драма'],score:8.8,poster:poster('1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg'),backdrop:'https://image.tmdb.org/t/p/w780/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',duration:'2 ч 46 мин',description:'Пол Атрейдес объединяется с фременами и продолжает путь к исполнению своего предназначения. Масштабная история о власти, выборе и цене пророчества.'},
  {id:2,title:'Интерстеллар',year:2014,type:'Фильм',genre:'Фантастика',genres:['Фантастика','Драма','Приключения'],score:8.7,poster:poster('gEU2QniE6E77NI6lCU6MxlNBvIx.jpg'),backdrop:'https://image.tmdb.org/t/p/w780/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',duration:'2 ч 49 мин',description:'Группа исследователей отправляется за пределы привычной галактики, чтобы найти человечеству новый дом. История о времени, семье и надежде.'},
  {id:3,title:'Оппенгеймер',year:2023,type:'Фильм',genre:'Драма',genres:['Драма','История','Триллер'],score:8.3,poster:poster('ptpr0kGAckfQkJeJIt8st5dglvd.jpg'),backdrop:'https://image.tmdb.org/t/p/w780/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',duration:'3 ч',description:'История учёного, чьи открытия изменили ход истории, и моральной ответственности за последствия научного прогресса.'},
  {id:4,title:'Безумный Макс: Дорога ярости',year:2015,type:'Фильм',genre:'Приключения',genres:['Приключения','Боевик','Фантастика'],score:8.1,poster:poster('8tZYtuWezp8JbcsvHYO0O46tFbo.jpg'),backdrop:'https://image.tmdb.org/t/p/w780/tbhdm8UJAb4ViCTsulYFL3lxMCd.jpg',duration:'2 ч',description:'Погоня через бескрайнюю пустыню превращается в борьбу за свободу. Динамичное приключение в мире после катастрофы.'},
  {id:5,title:'Очень странные дела',year:2016,type:'Сериал',genre:'Фантастика',genres:['Фантастика','Драма','Триллер'],score:8.7,poster:poster('49WJfeN0moxb9IPfGn8AIqMGskD.jpg'),duration:'4 сезона',description:'В небольшом городе происходят необъяснимые события, а компания друзей сталкивается с тайнами другого измерения.'},
  {id:6,title:'Джокер',year:2019,type:'Фильм',genre:'Драма',genres:['Драма','Триллер','Криминал'],score:8.0,poster:poster('udDclJoHjfjb8Ekgsd4FDteOkCU.jpg'),backdrop:'https://image.tmdb.org/t/p/w780/hO7KbdvGOtDdeg0W4Y5nKEHeDDh.jpg',duration:'2 ч 2 мин',description:'Психологическая драма о человеке, который пытается найти своё место в равнодушном и жестоком городе.'},
  {id:7,title:'Одни из нас',year:2023,type:'Сериал',genre:'Драма',genres:['Драма','Приключения','Триллер'],score:8.6,poster:poster('uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg'),duration:'2 сезона',description:'Двое незнакомцев отправляются в опасное путешествие по миру, пережившему глобальную катастрофу.'},
  {id:8,title:'Ведьмак',year:2019,type:'Сериал',genre:'Фэнтези',genres:['Фэнтези','Приключения','Драма'],score:7.4,poster:poster('7vjaCdMw15FEbXyLQTVa04URsPm.jpg'),duration:'3 сезона',description:'Мрачное фэнтези о ведьмаке Геральте, который странствует по миру, где монстры не всегда опаснее людей.'},
  {id:9,title:'Начало',year:2010,type:'Фильм',genre:'Фантастика',genres:['Фантастика','Триллер','Приключения'],score:8.6,poster:poster('oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg'),backdrop:'https://image.tmdb.org/t/p/w780/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',duration:'2 ч 28 мин',description:'Команда специалистов проникает в сны людей, чтобы выполнить почти невозможное задание.'},
  {id:10,title:'Острые козырьки',year:2013,type:'Сериал',genre:'Криминал',genres:['Криминал','Драма'],score:8.6,poster:poster('vUUqzWa2LnHIVqkaKVlVGkVcZIW.jpg'),duration:'6 сезонов',description:'В послевоенном Бирмингеме семья Шелби строит криминальную империю и пытается удержать власть.'},
  {id:11,title:'Властелин колец: Братство кольца',year:2001,type:'Фильм',genre:'Фэнтези',genres:['Фэнтези','Приключения','Драма'],score:8.9,poster:poster('6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg'),duration:'2 ч 58 мин',description:'Хоббит отправляется в опасное путешествие, чтобы уничтожить могущественное кольцо и остановить надвигающуюся тьму.'},
  {id:12,title:'Аркейн',year:2021,type:'Сериал',genre:'Фэнтези',genres:['Фэнтези','Драма','Фантастика','Анимация'],score:9.0,poster:poster('fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg'),duration:'2 сезона',description:'Две сестры оказываются по разные стороны конфликта между процветающим городом и его подземными кварталами.'},
  {id:13,title:'Тёмный рыцарь',year:2008,type:'Фильм',genre:'Боевик',genres:['Боевик','Драма','Криминал','Триллер'],score:9.0,poster:poster('qJ2tW6WMUDux911r6m7haRef0WH.jpg'),backdrop:'https://image.tmdb.org/t/p/w780/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg',duration:'2 ч 32 мин',description:'Бэтмен сталкивается с противником, который проверяет на прочность правила и моральные принципы Готэма.'},
  {id:14,title:'Матрица',year:1999,type:'Фильм',genre:'Фантастика',genres:['Фантастика','Боевик'],score:8.7,poster:poster('f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg'),backdrop:'https://image.tmdb.org/t/p/w780/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg',duration:'2 ч 16 мин',description:'Программист узнаёт, что привычная реальность устроена совсем не так, как кажется, и ищет ответы вместе с группой повстанцев.'},
  {id:15,title:'Бегущий по лезвию 2049',year:2017,type:'Фильм',genre:'Фантастика',genres:['Фантастика','Драма','Триллер'],score:8.0,poster:poster('gajva2L0rPYkEWjzgFlBXCAVBE5.jpg'),duration:'2 ч 44 мин',description:'Офицер полиции раскрывает тайну, способную изменить хрупкий порядок общества будущего.'},
  {id:16,title:'Паразиты',year:2019,type:'Фильм',genre:'Триллер',genres:['Триллер','Драма','Комедия'],score:8.5,poster:poster('7IiTTgloJzvGI1TAYymCfbfl3vT.jpg'),duration:'2 ч 12 мин',description:'История двух семей из разных социальных миров, чьи жизни неожиданно переплетаются.'},
  {id:17,title:'Бойцовский клуб',year:1999,type:'Фильм',genre:'Драма',genres:['Драма','Триллер'],score:8.8,poster:poster('pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg'),duration:'2 ч 19 мин',description:'Разочарованный повседневностью герой знакомится с харизматичным незнакомцем и оказывается втянут в необычный проект.'},
  {id:18,title:'Одержимость',year:2014,type:'Фильм',genre:'Драма',genres:['Драма','Музыка'],score:8.5,poster:poster('7fn624j5lj3xTme2SgiLCeuedmO.jpg'),duration:'1 ч 47 мин',description:'Молодой барабанщик попадает в оркестр требовательного преподавателя и стремится доказать, на что способен.'},
  {id:19,title:'Побег из Шоушенка',year:1994,type:'Фильм',genre:'Драма',genres:['Драма'],score:9.3,poster:poster('hBcY0fE9pfXzvVaY4GKarweriG2.jpg'),duration:'2 ч 22 мин',description:'В тюремных стенах инженер сохраняет надежду, заводит дружбу и постепенно меняет жизнь окружающих.'},
  {id:20,title:'Крёстный отец',year:1972,type:'Фильм',genre:'Криминал',genres:['Криминал','Драма'],score:9.2,poster:poster('3bh3KeoQ3g0tx1ES3n6y6T0R8Kf.jpg'),duration:'2 ч 55 мин',description:'Семейная сага о власти, верности и цене решений в мире организованной преступности.'},
  {id:21,title:'Криминальное чтиво',year:1994,type:'Фильм',genre:'Криминал',genres:['Криминал','Драма','Триллер'],score:8.9,poster:poster('d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg'),duration:'2 ч 34 мин',description:'Несколько историй из Лос-Анджелеса складываются в запутанную мозаику случайностей и решений.'},
  {id:22,title:'Во все тяжкие',year:2008,type:'Сериал',genre:'Криминал',genres:['Криминал','Драма','Триллер'],score:9.5,poster:poster('ggFHVNu6YYI5L9pCfOacjizRGt.jpg'),duration:'5 сезонов',description:'Учитель химии после тяжёлого диагноза принимает решение, которое постепенно меняет его жизнь и отношения с близкими.'},
  {id:23,title:'Игра престолов',year:2011,type:'Сериал',genre:'Фэнтези',genres:['Фэнтези','Драма','Приключения'],score:9.2,poster:poster('1XS1oqL89opfnbLl8WnZY1O1uJx.jpg'),duration:'8 сезонов',description:'Большие дома борются за власть на континенте, где политические интриги соседствуют с древними легендами.'},
  {id:24,title:'Пацаны',year:2019,type:'Сериал',genre:'Фантастика',genres:['Фантастика','Драма','Комедия'],score:8.4,poster:'https://www.impawards.com/tv/posters/boys_xlg.jpg',duration:'4 сезона',description:'В мире знаменитых супергероев небольшая группа пытается раскрыть обратную сторону публичного образа.'},
  {id:25,title:'Ход королевы',year:2020,type:'Сериал',genre:'Драма',genres:['Драма'],score:8.5,poster:'https://i.epochtimes.com/assets/uploads/2020/10/Ei0zASxUYAA45_p.jpg',duration:'1 сезон',description:'Юная шахматистка открывает в себе необычный талант и ищет собственный путь к мастерству.'},
  {id:26,title:'Чёрное зеркало',year:2011,type:'Сериал',genre:'Фантастика',genres:['Фантастика','Триллер','Драма'],score:8.5,poster:'https://media.senscritique.com/media/000020557938/source_big/black_mirror.jpg',duration:'7 сезонов',description:'Антология самостоятельных историй о технологиях, обществе и неожиданных последствиях человеческих решений.'},
  {id:27,title:'Шерлок',year:2010,type:'Сериал',genre:'Детектив',genres:['Детектив','Драма','Криминал'],score:8.9,poster:'https://cdn1.naekranie.pl/media/cache/amp/2014/12/Sherlock-poster.jpg',duration:'4 сезона',description:'Современная версия историй о Шерлоке Холмсе и докторе Ватсоне в Лондоне XXI века.'},
  {id:28,title:'Аватар: Путь воды',year:2022,type:'Фильм',genre:'Фантастика',genres:['Фантастика','Приключения','Фэнтези'],score:7.6,poster:poster('t6HIqrRAclMCA60NsSmeqe9RmNV.jpg'),duration:'3 ч 12 мин',description:'Семья Джейка Салли ищет убежище у морского народа Пандоры и учится жить в новом мире.'},
  {id:29,title:'Грань будущего',year:2014,type:'Фильм',genre:'Фантастика',genres:['Фантастика','Боевик'],score:7.9,poster:'https://www.originalfilmart.co.uk/cdn/shop/files/EdgeofTomorrow_2014_adv_original_film_art_2a6a4b95-0896-4695-aa98-fc883f754917_5000x.webp?v=1705524338',duration:'1 ч 53 мин',description:'Военный офицер оказывается во временной петле и снова и снова переживает один и тот же бой.'},
  {id:30,title:'Человек-паук: Через вселенные',year:2018,type:'Фильм',genre:'Анимация',genres:['Анимация','Приключения','Фантастика','Комедия'],score:8.4,poster:poster('iiZZdoQBEYBv6id8su7ImL0oCbD.jpg'),duration:'1 ч 57 мин',description:'Майлз Моралес открывает новые возможности и встречает героев из других измерений.'},
  {id:31,title:'Уэнсдэй',year:2022,type:'Сериал',genre:'Фэнтези',genres:['Фэнтези','Детектив','Комедия'],score:8.0,poster:poster('9PFonBhy4cQy7Jz20NpMygczOkv.jpg'),duration:'1 сезон',description:'Уэнсдэй Аддамс поступает в необычную академию и расследует тайну, связанную с её семьёй и городом.'},
  {id:32,title:'Шерлок Холмс',year:2009,type:'Фильм',genre:'Детектив',genres:['Детектив','Приключения','Боевик'],score:7.6,poster:poster('momkkuWburNTqKBF6ez7rvhYVhE.jpg'),duration:'2 ч 8 мин',description:'Шерлок Холмс и доктор Ватсон расследуют загадочное дело, в котором логика сталкивается с мистификацией.'},
  {id:33,title:'Сияние',year:1980,type:'Фильм',genre:'Ужасы',genres:['Ужасы','Триллер','Драма'],score:8.4,poster:'https://www.originalfilmart.com/cdn/shop/files/the_shining_1980_original_film_art_5000x.webp?v=1685732868',duration:'2 ч 26 мин',description:'Писатель приезжает с семьёй в уединённый отель на зимний сезон. Постепенно атмосфера изоляции и тайны меняет привычный уклад жизни.'},
  {id:34,title:'Сайлент Хилл',year:2006,type:'Фильм',genre:'Ужасы',genres:['Ужасы','Мистика','Триллер'],score:6.5,poster:'https://cdn11.bigcommerce.com/s-ydriczk/images/stencil/1500x1500/products/87270/88389/Silent-Hill-Original-movie-poster-buy-now-at-starstills__71932.1420569778.jpg?c=2&imbypass=on',duration:'2 ч 5 мин',description:'Мать отправляется в загадочный город, чтобы найти ответы о прошлом дочери. Мрачная атмосфера и тайны города становятся частью психологического хоррора.'},
  {id:FEATURED_MOVIE_ID,title:'Человек-паук: Новый день',originalTitle:'Spider-Man: Brand New Day',year:2026,type:'Фильм',genre:'Боевик',genres:['Боевик','Приключения'],score:0,poster:'assets/spiderman-brand-new-day.jpg',backdrop:'assets/spiderman-brand-new-day.jpg',duration:'',description:'Питер Паркер живёт один и полностью посвящает себя защите Нью-Йорка. Когда появляется новая угроза, его ждёт перемена, способная изменить всё.'}
];

const STORE = 'filmarium_v1';
const TMDB_API = 'https://api.themoviedb.org/3';
const TMDB_IMAGE = 'https://image.tmdb.org/t/p/';
const TMDB_TOKEN_SESSION_KEY = 'filmarium_tmdb_read_token';
const THEME_KEY = 'filmarium_theme';
const genreNames = {
  28:'Боевик',12:'Приключения',16:'Анимация',35:'Комедия',80:'Криминал',99:'Документальный',18:'Драма',10751:'Семейный',14:'Фэнтези',36:'История',27:'Ужасы',10402:'Музыка',9648:'Детектив',10749:'Мелодрама',878:'Фантастика',10770:'ТВ-фильм',53:'Триллер',10752:'Военный',37:'Вестерн',
  10759:'Боевик',10762:'Детский',10763:'Новости',10764:'Реалити',10765:'Фантастика',10766:'Драма',10767:'Ток-шоу',10768:'Военный'
};
let tmdbSearchTimer = null;
let tmdbMoviePage = 1;
let tmdbTvPage = 1;
function getTmdbToken(){try{return sessionStorage.getItem(TMDB_TOKEN_SESSION_KEY)||'';}catch{return '';}}
function tmdbImage(path,size='w500'){return path?`${TMDB_IMAGE}${size}${path}`:'';}
let authUser = null;
let supabaseClient = null;
let authSaveTimer = null;
let authStateChangeId = 0;
let authDataReady = false;
let state = loadState();
let activeType = 'all';
let activeGenre = 'all';
let searchTerm = '';
let searchActiveIndex = -1;
let visibleMoviesLimit = 12;
let selectedTierMovie = null;
let toastTimer;

function loadState(){return loadStateFromStorage(STORE);}
function loadStateFromStorage(storageKey){
  try{
    return normalizeState(JSON.parse(localStorage.getItem(storageKey) || '{}'));
  }catch(e){return normalizeState({});}
}
function normalizeState(saved){
  try{
    saved=saved&&typeof saved==='object'?saved:{};
    const savedMovies = Array.isArray(saved.movies) ? saved.movies : [];
    const savedById = new Map(savedMovies.map(movie=>[Number(movie.id),movie]));
    const mergedMovies = initialMovies.map(movie=>({...movie,...(savedById.get(movie.id)||{})}));
    const knownIds = new Set(initialMovies.map(movie=>movie.id));
    savedMovies.forEach(movie=>{if(!knownIds.has(Number(movie.id)))mergedMovies.push(movie);});
    return {savedTiers:Array.isArray(saved.savedTiers)?saved.savedTiers:[],movies:mergedMovies,favorites:Array.isArray(saved.favorites)?saved.favorites:[],ratings:saved.ratings||{},tier:saved.tier||{S:[],A:[],B:[],C:[],D:[]},tierName:saved.tierName||'Мой личный топ',watched:saved.watched||[]};
  }catch(e){return {savedTiers:[],movies:initialMovies,favorites:[],ratings:{},tier:{S:[],A:[],B:[],C:[],D:[]},tierName:'Мой личный топ',watched:[]};}
}
function currentStateKey(){return authUser?`${STORE}_${authUser.id}`:STORE;}
function persist(){
  try{localStorage.setItem(currentStateKey(),JSON.stringify(state));}catch(e){showToast('Не удалось сохранить данные браузера');}
  updateStats();
  if(authUser&&supabaseClient&&authDataReady){const userId=authUser.id;const payload=state;clearTimeout(authSaveTimer);authSaveTimer=setTimeout(async()=>{const {error}=await supabaseClient.from('filmarium_user_data').upsert({user_id:userId,payload});if(error)showToast('Не удалось синхронизировать данные аккаунта');},700);}
}
function esc(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function movieById(id){return state.movies.find(m=>m.id===Number(id));}
function ratingEntry(movie){const saved=state.ratings[movie.id];if(typeof saved==='number')return {score:saved,comment:''};return saved&&typeof saved==='object'?saved:null;}
function ratingFor(movie){return ratingEntry(movie)?.score||null;}
function coverMarkup(movie,mini=false){
  const source=movie.poster||'';
  return `<div class="cover ${mini?'cover-mini':''}"><img class="cover-image" src="${esc(source)}" alt="Оригинальный постер: ${esc(movie.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.classList.add('poster-error');this.removeAttribute('src')"></div>`;
}
function renderCard(movie){
  const fav=state.favorites.includes(movie.id);const own=ratingFor(movie);
  const still=movie.backdrop||movie.poster||'';
  return `<article class="movie-card" data-id="${movie.id}"><div class="cover-wrap"><div class="cover landscape-cover"><img class="cover-image" src="${esc(still)}" alt="Кадр из фильма ${esc(movie.title)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.classList.add('poster-error');this.removeAttribute('src')"></div><button class="favorite-btn ${fav?'is-favorite':''}" data-action="favorite" data-id="${movie.id}" aria-label="${fav?'Убрать из избранного':'В избранное'}">${fav?'♥':'♡'}</button><button class="image-play" data-action="media" data-id="${movie.id}" aria-label="Открыть трейлер или кадр ${esc(movie.title)}">▶</button></div><div class="movie-info"><div><h3 class="movie-name">${esc(movie.title)}</h3><div class="movie-sub">${movie.year} · ${esc(movie.genre||'Кино')}</div></div><div class="movie-score"><span>★</span>${own?own+'/10':Number(movie.score||0).toFixed(1)}</div></div><div class="movie-actions"><button class="mini-action" data-action="details" data-id="${movie.id}">Подробнее</button><button class="mini-action primary-mini" data-action="rate" data-id="${movie.id}">${own?'Изменить':'Оценить'}</button></div></article>`;
}
function editDistanceAtMostOne(a,b){
  if(Math.abs(a.length-b.length)>1)return false;
  let i=0,j=0,differences=0;
  while(i<a.length&&j<b.length){
    if(a[i]===b[j]){i++;j++;continue;}
    if(++differences>1)return false;
    if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++;}
  }
  return differences+(i<a.length||j<b.length?1:0)<=1;
}
function searchRank(movie,query){
  const normalized=normalizeTitle(query);
  if(!normalized)return 0;
  const title=normalizeTitle(movie.title);
  const fields=normalizeTitle([movie.title,movie.originalTitle,movie.year,movie.type,movie.genre,...(movie.genres||[])].filter(Boolean).join(' '));
  const words=fields.split(' ');
  const queryWords=normalized.split(' ');
  let fuzzyMatches=0;
  const allWordsMatch=queryWords.every(queryWord=>{
    if(words.some(word=>word.startsWith(queryWord)||word.includes(queryWord)))return true;
    const close=words.some(word=>queryWord.length>=4&&word.length>=4&&editDistanceAtMostOne(queryWord,word));
    if(close)fuzzyMatches++;
    return close;
  });
  if(!allWordsMatch)return Infinity;
  if(title===normalized)return 0;
  if(title.startsWith(normalized))return 1;
  if(title.includes(normalized))return 2;
  const titleWords=title.split(' ');
  if(queryWords.every(queryWord=>titleWords.some(word=>word.startsWith(queryWord)||word.includes(queryWord))))return 3;
  return fuzzyMatches?4:5;
}
function updateSearchPopup(activeIndex=searchActiveIndex){
  const input=document.getElementById('search-input');
  const popup=document.getElementById('search-suggestions');
  const query=input.value.trim();
  if(!query){searchActiveIndex=-1;popup.innerHTML='';popup.classList.add('hidden');input.setAttribute('aria-expanded','false');input.setAttribute('aria-activedescendant','');return;}
  const options=state.movies
    .map(movie=>({movie,rank:searchRank(movie,query)}))
    .filter(entry=>Number.isFinite(entry.rank))
    .sort((a,b)=>a.rank-b.rank||b.movie.score-a.movie.score)
    .slice(0,6);
  if(!options.length){searchActiveIndex=-1;popup.innerHTML=`<div class="search-suggestion-empty">Совпадений в локальном каталоге нет. Проверь запрос или подключи TMDB.</div>`;popup.classList.remove('hidden');input.setAttribute('aria-expanded','true');input.setAttribute('aria-activedescendant','');return;}
  if(activeIndex>=options.length)activeIndex=-1;
  searchActiveIndex=activeIndex;
  popup.innerHTML=options.map(({movie},index)=>`<button class="search-suggestion ${index===activeIndex?'is-active':''}" id="search-option-${index}" type="button" role="option" aria-selected="${index===activeIndex}" data-search-suggestion="${movie.id}"><span class="search-suggestion-title">${esc(movie.title)}</span><span class="search-suggestion-meta">${movie.year||'Год не указан'} · ${esc(movie.type)} · ${esc(movie.genre||'Кино')}</span></button>`).join('');
  popup.classList.remove('hidden');input.setAttribute('aria-expanded','true');input.setAttribute('aria-activedescendant',activeIndex>=0?`search-option-${activeIndex}`:'');
}
function hideSearchPopup(){
  const input=document.getElementById('search-input');
  const popup=document.getElementById('search-suggestions');
  searchActiveIndex=-1;popup.classList.add('hidden');input.setAttribute('aria-expanded','false');input.setAttribute('aria-activedescendant','');
}
function chooseSearchSuggestion(id){
  const movie=movieById(id);if(!movie)return;
  searchTerm=movie.title;
  const input=document.getElementById('search-input');input.value=movie.title;
  activeType='all';activeGenre='all';
  visibleMoviesLimit=12;
  document.querySelectorAll('.filter-tab').forEach(button=>button.classList.toggle('active',button.dataset.type==='all'));
  document.querySelectorAll('.genre-chip').forEach(button=>button.classList.toggle('active',button.dataset.genre==='all'));
  renderCatalog();input.focus();hideSearchPopup();
}
function renderCatalog(){
  const query=searchTerm.trim();
  let list=state.movies.filter(m=>{
    const matchesType=activeType==='all'||m.type===activeType;
    const matchesGenre=activeGenre==='all'||(m.genres||[m.genre]).includes(activeGenre);
    return matchesType&&matchesGenre&&Number.isFinite(searchRank(m,query));
  });
  const sort=document.getElementById('sort-select').value;
  list.sort((a,b)=>{
    const relevance=searchRank(a,query)-searchRank(b,query);
    if(relevance)return relevance;
    if(sort==='title')return a.title.localeCompare(b.title,'ru');
    if(sort==='year')return b.year-a.year;
    if(sort==='rating')return (ratingFor(b)||0)-(ratingFor(a)||0);
    return b.score-a.score;
  });
  const visible=list.slice(0,visibleMoviesLimit);
  document.getElementById('movie-grid').innerHTML=visible.map(renderCard).join('');
  document.getElementById('results-count').textContent=list.length>visible.length?`Показано ${visible.length} из ${list.length}`:`${list.length} ${plural(list.length,'произведение','произведения','произведений')}`;
  document.getElementById('show-more-movies').classList.toggle('hidden',list.length<=visibleMoviesLimit);
  document.getElementById('empty-state').classList.toggle('hidden',list.length!==0);
  bindCardTilt();
}
function plural(n,a,b,c){const x=n%100,y=n%10;if(x>10&&x<20)return c;if(y>1&&y<5)return b;if(y===1)return a;return c;}
function renderCollection(){
  syncHeroFavorite();
  const list=state.movies.filter(m=>state.favorites.includes(m.id));
  document.getElementById('collection-count').textContent=`${list.length} ${plural(list.length,'сохранено','сохранено','сохранено')}`;
  const panel=document.getElementById('collection-panel');
  if(!list.length){panel.innerHTML='<div class="collection-empty"><div class="collection-empty-mark">♡</div><div><h3>Здесь пока пусто</h3><p>Добавляй понравившиеся истории в избранное — они появятся в этой подборке.</p></div><a href="#catalog" class="text-button">Перейти в каталог ↗</a></div>';return;}
  panel.innerHTML=`<div class="collection-grid">${list.map(renderCard).join('')}</div>`;
  bindCardTilt();
}
function syncHeroFavorite(){
  const button=document.querySelector('.hero-favorite');
  if(!button)return;
  const saved=state.favorites.includes(FEATURED_MOVIE_ID);
  button.classList.toggle('is-favorite',saved);
  button.textContent=saved?'♥':'♡';
  button.setAttribute('aria-label',saved?'Убрать из избранного':'Добавить в избранное');
  button.title=saved?'Убрать из избранного':'Добавить в избранное';
}
function updateStats(){
  document.getElementById('stat-total').textContent=state.movies.length;
  document.getElementById('stat-rated').textContent=Object.keys(state.ratings).length;
  document.getElementById('stat-fav').textContent=state.favorites.length;
}
function showToast(message){const el=document.getElementById('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300);}
function openModal(html){document.getElementById('modal-content').innerHTML=html;document.getElementById('modal-backdrop').classList.remove('hidden');document.body.style.overflow='hidden';}
function closeModal(){document.getElementById('modal-backdrop').classList.add('hidden');document.body.style.overflow='';}
function authConfigReady(){const config=window.FILMARIUM_SUPABASE_CONFIG||{};return Boolean(window.supabase?.createClient&&config.url&&config.anonKey&&!config.url.includes('YOUR_')&&!config.anonKey.includes('YOUR_'));}
function accountDisplayName(user=authUser){return String(user?.user_metadata?.display_name||user?.email||'').trim();}
const profileRanks = [
  [0,'Зритель'], [1,'Рецензент'], [5,'Киноман'], [10,'Кинокритик'],
  [25,'Эксперт'], [50,'Легенда кино']
];
function profileLevel() {
  const count = Object.values(state.ratings).filter(entry => String(entry?.comment || '').trim()).length;
  const active = profileRanks.filter(([minimum]) => count >= minimum).pop();
  return {count, name:active[1], next:profileRanks.find(([minimum]) => minimum > count)};
}
function updateProfileChip() {
  const chip = document.getElementById('profile-chip');
  chip.textContent = authUser ? accountDisplayName() + ' · ' + profileLevel().name : 'Мой профиль';
  chip.title = 'Открыть мой профиль';
  chip.setAttribute('aria-label',chip.title);
}
function profileTierRows(tier) {
  return ['S','A','B','C','D'].map(level => {
    const titles = (tier?.[level] || []).map(id => movieById(id)?.title).filter(Boolean);
    return titles.length ? '<li><b>' + level + '</b> ' + titles.map(esc).join(' · ') + '</li>' : '';
  }).join('');
}
function renderProfile() {
  const rank = profileLevel();
  const rated = state.movies.map(movie => ({movie, entry:ratingEntry(movie)}))
    .filter(({entry}) => entry?.score)
    .sort((a,b) => String(b.entry.updatedAt || '').localeCompare(String(a.entry.updatedAt || '')));
  const name = accountDisplayName() || 'Гость';
  const initial = Array.from(name)[0].toLocaleUpperCase('ru');
  const reviews = rated.map(({movie,entry}) => `<article class="profile-review">
    <div class="review-poster" aria-hidden="true">${movie.poster ? `<img src="${esc(movie.poster)}" alt="" loading="lazy" onerror="this.hidden=true">` : ''}</div>
    <div class="review-copy"><header><strong>${esc(movie.title)}</strong><span class="review-score">${esc(entry.score)}<small>/10</small></span></header>
    <small>${[movie.year,movie.genre].filter(Boolean).map(esc).join(' · ')}</small>
    ${entry.comment ? '<p>' + esc(entry.comment) + '</p>' : ''}</div></article>`).join('');
  const current = profileTierRows(state.tier);
  const saved = state.savedTiers.map(list => `<details><summary>${esc(list.name)}</summary><ul>${profileTierRows(list.tier)}</ul></details>`).join('');
  const remaining = rank.next ? rank.next[0] - rank.count : 0;
  openModal(`<section class="personal-profile">
    <header class="profile-identity">
      <div class="profile-avatar" aria-hidden="true">${esc(initial)}</div>
      <div><p class="modal-kicker">Мой профиль</p><h3 id="modal-title">${esc(name)}</h3>
      <span class="profile-badge">${esc(rank.name)}</span></div>
    </header>
    <div class="profile-numbers">
      <div><b>${rated.length}</b><span>Оценки</span></div>
      <div><b>${rank.count}</b><span>Отзывы</span></div>
      <div><b>${state.favorites.length}</b><span>В избранном</span></div>
    </div>
    <div class="profile-level">
      ${rank.next ? `<div><strong>Следующий ранг · ${esc(rank.next[1])}</strong><span>${rank.count} / ${rank.next[0]}</span></div>
        <progress aria-label="Прогресс ранга" value="${rank.count}" max="${rank.next[0]}"></progress>
        <small>Ещё ${remaining} ${plural(remaining,'отзыв','отзыва','отзывов')} до повышения</small>` : '<strong>Высший ранг достигнут</strong>'}
    </div>
    <h4>Оценки и отзывы</h4>${reviews || '<p class="profile-empty">Здесь появятся твои оценки и отзывы. В каталоге выбери фильм и нажми «Оценить».</p>'}
    <h4>Мои тир-листы</h4>${current ? '<details open><summary>' + esc(state.tierName) + ' · текущий</summary><ul>' + current + '</ul></details>' : ''}
    ${saved || (current ? '' : '<p>Пока нет тир-листов.</p>')}
    <a class="text-button" id="profile-board" href="#tier-list">Открыть редактор тир-листа ↗</a>
    <button class="button button-outline modal-submit" id="profile-account">${authUser ? 'Выйти из аккаунта' : 'Войти или зарегистрироваться'}</button>
    </section>`);
  document.getElementById('profile-board').addEventListener('click',closeModal);
  document.getElementById('profile-account').addEventListener('click',async () => {
    if (!authUser) {openAccountModal();return;}
    const {error} = await supabaseClient.auth.signOut();
    if (error) showToast(authErrorText(error)); else closeModal();
  });
}
function renderUserState(){updateProfileChip();updateStats();renderCatalog();renderCollection();renderTier();if(document.querySelector('.personal-profile')&&!document.getElementById('modal-backdrop').classList.contains('hidden')) renderProfile();}
async function syncAuthUser(user){
  const changeId=++authStateChangeId;const nextId=user?.id||null;const previousId=authUser?.id||null;
  if(nextId===previousId){authUser=user||null;updateProfileChip();return;}
  authDataReady=false;authUser=user||null;updateProfileChip();
  state=user?loadStateFromStorage(currentStateKey()):loadState();renderUserState();if(!user)return;
  try{
    const {data,error}=await supabaseClient.from('filmarium_user_data').select('payload').eq('user_id',user.id).maybeSingle();
    if(changeId!==authStateChangeId)return;
    if(error)throw error;
    if(data?.payload)state=normalizeState(data.payload);
    else state=loadState();
    authDataReady=true;persist();renderUserState();
  }catch(error){
    if(changeId!==authStateChangeId)return;
    authDataReady=false;showToast('Не удалось загрузить данные аккаунта');
  }
}
async function initializeSupabaseAuth(){
  if(!authConfigReady()){updateProfileChip();return;}
  const config=window.FILMARIUM_SUPABASE_CONFIG;
  supabaseClient=window.supabase.createClient(config.url,config.anonKey);
  supabaseClient.auth.onAuthStateChange((event,session)=>{
    if(event==='PASSWORD_RECOVERY'){authUser=session?.user||authUser;updateProfileChip();openAccountModal('reset');return;}
    queueMicrotask(()=>syncAuthUser(session?.user||null));
  });
  const {data,error}=await supabaseClient.auth.getSession();
  if(error){showToast('Не удалось проверить сеанс');return;}
  await syncAuthUser(data.session?.user||null);
}
function accountReturnUrl(){
  if (location.protocol === 'file:') return 'https://wakizashiru-sys.github.io/filmarium/';
  return location.origin + location.pathname;
}
function authErrorText(error){const message=String(error?.message||'');if(/invalid login credentials/i.test(message))return 'Неверная почта или пароль.';if(/user already registered/i.test(message))return 'Для этой почты уже создан аккаунт. Попробуй войти.';if(/password should be at least/i.test(message))return 'Пароль должен содержать не менее 8 символов.';return message||'Не удалось выполнить запрос. Попробуй ещё раз.';}
function openAccountModal(mode='register',notice=''){
  if(authUser&&mode!=='reset'){renderProfile();return;}
  if(!authConfigReady()){
    openModal(`<div class="modal-kicker">FILMARIUM · РЕГИСТРАЦИЯ</div><h3>Нужно подключить Supabase</h3><p class="modal-lead">Регистрация появится после настройки проекта Supabase и добавления его URL и публичного ключа в файл <code>supabase-config.js</code>.</p><p class="account-local-note">В проект уже добавлены клиент авторизации, изоляция пользовательских данных и SQL-схема. Нужны данные проекта для включения.</p>`);return;
  }
  const registering=mode==='register';const recovering=mode==='recover';const resetting=mode==='reset';
  const title=registering?'Создать аккаунт':recovering?'Восстановить пароль':resetting?'Новый пароль':'С возвращением';
  const lead=registering?'Зарегистрируйся по электронной почте. Мы отправим ссылку для подтверждения.':recovering?'Укажи почту — отправим ссылку для сброса пароля.':resetting?'Придумай новый пароль для аккаунта.':'Войди в свой аккаунт FILMARIUM.';
  const emailField=`<div class="form-field"><label for="account-email">ЭЛЕКТРОННАЯ ПОЧТА</label><input id="account-email" name="email" type="email" autocomplete="email" maxlength="254" required placeholder="name@example.com" /></div>`;
  const passwordField=`<div class="form-field"><label for="account-password">${resetting?'НОВЫЙ ПАРОЛЬ':'ПАРОЛЬ'}</label><input id="account-password" name="password" type="password" autocomplete="${registering||resetting?'new-password':'current-password'}" minlength="8" maxlength="128" required placeholder="Не менее 8 символов" /></div>`;
  const fields=resetting?`${passwordField}<div class="form-field"><label for="account-confirm">ПОВТОРИ ПАРОЛЬ</label><input id="account-confirm" name="confirm" type="password" autocomplete="new-password" minlength="8" maxlength="128" required placeholder="Повтори пароль" /></div>`:recovering?emailField:`${registering?'<div class="form-field"><label for="account-name">ИМЯ</label><input id="account-name" name="name" autocomplete="name" minlength="2" maxlength="24" required placeholder="Например, Кинокритик" /></div>':''}${emailField}${registering||mode==='login'?passwordField:''}${registering?'<div class="form-field"><label for="account-confirm">ПОВТОРИ ПАРОЛЬ</label><input id="account-confirm" name="confirm" type="password" autocomplete="new-password" minlength="8" maxlength="128" required placeholder="Повтори пароль" /></div>':''}`;
  const submitLabel=registering?'Зарегистрироваться':recovering?'Отправить ссылку':resetting?'Сохранить пароль':'Войти';
  openModal(`<div class="modal-kicker">FILMARIUM · ПРОФИЛЬ</div><h3>${title}</h3><p class="modal-lead">${lead}</p>${notice?`<p class="account-local-note" role="status">${esc(notice)}</p>`:''}<form id="account-form" data-mode="${mode}">${fields}<button class="button button-primary modal-submit" type="submit">${submitLabel}</button></form>${!recovering&&!resetting?`<button class="text-button account-switch" id="account-switch">${registering?'Уже есть аккаунт? Войти':'Нет аккаунта? Зарегистрироваться'}</button>${!registering?'<button class="text-button account-switch" id="account-recover">Забыл пароль</button>':''}`:''}<p class="account-local-note">Аккаунт и профиль хранятся на сервере. Оценки и подборки синхронизируются между устройствами.</p>`);
  document.getElementById('account-switch')?.addEventListener('click',()=>openAccountModal(registering?'login':'register'));
  document.getElementById('account-recover')?.addEventListener('click',()=>openAccountModal('recover'));
  document.getElementById('account-form').addEventListener('submit',async event=>{
    event.preventDefault();const form=event.currentTarget;const submit=form.querySelector('[type="submit"]');submit.disabled=true;submit.textContent='Подключаюсь…';
    try{
      if(registering){
        const name=form.elements.name.value.trim();const password=form.elements.password.value;
        if(password!==form.elements.confirm.value){openAccountModal('register','Пароли не совпадают.');return;}
        const {data,error}=await supabaseClient.auth.signUp({email:form.elements.email.value.trim(),password,options:{data:{display_name:name},emailRedirectTo:accountReturnUrl()}});
        if(error)throw error;
        if(data.session){closeModal();showToast('Аккаунт создан');}
        else openAccountModal('login','Аккаунт создан. Открой письмо и подтверди почту, затем войди.');
      }else if(mode==='login'){
        const {error}=await supabaseClient.auth.signInWithPassword({email:form.elements.email.value.trim(),password:form.elements.password.value});if(error)throw error;
        closeModal();showToast('Вход выполнен');
      }else if(recovering){
        const {error}=await supabaseClient.auth.resetPasswordForEmail(form.elements.email.value.trim(),{redirectTo:accountReturnUrl()});if(error)throw error;
        openAccountModal('login','Если адрес зарегистрирован, на него придёт ссылка для сброса пароля.');
      }else if(resetting){
        if(form.elements.password.value!==form.elements.confirm.value){openAccountModal('reset','Пароли не совпадают.');return;}
        const {error}=await supabaseClient.auth.updateUser({password:form.elements.password.value});if(error)throw error;
        closeModal();showToast('Пароль обновлён');
      }
    }catch(error){openAccountModal(mode,authErrorText(error));}
    finally{if(form.isConnected){submit.disabled=false;submit.textContent=submitLabel;}}
  });
}
function toggleFavorite(id){id=Number(id);state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];persist();renderCatalog();renderCollection();showToast(state.favorites.includes(id)?'Добавлено в избранное':'Удалено из избранного');}
function openRating(id){
  const movie=movieById(id);if(!movie)return;
  const previous=ratingEntry(movie);const current=previous?.score||0;let value=current;
  openModal(`<div class="modal-kicker">ТВОЁ МНЕНИЕ ИМЕЕТ ЗНАЧЕНИЕ</div><h3>Оценить историю</h3><p class="modal-lead">${esc(movie.title)} · ${movie.year}</p><div class="rating-question">Как тебе этот фильм или сериал?</div><div class="rating-choice">${Array.from({length:10},(_,i)=>`<button class="rating-number ${current===i+1?'active':''}" data-rating="${i+1}">${i+1}</button>`).join('')}</div><div class="rating-scale"><span>Не понравилось</span><span>Шедевр</span></div><div class="form-field comment-field"><label for="rating-comment">ТВОЙ КОММЕНТАРИЙ</label><textarea id="rating-comment" rows="4" maxlength="500" placeholder="Что запомнилось? Чем зацепила история?">${esc(previous?.comment||'')}</textarea><div class="comment-hint"><span>Можно оставить короткую заметку к оценке</span><span id="comment-counter">${(previous?.comment||'').length}/500</span></div></div><button class="button button-primary modal-submit" id="save-rating" ${current?'':'disabled'}>Сохранить отзыв</button>`);
  document.querySelectorAll('[data-rating]').forEach(btn=>btn.addEventListener('click',()=>{value=Number(btn.dataset.rating);document.querySelectorAll('[data-rating]').forEach(b=>b.classList.toggle('active',Number(b.dataset.rating)===value));document.getElementById('save-rating').disabled=false;}));
  const comment=document.getElementById('rating-comment');comment.addEventListener('input',()=>{document.getElementById('comment-counter').textContent=`${comment.value.length}/500`;});
  document.getElementById('save-rating').addEventListener('click',()=>{if(!value)return;const previousRank=profileLevel().name;state.ratings[movie.id]={score:value,comment:comment.value.trim(),updatedAt:new Date().toISOString()};persist();renderCatalog();renderCollection();renderTier();closeModal();updateProfileChip();const rank=profileLevel().name;showToast(rank!==previousRank && comment.value.trim() ? `Новый ранг: ${rank}` : `Оценка ${value}/10 сохранена`);});
}
function openDetails(id){
  const m=movieById(id);if(!m)return;const entry=ratingEntry(m);const own=entry?.score;
  const note=entry?.comment?`<div class="my-review"><div class="my-review-heading"><span>ТВОЙ КОММЕНТАРИЙ</span><span>★ ${own}/10</span></div><p>${esc(entry.comment)}</p></div>`:'';
  const still=m.backdrop?`<div class="detail-still-wrap"><img class="detail-still" src="${esc(m.backdrop)}" alt="Кадр из ${esc(m.title)}"><button class="button button-ghost button-small" id="detail-media">▶ Трейлер / кадры</button></div>`:`<div class="detail-media-empty"><button class="button button-ghost button-small" id="detail-media">▶ Найти трейлер / кадры</button></div>`;
  openModal(`<div class="detail-layout"><div class="cover-wrap detail-poster">${coverMarkup(m)}</div><div><div class="modal-kicker">${m.type==='Сериал'?'СЕРИАЛ':'ФИЛЬМ'} · FILMARIUM</div><h3>${esc(m.title)}</h3><div class="detail-meta">${m.year} · ${esc(m.duration||'')}<br/>${esc((m.genres||[m.genre]).join(' / '))}</div><div class="detail-rating-line"><span class="movie-score">★ ${Number(m.score||0).toFixed(1)}</span><span>общая оценка</span>${own?`<b class="own-rating">Твоя: ${own}/10</b>`:''}</div><p class="detail-description">${esc(m.description||'Описание пока не добавлено.')}</p>${note}<div class="detail-actions"><button class="button button-primary button-small" id="detail-rate">${own?'Изменить отзыв':'Поставить оценку'}</button><button class="button button-ghost button-small" id="detail-fav">${state.favorites.includes(m.id)?'♥ В избранном':'♡ В избранное'}</button></div></div></div>${still}`);
  document.getElementById('detail-rate').addEventListener('click',()=>openRating(m.id));
  document.getElementById('detail-fav').addEventListener('click',()=>{toggleFavorite(m.id);openDetails(m.id);});
  document.getElementById('detail-media').addEventListener('click',()=>openMedia(m.id));
}
function openAddMovie(){
  openModal(`<div class="modal-kicker">РАСШИРЯЙ СВОЮ КИНОВСЕЛЕННУЮ</div><h3>Добавить историю</h3><p class="modal-lead">Пополняй Фильмариум фильмами и сериалами, которые тебе интересны.</p><form id="add-form"><div class="form-field"><label for="new-title">НАЗВАНИЕ</label><input id="new-title" required maxlength="70" placeholder="Например, Бегущий по лезвию 2049" /></div><div class="form-row"><div class="form-field"><label for="new-year">ГОД ВЫПУСКА</label><input id="new-year" type="number" min="1900" max="2100" value="2024" required /></div><div class="form-field"><label for="new-type">ТИП</label><select id="new-type"><option>Фильм</option><option>Сериал</option></select></div></div><div class="form-field"><label for="new-genre">ЖАНР</label><select id="new-genre"><option>Драма</option><option>Фантастика</option><option>Триллер</option><option>Приключения</option><option>Фэнтези</option><option>Криминал</option><option>Комедия</option><option>Ужасы</option><option>Анимация</option><option>Детектив</option></select></div><div class="form-field"><label for="new-poster">ССЫЛКА НА ПОСТЕР (НЕОБЯЗАТЕЛЬНО)</label><input id="new-poster" type="url" placeholder="https://..." /></div><div class="form-field"><label for="new-description">КРАТКОЕ ОПИСАНИЕ</label><textarea id="new-description" rows="3" maxlength="280" placeholder="О чём эта история?"></textarea></div><button class="button button-primary modal-submit" type="submit">Добавить в каталог</button></form>`);
  document.getElementById('add-form').addEventListener('submit',e=>{e.preventDefault();const title=document.getElementById('new-title').value.trim();if(!title)return;const id=Math.max(0,...state.movies.map(m=>m.id))+1;const genre=document.getElementById('new-genre').value;state.movies.push({id,title,year:Number(document.getElementById('new-year').value),type:document.getElementById('new-type').value,genre,genres:[genre],score:0,poster:document.getElementById('new-poster').value.trim(),duration:'',description:document.getElementById('new-description').value.trim()});persist();renderCatalog();renderTier();closeModal();showToast('История добавлена в каталог');});
}

function applyTheme(theme){
  const selected=theme==='light'?'light':'dark';
  document.body.dataset.theme=selected;
  const button=document.getElementById('theme-toggle');
  if(button){button.textContent=selected==='dark'?'☼':'☾';button.title=selected==='dark'?'Включить дневную тему':'Включить ночную тему';button.setAttribute('aria-label',button.title);}
  try{localStorage.setItem(THEME_KEY,selected);}catch{}
  const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=selected==='dark'?'#222629':'#eef2f3';
}
function toggleTheme(){applyTheme(document.body.dataset.theme==='dark'?'light':'dark');}
function updateTMDBStatus(message){
  const connected=Boolean(getTmdbToken());
  const status=document.getElementById('tmdb-status');
  const button=document.getElementById('open-tmdb');
  if(status)status.textContent=message||(connected?'TMDB подключён · можно искать фильмы онлайн':'Каталог готов · TMDB не подключён');
  if(button){button.classList.toggle('is-connected',connected);button.title=connected?'Настройки подключения TMDB':'Подключить каталог TMDB';}
}
async function tmdbRequest(path,token=getTmdbToken()){
  if(!token)throw new Error('Сначала подключи TMDB Read Access Token.');
  const response=await fetch(`${TMDB_API}${path}`,{headers:{accept:'application/json',Authorization:`Bearer ${token}`}});
  if(!response.ok){
    if(response.status===401)throw new Error('TMDB не принял токен. Проверь API Read Access Token.');
    if(response.status===429)throw new Error('TMDB временно ограничил количество запросов. Попробуй чуть позже.');
    throw new Error(`TMDB вернул ошибку ${response.status}.`);
  }
  return response.json();
}
function openTMDBSettings(){
  const connected=Boolean(getTmdbToken());
  openModal(`<div class="modal-kicker">LIVE MOVIE DATABASE</div><h3>Подключение TMDB</h3><p class="modal-lead">После подключения FILMARIUM сможет загружать популярные фильмы и сериалы, постеры, кадры, описания и доступные трейлеры.</p><form id="tmdb-form"><div class="form-field"><label for="tmdb-token">API READ ACCESS TOKEN</label><input id="tmdb-token" type="password" autocomplete="off" spellcheck="false" placeholder="Вставь свой TMDB Read Access Token" value="${connected?'••••••••••••••••':''}" required></div><p class="tmdb-help">Получить токен можно в <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener">настройках API TMDB</a> после входа в аккаунт. Выбирай вариант API Read Access Token.</p><button class="button button-primary modal-submit" type="submit">${connected?'Проверить и сохранить':'Подключить TMDB'}</button></form><div class="tmdb-security-note">Токен хранится только в памяти текущей сессии браузера и не записывается в архив или постоянное хранилище. Для публичного сайта его нужно перенести на сервер.</div>${connected?'<button class="text-button danger-text" id="tmdb-disconnect">Отключить TMDB</button>':''}`);
  document.getElementById('tmdb-form').addEventListener('submit',async event=>{
    event.preventDefault();
    const field=document.getElementById('tmdb-token');
    const token=field.value.trim();
    if(!token||token==='••••••••••••••••'){showToast('Вставь полный токен из TMDB');return;}
    const submit=event.currentTarget.querySelector('button[type="submit"]');submit.disabled=true;submit.textContent='Проверяю подключение…';
    try{
      await tmdbRequest('/configuration',token);
      sessionStorage.setItem(TMDB_TOKEN_SESSION_KEY,token);
      closeModal();updateTMDBStatus('TMDB подключён · загружаю каталог…');showToast('TMDB успешно подключён');
      await loadOnlineCatalog(false);
    }catch(error){submit.disabled=false;submit.textContent='Повторить подключение';showToast(error.message||'Не удалось подключиться к TMDB');}
  });
  const disconnect=document.getElementById('tmdb-disconnect');
  if(disconnect)disconnect.addEventListener('click',()=>{sessionStorage.removeItem(TMDB_TOKEN_SESSION_KEY);updateTMDBStatus();closeModal();showToast('TMDB отключён');});
}
function normalizeTitle(value){return String(value||'').toLocaleLowerCase('ru').replace(/[ё]/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
function tmdbMappedMovie(item){
  const kind=item.media_type||(item.first_air_date?'tv':'movie');
  if(!['movie','tv'].includes(kind))return null;
  const title=item.title||item.name||item.original_title||item.original_name;
  if(!title)return null;
  const date=item.release_date||item.first_air_date||'';
  const year=Number(String(date).slice(0,4))||0;
  const genres=(item.genre_ids||[]).map(id=>genreNames[id]).filter(Boolean);
  const type=kind==='tv'?'Сериал':'Фильм';
  const mappedId=(kind==='tv'?200000000:100000000)+Number(item.id);
  return {id:mappedId,tmdbId:Number(item.id),tmdbType:kind,source:'tmdb',title,year,type,genre:genres[0]||'Другое',genres:genres.length?genres:['Другое'],score:Number(item.vote_average)||0,poster:tmdbImage(item.poster_path),backdrop:tmdbImage(item.backdrop_path,'w780'),duration:'',description:item.overview||'Описание пока отсутствует.'};
}
function mergeTMDBItems(items){
  let added=0,updated=0;
  for(const item of items){
    const movie=tmdbMappedMovie(item);if(!movie)continue;
    let existing=state.movies.find(entry=>entry.tmdbType===movie.tmdbType&&Number(entry.tmdbId)===movie.tmdbId);
    if(!existing){
      existing=state.movies.find(entry=>normalizeTitle(entry.title)===normalizeTitle(movie.title)&&entry.year===movie.year&&entry.type===movie.type);
    }
    if(existing){
      existing.tmdbId=movie.tmdbId;existing.tmdbType=movie.tmdbType;existing.source='tmdb';
      if(movie.backdrop)existing.backdrop=movie.backdrop;
      if(movie.poster)existing.poster=movie.poster;
      if(movie.description&&movie.description!=='Описание пока отсутствует.')existing.description=movie.description;
      if(movie.genres.length){existing.genres=movie.genres;existing.genre=movie.genre;}
      if(movie.score)existing.score=movie.score;
      updated++;
    }else{state.movies.push(movie);added++;}
  }
  return {added,updated};
}
async function enrichOneMovie(movie){
  if(!getTmdbToken()||movie.tmdbId)return movie;
  const kind=movie.type==='Сериал'?'tv':'movie';
  const yearParam=kind==='tv'?'first_air_date_year':'year';
  const params=new URLSearchParams({query:movie.title,language:'ru-RU',include_adult:'false'});
  if(movie.year)params.set(yearParam,String(movie.year));
  const data=await tmdbRequest(`/search/${kind}?${params.toString()}`);
  const target=normalizeTitle(movie.title);
  const results=data.results||[];
  const match=results.find(item=>normalizeTitle(item.title||item.name)===target)||results[0];
  if(!match)return movie;
  movie.tmdbId=Number(match.id);movie.tmdbType=kind;movie.source='tmdb';
  if(match.poster_path)movie.poster=tmdbImage(match.poster_path);
  if(match.backdrop_path)movie.backdrop=tmdbImage(match.backdrop_path,'w780');
  if(match.overview)movie.description=match.overview;
  if(match.vote_average)movie.score=Number(match.vote_average);
  return movie;
}
async function enrichLocalCatalog(){
  const candidates=state.movies.filter(movie=>!movie.backdrop&&!movie.tmdbId);
  let cursor=0,completed=0;
  const workers=Array.from({length:4},async()=>{
    while(cursor<candidates.length){
      const movie=candidates[cursor++];
      try{await enrichOneMovie(movie);}catch(error){/* keep existing catalogue data when one lookup fails */}
      completed++;
      if(completed%8===0)updateTMDBStatus(`Подбираю кадры для каталога · ${completed}/${candidates.length}`);
    }
  });
  await Promise.all(workers);
  persist();renderCatalog();renderCollection();renderTier();
}
async function loadOnlineCatalog(loadMore=false){
  if(!getTmdbToken()){openTMDBSettings();return;}
  const button=document.getElementById('load-tmdb');
  if(loadMore){tmdbMoviePage++;tmdbTvPage++;}else{tmdbMoviePage=1;tmdbTvPage=1;}
  if(button){button.disabled=true;button.textContent='Загружаю…';}
  updateTMDBStatus('Подключаюсь к TMDB…');
  try{
    const requests=[
      tmdbRequest(`/movie/popular?language=ru-RU&page=${tmdbMoviePage}&include_adult=false`),
      tmdbRequest(`/tv/popular?language=ru-RU&page=${tmdbTvPage}`)
    ];
    if(!loadMore)requests.push(tmdbRequest('/trending/all/week?language=ru-RU&page=1&include_adult=false'));
    const responses=await Promise.all(requests);
    const items=[...(responses[0].results||[]),...(responses[1].results||[])];
    if(responses[2])items.push(...(responses[2].results||[]));
    const result=mergeTMDBItems(items);
    persist();renderCatalog();renderCollection();renderTier();
    updateTMDBStatus(`TMDB подключён · +${result.added} новых · ${state.movies.length} в каталоге`);
    showToast(loadMore?`Добавлено ещё ${result.added} историй`:`Загружено ${result.added} новых историй`);
    if(!loadMore)await enrichLocalCatalog();
    updateTMDBStatus(`TMDB подключён · ${state.movies.length} произведений в каталоге`);
  }catch(error){updateTMDBStatus('Не удалось обновить каталог TMDB');showToast(error.message||'Ошибка загрузки каталога');}
  finally{if(button){button.disabled=false;button.innerHTML='Загрузить ещё <span>↻</span>';}}
}
function scheduleTmdbSearch(query){
  clearTimeout(tmdbSearchTimer);
  const value=String(query||'').trim();
  if(!getTmdbToken()||value.length<3)return;
  tmdbSearchTimer=setTimeout(async()=>{
    try{
      const params=new URLSearchParams({query:value,language:'ru-RU',include_adult:'false',page:'1'});
      const data=await tmdbRequest(`/search/multi?${params.toString()}`);
      if(normalizeTitle(document.getElementById('search-input').value)!==normalizeTitle(value))return;
      const result=mergeTMDBItems(data.results||[]);
      if(result.added||result.updated){persist();renderCatalog();renderCollection();renderTier();updateSearchPopup();}
      updateTMDBStatus(`Поиск TMDB · найдено ${data.results?.length||0}`);
    }catch(error){updateTMDBStatus('Ошибка поиска TMDB');}
  },550);
}
async function openMedia(id){
  const movie=movieById(id);if(!movie)return;
  openModal(`<div class="modal-kicker">КАДРЫ И ТРЕЙЛЕРЫ</div><h3>${esc(movie.title)}</h3><p class="modal-lead">Ищу доступный трейлер или кадры из фильма…</p><div class="media-loading"><span class="liquid-loader"></span></div>`);
  let trailer=null;
  try{
    if(getTmdbToken()){
      await enrichOneMovie(movie);
      if(movie.tmdbId){
        const kind=movie.tmdbType|| (movie.type==='Сериал'?'tv':'movie');
        let videos=await tmdbRequest(`/${kind}/${movie.tmdbId}/videos?language=ru-RU`);
        let candidates=videos.results||[];
        if(!candidates.length){videos=await tmdbRequest(`/${kind}/${movie.tmdbId}/videos?language=en-US`);candidates=videos.results||[];}
        trailer=candidates.find(video=>video.site==='YouTube'&&video.type==='Trailer')||candidates.find(video=>video.site==='YouTube'&&video.type==='Teaser')||null;
      }
    }
  }catch(error){/* display the still if the video endpoint is unavailable */}
  if(trailer&&/^[A-Za-z0-9_-]{6,}$/.test(trailer.key||'')){
    document.getElementById('modal-content').innerHTML=`<div class="modal-kicker">ТРЕЙЛЕР · YOUTUBE</div><h3>${esc(movie.title)}</h3><div class="trailer-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailer.key)}?rel=0" title="Трейлер: ${esc(movie.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div><p class="media-caption">${esc(trailer.name||'Официальный трейлер')} · Источник: TMDB / YouTube</p>`;
  }else if(movie.backdrop){
    document.getElementById('modal-content').innerHTML=`<div class="modal-kicker">КАДР ИЗ ФИЛЬМА</div><h3>${esc(movie.title)}</h3><img class="media-still-large" src="${esc(movie.backdrop)}" alt="Кадр из ${esc(movie.title)}"><p class="media-caption">Трейлер в TMDB не найден — показан кадр из фильма или сериала.</p>`;
    persist();renderCatalog();
  }else{
    document.getElementById('modal-content').innerHTML=`<div class="modal-kicker">КАДРЫ И ТРЕЙЛЕРЫ</div><h3>${esc(movie.title)}</h3><p class="modal-lead">Для этой истории пока не найден трейлер или кадр. Подключи TMDB и нажми «Загрузить ещё» либо попробуй снова позже.</p>`;
  }
}

function tierContents(){return Object.values(state.tier).flat();}
function renderTier(){
  document.getElementById('tier-name').value=state.tierName;
  document.querySelectorAll('.tier-drop').forEach(zone=>{const level=zone.dataset.tier;const ids=state.tier[level]||[];zone.innerHTML=ids.length?ids.map(id=>{const m=movieById(id);return m?`<div class="tier-mini-card" draggable="true" data-tier-movie="${m.id}" title="${esc(m.title)}">${coverMarkup(m,true)}<button class="remove-tier-item" data-remove-tier="${m.id}" aria-label="Убрать">×</button></div>`:''}).join(''):'<span class="drop-hint">Перетащи сюда</span>';});
  const placed=tierContents();const available=state.movies.filter(m=>!placed.includes(m.id));
  document.getElementById('bank-count').textContent=`${available.length} доступно`;
  document.getElementById('tier-bank').innerHTML=available.map(m=>`<div class="bank-card ${selectedTierMovie===m.id?'selected':''}" draggable="true" data-bank-movie="${m.id}" title="${esc(m.title)}"><div class="tier-mini-card">${coverMarkup(m,true)}</div><span class="bank-card-title">${esc(m.title)}</span></div>`).join('')||'<span class="drop-hint">Все карточки уже распределены</span>';
  document.getElementById('tier-status').textContent=`Распределено: ${placed.length} из ${state.movies.length}. Изменения сохраняются автоматически.`;
}
function placeInTier(id,level){id=Number(id);Object.keys(state.tier).forEach(k=>state.tier[k]=state.tier[k].filter(x=>x!==id));if(!state.tier[level].includes(id))state.tier[level].push(id);selectedTierMovie=null;persist();renderTier();}
function exportTier(){const name=(document.getElementById('tier-name').value.trim()||'Мой личный топ');state.tierName=name;persist();const content={title:name,createdAt:new Date().toISOString(),tiers:Object.fromEntries(Object.entries(state.tier).map(([k,ids])=>[k,ids.map(id=>movieById(id)?.title).filter(Boolean)]))};const blob=new Blob([JSON.stringify(content,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='filmarium-tier-list.json';a.click();URL.revokeObjectURL(url);showToast('Тир-лист сохранён в файл');}

function bindCardTilt(){
  if(!window.matchMedia('(hover: hover) and (pointer: fine)').matches)return;
  document.querySelectorAll('.movie-card').forEach(card=>{
    if(card.dataset.tiltBound)return;card.dataset.tiltBound='1';
    card.addEventListener('pointermove',event=>{const rect=card.getBoundingClientRect();const x=(event.clientX-rect.left)/rect.width;const y=(event.clientY-rect.top)/rect.height;card.style.setProperty('--pointer-x',`${x*100}%`);card.style.setProperty('--pointer-y',`${y*100}%`);card.style.setProperty('--tilt-x',`${(0.5-y)*5}deg`);card.style.setProperty('--tilt-y',`${(x-0.5)*7}deg`);});
    card.addEventListener('pointerleave',()=>{card.style.setProperty('--tilt-x','0deg');card.style.setProperty('--tilt-y','0deg');});
  });
}
// Event delegation for cards and tier-list controls.
document.addEventListener('click',e=>{
  const suggestion=e.target.closest('[data-search-suggestion]');if(suggestion){chooseSearchSuggestion(suggestion.dataset.searchSuggestion);return;}
  const action=e.target.closest('[data-action]');if(action){const id=action.dataset.id;const type=action.dataset.action;if(type==='favorite')toggleFavorite(id);if(type==='rate')openRating(id);if(type==='details')openDetails(id);if(type==='media')openMedia(id);return;}
  const bank=e.target.closest('[data-bank-movie]');if(bank){selectedTierMovie=Number(bank.dataset.bankMovie);renderTier();showToast('Теперь выбери строку тир-листа');return;}
  const zone=e.target.closest('.tier-drop');if(zone&&selectedTierMovie){placeInTier(selectedTierMovie,zone.dataset.tier);showToast('Добавлено в уровень '+zone.dataset.tier);return;}
  const remove=e.target.closest('[data-remove-tier]');if(remove){const id=Number(remove.dataset.removeTier);Object.keys(state.tier).forEach(k=>state.tier[k]=state.tier[k].filter(x=>x!==id));persist();renderTier();return;}
});
document.addEventListener('dragstart',e=>{const item=e.target.closest('[data-bank-movie],[data-tier-movie]');if(!item)return;const id=item.dataset.bankMovie||item.dataset.tierMovie;e.dataTransfer.setData('text/plain',id);e.dataTransfer.effectAllowed='move';});
document.querySelectorAll('.tier-drop').forEach(zone=>{zone.addEventListener('dragover',e=>{e.preventDefault();zone.classList.add('drag-over');});zone.addEventListener('dragleave',()=>zone.classList.remove('drag-over'));zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('drag-over');const id=e.dataTransfer.getData('text/plain');if(id){placeInTier(id,zone.dataset.tier);showToast('Добавлено в уровень '+zone.dataset.tier);}});});
const searchInput=document.getElementById('search-input');
searchInput.addEventListener('input',e=>{searchTerm=e.target.value;searchActiveIndex=-1;visibleMoviesLimit=12;renderCatalog();updateSearchPopup();scheduleTmdbSearch(searchTerm);});
searchInput.addEventListener('focus',()=>updateSearchPopup());
searchInput.addEventListener('keydown',event=>{
  const options=[...document.querySelectorAll('#search-suggestions [role="option"]')];
  if(event.key==='ArrowDown'&&options.length){event.preventDefault();searchActiveIndex=(searchActiveIndex+1)%options.length;updateSearchPopup(searchActiveIndex);}
  else if(event.key==='ArrowUp'&&options.length){event.preventDefault();searchActiveIndex=searchActiveIndex<0?options.length-1:(searchActiveIndex+options.length-1)%options.length;updateSearchPopup(searchActiveIndex);}
  else if(event.key==='Enter'&&options.length){event.preventDefault();const option=options[searchActiveIndex>=0?searchActiveIndex:0];chooseSearchSuggestion(option.dataset.searchSuggestion);}
  else if(event.key==='Escape'&&!document.getElementById('search-suggestions').classList.contains('hidden')){event.stopPropagation();hideSearchPopup();}
});
document.addEventListener('click',event=>{if(!event.target.closest('.search-wrap'))hideSearchPopup();});
document.querySelectorAll('.filter-tab').forEach(btn=>btn.addEventListener('click',()=>{activeType=btn.dataset.type;visibleMoviesLimit=12;document.querySelectorAll('.filter-tab').forEach(b=>b.classList.toggle('active',b===btn));renderCatalog();}));
document.querySelectorAll('.genre-chip').forEach(btn=>btn.addEventListener('click',()=>{activeGenre=btn.dataset.genre;visibleMoviesLimit=12;document.querySelectorAll('.genre-chip').forEach(b=>b.classList.toggle('active',b===btn));renderCatalog();}));
document.getElementById('sort-select').addEventListener('change',renderCatalog);
document.getElementById('show-more-movies').addEventListener('click',()=>{visibleMoviesLimit+=12;renderCatalog();});
document.getElementById('reset-filters').addEventListener('click',()=>{searchTerm='';activeType='all';activeGenre='all';visibleMoviesLimit=12;searchInput.value='';hideSearchPopup();document.querySelectorAll('.filter-tab').forEach(b=>b.classList.toggle('active',b.dataset.type==='all'));document.querySelectorAll('.genre-chip').forEach(b=>b.classList.toggle('active',b.dataset.genre==='all'));renderCatalog();});
document.getElementById('focus-search').addEventListener('click',()=>{document.getElementById('search-input').focus();document.getElementById('catalog').scrollIntoView({behavior:'smooth'});});
document.getElementById('open-add').addEventListener('click',openAddMovie);
document.getElementById('open-tmdb').addEventListener('click',openTMDBSettings);
document.getElementById('load-tmdb').addEventListener('click',()=>loadOnlineCatalog(true));
document.getElementById('theme-toggle').addEventListener('click',toggleTheme);
document.getElementById('profile-chip').addEventListener('click',renderProfile);
document.getElementById('modal-close').addEventListener('click',closeModal);
document.getElementById('modal-backdrop').addEventListener('click',e=>{if(e.target.id==='modal-backdrop')closeModal();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();document.getElementById('focus-search').click();}});
document.getElementById('tier-name').addEventListener('input',e=>{state.tierName=e.target.value;persist();});
document.getElementById('save-profile-tier').addEventListener('click', () => {
  if (!profileTierRows(state.tier)) {showToast('Сначала добавь фильмы в тир-лист');return;}
  const name = state.tierName.trim() || 'Мой личный топ';
  const snapshot = {name,tier:structuredClone(state.tier)};
  state.savedTiers = [snapshot,...state.savedTiers.filter(list => list.name !== name)];
  persist();showToast('Тир-лист сохранён в профиле');
});
document.getElementById('save-tier').addEventListener('click',exportTier);
document.getElementById('clear-tier').addEventListener('click',()=>{if(!confirm('Точно очистить все уровни тир-листа?'))return;state.tier={S:[],A:[],B:[],C:[],D:[]};selectedTierMovie=null;persist();renderTier();showToast('Тир-лист очищен');});

// Keep navigation state visually in sync with the current section.
const navLinks=[...document.querySelectorAll('.nav-link')];const observedSections=['home','catalog','my-list','tier-list'].map(id=>document.getElementById(id));
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));}});},{rootMargin:'-30% 0px -60% 0px'});observedSections.forEach(section=>observer.observe(section));}


function initCinematicMotion(){
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero=document.querySelector('.hero');
  if(hero&&!reduced&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
    let frame=0;
    hero.addEventListener('pointermove',event=>{
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        const rect=hero.getBoundingClientRect();
        const x=(event.clientX-rect.left)/rect.width-.5;
        const y=(event.clientY-rect.top)/rect.height-.5;
        hero.style.setProperty('--ambient-x',`${x*25}px`);
        hero.style.setProperty('--ambient-y',`${y*22}px`);
        frame=0;
      });
    });
    hero.addEventListener('pointerleave',()=>{
      hero.style.setProperty('--ambient-x','0px');hero.style.setProperty('--ambient-y','0px');
    });
  }
  if(reduced||!('IntersectionObserver' in window))return;
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}
    });
  },{threshold:.08,rootMargin:'0px 0px -35px 0px'});
  const revealTargets=()=>{
    document.querySelectorAll('.section-heading,.catalog-toolbar,.genre-row,.catalog-meta,.collection-panel,.tier-board,.tier-bank-wrap,.bottom-cta').forEach(el=>{
      if(el.dataset.revealBound)return;
      el.dataset.revealBound='1';el.classList.add('scroll-reveal');revealObserver.observe(el);
    });
  };
  revealTargets();
  const grid=document.getElementById('movie-grid');
  const collection=document.getElementById('collection-panel');
  if('MutationObserver' in window){
    const observer=new MutationObserver(()=>revealTargets());
    if(grid)observer.observe(grid,{childList:true,subtree:true});
    if(collection)observer.observe(collection,{childList:true,subtree:true});
  }
}

applyTheme(localStorage.getItem(THEME_KEY)||'dark');updateTMDBStatus();updateProfileChip();renderCatalog();renderCollection();renderTier();updateStats();initCinematicMotion();
void initializeSupabaseAuth();


// ===== v8: поделиться тир-листом по ссылке (без сервера: данные лежат в самой ссылке) =====
const b64e=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))));
async function shareTier(){
  const t={};
  Object.entries(state.tier).forEach(([k,ids])=>{t[k]=ids.map(movieById).filter(Boolean).map(m=>[m.title,m.year,(m.poster||'').replace(TMDB_IMAGE+'w500','~')]);});
  if(!Object.values(t).some(a=>a.length)){showToast('Сначала добавь фильмы в тир-лист');return;}
  const name=(document.getElementById('tier-name').value.trim()||state.tierName).slice(0,32);
  const url=location.href.split('#')[0]+'#share='+b64e(JSON.stringify({n:name,t}));
  try{await navigator.clipboard.writeText(url);showToast('Ссылка скопирована — отправь её друзьям');}
  catch{prompt('Скопируй ссылку и отправь друзьям:',url);}
}
function openSharedTier(){
  const m=location.hash.match(/^#share=(.+)$/);if(!m)return;
  let d;try{d=JSON.parse(b64d(m[1]));}catch{showToast('Ссылка на тир-лист повреждена');return;}
  history.replaceState(null,'',location.href.split('#')[0]);
  const src=p=>{p=String(p||'');if(p[0]==='~')p=TMDB_IMAGE+'w500'+p.slice(1);return /^https:\/\//.test(p)?p:'';};
  const rows=['S','A','B','C','D'].map(k=>`<div class="tier-row"><div class="tier-label tier-${k.toLowerCase()}"><strong>${k}</strong></div><div class="tier-drop">${((d.t||{})[k]||[]).map(([title,year,p])=>`<div class="tier-mini-card" title="${esc(title)} (${esc(year)})"><div class="cover"><img class="cover-image" src="${esc(src(p))}" alt="${esc(title)}" referrerpolicy="no-referrer" onerror="this.classList.add('poster-error')"></div></div>`).join('')}</div></div>`).join('');
  openModal(`<div class="modal-kicker">ТИР-ЛИСТ ОТ ДРУГА</div><h3>${esc(d.n||'Тир-лист')}</h3><p class="modal-lead">Так пользователь распределил фильмы и сериалы. Наведи на постер, чтобы увидеть название.</p><div class="tier-board shared-board">${rows}</div>`);
}
document.getElementById('share-tier').addEventListener('click',shareTier);
window.addEventListener('hashchange',openSharedTier);
openSharedTier();
