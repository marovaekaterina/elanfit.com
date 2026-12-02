// ==========================================================
// Elanfit — скрипты сайта.
// Подключается в конце каждой страницы:  <script src="js/main.js" defer></script>
// Новую функциональность добавляй отдельной функцией ниже
// и вызывай её внутри init().
// ==========================================================

// --- Год в подвале ---
function initYear() {
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}

// --- Кнопка «Показать ещё» на странице тренеров ---
// Скрытые карточки помечены атрибутом hidden. По клику показываем следующие 4.
function initLoadMore() {
  var button = document.querySelector('[data-load-more]');
  var list = document.querySelector('[data-load-more-list]');
  if (!button || !list) return;

  var STEP = 4;

  function hiddenItems() {
    return list.querySelectorAll('[hidden]');
  }

  // если скрытых карточек нет, кнопка не нужна
  if (!hiddenItems().length) button.hidden = true;

  button.addEventListener('click', function () {
    var items = hiddenItems();
    for (var i = 0; i < Math.min(STEP, items.length); i++) {
      items[i].hidden = false;
    }
    if (!hiddenItems().length) button.hidden = true;
  });
}

// --- Яндекс Карта (JS API) ---
// 1. Вставь свой ключ ниже (кабинет разработчика → ключ «JavaScript API и HTTP Геокодер»).
// 2. На странице должен быть блок <div data-map data-address="Город, улица, дом">.
// API подключается только на тех страницах, где такой блок есть.
var YANDEX_MAPS_KEY = 'ВАШ_API_КЛЮЧ';

function initMap() {
  var el = document.querySelector('[data-map]');
  if (!el) return;

  var address = el.getAttribute('data-address') || '';
  var defaultCenter = [56.129, 40.407]; // запасной центр — Владимир

  var script = document.createElement('script');
  script.src = 'https://api-maps.yandex.ru/2.1/?apikey=' + YANDEX_MAPS_KEY + '&lang=ru_RU';

  script.onload = function () {
    if (typeof ymaps === 'undefined') return;

    ymaps.ready(function () {
      el.innerHTML = ''; // убираем запасную картинку

      var map = new ymaps.Map(el, {
        center: defaultCenter,
        zoom: 16,
        controls: ['zoomControl']
      });
      map.behaviors.disable('scrollZoom'); // колесо мыши прокручивает страницу, а не карту

      // По адресу находим координаты и ставим метку
      ymaps.geocode(address, { results: 1 }).then(function (res) {
        var found = res.geoObjects.get(0);
        if (!found) return;
        var coords = found.geometry.getCoordinates();
        map.setCenter(coords);
        map.geoObjects.add(new ymaps.Placemark(coords, { balloonContent: address }));
      });
    });
  };

  // если API не загрузился — остаётся запасная картинка
  document.head.appendChild(script);
}

// --- Сюда добавляй новые функции, например:
// function initSlider() { ... }
// function initModal() { ... }

function init() {
  initYear();
  initLoadMore();
  initMap();
  // initSlider();
  // initModal();
}

init();
