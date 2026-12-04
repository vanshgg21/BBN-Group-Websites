// BBN Group: product catalogue rendering + enquiry builder.
// The product range itself lives in js/catalogue-data.js (CATALOGUE).
// Everything is built with DOM methods and textContent (never innerHTML with
// data), so nothing in the catalogue or the enquiry list can inject markup.

(function () {
  if (typeof CATALOGUE === 'undefined') return;

  var mount = document.getElementById('catalogue');
  var MAX_QTY = 9999;
  // "Product, option" -> quantity. No prototype, so names like "constructor" are plain keys.
  var enquiry = Object.create(null);

  /* ---------- small DOM helpers ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (key === 'text') node.textContent = attrs[key];
      else if (key === 'className') node.className = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) { if (child) node.appendChild(child); });
    return node;
  }
  function clampQty(value) {
    var n = parseInt(value, 10);
    if (!isFinite(n) || n < 1) return 1;
    return Math.min(n, MAX_QTY);
  }

  /* ---------- category jump bar ---------- */
  var jump = el('nav', { className: 'cat-jump', 'aria-label': 'Product categories' });
  CATALOGUE.forEach(function (cat) {
    jump.appendChild(el('a', { href: '#' + cat.id, text: cat.name }));
  });
  mount.appendChild(jump);

  /* ---------- product cards ---------- */
  function photoFor(item) {
    var img = el('img', { loading: 'lazy', width: '800', height: '600' });
    if (item.photo && item.art) {
      // drawn stand-in until a real photo is supplied (labelled on the card)
      img.src = 'images/products/art/' + item.photo + '.svg';
      img.alt = item.name + ' (illustration)';
    } else if (item.photo) {
      img.src = 'images/products/' + item.photo + '.jpg';
      img.alt = item.name;
      img.addEventListener('error', function () { img.src = 'images/product-ph.svg'; img.alt = item.name + ', photo to come'; }, { once: true });
    } else {
      img.src = 'images/product-ph.svg';
      img.alt = item.name + ', photo to come';
      img.className = 'is-placeholder';
    }
    return img;
  }

  function optionPicker(item, cardId) {
    if (!item.options.length) return null;
    var label = el('p', { className: 'opt-label', id: cardId + '-opt', text: item.pick + 's available' });
    var group = el('div', { className: 'opt-chips', role: 'radiogroup', 'aria-labelledby': cardId + '-opt' });
    item.options.forEach(function (opt, i) {
      group.appendChild(el('button', {
        type: 'button', className: 'chip', role: 'radio',
        'aria-checked': 'false', tabindex: i === 0 ? '0' : '-1',
        'data-value': opt, text: opt
      }));
    });
    return el('div', { className: 'prod-options' }, [label, group]);
  }

  /* ---------- galvanised finish: one switch per card instead of a separate card ---------- */
  function stdOptions(item) { return item.std || item.options; }
  function galvOptions(item) { return item.galv === true ? item.options : (item.galv || []); }
  function isGalvOn(cardNode) {
    var box = cardNode.querySelector('.galv-check');
    return !!(box && box.checked);
  }

  function finishSwitch(item, cardId) {
    if (!item.galv) return null;
    return el('div', { className: 'prod-finish' }, [
      el('label', { className: 'galv-toggle' }, [
        el('input', { type: 'checkbox', className: 'galv-check', 'aria-describedby': cardId + '-finish' }),
        el('span', { className: 'switch', 'aria-hidden': 'true' }),
        el('span', { className: 'galv-text', text: 'Hot-dip galvanised' })
      ]),
      el('p', { className: 'finish-note', id: cardId + '-finish' })
    ]);
  }

  // Fade the sizes that do not come in the chosen finish, keep a valid choice selected
  // (or none), and explain the faded ones in a short note.
  function applyFinish(cardNode) {
    var item = cardNode._item;
    var galvOn = isGalvOn(cardNode);
    var allowed = galvOn ? galvOptions(item) : stdOptions(item);
    var chips = Array.prototype.slice.call(cardNode.querySelectorAll('.chip'));
    var dropped = false;
    chips.forEach(function (chip) {
      var ok = allowed.indexOf(chip.getAttribute('data-value')) !== -1;
      chip.disabled = !ok;
      chip.setAttribute('aria-disabled', ok ? 'false' : 'true');
      if (!ok && chip.getAttribute('aria-checked') === 'true') { chip.setAttribute('aria-checked', 'false'); dropped = true; }
    });
    var enabled = chips.filter(function (c) { return !c.disabled; });
    if (enabled.length === 1) enabled[0].setAttribute('aria-checked', 'true');
    var checked = enabled.filter(function (c) { return c.getAttribute('aria-checked') === 'true'; })[0];
    chips.forEach(function (c) { c.tabIndex = -1; });
    if (checked || enabled[0]) (checked || enabled[0]).tabIndex = 0;

    var note = cardNode.querySelector('.finish-note');
    if (note) {
      var noun = item.pick.toLowerCase() + 's';
      note.textContent = enabled.length === chips.length ? ''
        : galvOn ? 'Faded ' + noun + ' are not made galvanised.'
        : 'Faded ' + noun + ' come galvanised only.';
    }
    if (dropped) {
      var hint = cardNode.querySelector('.opt-hint');
      hint.textContent = 'That ' + item.pick.toLowerCase() + ' is not available ' + (galvOn ? 'galvanised' : 'ungalvanised') + '. Choose another.';
      hint.classList.add('warn');
    }
  }

  function card(item, cardId) {
    var media = el('div', { className: 'prod-media' }, [photoFor(item)]);
    if (item.tag) media.appendChild(el('span', { className: 'prod-tag tag-' + item.tag.toLowerCase(), text: item.tag }));
    if (item.art) media.appendChild(el('span', { className: 'prod-art', text: 'Illustration' }));

    var qtyInput = el('input', { type: 'number', min: '1', max: String(MAX_QTY), value: '1', inputmode: 'numeric', 'aria-label': 'Quantity of ' + item.name });
    var qty = el('div', { className: 'qty' }, [
      el('button', { type: 'button', className: 'q-minus', 'aria-label': 'Decrease quantity', text: '−' }),
      qtyInput,
      el('button', { type: 'button', className: 'q-plus', 'aria-label': 'Increase quantity', text: '+' })
    ]);
    var add = el('button', { type: 'button', className: 'add-btn', text: 'Add to Enquiry' });
    var hint = el('p', { className: 'opt-hint', role: 'status', 'aria-live': 'polite' });

    var node = el('article', { className: 'prod-card reveal', id: cardId }, [
      media,
      el('div', { className: 'prod-body' }, [el('h3', { text: item.name }), optionPicker(item, cardId), finishSwitch(item, cardId), hint]),
      el('div', { className: 'prod-actions' }, [qty, add])
    ]);
    node._item = item;
    applyFinish(node);
    return node;
  }

  CATALOGUE.forEach(function (cat) {
    var grid = el('div', { className: 'prod-grid' });
    cat.items.forEach(function (item, i) { grid.appendChild(card(item, cat.id + '-' + i)); });
    mount.appendChild(el('div', { className: 'cat-block', id: cat.id }, [
      el('div', { className: 'cat-head reveal' }, [
        el('p', { className: 'label', text: cat.name }),
        el('p', { className: 'cat-blurb', text: cat.blurb })
      ]),
      grid
    ]));
  });

  // reveal animation for the cards just added (main.js ran before us)
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  mount.querySelectorAll('.reveal').forEach(function (node) { io.observe(node); });

  /* ---------- choosing a size or type ---------- */
  function selectChip(chip) {
    if (chip.disabled) return;
    var group = chip.parentElement;
    group.querySelectorAll('.chip').forEach(function (c) {
      var on = c === chip;
      c.setAttribute('aria-checked', on ? 'true' : 'false');
      c.tabIndex = on ? 0 : -1;
    });
    var hint = chip.closest('.prod-card').querySelector('.opt-hint');
    hint.textContent = '';
    hint.classList.remove('warn');
  }
  function chosenOption(cardNode) {
    var on = cardNode.querySelector('.chip[aria-checked="true"]:not([disabled])');
    return on ? on.getAttribute('data-value') : null;
  }

  /* ---------- enquiry drawer ---------- */
  var fab = document.getElementById('enquiryFab');
  var fabCount = document.getElementById('fabCount');
  var drawer = document.getElementById('enquiryDrawer');
  var veil = document.getElementById('drawerVeil');
  var itemsEl = document.getElementById('drawerItems');
  var itemsField = document.getElementById('itemsField');

  function count() { return Object.keys(enquiry).length; }

  function drawerRow(key) {
    return el('div', { className: 'drawer-row' }, [
      el('span', { className: 'dr-name', text: key }),
      el('div', { className: 'qty qty-sm' }, [
        el('button', { type: 'button', className: 'dq-minus', 'data-key': key, 'aria-label': 'Decrease ' + key, text: '−' }),
        el('span', { className: 'dr-qty', text: String(enquiry[key]) }),
        el('button', { type: 'button', className: 'dq-plus', 'data-key': key, 'aria-label': 'Increase ' + key, text: '+' })
      ]),
      el('button', { type: 'button', className: 'dr-remove', 'data-key': key, 'aria-label': 'Remove ' + key, text: '×' })
    ]);
  }

  function emptyNote(text, isWarning) {
    var p = el('p', { className: 'drawer-empty', text: text });
    if (isWarning) p.style.color = 'var(--red)';
    return p;
  }

  function refresh() {
    var n = count();
    fab.hidden = n === 0 && drawer.getAttribute('aria-hidden') === 'true';
    fabCount.textContent = String(n);
    itemsEl.replaceChildren();
    if (n === 0) itemsEl.appendChild(emptyNote('No items yet. Add products from the catalogue.'));
    else Object.keys(enquiry).forEach(function (key) { itemsEl.appendChild(drawerRow(key)); });
    itemsField.value = Object.keys(enquiry).map(function (key) { return enquiry[key] + ' x ' + key; }).join('\n');
  }

  function openDrawer() { drawer.setAttribute('aria-hidden', 'false'); veil.hidden = false; refresh(); }
  function closeDrawer() { drawer.setAttribute('aria-hidden', 'true'); veil.hidden = true; refresh(); }

  function addToEnquiry(cardNode, button) {
    var item = cardNode._item;
    var option = chosenOption(cardNode);
    var hint = cardNode.querySelector('.opt-hint');
    if (item.options.length && !option) {
      hint.textContent = 'Choose a ' + item.pick.toLowerCase() + ' first.';
      hint.classList.add('warn');
      cardNode.querySelector('.chip').focus();
      return;
    }
    var input = cardNode.querySelector('.qty input');
    var qty = clampQty(input.value);
    input.value = qty;
    var galvanised = isGalvOn(cardNode) || item.tag === 'Galvanised';
    var key = [item.name, option, galvanised ? 'Galvanised' : null].filter(Boolean).join(', ');
    enquiry[key] = Math.min((enquiry[key] || 0) + qty, MAX_QTY);
    hint.classList.remove('warn');
    var added = [option, galvanised ? 'galvanised' : null].filter(Boolean).join(', ') || item.name;
    hint.textContent = qty + ' x ' + added + ' added.';
    button.textContent = 'Added ✓';
    setTimeout(function () { button.textContent = 'Add to Enquiry'; }, 1200);
    refresh();
    fab.hidden = false;
    fab.classList.add('pulse');
    setTimeout(function () { fab.classList.remove('pulse'); }, 500);
  }

  /* ---------- events ---------- */
  mount.addEventListener('click', function (e) {
    var t = e.target.closest('button');
    if (!t) return;
    var cardNode = t.closest('.prod-card');
    if (t.classList.contains('chip')) selectChip(t);
    if (t.classList.contains('q-minus') || t.classList.contains('q-plus')) {
      var input = cardNode.querySelector('.qty input');
      input.value = clampQty(clampQty(input.value) + (t.classList.contains('q-plus') ? 1 : -1));
    }
    if (t.classList.contains('add-btn')) addToEnquiry(cardNode, t);
  });

  // arrow keys move between size buttons, as in any radio group
  mount.addEventListener('keydown', function (e) {
    var chip = e.target.closest('.chip');
    if (!chip) return;
    var keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(e.key in keys)) return;
    e.preventDefault();
    var chips = Array.prototype.slice.call(chip.parentElement.querySelectorAll('.chip:not([disabled])'));
    if (!chips.length) return;
    var next = chips[(chips.indexOf(chip) + keys[e.key] + chips.length) % chips.length];
    selectChip(next);
    next.focus();
  });

  mount.addEventListener('change', function (e) {
    if (e.target.matches('.galv-check')) applyFinish(e.target.closest('.prod-card'));
    if (e.target.matches('.qty input')) e.target.value = clampQty(e.target.value);
  });

  itemsEl.addEventListener('click', function (e) {
    var t = e.target.closest('button');
    var key = t && t.getAttribute('data-key');
    if (!key || !(key in enquiry)) return;
    if (t.classList.contains('dq-plus')) enquiry[key] = Math.min(enquiry[key] + 1, MAX_QTY);
    if (t.classList.contains('dq-minus')) enquiry[key] = Math.max(1, enquiry[key] - 1);
    if (t.classList.contains('dr-remove')) delete enquiry[key];
    refresh();
  });

  fab.addEventListener('click', openDrawer);
  document.getElementById('drawerClose').addEventListener('click', closeDrawer);
  veil.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.getAttribute('aria-hidden') === 'false') closeDrawer();
  });

  document.getElementById('enquiryForm').addEventListener('submit', function (e) {
    if (count() === 0) {
      e.preventDefault();
      itemsEl.replaceChildren(emptyNote('Add at least one product before sending.', true));
    }
  });

  refresh();
})();
