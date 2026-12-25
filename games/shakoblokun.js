import {
  state, content, timerDisplay, startBtn, closeBtn,
  rand, signalStart, signalEnd,
  showModalButtons, closeOverlay
} from '../app.js';

export const META = {
  label: 'Шлакоблокунь',
  time: 30,
  points: 1,
  words: [
    { word: 'АБРИКОСУЛЯ', image: 'image/Абрикосуля.jpg' },
    { word: 'АИСТОЛ', image: 'image/Аистол.jpg' },
    { word: 'АИСТУЛ', image: 'image/Аистул.jpg' },
    { word: 'АККУМУЛЯТОРЕЛ', image: 'image/Аккумуляторел.jpg' },
    { word: 'АКУЛАБИРИНТ', image: 'image/Акулабиринт.jpg' },
    { word: 'АКУЛАСТИК', image: 'image/Акуластик.jpg' },
    { word: 'АЛЛИГАТОРТ', image: 'image/Аллигаторт.jpg' },
    { word: 'АЛЬБАТРОСТЬ', image: 'image/Альбатрость.jpg' },
    { word: 'АМБАРАН', image: 'image/Амбаран.jpg' },
    { word: 'АМБАРСУК', image: 'image/Амбарсук.jpg' },
    { word: 'АНТИЛОПАТА', image: 'image/Антилопата.jpg' },
    { word: 'АПЕЛЬСИНИЦА', image: 'image/Апельсиница.jpg' },
    { word: 'АРБУЗЕЛ', image: 'image/Арбузел.jpg' },
    { word: 'АРФАЗАН', image: 'image/Арфазан.jpg' },
    { word: 'АТЛАСТОЧКА', image: 'image/Атласточка.jpg' },
    { word: 'БАБОЧКАМЕНЬ', image: 'image/Бабочкамень.jpg' },
    { word: 'БАБОЧКАНИСТРА', image: 'image/Бабочканистра.jpg' },
    { word: 'БАБОЧКАСКА', image: 'image/Бабочкаска.jpg' },
    { word: 'БАКУЛА', image: 'image/Бакула.jpg' },
    { word: 'БАЛКОНДОР', image: 'image/Балкондор.jpg' },
    { word: 'БАНАНАС', image: 'image/Бананас.jpg' },
    { word: 'БАОБАБОЧКА', image: 'image/Баобабочка.jpg' },
    { word: 'БАРАБАНАН', image: 'image/Барабанан.jpg' },
    { word: 'БАРАНАНАС', image: 'image/Барананас.jpg' },
    { word: 'БАШМАКАКА', image: 'image/Башмакака.jpg' },
    { word: 'БЕГЕМОТОР', image: 'image/Бегемотор.jpg' },
    { word: 'БЕГЕМОТОЦИКЛ', image: 'image/Бегемотоцикл.jpg' },
    { word: 'БЕГЕМОТЫГА', image: 'image/Бегемотыга.jpg' },
    { word: 'БЕЗЕБРА', image: 'image/Безебра.jpg' },
    { word: 'БЕЛКАЗАН', image: 'image/Белказан.jpg' },
    { word: 'БЕЛКАРТА', image: 'image/Белкарта.jpg' },
    { word: 'БИЗОНТ', image: 'image/Бизонт.jpg' },
    { word: 'БОБРЕВНО', image: 'image/Бобревно.jpg' },
    { word: 'БОБРУЧ', image: 'image/Бобруч.jpg' },
    { word: 'БОГОМОЛНИЯ', image: 'image/Богомолния.jpg' },
    { word: 'БОГОМОЛОТОК', image: 'image/Богомолоток.jpg' },
    { word: 'БОГОМОЛЬБЕРТ', image: 'image/Богомольберт.jpg' },
    { word: 'БОКАЛЬМАР', image: 'image/Бокальмар.jpg' },
    { word: 'БРАСЛЕТЯГА', image: 'image/Браслетяга.jpg' },
    { word: 'БРЕВНОСОРОГ', image: 'image/Бревносорог.jpg' },
    { word: 'БУЙВОЛАН', image: 'image/Буйволан.jpg' },
    { word: 'БУЙВОЛЧОК', image: 'image/Буйволчок.jpg' },
    { word: 'БУЙВОЛЬЕР', image: 'image/Буйвольер.jpg' },
    { word: 'ВЕДРОЗД', image: 'image/Ведрозд.jpg' },
    { word: 'ВЕРБЛЮДО', image: 'image/Верблюдо.jpg' },
    { word: 'ВЕСЛОН', image: 'image/Веслон.jpg' },
    { word: 'ВЕСЛОШАДЬ', image: 'image/Веслошадь.jpg' },
    { word: 'ВОМБАТАРЕЙКА', image: 'image/Вомбатарейка.jpg' },
    { word: 'ВОМБАТОН', image: 'image/Вомбатон.jpg' },
    { word: 'ВОМБАТУТ', image: 'image/Вомбатут.jpg' },
    { word: 'ВОРОНАСОС', image: 'image/Воронасос.jpg' },
    { word: 'ВОРОНАУШНИКИ', image: 'image/Воронаушники.jpg' },
    { word: 'ВЫДРАКЕТКА', image: 'image/Выдракетка.jpg' },
    { word: 'ВЫДРАМКА', image: 'image/Выдрамка.jpg' },
    { word: 'ГАЛСТУКАН', image: 'image/Галстукан.jpg' },
    { word: 'ГЕККОНТРАБАС', image: 'image/Гекконтрабас.jpg' },
    { word: 'ГЕККОНФЕТА', image: 'image/Гекконфета.jpg' },
    { word: 'ГИТАРАКАН', image: 'image/Гитаракан.jpg' },
    { word: 'ГОРАК', image: 'image/Горак.jpg' },
    { word: 'ГОРИЛЛАВАШ', image: 'image/Гориллаваш.jpg' },
    { word: 'ДЕЛЬФИНИК', image: 'image/Дельфиник.jpg' },
    { word: 'ДОРОГАЗЕТА', image: 'image/Дорогазета.jpg' },
    { word: 'ДЯТЕЛЕВИЗОР', image: 'image/Дятелевизор.jpg' },
    { word: 'ДЯТЕЛЕСКОП', image: 'image/Дятелескоп.jpg' },
    { word: 'ДЯТЕЛЕФОН', image: 'image/Дятелефон.jpg' },
    { word: 'ЕДИНОРОГОНЬ', image: 'image/Единорогонь.jpg' },
    { word: 'ЕЛКАКАДУ', image: 'image/Елкакаду.jpg' },
    { word: 'ЖЕЛЕВ', image: 'image/Желев.jpg' },
    { word: 'ЗАБОРАНГУТАН', image: 'image/Заборангутан.jpg' },
    { word: 'ЗЕБРАСЛЕТ', image: 'image/Зебраслет.jpg' },
    { word: 'ЗЕРКАЛОСЬ', image: 'image/Зеркалось.jpg' },
    { word: 'ЗЕРКАЛОШАДЬ', image: 'image/Зеркалошадь.jpg' },
    { word: 'ИГУАНАНАС', image: 'image/Игуананас.jpg' },
    { word: 'ИКРАБ', image: 'image/Икраб.jpg' },
    { word: 'ИНЖИРАФ', image: 'image/Инжираф.jpg' },
    { word: 'КАБАНДЖО', image: 'image/Кабанджо.jpg' },
    { word: 'КАБАНКА', image: 'image/Кабанка.jpg' },
    { word: 'КАБАНЯ', image: 'image/Кабаня.jpg' },
    { word: 'КАБАЧОКУНЬ', image: 'image/Кабачокунь.jpg' },
    { word: 'КАЛОШАДЬ', image: 'image/Калошадь.jpg' },
    { word: 'КАЛЬМАРМЕЛАД', image: 'image/Кальмармелад.jpg' },
    { word: 'КАМЕРАК', image: 'image/Камерак.jpg' },
    { word: 'КАМЫШЬ', image: 'image/Камышь.jpg' },
    { word: 'КАНИСТРАУС', image: 'image/Канистраус.jpg' },
    { word: 'КАПИБАРАБАН', image: 'image/Капибарабан.jpg' },
    { word: 'КАПИБАРАНКА', image: 'image/Капибаранка.jpg' },
    { word: 'КАПКАНАРЕЙКА', image: 'image/Капканарейка.jpg' },
    { word: 'КАРАКАЛОША', image: 'image/Каракалоша.jpg' },
    { word: 'КАСКАРАБЕЙ', image: 'image/Каскарабей.jpg' },
    { word: 'КАСКАТ', image: 'image/Каскат.jpg' },
    { word: 'КАСТРЮЛЯГУШКА', image: 'image/Кастрюлягушка.jpg' },
    { word: 'КАТУШКАНЧИК', image: 'image/Катушканчик.jpg' },
    { word: 'КАШАЛОТОС', image: 'image/Кашалотос.jpg' },
    { word: 'КЕНГУРУБАНОК', image: 'image/Кенгурубанок.jpg' },
    { word: 'КЕНГУРУБАШКА', image: 'image/Кенгурубашка.jpg' },
    { word: 'КЕНГУРУЧКА', image: 'image/Кенгуручка.jpg' },
    { word: 'КИВИЛКА', image: 'image/Кивилка.jpg' },
    { word: 'КИНЗАЯЦ', image: 'image/Кинзаяц.jpg' },
    { word: 'КЛАПАНДА', image: 'image/Клапанда.jpg' },
    { word: 'КЛАПАНТЕРА', image: 'image/Клапантера.jpg' },
    { word: 'КЛЕВЕРБЛЮД', image: 'image/Клеверблюд.jpg' },
    { word: 'КОАЛАВКА', image: 'image/Коалавка.jpg' },
    { word: 'КОБРАМКА', image: 'image/Кобрамка.jpg' },
    { word: 'КОБРАСЛЕТ', image: 'image/Кобраслет.jpg' },
    { word: 'КОЗАЖИГАЛКА', image: 'image/Козажигалка.jpg' },
    { word: 'КОКОСЕЛ', image: 'image/Кокосел.jpg' },
    { word: 'КОКОСУЛЯ', image: 'image/Кокосуля.jpg' },
    { word: 'КОКОСЬМИНОГ', image: 'image/Кокосьминог.jpg' },
    { word: 'КОМАРАКАС', image: 'image/Комаракас.jpg' },
    { word: 'КОМАРКЕР', image: 'image/Комаркер.jpg' },
    { word: 'КОМАРШРУТКА', image: 'image/Комаршрутка.jpg' },
    { word: 'КОМПАСТИЛА', image: 'image/Компастила.jpg' },
    { word: 'КОНДОРОГА', image: 'image/Кондорога.jpg' },
    { word: 'КОРОВАГОН', image: 'image/Коровагон.jpg' },
    { word: 'КОРОВАЛЕНОК', image: 'image/Короваленок.jpg' },
    { word: 'КОРОВАРЕНИК', image: 'image/Коровареник.jpg' },
    { word: 'КОТВЕРТКА', image: 'image/Котвертка.jpg' },
    { word: 'КОШКАТУЛКА', image: 'image/Кошкатулка.jpg' },
    { word: 'КОШКАФ', image: 'image/Кошкаф.jpg' },
    { word: 'КРАБРИКОС', image: 'image/Крабрикос.jpg' },
    { word: 'КРАСКАРАБЕЙ', image: 'image/Краскарабей.jpg' },
    { word: 'КРЕСЛОН', image: 'image/Креслон.jpg' },
    { word: 'КРОТВЕРТКА', image: 'image/Кротвертка.jpg' },
    { word: 'КРОТКРЫТКА', image: 'image/Кроткрытка.jpg' },
    { word: 'КРЫСАМОВАР', image: 'image/Крысамовар.jpg' },
    { word: 'КРЫСАМОСВАЛ', image: 'image/Крысамосвал.jpg' },
    { word: 'КРЫСАНКИ', image: 'image/Крысанки.jpg' },
    { word: 'КУВШИНШИЛА', image: 'image/Кувшиншила.jpg' },
    { word: 'КУКЛАМПА', image: 'image/Куклампа.jpg' },
    { word: 'КУКУШКАТУЛКА', image: 'image/Кукушкатулка.jpg' },
    { word: 'КУКУШКАФ', image: 'image/Кукушкаф.jpg' },
    { word: 'КУРТКАРТОШКА', image: 'image/Курткартошка.jpg' },
    { word: 'ЛАВКАШАЛОТ', image: 'image/Лавкашалот.jpg' },
    { word: 'ЛАСКАКАЛКА', image: 'image/Ласкакалка.jpg' },
    { word: 'ЛАСКАЛА', image: 'image/Ласкала.jpg' },
    { word: 'ЛАСКАМЕЙКА', image: 'image/Ласкамейка.jpg' },
    { word: 'ЛАСТОЧКАНАТ', image: 'image/Ласточканат.jpg' },
    { word: 'ЛИНЗАЯЦ', image: 'image/Линзаяц.jpg' },
    { word: 'ЛИСАМОВАР', image: 'image/Лисамовар.jpg' },
    { word: 'ЛИСАНКИ', image: 'image/Лисанки.jpg' },
    { word: 'ЛИСАПФИР', image: 'image/Лисапфир.jpg' },
    { word: 'ЛИСАЧОК', image: 'image/Лисачок.jpg' },
    { word: 'ЛОСОСЬМИНОГ', image: 'image/Лососьминог.jpg' },
    { word: 'ЛЮСТРАК', image: 'image/Люстрак.jpg' },
    { word: 'ЛЮСТРАУС', image: 'image/Люстраус.jpg' },
    { word: 'ЛЯГУШКАРАНДАШ', image: 'image/Лягушкарандаш.jpg' },
    { word: 'ЛЯГУШКАТУЛКА', image: 'image/Лягушкатулка.jpg' },
    { word: 'ЛЯГУШКАЧЕЛИ', image: 'image/Лягушкачели.jpg' },
    { word: 'МАКАКАО', image: 'image/Макакао.jpg' },
    { word: 'МАЛИНАСОС', image: 'image/Малинасос.jpg' },
    { word: 'МАНГОЛУБЬ', image: 'image/Манголубь.jpg' },
    { word: 'МАРТЫШКАФ', image: 'image/Мартышкаф.jpg' },
    { word: 'МАСЛОН', image: 'image/Маслон.jpg' },
    { word: 'МЕДУЗАБОР', image: 'image/Медузабор.jpg' },
    { word: 'МЕДУЗАМОК', image: 'image/Медузамок.jpg' },
    { word: 'МИНДАЛЬПАКА', image: 'image/Миндальпака.jpg' },
    { word: 'МИСКАРАБЕЙ', image: 'image/Мискарабей.jpg' },
    { word: 'МОЛОКОБРА', image: 'image/Молокобра.jpg' },
    { word: 'МОЛОТОКУНЬ', image: 'image/Молотокунь.jpg' },
    { word: 'МРАМОРЖ', image: 'image/Мраморж.jpg' },
    { word: 'МУХАЛК', image: 'image/Мухалк.jpg' },
    { word: 'МУХОМОРЖ', image: 'image/Мухоморж.jpg' },
    { word: 'МУХОМОРКОВЬ', image: 'image/Мухоморковь.jpg' },
    { word: 'НОСОРОГАЛИК', image: 'image/Носорогалик.jpg' },
    { word: 'ОЗЕРОБОТ', image: 'image/Озеробот.jpg' },
    { word: 'ОМАРАКАС', image: 'image/Омаракас.jpg' },
    { word: 'ОНДАТРАМВАЙ', image: 'image/Ондатрамвай.jpg' },
    { word: 'ОПОССУМКА', image: 'image/Опоссумка.jpg' },
    { word: 'ОРЕЛКА', image: 'image/Орелка.jpg' },
    { word: 'ОСАМОКАТ', image: 'image/Осамокат.jpg' },
    { word: 'ОСАПОГ', image: 'image/Осапог.jpg' },
    { word: 'ПАВЛИНЕЙКА', image: 'image/Павлинейка.jpg' },
    { word: 'ПАВЛИНЗА', image: 'image/Павлинза.jpg' },
    { word: 'ПАЛЬМАКАРОНЫ', image: 'image/Пальмакароны.jpg' },
    { word: 'ПЕЛИКАНИСТРА', image: 'image/Пеликанистра.jpg' },
    { word: 'ПЕЩЕРАК', image: 'image/Пещерак.jpg' },
    { word: 'ПИКАПИБАРА', image: 'image/Пикапибара.jpg' },
    { word: 'ПИЛАСТОЧКА', image: 'image/Пиласточка.jpg' },
    { word: 'ПИНГВИНОГРАД', image: 'image/Пингвиноград.jpg' },
    { word: 'ПИНГВИНТ', image: 'image/Пингвинт.jpg' },
    { word: 'ПИНГВИНТОВКА', image: 'image/Пингвинтовка.jpg' },
    { word: 'ПИСТОЛЕТЯГА', image: 'image/Пистолетяга.jpg' },
    { word: 'ПИТОННЕЛЬ', image: 'image/Питоннель.jpg' },
    { word: 'ПИТОНОМЕТР', image: 'image/Питонометр.jpg' },
    { word: 'ПИЦЦАПЛЯ', image: 'image/Пиццапля.jpg' },
    { word: 'ПИЯВКАСКА', image: 'image/Пиявкаска.jpg' },
    { word: 'ПОЛЕНОТ', image: 'image/Поленот.jpg' },
    { word: 'ПОПУГАЙКА', image: 'image/Попугайка.jpg' },
    { word: 'ПРОЕКТОРЕЛ', image: 'image/Проекторел.jpg' },
    { word: 'ПУШКАШАЛОТ', image: 'image/Пушкашалот.jpg' },
    { word: 'ПЧЕЛАВКА', image: 'image/Пчелавка.jpg' },
    { word: 'ПЧЕЛАЗАНЬЯ', image: 'image/Пчелазанья.jpg' },
    { word: 'ПШЕНОТ', image: 'image/Пшенот.jpg' },
    { word: 'ПЫЛЕСОСНА', image: 'image/Пылесосна.jpg' },
    { word: 'РАДУГАМАК', image: 'image/Радугамак.jpg' },
    { word: 'РЕДЬКАМБАЛА', image: 'image/Редькамбала.jpg' },
    { word: 'РЫБАНАН', image: 'image/Рыбанан.jpg' },
    { word: 'САМОВАРАН', image: 'image/Самоваран.jpg' },
    { word: 'САНКИТ', image: 'image/Санкит.jpg' },
    { word: 'СЕДЛОСЬ', image: 'image/Седлось.jpg' },
    { word: 'СЕДЛОШАДЬ', image: 'image/Седлошадь.jpg' },
    { word: 'СЕНОТ', image: 'image/Сенот.jpg' },
    { word: 'СКАТОК', image: 'image/Скаток.jpg' },
    { word: 'СКВЕРБЛЮД', image: 'image/Скверблюд.jpg' },
    { word: 'СКРИПКАБАН', image: 'image/Скрипкабан.jpg' },
    { word: 'СОБАКАЛОША', image: 'image/Собакалоша.jpg' },
    { word: 'СОБАКАПЮШОН', image: 'image/Собакапюшон.jpg' },
    { word: 'СОБАКАРАНДАШ', image: 'image/Собакарандаш.jpg' },
    { word: 'СОВАРЕНИК', image: 'image/Совареник.jpg' },
    { word: 'СОВАРЕНЬЕ', image: 'image/Соваренье.jpg' },
    { word: 'СОВАТА', image: 'image/Совата.jpg' },
    { word: 'СОВАФЛЯ', image: 'image/Совафля.jpg' },
    { word: 'СОКОЛЕСО', image: 'image/Соколесо.jpg' },
    { word: 'СОКОЛОДЕЦ', image: 'image/Соколодец.jpg' },
    { word: 'СОКОЛОКОЛ', image: 'image/Соколокол.jpg' },
    { word: 'СОЛОМАР', image: 'image/Соломар.jpg' },
    { word: 'СОРОКАКТУС', image: 'image/Сорокактус.jpg' },
    { word: 'СОСИСКАТ', image: 'image/Сосискат.jpg' },
    { word: 'СТАКАНАРЕЙКА', image: 'image/Стаканарейка.jpg' },
    { word: 'СТРЕКОЗАМОК', image: 'image/Стрекозамок.jpg' },
    { word: 'СУРИКАТЕР', image: 'image/Сурикатер.jpg' },
    { word: 'СУРИКАТОК', image: 'image/Сурикаток.jpg' },
    { word: 'СУРИКАТУШКА', image: 'image/Сурикатушка.jpg' },
    { word: 'СУСЛИКРА', image: 'image/Сусликра.jpg' },
    { word: 'СУШИМПАНЗЕ', image: 'image/Сушимпанзе.jpg' },
    { word: 'ТАРАКАНОЭ', image: 'image/Тараканоэ.jpg' },
    { word: 'ТАРАКАНЬОН', image: 'image/Тараканьон.jpg' },
    { word: 'ТЕТЕРЕВОЛЬВЕР', image: 'image/Тетеревольвер.jpg' },
    { word: 'ТИГРИБ', image: 'image/Тигриб.jpg' },
    { word: 'ТИГРУЗОВИК', image: 'image/Тигрузовик.jpg' },
    { word: 'ТИГРУША', image: 'image/Тигруша.jpg' },
    { word: 'ТУАЛЕТЯГА', image: 'image/Туалетяга.jpg' },
    { word: 'ТУКАНОЭ', image: 'image/Туканоэ.jpg' },
    { word: 'ТЫКВАЗА', image: 'image/Тыкваза.jpg' },
    { word: 'ТЫКВАРЕЖКА', image: 'image/Тыкварежка.jpg' },
    { word: 'ТЮЛЬПАНДА', image: 'image/Тюльпанда.jpg' },
    { word: 'ТЮЛЬПАНТЕРА', image: 'image/Тюльпантера.jpg' },
    { word: 'УЛИТКАМЕРА', image: 'image/Улиткамера.jpg' },
    { word: 'УЛИТКАПУСТА', image: 'image/Улиткапуста.jpg' },
    { word: 'УЛИТКАРЕТА', image: 'image/Улиткарета.jpg' },
    { word: 'УТКАРЕТА', image: 'image/Уткарета.jpg' },
    { word: 'УТКАРЬЕР', image: 'image/Уткарьер.jpg' },
    { word: 'УТКОНОСОК', image: 'image/Утконосок.jpg' },
    { word: 'ФАРТУКАН', image: 'image/Фартукан.jpg' },
    { word: 'ФИЛИНЕЙКА', image: 'image/Филинейка.jpg' },
    { word: 'ФИЛИНЗА', image: 'image/Филинза.jpg' },
    { word: 'ФЛАКОНДОР', image: 'image/Флакондор.jpg' },
    { word: 'ФЛАМИНГОРОХ', image: 'image/Фламингорох.jpg' },
    { word: 'ХЛЕБЕДЬ', image: 'image/Хлебедь.jpg' },
    { word: 'ХОМЯКОРЬ', image: 'image/Хомякорь.jpg' },
    { word: 'ЦАПЛЯЖ', image: 'image/Цапляж.jpg' },
    { word: 'ЦЫПЛЕНОКНО', image: 'image/Цыпленокно.jpg' },
    { word: 'ЧАЙКАНЬОН', image: 'image/Чайканьон.jpg' },
    { word: 'ЧАЙКАТАПУЛЬТА', image: 'image/Чайкатапульта.jpg' },
    { word: 'ЧАЙНИКРА', image: 'image/Чайникра.jpg' },
    { word: 'ЧЕРЕПАХАЛАТ', image: 'image/Черепахалат.jpg' },
    { word: 'ШАПКАРП', image: 'image/Шапкарп.jpg' },
    { word: 'ШАШКИТ', image: 'image/Шашкит.jpg' },
    { word: 'ШЛАКОБЛОКУНЬ', image: 'image/Шлакоблокунь.jpg' },
    { word: 'ШЛЕМУР', image: 'image/Шлемур.jpg' },
    { word: 'ШЛЯПАНДА', image: 'image/Шляпанда.jpg' },
    { word: 'ШМЕЛЬНИЦА', image: 'image/Шмельница.jpg' },
    { word: 'ЩУКАЛЕЙДОСКОП', image: 'image/Щукалейдоскоп.jpg' },
    { word: 'ЩУКАНЬОН', image: 'image/Щуканьон.jpg' },
    { word: 'ЩУКАРЕТА', image: 'image/Щукарета.jpg' },
    { word: 'ЯБЛОКОЗА', image: 'image/Яблокоза.jpg' }
  ]
};

// === МЕХАНИЗМ НЕПОВТОРЯЮЩИХСЯ СЛОВ ===
let itemDeck = [];
let lastItem = null;

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getNextItem() {
  if (itemDeck.length === 0) {
    itemDeck = shuffle(META.words);
    if (itemDeck[0] === lastItem && itemDeck.length > 1) {
      [itemDeck[0], itemDeck[1]] = [itemDeck[1], itemDeck[0]];
    }
  }
  const item = itemDeck.pop();
  lastItem = item;
  return item;
}
// ======================================

let currentInput = [];
let activeIndex = 0;
let noEraserMode = false;

/* Открытие (модальное окно с правилами) */
export function open(currentGame) {
  currentGame.currentItem = getNextItem();

  content.innerHTML = `
    <div style="font-size: 1.05rem; font-weight: 600; color: #0d47a1; text-align: left; line-height: 1.5; margin-bottom: 15px;">
      Будет показан коллаж из двух объектов или персонажей, нужно назвать получившийся гибрид. Соедините два слова в одно так, чтобы конец первого совпадал с началом второго (например: шлакоблок + окунь = шлакоблокунь, спорткар + карась = спорткарась).
    </div>
    <div class="points" style="margin-top: 10px;">Баллы: ${META.points}</div>
  `;
  timerDisplay.classList.remove('hidden');
  timerDisplay.innerHTML = `<span class="timer-label">Время:</span> ${META.time}`;
  showModalButtons();
  startBtn.classList.remove('hidden');
  startBtn.onclick = () => start(currentGame);
  closeBtn.onclick = closeOverlay;
}

/* Старт (Обратный отсчет в модальном окне) */
function start(currentGame) {
  if (state.isRunning) return;
  state.isRunning = true;

  startBtn.classList.add('hidden');
  closeBtn.classList.add('hidden');
  timerDisplay.classList.add('hidden');

  let count = 3;
  content.innerHTML = `<div class="countdown">${count}</div>`;

  state.countdownInterval = setInterval(() => {
    count--;

    if (count === 2) {
      content.innerHTML = `<div class="countdown">2</div>`;
    } else if (count === 1) {
      content.innerHTML = `<div class="countdown">1</div>`;
    } else if (count === 0) {
      content.innerHTML = `<div class="countdown">Старт!</div>`;
      signalStart();
    } else if (count === -1) {
      clearInterval(state.countdownInterval);
      state.countdownInterval = null;
      launchGameScreen(currentGame);
    }
  }, 1000);
}

/* Открытие полноэкранной игры */
function launchGameScreen(currentGame) {
  document.getElementById('overlay').classList.add('hidden');

  let gameOverlay = document.getElementById('shakoblokun-overlay');
  if (!gameOverlay) {
    gameOverlay = document.createElement('div');
    gameOverlay.id = 'shakoblokun-overlay';
    gameOverlay.className = 'hidden';

    // НОВАЯ РАЗМЕТКА С КНОПКОЙ ЗАКРЫТЬ
    gameOverlay.innerHTML = `
      <div id="shako-topbar">
        <button id="shako-close-btn" class="btn red">Закрыть</button>
        <div id="shako-timer">60</div>
      </div>
      <div id="shako-content">
        <div id="shako-image-container">
          <img id="shako-image" src="" alt="Картинка">
        </div>
        <div id="shako-word-slots"></div>
      </div>
      
      <div id="shako-action-row">
        <div id="shako-message"></div>
        <button id="shako-next-btn" class="btn green">Дальше</button>
      </div>

      <div id="shako-keyboard"></div>
    `;
    document.body.appendChild(gameOverlay);
  }

  const overlay = document.getElementById('shakoblokun-overlay');
  overlay.classList.remove('hidden');

  initGameLogic(currentGame);
}

/* Логика самой игры */
function initGameLogic(currentGame) {
  const item = currentGame?.currentItem;
  if (!item || !item.word) {
    console.error('Шлакоблокунь: нет слова!', currentGame);
    return;
  }

  const currentWord = item.word;
  const currentImage = item.image;
  const wordLen = currentWord.length;

  currentInput = Array(wordLen).fill('');
  activeIndex = 0;

  const isNoEraser = currentGame.hardMode && currentGame.hardMode.text === 'Запрещено использовать кнопку стирания.';
  noEraserMode = isNoEraser;

  const nextBtn = document.getElementById('shako-next-btn');
  nextBtn.style.display = 'none';
  nextBtn.textContent = 'Дальше';

  const imgEl = document.getElementById('shako-image');
  imgEl.src = encodeURI(currentImage);
  imgEl.style.display = 'block';
  imgEl.style.visibility = 'visible';
  imgEl.onerror = () => { imgEl.style.display = 'none'; };

  if (currentGame.hardMode && currentGame.hardMode.text === 'Картинка будет показана только 5 секунд.') {
    setTimeout(() => {
      imgEl.style.visibility = 'hidden';
    }, 5000);
  }

  const slotsContainer = document.getElementById('shako-word-slots');
  const keyboardContainer = document.getElementById('shako-keyboard');
  const messageEl = document.getElementById('shako-message');
  const timerEl = document.getElementById('shako-timer');
  const closeGameBtn = document.getElementById('shako-close-btn'); // Новая кнопка

  messageEl.textContent = '';
  messageEl.style.color = '';
  slotsContainer.innerHTML = '';
  keyboardContainer.innerHTML = '';

  for (let i = 0; i < wordLen; i++) {
    const slot = document.createElement('div');
    slot.className = 'shako-slot';
    slot.dataset.index = i;
    slot.onclick = () => {
      if (noEraserMode) return;
      if (currentInput[i] !== '') {
        currentInput[i] = '';
      }
      activeIndex = i;
      updateSlots();
    };
    slotsContainer.appendChild(slot);
  }

  const rows = [
    'ЙЦУКЕНГШЩЗХЪ',
    'ФЫВАПРОЛДЖЭ',
    'ЯЧСМИТЬБЮ'
  ];

  rows.forEach((rowString, rowIndex) => {
    const rowDiv = document.createElement('div');
    rowDiv.className = 'shako-keyboard-row';

    if (rowIndex === 1) {
      rowDiv.style.paddingLeft = '4%';
      rowDiv.style.paddingRight = '4%';
    }

    rowString.split('').forEach(letter => {
      const key = document.createElement('button');
      key.className = 'shako-key';
      key.textContent = letter;
      key.onclick = () => handleKeyPress(letter);
      rowDiv.appendChild(key);
    });

    if (rowIndex === 2) {
      if (!isNoEraser) {
        const backspaceKey = document.createElement('button');
        backspaceKey.className = 'shako-key shako-key-backspace';
        backspaceKey.textContent = '⌫';
        backspaceKey.onclick = () => {
          if (currentInput[activeIndex] !== '') {
            currentInput[activeIndex] = '';
            updateSlots();
          } else if (activeIndex > 0) {
            activeIndex--;
            currentInput[activeIndex] = '';
            updateSlots();
          }
        };
        rowDiv.appendChild(backspaceKey);
      }
    }

    keyboardContainer.appendChild(rowDiv);
  });

  // Обработчик кнопки Закрыть в игре
  closeGameBtn.onclick = () => {
    endRound();
  };

  function handleKeyPress(letter) {
    let targetIndex = -1;
    if (currentInput[activeIndex] === '') {
      targetIndex = activeIndex;
    } else {
      targetIndex = currentInput.indexOf('');
    }

    if (targetIndex !== -1) {
      currentInput[targetIndex] = letter;
      activeIndex = targetIndex + 1;
      if (activeIndex >= wordLen) activeIndex = wordLen - 1;
      updateSlots();
    }
  }

  function updateSlots() {
    const slots = document.querySelectorAll('.shako-slot');
    slots.forEach((slot, index) => {
      slot.textContent = currentInput[index];
      slot.classList.remove('correct', 'wrong', 'active');

      if (index === activeIndex) {
        slot.classList.add('active');
      }
    });

    if (currentWord.length > 0 && currentInput.every(letter => letter !== '')) {
      checkWin();
    }
  }

  function checkWin() {
    const guess = currentInput.join('');
    const slots = document.querySelectorAll('.shako-slot');

    if (guess === currentWord) {
      slots.forEach(slot => slot.classList.add('correct'));
      messageEl.innerHTML = 'Правильно!';
      messageEl.style.color = '#2e7d32';
      nextBtn.textContent = 'Дальше';
      nextBtn.style.display = 'flex';

      clearInterval(state.timerInterval);
      state.timerInterval = null;
      signalStart();
    } else {
      if (isNoEraser) {
        slots.forEach(slot => slot.classList.add('wrong'));
        messageEl.innerHTML = 'Ошибка! Слово: ' + currentWord;
        messageEl.style.color = '#c62828';
        nextBtn.textContent = 'Завершить';
        nextBtn.style.display = 'flex';

        clearInterval(state.timerInterval);
        state.timerInterval = null;
        signalEnd();

        document.querySelectorAll('.shako-key').forEach(btn => btn.onclick = null);
      } else {
        slots.forEach(slot => slot.classList.add('wrong'));
        messageEl.textContent = 'Неправильно. Попробуйте еще раз!';
        messageEl.style.color = '#c62828';

        setTimeout(() => {
          slots.forEach(slot => slot.classList.remove('wrong'));
          messageEl.textContent = '';
        }, 1000);
      }
    }
  }

  nextBtn.onclick = () => {
    endRound();
  };

  let left = META.time;
  timerEl.textContent = left;
  timerEl.style.color = '#c62828';

  state.timerInterval = setInterval(() => {
    left--;
    timerEl.textContent = left;
    if (left <= 0) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      signalEnd();

      messageEl.innerHTML = 'Время вышло!<br>Слово: ' + currentWord;
      messageEl.style.color = '#c62828';
      nextBtn.textContent = 'Завершить';
      nextBtn.style.display = 'flex';

      document.querySelectorAll('.shako-key').forEach(btn => btn.onclick = null);
    }
  }, 1000);

  function endRound() {
    const overlay = document.getElementById('shakoblokun-overlay');
    if (overlay) overlay.classList.add('hidden');
    state.isRunning = false;
    clearInterval(state.timerInterval);
    state.timerInterval = null;

    startBtn.classList.remove('hidden');
    closeBtn.classList.remove('hidden');

    closeOverlay();
  }
}

export function cleanup() {
  clearInterval(state.timerInterval);
  state.timerInterval = null;
  state.isRunning = false;
  noEraserMode = false;

  const overlay = document.getElementById('shakoblokun-overlay');
  if (overlay) {
    overlay.classList.add('hidden');
    const msg = document.getElementById('shako-message');
    if (msg) msg.textContent = '';
  }
}
