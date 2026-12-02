/* O.D.A — админка: боковое меню и хелперы. Подключать после data.js и main.js */
(function () {
  const page = document.body.dataset.apage;
  const items = [
    ["grp", "Магазин"],
    ["index.html", "◈", "Дашборд", "dash"],
    ["products.html", "◆", "Товары", "products", 12],
    ["orders.html", "▤", "Заказы и заявки", "orders", 3],
    ["promos.html", "%", "Акции и промокоды", "promos"],
    ["grp", "Контент"],
    ["articles.html", "✎", "Статьи и подборки", "articles"],
    ["home.html", "▣", "Главная страница", "home"],
    ["stones.html", "◇", "Справочник камней", "stones"],
    ["grp", "Площадки"],
    ["channels.html", "⇄", "Каналы продаж", "channels"],
    ["sync.html", "↻", "Журнал синхронизации", "sync", "!"],
    ["grp", "Система"],
    ["settings.html", "⚙", "Настройки", "settings"]
  ];
  const side = document.getElementById("a-side");
  if (side) {
    side.outerHTML = `<aside class="a-side" id="a-side-el">
      <a href="../index.html" class="logo" style="padding:0 10px 24px;background:none;align-items:flex-start"><img class="logo__img" src="../assets/img/logo-dark.png" alt="O.D.A" style="height:34px"><span class="logo__sub" style="padding-left:0">панель управления</span></a>
      ${items.map(i => i[0] === "grp" ? `<div class="grp">${i[1]}</div>` :
        `<a href="${i[0]}" class="${page === i[3] ? "active" : ""}"><span class="ico">${i[1]}</span>${i[2]}${i[4] ? `<span class="n">${i[4]}</span>` : ""}</a>`).join("")}
      <div class="bottom">
        <a href="../index.html"><span class="ico">↗</span>Открыть сайт</a>
        <a href="login.html"><span class="ico">⎋</span>Выйти</a>
      </div>
    </aside>`;
  }
  window.toggleSide = () => document.getElementById("a-side-el").classList.toggle("open");

  ODA.chan = (code, state) => {
    const L = { site: "С", vk: "ВК", ozon: "OZ", avito: "АВ" };
    const T = { site: "Сайт", vk: "ВКонтакте", ozon: "Ozon", avito: "Авито" };
    const S = { on: "опубликован", off: "не публикуется", err: "ошибка", wait: "в очереди" };
    return `<span class="ch ch--${code} ${state === "on" ? "" : state}" title="${T[code]}: ${S[state]}">${L[code]}</span>`;
  };
  ODA.statusPill = s => ({
    available: '<span class="st st--ok">В наличии</span>',
    reserved: '<span class="st st--warn">Бронь</span>',
    sold: '<span class="st st--sold">Продан</span>',
    draft: '<span class="st st--off">Черновик</span>'
  })[s];

  document.querySelectorAll(".toggle").forEach(t => t.addEventListener("click", () => t.classList.toggle("on")));
})();
