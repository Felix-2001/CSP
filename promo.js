const REVEALED_KEY = 'promo-revealed';

const promoBox= document.querySelector('#promo');

function rememberedId() {
    try {
        return localStorage.getItem(REVEALED_KEY);
    } catch (e) { 
        return null;
    }
}

function remember(ID){
    try{
        localStorage.setItem(REVEALED_KEY, ID);
    } catch (e) {
        console.error('Failed to save ID to localStorage');
    }
}

function showCode(campaign) {
    promoBox.dataset.revealed = 'true';
    const line = document.createElement('p');
    line.className = 'promo-code';
    line.append('Your code: ');
    const code = document.createElement('strong');
    code.textContent = campaign.code;
    line.append(code);
    line.tabIndex = -1;
    promoBox.append(line);
    return line;
}

function  renderPromoCode(campaign) {
    promoBox.replaceChildren()
    delete promoBox.dataset.revealed;
    promoBox.dataset.id = campaign.id;
    if (campaign.title) {
        const heading = document.createElement('h2');
        heading.textContent = campaign.title;
        promoBox.append(heading);
    }
    if (campaign.text) {
        const text = document.createElement('p');
        text.textContent = campaign.text;
        promoBox.append(text);
    }

    if (campaign.code) {
        if (rememberedId() === campaign.id) {
            showCode(campaign);
        } else {
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = 'Show the code';
            button.addEventListener('click', () => {
                remember(campaign.id);
                button.remove();
                showCode(campaign).focus();
            });
            promoBox.append(button);
        }
    }
    promoBox.hidden = promoBox.children.length === 0;
}
function loadPromo() {
    fetchJson(`${API_BASE}/promo?customer=${CUSTOMER}`)
        .then((campaign) => {
            if (campaign && campaign.id) {
                renderPromoCode(campaign);
            }
        })
        .catch((e) => {
            console.warn('Promo not shown:', e.message);
        });
}
loadPromo();
