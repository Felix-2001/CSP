// E4: the listing page. Saunas come from the course API (/items).
// Each sauna has evenings with their own price. Free evenings can be ticked,
// and the card adds up the prices of the ticked evenings.
// E3's group-size filter works on the loaded cards.

const ITEMS_URL = `${API_BASE}/items?customer=${CUSTOMER}`;

// The API has no pictures, so the pictures are matched by the sauna's id.
const SAUNA_IMAGES = {
    smoke: { src: 'images/smoke.png', alt: 'Smoke sauna on the shore of Kuivasjärvi' },
    lakeside: { src: 'images/sauna2.png', alt: 'Lakeside sauna with a jetty into the lake' },
    cabin: { src: 'images/cabin.png', alt: 'Small wooden cabin sauna in the forest' },
};

const filterButtons = document.querySelectorAll('[data-filter]');
const saunaList = document.querySelector('#sauna-list');
const status = document.querySelector('#sauna-status');
const moreButton = document.querySelector('#more-button');
const retryButton = document.querySelector('#retry-button');

let currentFilter = 'all';
let nextCursor = null;
let lastCursor = null;

// ---------- small helpers ----------

function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
}

function formatDate(isoDate) {
    // 'timeZone: UTC' so the date never shifts to the day before
    return new Date(isoDate).toLocaleDateString('en-GB', {
        weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC',
    });
}

// ---------- building one card ----------

function buildEvening(evening) {
    const item = document.createElement('li');
    const date = formatDate(evening.date);

    if (evening.free === true && typeof evening.price === 'number') {
        // Free and priced: can be ticked.
        const label = document.createElement('label');
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.dataset.price = String(evening.price);
        const text = el('span', `${date} · ${evening.price}\u00a0€`);
        const state = el('span', undefined, 'state');
        const mark = el('span', '✔ ');
        mark.setAttribute('aria-hidden', 'true');
        state.append(mark, 'Free');
        label.append(box, text, state);
        item.append(label);
    } else if (evening.free === true) {
        // Free, but no price in the data.
        item.append(`${date} · Free, ask us for the price`);
    } else if (evening.free === false) {
        // Words and a symbol, not only colour.
        const mark = el('span', '✖ ', 'mark');
        mark.setAttribute('aria-hidden', 'true');
        item.append(`${date} · `, mark, 'Booked');
        item.className = 'booked';
    } else {
        item.append(`${date} · Ask us`);
        item.className = 'booked';
    }
    return item;
}

function buildCard(sauna) {
    const card = el('article', undefined, 'card');
    if (typeof sauna.capacity === 'number') card.dataset.capacity = String(sauna.capacity);

    const image = SAUNA_IMAGES[sauna.id];
    if (image) {
        const img = el('img', undefined, 'card-img');
        img.src = image.src;
        img.alt = image.alt;
        img.width = 600;
        img.height = 400;
        card.append(img);
    }

    const body = el('div', undefined, 'card-body');
    body.append(el('h2', sauna.name));
    if (typeof sauna.capacity === 'number') {
        body.append(el('p', `Up to ${sauna.capacity} people`));
    }

    const evenings = Array.isArray(sauna.evenings) ? sauna.evenings.filter((e) => e && e.date) : [];
    const fieldset = el('fieldset', undefined, 'evenings');
    fieldset.append(el('legend', 'Evenings: tick the free ones you want'));
    if (evenings.length === 0) {
        fieldset.append(el('p', 'No evenings listed yet.'));
    } else {
        const list = el('ul');
        for (const evening of evenings) list.append(buildEvening(evening));
        fieldset.append(list);
    }
    body.append(fieldset);

    const total = el('p', 'Tick evenings to see the total price.', 'total');
    total.setAttribute('aria-live', 'polite');
    body.append(total);

    const link = el('a', `Request the ${sauna.name.toLowerCase()}`, 'card-link');
    link.href = 'contact.html';
    body.append(link);

    card.append(body);
    return card;
}

// ---------- the total price ----------

function updateTotal(card) {
    const ticked = card.querySelectorAll('input[type="checkbox"]:checked');
    let sum = 0;
    for (const box of ticked) sum += Number(box.dataset.price);

    const total = card.querySelector('.total');
    if (ticked.length === 0) {
        total.textContent = 'Tick evenings to see the total price.';
    } else {
        const word = ticked.length === 1 ? 'evening' : 'evenings';
        total.textContent = `Total: ${ticked.length} ${word}, ${sum} €`;
    }
}

// One listener for all cards (delegation), so cards loaded later work too.
saunaList.addEventListener('change', (event) => {
    if (event.target.matches('input[type="checkbox"]')) {
        updateTotal(event.target.closest('article'));
    }
});

// ---------- E3's filter, now on the loaded cards ----------

function applyFilter() {
    const cards = saunaList.querySelectorAll('article');
    for (const card of cards) {
        const capacity = Number(card.dataset.capacity);
        card.hidden = !(currentFilter === 'all' || capacity >= Number(currentFilter));
    }
    const shown = saunaList.querySelectorAll('article:not([hidden])');
    if (cards.length === 0) {
        status.textContent = 'There are no saunas to show right now.';
    } else {
        status.textContent = `Showing ${shown.length} of ${cards.length} saunas`;
    }
}

for (const button of filterButtons) {
    button.addEventListener('click', () => {
        for (const other of filterButtons) {
            other.setAttribute('aria-pressed', String(other === button));
        }
        currentFilter = button.dataset.filter;
        applyFilter();
    });
}

// ---------- loading: loading, empty, error, 429, next page ----------

async function loadPage(cursor) {
    lastCursor = cursor;
    status.textContent = 'Loading saunas…';
    retryButton.hidden = true;
    moreButton.hidden = true;

    try {
        const url = cursor ? `${ITEMS_URL}&cursor=${encodeURIComponent(cursor)}` : ITEMS_URL;
        const data = await fetchJson(url);
        const items = Array.isArray(data.items) ? data.items : [];

        for (const sauna of items) {
            if (sauna && sauna.name) saunaList.append(buildCard(sauna));
        }

        nextCursor = data.next ?? null;
        moreButton.hidden = nextCursor === null;
        applyFilter();
    } catch (error) {
        status.textContent = error.busy
            ? 'The booking system is busy right now. Please try again in a minute.'
            : 'The saunas could not be loaded. Please try again.';
        retryButton.hidden = false;
    }
}

moreButton.addEventListener('click', () => loadPage(nextCursor));
retryButton.addEventListener('click', () => loadPage(lastCursor));

loadPage(null);