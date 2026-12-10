(function () {
  "use strict";

  /* ---------- зоны территории: переключают фото и подпись ---------- */
  var zoneBox = document.querySelector("[data-zones]");
  if (zoneBox) {
    var zonePhoto = zoneBox.querySelector("[data-zone-photo]");
    var zoneName = zoneBox.querySelector("[data-zone-name]");
    var zoneText = zoneBox.querySelector("[data-zone-text]");
    var zoneBtns = Array.prototype.slice.call(zoneBox.querySelectorAll("[data-zone]"));
    var zonesData = [
      { name: "В работе", text: "BMW M4 в цеху: подъёмник, диагностика, ремонт", src: "assets/hero.webp", alt: "BMW M4 в цеху GT Service" },
      { name: "Фасад", text: "Немировича-Данченко, 15: вывеска, режим 10–19, телефон", src: "assets/zone-facade.webp", alt: "Фасад GT Service с вывеской и режимом работы" },
      { name: "Двор", text: "Въезд, парковка и машины клиентов", src: "assets/zone-yard.webp", alt: "Двор GT Service на Немировича-Данченко, 15" },
      { name: "Цех", text: "Несколько подъёмников, машины в работе", src: "assets/zone-box.webp", alt: "Цех GT Service с подъёмниками и машинами" },
      { name: "Ходовая", text: "BMW X3 на подъёмнике: подвеска и тормоза", src: "assets/zone-lift.webp", alt: "BMW X3 на подъёмнике в GT Service" },
      { name: "Сложный ремонт", text: "Разобранный передок: сложный ремонт и диагностика", src: "assets/zone-crash.webp", alt: "BMW M4 после ДТП в ремонте" },
      { name: "Прототип", text: "Раллийный прототип в цеху – уровень мастеров", src: "assets/zone-proto.webp", alt: "Раллийный прототип в цеху GT Service" },
      { name: "Тюнинг", text: "Can-Am на прицепе: внедорожная подготовка и тюнинг", src: "assets/zone-tuning.webp", alt: "Квадроцикл Can-Am на прицепе у GT Service" }
    ];
    var zoneCurrent = 0;
    var zoneTimer = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function paintZone(i) {
      var z = zonesData[i];
      if (!z || i === zoneCurrent) return;
      zoneCurrent = i;
      if (zoneName) zoneName.textContent = z.name;
      if (zoneText) zoneText.textContent = z.text;
      zoneBtns.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === i)); });

      if (!zonePhoto) return;
      zonePhoto.classList.add("is-swap");
      window.setTimeout(function () {
        zonePhoto.src = z.src;
        zonePhoto.alt = z.alt;
        var done = function () { zonePhoto.classList.remove("is-swap"); };
        if (zonePhoto.decode) { zonePhoto.decode().then(done).catch(done); } else { done(); }
      }, reduce ? 0 : 160);
    }

    function stopZones() { if (zoneTimer) { clearInterval(zoneTimer); zoneTimer = null; } }
    function startZones() {
      if (reduce) return;
      stopZones();
      zoneTimer = setInterval(function () { paintZone((zoneCurrent + 1) % zonesData.length); }, 5200);
    }

    zoneBtns.forEach(function (b, i) {
      b.addEventListener("click", function () { stopZones(); paintZone(i); });
      b.addEventListener("pointerenter", function () { stopZones(); paintZone(i); });
    });
    zoneBox.addEventListener("focusin", stopZones);
    startZones();
  }

  /* ---------- отзывы-открытки ---------- */
  var ts = document.querySelector("[data-ts]");
  if (ts) {
    var tsCards = Array.prototype.slice.call(ts.querySelectorAll("[data-ts-card]"));

    tsCards.forEach(function (card) {
      var btn = card.querySelector("[data-ts-toggle]");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var open = card.classList.contains("is-open");
        tsCards.forEach(function (other) {
          other.classList.remove("is-open");
          var ob = other.querySelector("[data-ts-toggle]");
          if (ob) ob.setAttribute("aria-expanded", "false");
        });
        if (!open) {
          card.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    if ("IntersectionObserver" in window) {
      var tsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            tsObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      tsCards.forEach(function (card) { tsObserver.observe(card); });
    } else {
      tsCards.forEach(function (card) { card.classList.add("is-in"); });
    }
  }

  /* ---------- нижняя панель: показываем после первого экрана ---------- */
  var dock = document.querySelector(".dock");
  if (dock) {
    var hero = document.querySelector(".hero");
    if (hero && "IntersectionObserver" in window) {
      var dockObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          dock.classList.toggle("is-on", !entry.isIntersecting);
        });
      }, { threshold: 0.12 });
      dockObserver.observe(hero);
    } else {
      dock.classList.add("is-on");
    }
  }

})();
