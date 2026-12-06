// год в подвале
function initYear() {
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}

// Кнопка «Показать ещё» на странице тренеров
// Скрытые карточки помечены атрибутом hidden. По клику показываются следующие 4.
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

function initYear() {
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}



// сюда добавлять новые функции


// Яндекс Карта
function initMap() {
  var mapEl = document.getElementById('map');
  if (!mapEl || typeof ymaps === 'undefined') return; // нет блока или API не загрузился

  ymaps.ready(function () {
    var coords = [56.142135, 40.402610]; // КООРДИНАТЫ потом менять здесь!!!!Ё!!!

    var map = new ymaps.Map('map', {
      center: coords,
      zoom: 16,
      controls: ['zoomControl']
    });

    map.behaviors.disable('scrollZoom');

    map.geoObjects.add(new ymaps.Placemark(coords, {
      balloonContent: 'г. Владимир, ул. Кирова, 27/2'
    }));
  });
}

function init() {
  initYear();
  initLoadMore();
  initMap();
}

init();