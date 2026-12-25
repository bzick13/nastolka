const CACHE_NAME = 'nastolka-v1';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon-192.png',   // Добавили иконку
  './icon-512.png',   // Добавили иконку
  './games/draw.js',
  './games/speak.js',
  './games/show.js',
  './games/reverse.js',
  './games/yesno.js',
  './games/blitz.js',
  './games/dice.js',
  './games/rules.js',
  './games/shakoblokun.js',
  // Изображения для игры «Шлакоблокунь»
  './image/Абрикосуля.jpg',
  './image/Аистол.jpg',
  './image/Аистул.jpg',
  './image/Аккумуляторел.jpg',
  './image/Акулабиринт.jpg',
  './image/Акуластик.jpg',
  './image/Аллигаторт.jpg',
  './image/Альбатрость.jpg',
  './image/Амбаран.jpg',
  './image/Амбарсук.jpg',
  './image/Антилопата.jpg',
  './image/Апельсиница.jpg',
  './image/Арбузел.jpg',
  './image/Арфазан.jpg',
  './image/Атласточка.jpg',
  './image/Бабочкамень.jpg',
  './image/Бабочканистра.jpg',
  './image/Бабочкаска.jpg',
  './image/Бакула.jpg',
  './image/Балкондор.jpg',
  './image/Бананас.jpg',
  './image/Баобабочка.jpg',
  './image/Барабанан.jpg',
  './image/Барананас.jpg',
  './image/Башмакака.jpg',
  './image/Бегемотор.jpg',
  './image/Бегемотоцикл.jpg',
  './image/Бегемотыга.jpg',
  './image/Безебра.jpg',
  './image/Белказан.jpg',
  './image/Белкарта.jpg',
  './image/Бизонт.jpg',
  './image/Бобревно.jpg',
  './image/Бобруч.jpg',
  './image/Богомолния.jpg',
  './image/Богомолоток.jpg',
  './image/Богомольберт.jpg',
  './image/Бокальмар.jpg',
  './image/Браслетяга.jpg',
  './image/Бревносорог.jpg',
  './image/Буйволан.jpg',
  './image/Буйволчок.jpg',
  './image/Буйвольер.jpg',
  './image/Ведрозд.jpg',
  './image/Верблюдо.jpg',
  './image/Веслон.jpg',
  './image/Веслошадь.jpg',
  './image/Вомбатарейка.jpg',
  './image/Вомбатон.jpg',
  './image/Вомбатут.jpg',
  './image/Воронасос.jpg',
  './image/Воронаушники.jpg',
  './image/Выдракетка.jpg',
  './image/Выдрамка.jpg',
  './image/Галстукан.jpg',
  './image/Гекконтрабас.jpg',
  './image/Гекконфета.jpg',
  './image/Гитаракан.jpg',
  './image/Горак.jpg',
  './image/Гориллаваш.jpg',
  './image/Дельфиник.jpg',
  './image/Дорогазета.jpg',
  './image/Дятелевизор.jpg',
  './image/Дятелескоп.jpg',
  './image/Дятелефон.jpg',
  './image/Единорогонь.jpg',
  './image/Елкакаду.jpg',
  './image/Желев.jpg',
  './image/Заборангутан.jpg',
  './image/Зебраслет.jpg',
  './image/Зеркалось.jpg',
  './image/Зеркалошадь.jpg',
  './image/Игуананас.jpg',
  './image/Икраб.jpg',
  './image/Инжираф.jpg',
  './image/Кабанджо.jpg',
  './image/Кабанка.jpg',
  './image/Кабаня.jpg',
  './image/Кабачокунь.jpg',
  './image/Калошадь.jpg',
  './image/Кальмармелад.jpg',
  './image/Камерак.jpg',
  './image/Камышь.jpg',
  './image/Канистраус.jpg',
  './image/Капибарабан.jpg',
  './image/Капибаранка.jpg',
  './image/Капканарейка.jpg',
  './image/Каракалоша.jpg',
  './image/Каскарабей.jpg',
  './image/Каскат.jpg',
  './image/Кастрюлягушка.jpg',
  './image/Катушканчик.jpg',
  './image/Кашалотос.jpg',
  './image/Кенгурубанок.jpg',
  './image/Кенгурубашка.jpg',
  './image/Кенгуручка.jpg',
  './image/Кивилка.jpg',
  './image/Кинзаяц.jpg',
  './image/Клапанда.jpg',
  './image/Клапантера.jpg',
  './image/Клеверблюд.jpg',
  './image/Коалавка.jpg',
  './image/Кобрамка.jpg',
  './image/Кобраслет.jpg',
  './image/Козажигалка.jpg',
  './image/Кокосел.jpg',
  './image/Кокосуля.jpg',
  './image/Кокосьминог.jpg',
  './image/Комаракас.jpg',
  './image/Комаркер.jpg',
  './image/Комаршрутка.jpg',
  './image/Компастила.jpg',
  './image/Кондорога.jpg',
  './image/Коровагон.jpg',
  './image/Короваленок.jpg',
  './image/Коровареник.jpg',
  './image/Котвертка.jpg',
  './image/Кошкатулка.jpg',
  './image/Кошкаф.jpg',
  './image/Крабрикос.jpg',
  './image/Краскарабей.jpg',
  './image/Креслон.jpg',
  './image/Кротвертка.jpg',
  './image/Кроткрытка.jpg',
  './image/Крысамовар.jpg',
  './image/Крысамосвал.jpg',
  './image/Крысанки.jpg',
  './image/Кувшиншила.jpg',
  './image/Куклампа.jpg',
  './image/Кукушкатулка.jpg',
  './image/Кукушкаф.jpg',
  './image/Курткартошка.jpg',
  './image/Лавкашалот.jpg',
  './image/Ласкакалка.jpg',
  './image/Ласкала.jpg',
  './image/Ласкамейка.jpg',
  './image/Ласточканат.jpg',
  './image/Линзаяц.jpg',
  './image/Лисамовар.jpg',
  './image/Лисанки.jpg',
  './image/Лисапфир.jpg',
  './image/Лисачок.jpg',
  './image/Лососьминог.jpg',
  './image/Люстрак.jpg',
  './image/Люстраус.jpg',
  './image/Лягушкарандаш.jpg',
  './image/Лягушкатулка.jpg',
  './image/Лягушкачели.jpg',
  './image/Макакао.jpg',
  './image/Малинасос.jpg',
  './image/Манголубь.jpg',
  './image/Мартышкаф.jpg',
  './image/Маслон.jpg',
  './image/Медузабор.jpg',
  './image/Медузамок.jpg',
  './image/Миндальпака.jpg',
  './image/Мискарабей.jpg',
  './image/Молокобра.jpg',
  './image/Молотокунь.jpg',
  './image/Мраморж.jpg',
  './image/Мухалк.jpg',
  './image/Мухоморж.jpg',
  './image/Мухоморковь.jpg',
  './image/Носорогалик.jpg',
  './image/Озеробот.jpg',
  './image/Омаракас.jpg',
  './image/Ондатрамвай.jpg',
  './image/Опоссумка.jpg',
  './image/Орелка.jpg',
  './image/Осамокат.jpg',
  './image/Осапог.jpg',
  './image/Павлинейка.jpg',
  './image/Павлинза.jpg',
  './image/Пальмакароны.jpg',
  './image/Пеликанистра.jpg',
  './image/Пещерак.jpg',
  './image/Пикапибара.jpg',
  './image/Пиласточка.jpg',
  './image/Пингвиноград.jpg',
  './image/Пингвинт.jpg',
  './image/Пингвинтовка.jpg',
  './image/Пистолетяга.jpg',
  './image/Питоннель.jpg',
  './image/Питонометр.jpg',
  './image/Пиццапля.jpg',
  './image/Пиявкаска.jpg',
  './image/Поленот.jpg',
  './image/Попугайка.jpg',
  './image/Проекторел.jpg',
  './image/Пушкашалот.jpg',
  './image/Пчелавка.jpg',
  './image/Пчелазанья.jpg',
  './image/Пшенот.jpg',
  './image/Пылесосна.jpg',
  './image/Радугамак.jpg',
  './image/Редькамбала.jpg',
  './image/Рыбанан.jpg',
  './image/Самоваран.jpg',
  './image/Санкит.jpg',
  './image/Седлось.jpg',
  './image/Седлошадь.jpg',
  './image/Сенот.jpg',
  './image/Скаток.jpg',
  './image/Скверблюд.jpg',
  './image/Скрипкабан.jpg',
  './image/Собакалоша.jpg',
  './image/Собакапюшон.jpg',
  './image/Собакарандаш.jpg',
  './image/Совареник.jpg',
  './image/Соваренье.jpg',
  './image/Совата.jpg',
  './image/Совафля.jpg',
  './image/Соколесо.jpg',
  './image/Соколодец.jpg',
  './image/Соколокол.jpg',
  './image/Соломар.jpg',
  './image/Сорокактус.jpg',
  './image/Сосискат.jpg',
  './image/Стаканарейка.jpg',
  './image/Стрекозамок.jpg',
  './image/Сурикатер.jpg',
  './image/Сурикаток.jpg',
  './image/Сурикатушка.jpg',
  './image/Сусликра.jpg',
  './image/Сушимпанзе.jpg',
  './image/Тараканоэ.jpg',
  './image/Тараканьон.jpg',
  './image/Тетеревольвер.jpg',
  './image/Тигриб.jpg',
  './image/Тигрузовик.jpg',
  './image/Тигруша.jpg',
  './image/Туалетяга.jpg',
  './image/Туканоэ.jpg',
  './image/Тыкваза.jpg',
  './image/Тыкварежка.jpg',
  './image/Тюльпанда.jpg',
  './image/Тюльпантера.jpg',
  './image/Улиткамера.jpg',
  './image/Улиткапуста.jpg',
  './image/Улиткарета.jpg',
  './image/Уткарета.jpg',
  './image/Уткарьер.jpg',
  './image/Утконосок.jpg',
  './image/Фартукан.jpg',
  './image/Филинейка.jpg',
  './image/Филинза.jpg',
  './image/Флакондор.jpg',
  './image/Фламингорох.jpg',
  './image/Хлебедь.jpg',
  './image/Хомякорь.jpg',
  './image/Цапляж.jpg',
  './image/Цыпленокно.jpg',
  './image/Чайканьон.jpg',
  './image/Чайкатапульта.jpg',
  './image/Чайникра.jpg',
  './image/Черепахалат.jpg',
  './image/Шапкарп.jpg',
  './image/Шашкит.jpg',
  './image/Шлакоблокунь.jpg',
  './image/Шлемур.jpg',
  './image/Шляпанда.jpg',
  './image/Шмельница.jpg',
  './image/Щукалейдоскоп.jpg',
  './image/Щуканьон.jpg',
  './image/Щукарета.jpg',
  './image/Яблокоза.jpg'
];

/* ============ INSTALL ============ */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())   // не ждём закрытия вкладок
  );
});

/* ============ ACTIVATE ============ */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim()) // сразу берём контроль над страницами
  );
});

/* ============ FETCH ============ */
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = event.request.url;
  const dest = event.request.destination;

  // HTML, JS, CSS, manifest → Network First (всегда свежие)
  const isNetworkFirst =
    event.request.mode === 'navigate' ||
    dest === 'script' ||
    dest === 'style' ||
    dest === 'document' ||
    url.endsWith('manifest.json') ||
    url.endsWith('/');

  if (isNetworkFirst) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html')))
    );
    return;
  }

  // Остальное (иконки и т.п.) → Cache First
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
    })
  );
});
