(() => {
  'use strict';
  const { seasons, current, mysteryItem } = window.STARRY_ARCHIVE;
  const root = document.querySelector('#seasons');
  const find = selector => root.querySelector(selector);
  const orbit = find('.orbit');
  const chosen = find('.chosen');
  const detail = find('.item-detail');
  let index = Math.max(0, seasons.findIndex(season => season.id === current));
  let selected = null;
  let items = [];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function sprite(icon, alt = '') {
    const img = element('img');
    img.src = 'assets/seasons/' + icon + '.png';
    img.alt = alt;
    return img;
  }
  function slot(entry, role) {
    const cell = element('span', 'game-slot ' + role);
    if (entry) {
      cell.tabIndex = 0;
      cell.setAttribute('role', 'img');
      cell.setAttribute('aria-label', entry[1]);
      cell.dataset.name = entry[1];
      cell.append(sprite(entry[0]));
    }
    return cell;
  }
  function renderMethod(item) {
    const box = find('.obtain');
    const recipe = item.recipe;
    box.replaceChildren();
    if (!recipe) {
      if (item.method) box.append(element('h4', '', 'Способ получения'), element('p', '', item.method));
      return;
    }
    const brewing = recipe.type === 'brewing';
    const board = element('figure', 'game-board');
    const diagram = element('div', brewing ? 'brew-diagram' : 'craft-diagram');
    if (brewing) {
      diagram.append(slot(recipe.fuel, 'fuel'), slot(recipe.ingredient, 'ingredient'));
      for (const position of ['left', 'middle', 'right']) {
        const bottle = element('div', 'brew-bottle ' + position);
        bottle.append(slot(recipe.base, 'water'), slot([item.icon, item.name], 'brewed'));
        diagram.append(bottle);
      }
      for (const indicator of ['bubbles', 'progress', 'heat']) {
        diagram.append(element('span', 'brew-' + indicator));
      }
    } else {
      const grid = element('div', 'craft-grid');
      for (let i = 0; i < 9; i++) grid.append(slot(recipe.slots[i], ''));
      const result = slot([item.icon, item.name], 'result');
      if (recipe.count > 1) result.append(element('b', 'stack', String(recipe.count)));
      diagram.append(grid, element('span', 'craft-progress'), result);
    }
    board.append(element('h4', '', brewing ? 'Зельеварка' : 'Верстак'), diagram);
    box.append(board);
  }
  function renderItems() {
    const remaining = items.filter(item => item !== selected);
    const rings = Math.ceil(remaining.length / 8);
    orbit.parentElement.style.setProperty('--rings', Math.max(1, rings));
    orbit.replaceChildren();
    remaining.forEach((item, i) => {
      const ring = Math.floor(i / 8);
      const size = Math.min(8, remaining.length - ring * 8);
      const arm = element('div', 'orbit-arm');
      arm.style.setProperty('--angle', (360 * (i % 8) / size - 36) + 'deg');
      arm.style.setProperty('--ring', ring + 1);
      const upright = element('div', 'orbit-upright');
      const button = element('button', 'artifact');
      button.type = 'button';
      button.setAttribute('aria-label', item.name);
      button.append(sprite(item.icon), element('span', 'artifact-name', item.name));
      button.onclick = () => selectItem(item);
      upright.append(button);
      arm.append(upright);
      orbit.append(arm);
    });
    chosen.hidden = !selected;
    chosen.replaceChildren();
    if (selected) chosen.append(sprite(selected.icon));
    find('.collection').classList.toggle('inspecting', !!selected);
    detail.hidden = !selected;
  }
  function selectItem(item) {
    selected = item;
    find('#item-title').textContent = item.name;
    find('.item-copy').innerHTML = item.description;
    renderMethod(item);
    renderItems();
    find('.detail-close').focus({ preventScroll: true });
  }
  function closeItem() {
    const previous = items.indexOf(selected);
    selected = null;
    renderItems();
    orbit.querySelectorAll('button')[previous]?.focus({ preventScroll: true });
  }
  function renderSeason() {
    selected = null;
    const season = seasons[index];
    find('#archive-title').textContent = season?.title || 'История сезонов';
    find('#archive-intro').innerHTML = season ? season.description + (season.stats || '') : '';
    items = [...(season?.items || [])];
    for (let i = 0; i < (season?.mysteryCount || 0); i++) items.push({ ...mysteryItem });
    find('.collection').hidden = !items.length;
    root.querySelectorAll('[data-step]').forEach(button => {
      button.disabled = seasons.length < 2;
      button.onclick = () => {
        index = (index + Number(button.dataset.step) + seasons.length) % seasons.length;
        renderSeason();
      };
    });
    renderItems();
  }
  chosen.onclick = find('.detail-close').onclick = closeItem;
  root.addEventListener('keydown', e => { if (e.key === 'Escape' && selected) closeItem(); });
  renderSeason();
})();
