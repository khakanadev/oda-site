/* O.D.A — общий скрипт макета: шапка, подвал, тема, карточки. */
(function () {
  const R = document.body.dataset.root || "";       // относительный путь до корня ("" или "../")
  const page = document.body.dataset.page || "";

  /* ---------- Тема ---------- */
  const THEME_KEY = "oda-theme";
  function getTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    document.querySelectorAll("[data-theme-label]").forEach(el => el.textContent = t === "dark" ? "Тёмная" : "Светлая");
  }
  setTheme(new URLSearchParams(location.search).get("theme") || getTheme() || "light");
  window.odaToggleTheme = () => setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");

  /* ---------- Иконки ---------- */
  const I = {
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    burger: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    moon: '<svg viewBox="0 0 24 24" style="width:16px;height:16px"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'
  };
  ODA.icons = I;

  /* ---------- Логотип ---------- */
  // Заменить на <img src="assets/img/logo-gold.svg"> когда будет файл логотипа.
  const logo = `<a href="${R}index.html" class="logo" aria-label="O.D.A — на главную">
      <img class="logo__img logo__img--light" src="${R}assets/img/logo-light.png" alt="O.D.A">
      <img class="logo__img logo__img--dark" src="${R}assets/img/logo-dark.png" alt="" aria-hidden="true">
      <span class="logo__sub">украшения с натуральными камнями</span></a>`;

  const navLeft = [
    ["catalog.html", "Каталог", "catalog"],
    ["stones.html", "Камни", "stones"],
    ["look.html", "Камень к образу", "look"]
  ];
  const navRight = [
    ["journal.html", "Статьи", "journal"],
    ["info.html", "О бренде", "info"]
  ];
  const link = ([h, t, k]) => `<a href="${R}${h}" class="${page === k ? "active" : ""}">${t}</a>`;
  const mobileNav = [...navLeft, ...navRight, ["promo.html", "Акции", "promo"]].map(link).join("");
  const headerLogo = `<a href="${R}index.html" class="logo" aria-label="O.D.A — на главную">
      <img class="logo__img logo__img--light" src="${R}assets/img/logo-light.png" alt="O.D.A">
      <img class="logo__img logo__img--dark" src="${R}assets/img/logo-dark.png" alt="" aria-hidden="true"></a>`;

  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `
    <header class="header">
      <div class="container header__inner">
        <div class="header__side">
          <button class="icon-btn burger" aria-label="Меню" onclick="document.querySelector('.mobile-nav').classList.toggle('open')">${I.burger}</button>
          <nav class="nav">${navLeft.map(link).join("")}</nav>
        </div>
        ${headerLogo}
        <div class="header__side header__side--right">
          <nav class="nav">${navRight.map(link).join("")}</nav>
          <div class="header__actions">
            <button class="icon-btn" onclick="odaToggleTheme()" aria-label="Светлая / тёмная тема" title="Светлая / тёмная тема">${I.moon}</button>
            <button class="icon-btn hide-m" aria-label="Поиск">${I.search}</button>
            <a class="icon-btn" href="${R}cart.html" aria-label="Корзина">${I.bag}<span class="count">1</span></a>
          </div>
        </div>
      </div>
      <nav class="mobile-nav">${mobileNav}</nav>
    </header>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div>
            ${logo}
            <p style="font-size:14px;margin:20px 0 0;max-width:260px">Украшения из натуральных камней. Каждое изделие существует в одном экземпляре.</p>
            <div class="socials"><a href="https://vk.ru/oda_39" target="_blank" rel="noopener">ВКонтакте</a><a href="#">Ozon</a><a href="#">Авито</a></div>
          </div>
          <div><h4>Каталог</h4><ul>
            <li><a href="${R}catalog.html?type=ring">Кольца</a></li>
            <li><a href="${R}catalog.html?type=set">Комплекты</a></li>
            <li><a href="${R}catalog.html?type=necklace">Колье и ожерелья</a></li>
            <li><a href="${R}promo.html">Акции</a></li>
            <li><a href="${R}catalog.html?status=sold">Архив работ</a></li></ul></div>
          <div><h4>Статьи</h4><ul>
            <li><a href="${R}journal.html">Статьи</a></li>
            <li><a href="${R}journal.html#collections">Подборки</a></li>
            <li><a href="${R}stones.html">Энциклопедия камней</a></li>
            <li><a href="${R}stones.html#zodiac">Камни по знаку зодиака</a></li>
            <li><a href="${R}look.html">Камень к образу</a></li></ul></div>
          <div><h4>Покупателям</h4><ul>
            <li><a href="${R}info.html#delivery">Доставка</a></li>
            <li><a href="${R}info.html#payment">Оплата</a></li>
            <li><a href="${R}info.html#returns">Обмен и возврат</a></li>
            <li><a href="${R}info.html#sizes">Как узнать размер</a></li>
            <li><a href="${R}info.html#care">Уход за камнями</a></li></ul></div>
          <div><h4>Новые камни — первыми</h4>
            <p style="font-size:14px;margin:0">Раз в месяц: новые изделия, закрытые акции и гороскоп камней.</p>
            <form class="subscribe" onsubmit="event.preventDefault();this.innerHTML='<span style=padding:12px 0>Спасибо! Письмо уже в пути.</span>'"><input type="email" placeholder="Ваш e-mail" required><button>Подписаться</button></form>
          </div>
        </div>
        <div class="footer__bottom">
          <span>© 2026 O.D.A. ИП [ФИО], ИНН [—], ОГРНИП [—]</span>
          <span><a href="${R}info.html#offer">Публичная оферта</a> · <a href="${R}info.html#privacy">Политика конфиденциальности</a></span>
        </div>
      </div>
    </footer>`;
  }

  /* ---------- Плашка макета (только для презентации) ---------- */
  const panel = document.createElement("div");
  panel.className = "mock-panel";
  panel.innerHTML = `<a href="${R}index.html">Витрина</a><a href="${R}admin/index.html">Админка</a>
    <button onclick="odaToggleTheme()">Тема</button>`;
  if (!document.body.dataset.noPanel) document.body.appendChild(panel);

  /* ---------- Хелперы ---------- */
  ODA.R = R;
  ODA.money = n => n.toLocaleString("ru-RU") + " ₽";
  ODA.byId = id => ODA.products.find(p => p.id === id);

  // Заглушка фото: если assets/img/products/<id>.jpg существует — показываем его.
  ODA.ph = (hex, label, cls = "", imgId) => {
    const img = imgId ? `<img src="${R}assets/img/products/${imgId}.jpg" alt="" loading="lazy" onload="var l=this.parentNode.querySelector('.ph__label');if(l)l.remove()" onerror="this.remove()">` : "";
    return `<div class="ph ${cls}" style="--stone:${hex}"><div class="ph__stone"></div>${img}${label ? `<span class="ph__label">${label}</span>` : ""}</div>`;
  };

  ODA.card = p => {
    const badge = p.status === "sold" ? '<span class="badge badge--sold">Нашло владельца</span>'
      : p.status === "reserved" ? '<span class="badge">Забронировано</span>'
      : p.oldPrice ? '<span class="badge badge--sale">Акция</span>'
      : p.isNew ? '<span class="badge">Новинка</span>' : "";
    return `<a class="card ${p.status === "sold" ? "card--sold" : ""}" href="${R}product.html?id=${p.id}">
      ${badge}<button class="icon-btn card__fav" onclick="event.preventDefault();this.style.color='var(--gold)'" aria-label="В избранное">${I.heart}</button>
      ${ODA.ph(p.hex, "", "", p.id)}
      <div class="card__type">${ODA.types[p.type].one} · ${p.stone}</div>
      <div class="card__name">${p.name}</div>
      <div class="card__price">${p.status === "sold" ? '<span class="muted" style="font-weight:400">Продано</span>' : ODA.money(p.price) + (p.oldPrice ? `<s>${ODA.money(p.oldPrice)}</s>` : "")}</div>
    </a>`;
  };

  ODA.postCard = a => `<a class="post" href="${R}article.html?id=${a.id}">
      ${ODA.ph(a.hex, "", "", null)}
      <div class="post__meta"><span class="gold">${a.cat}</span><span>${a.date}</span><span>${a.read}</span></div>
      <h3>${a.title}</h3><p>${a.excerpt}</p></a>`;

  ODA.qs = k => new URLSearchParams(location.search).get(k);
})();
