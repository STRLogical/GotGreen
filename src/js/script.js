'use strict';
var PRODUCTS = [{
        id: 'purple-runtz',
        name: 'Purple Runtz',
        category: 'flower',
        strain: 'Indica Hybrid',
        price: '$8.00 – $120.00',
        stock: 'low-stock',
        badge: 'sale',
        shortDesc: 'Sweet, fruity terpene profile with dense, colorful buds. A crowd favorite.',
        longDesc: 'Sweet and fruity with dense purple buds. Bred for appearance and aroma — a long-time crowd favorite among hemp enthusiasts. Expect candy-forward terpenes layered with earthy undertones and a smooth finish.',
        imgIndex: 1,
        gradient: 'radial-gradient(ellipse 70% 80% at 40% 50%, #6b3d8a 0%, #3d1a5a 40%, #1a0a30 100%)',
        image: 'assets/images/products/purple-runtz.webp',
        imageAlt: 'Purple Runtz flower product photo',
        imagePosition: 'center center',
        coaStatus: 'available',
        coaFile: 'assets/images/products/coas/purple-runtz-coa.png',
        coaLab: 'Badger Labs',
        tags: ['Hemp-Derived THCA', 'Third-Party Lab Tested', 'Adults 21+ Only'],

        weights: {
            '1g': '$8.00',
            '2g': '$15.00',
            '3.5g': '$25.00',
            '7g': '$45.00',
            '14g': '$80.00',
            '28g': '$120.00'
        }
    }, {
        id: 'glitter-bomb',
        name: 'Glitter Bomb',
        category: 'flower',
        strain: 'Sativa Hybrid',
        price: '$8.00 – $120.00',
        stock: 'low-stock',
        badge: 'fresh',
        shortDesc: 'Frosty, trichome-heavy buds with bright citrus and earthy notes.',
        longDesc: 'Frosty trichome coverage with bright citrus and earth notes. Visually stunning — exactly what the name promises. Heavy resin production makes this one of our most photographed strains.',
        imgIndex: 2,
        gradient: 'radial-gradient(ellipse 70% 80% at 55% 45%, #6b8a3d 0%, #3d5a1a 40%, #1a2a08 100%)',
        image: 'assets/images/products/glitter-bomb.webp',
        imageAlt: 'Glitter Bomb flower product photo',
        imagePosition: 'center center',
        coaStatus: 'request',
        coaFile: null,
        coaLab: 'Third-Party Accredited Lab',
        tags: ['Hemp-Derived THCA', 'Third-Party Lab Tested', 'Adults 21+ Only'],
        weights: {
            '1g': '$8.00',
            '2g': '$15.00',
            '3.5g': '$25.00',
            '7g': '$45.00',
            '14g': '$80.00',
            '28g': '$120.00'
        }
    }, {
        id: 'purple-sticky-punch',
        name: 'Purple Sticky Punch',
        category: 'flower',
        strain: 'Indica Hybrid',
        price: '$8.00 – $120.00',
        stock: 'low-stock',
        badge: 'sale',
        shortDesc: 'Grape and berry forward with a sticky, resinous texture that speaks for itself.',
        longDesc: 'Grape and berry forward terpenes with a dense, sticky structure. Visually deep purple and extremely resinous. One of the most aromatic strains in our current rotation.',
        imgIndex: 3,
        gradient: 'radial-gradient(ellipse 70% 80% at 45% 55%, #7a3d6b 0%, #5a1a4a 40%, #2a0820 100%)',
        image: 'assets/images/products/purple-sticky-punch.webp',
        imageAlt: 'Purple Sticky Punch flower product photo',
        imagePosition: 'center center',
        coaStatus: 'request',
        coaFile: null,
        coaLab: 'Third-Party Accredited Lab',
        tags: ['Hemp-Derived THCA', 'Third-Party Lab Tested', 'Adults 21+ Only'],
        weights: {
            '1g': '$8.00',
            '2g': '$15.00',
            '3.5g': '$25.00',
            '7g': '$45.00',
            '14g': '$80.00',
            '28g': '$120.00'
        }
    }, {
        id: 'black-dolphin',
        name: 'Black Dolphin',
        category: 'flower',
        strain: 'Indica',
        price: '$10.00 – $120.00',
        stock: 'low-stock',
        badge: 'small-batch',
        shortDesc: 'Dark, exotic phenotype with deep fuel and chocolate terpene undertones.',
        longDesc: 'Dark exotic phenotype with fuel and chocolate undertones. A small-batch specialty strain limited by harvest size. Deeply aromatic with a complex nose that rewards slow inspection.',
        imgIndex: 4,
        gradient: 'radial-gradient(ellipse 70% 80% at 40% 50%, #2a2a3d 0%, #1a1a2a 40%, #0a0a15 100%)',
        image: 'assets/images/products/black-dolphin.webp',
        imageAlt: 'Black Dolphin flower product photo',
        imagePosition: 'center center',
        coaStatus: 'request',
        coaFile: null,
        coaLab: 'Third-Party Accredited Lab',
        tags: ['Hemp-Derived THCA', 'Small Batch', 'Adults 21+ Only'],

        weights: {
            '1g': '$10.00',
            '2g': '$18.00',
            '3.5g': '$30.00',
            '7g': '$55.00',
            '14g': '$90.00',
            '28g': '$120.00'
        }
    }, {
        id: 'destiny',
        name: 'Destiny',
        category: 'flower',
        strain: 'Sativa',
        price: '$8.00 – $80.00',
        stock: 'in-stock',
        badge: 'sale',
        shortDesc: 'Uplifting, bright terpenes with a clean floral aroma and light lime green buds.',
        longDesc: 'Bright floral aroma with uplifting terpene characteristics. Light lime green buds with an airy, wispy structure. A great daytime option for those who prefer lighter, more energetic profiles.',
        imgIndex: 5,
        gradient: 'radial-gradient(ellipse 70% 80% at 55% 40%, #3d6b3d 0%, #1a4a1a 40%, #081a08 100%)',
        image: 'assets/images/products/destiny.webp',
        imageAlt: 'Destiny flower product photo',
        imagePosition: 'center center',
        coaStatus: 'request',
        coaFile: null,
        coaLab: 'Third-Party Accredited Lab',
        tags: ['Hemp-Derived THCA', 'Third-Party Lab Tested', 'Adults 21+ Only'],

        weights: {
            '1g': '$8.00',
            '2g': '$15.00',
            '3.5g': '$25.00',
            '7g': '$45.00',
            '14g': '$80.00'
        }
    }, {
        id: 'wedding-cake',
        name: 'Wedding Cake',
        category: 'flower',
        strain: 'Hybrid',
        price: '$10.00 – $120.00',
        stock: 'low-stock',
        badge: 'fresh',
        shortDesc: 'Rich vanilla and pepper terpenes with dense, frosted buds — a classic cut.',
        longDesc: 'Rich vanilla and pepper terpene profile with dense frosted buds. One of the most recognizable and beloved hemp strains available. A true classic that consistently delivers.',
        imgIndex: 6,
        gradient: 'radial-gradient(ellipse 70% 80% at 50% 50%, #7a6b3d 0%, #5a4a1a 40%, #2a1e08 100%)',
        image: 'assets/images/products/wedding-cake.webp',
        imageAlt: 'Wedding Cake flower product photo',
        imagePosition: 'center center',
        coaStatus: 'request',
        coaFile: null,
        coaLab: 'Third-Party Accredited Lab',
        tags: ['Hemp-Derived THCA', 'Third-Party Lab Tested', 'Adults 21+ Only'],

        weights: {
            '1g': '$10.00',
            '2g': '$18.00',
            '3.5g': '$30.00',
            '7g': '$55.00',
            '14g': '$90.00',
            '28g': '$120.00'
        }
    },

    {
        id: 'blue-dream',
        name: 'Blue Dream',
        category: 'flower',
        strain: 'Sativa Hybrid',
        price: '$8.00 – $120.00',
        stock: 'in-stock',
        badge: '',
        shortDesc: 'Classic sativa-dominant hybrid with blueberry aroma and balanced effects.',
        longDesc: 'One of the most beloved strains in the hemp world. Blue Dream delivers a sweet berry aroma and balanced terpene profile that suits a wide range of preferences.',
        imgIndex: 2,
        gradient: 'radial-gradient(ellipse 70% 80% at 45% 40%, #3d5a8a 0%, #1a2a5a 40%, #080a30 100%)',
        coaStatus: 'request',
        coaFile: null,
        coaLab: 'Third-Party Accredited Lab',
        tags: ['Hemp-Derived THCA', 'Third-Party Lab Tested', 'Adults 21+ Only'],
        weights: {
            '1g': '$8.00',
            '2g': '$15.00',
            '3.5g': '$25.00',
            '7g': '$45.00',
            '14g': '$80.00',
            '28g': '$120.00'
        },
        disabled: true
    }, {
        id: 'mango-gummies',
        name: 'Mango Hemp Gummies',
        category: 'edibles',
        strain: 'N/A',
        price: '$25.00 – $65.00',
        stock: 'in-stock',
        badge: 'fresh',
        shortDesc: 'Tropical mango-flavored hemp gummies. Lab-tested for accurate dosing.',
        longDesc: 'Tropical mango flavor with precise hemp-derived cannabinoid dosing. Each gummy is lab-tested for consistency and accuracy. Great for those who prefer edibles over smoking.',
        imgIndex: 1,
        gradient: 'radial-gradient(ellipse 70% 80% at 50% 40%, #8a6b1a 0%, #5a3d08 40%, #2a1a00 100%)',
        coaStatus: 'request',
        coaFile: null,
        coaLab: 'Third-Party Accredited Lab',
        tags: ['Hemp-Derived', 'Lab Tested Dosing', 'Adults 21+ Only'],

        weights: {
            '5-pack': '$25.00',
            '10-pack': '$40.00',
            '20-pack': '$65.00'
        },
        disabled: true
    }, {
        id: 'wedding-cake-cart',
        name: 'Wedding Cake Cart',
        category: 'vapes',
        strain: 'Hybrid',
        price: '$30.00 – $55.00',
        stock: 'in-stock',
        badge: '',
        shortDesc: 'Strain-specific terpene vape cartridge. Wedding Cake flavor profile.',
        longDesc: 'Premium hemp-derived vape cartridge with Wedding Cake strain-specific terpenes. Clean hardware, no fillers, no vitamin E acetate. Third-party lab tested.',
        imgIndex: 3,
        gradient: 'radial-gradient(ellipse 70% 80% at 50% 50%, #5a4a2a 0%, #3a2a0a 40%, #1a1200 100%)',
        coaStatus: 'request',
        coaFile: null,
        coaLab: 'Third-Party Accredited Lab',
        tags: ['Hemp-Derived', 'No Vitamin E', 'Adults 21+ Only'],

        weights: {
            '0.5g': '$30.00',
            '1g': '$55.00'
        },
        disabled: true
    }, {
        id: 'live-rosin',
        name: 'Live Rosin',
        category: 'concentrates',
        strain: 'Hybrid',
        price: '$40.00 – $90.00',
        stock: 'low-stock',
        badge: 'small-batch',
        shortDesc: 'Cold-press extracted live rosin from premium THCA hemp biomass.',
        longDesc: 'Solventless cold-press extraction from fresh-frozen premium THCA hemp biomass. Preserves the full terpene profile for maximum flavor and aroma. Small-batch only.',
        imgIndex: 4,
        gradient: 'radial-gradient(ellipse 70% 80% at 50% 50%, #6b5a1a 0%, #3a2e08 40%, #1a1400 100%)',
        coaStatus: 'request',
        coaFile: null,
        coaLab: 'Third-Party Accredited Lab',
        tags: ['Solventless', 'Hemp-Derived', 'Adults 21+ Only'],

        weights: {
            '1g': '$40.00',
            '2g': '$65.00',
            '3.5g': '$90.00'
        },
        disabled: true
    }

];

var WEIGHT_LABELS = {
    '1g': '1g',
    '2g': '2g',
    '3.5g': '3.5g',
    '7g': '7g',
    '14g': '1/2oz',
    '28g': '1oz'

};

function getWeightLabel(key) {
    return WEIGHT_LABELS[key] || key;
}

var BADGE_LABELS = {
    'sale': {
        label: 'Sale',
        cls: 'product-card__badge--sale'
    },
    'fresh': {
        label: 'Fresh Drop',
        cls: 'product-card__badge--fresh'
    },
    'small-batch': {
        label: 'Small Batch',
        cls: 'product-card__badge--small'
    },
    'bestseller': {
        label: 'Bestseller',
        cls: 'product-card__badge--bestseller'
    }
};

var STOCK_LABELS = {
    'in-stock': {
        label: 'In Stock',
        cls: 'product-card__stock--avail'
    },
    'low-stock': {
        label: 'Low Stock',
        cls: 'product-card__stock--low'
    },
    'out-of-stock': {
        label: 'Out of Stock',
        cls: 'product-card__stock--out'
    }
};

function buildWeightSelectorHTML(product) {

    if (!product.weights || Object.keys(product.weights).length === 0) {
        return '';
    }

    var pills = '';
    var weightKeys = Object.keys(product.weights);


    weightKeys.forEach(function(key) {
        var displayLabel = getWeightLabel(key);
        var priceValue = product.weights[key];




        pills +=
            '<button' +
            ' class="weight-pill"' +
            ' onclick="selectWeightOnCard(\'' + product.id + '\',\'' + key + '\',\'' + priceValue + '\',this)"' +
            ' data-weight="' + key + '"' +
            ' data-price="' + priceValue + '"' +
            ' aria-label="Select ' + displayLabel + ' for ' + product.name + '"' +
            '>' + displayLabel + '</button>';
    });

    return (
        '<div class="weight-selector" data-weight-card="' + product.id + '">' +
        pills +
        '</div>' +

        '<p class="weight-required-msg" id="weight-msg-' + product.id + '" style="display:none;">' +
        'Please select a weight first.' +
        '</p>'
    );
}

function buildProductCard(product, index) {
    var badge = '';
    if (product.badge && BADGE_LABELS[product.badge]) {
        var b = BADGE_LABELS[product.badge];
        badge = '<span class="product-card__badge ' + b.cls + '">' + b.label + '</span>';
    }

    var stockInfo = STOCK_LABELS[product.stock] || STOCK_LABELS['in-stock'];
    var delayClass = index % 3 === 1 ? ' reveal--delay-1' : (index % 3 === 2 ? ' reveal--delay-2' : '');


    var weightSelectorHTML = buildWeightSelectorHTML(product);



    return (
        '<article class="product-card reveal' + delayClass + '" data-category="' + product.category + '" data-product-id="' + product.id + '">' +
        '<div class="product-card__img ' + (product.image ? 'product-card__img--photo' : 'product-card__img--' + product.imgIndex) + '" style="' + (!product.image ? 'background:' + product.gradient : '') + '">' +
        (product.image ?
            '<img class="product-card__photo" src="' + product.image + '" alt="' + (product.imageAlt || product.name + ' product photo') + '" loading="lazy">' :
            '<div class="product-card__strain-orb"></div>'
        ) +
        badge +
        '</div>' +
        '<div class="product-card__body">' +
        '<div class="product-card__meta">' +
        '<span class="product-card__type">' + product.strain + '</span>' +
        '<span class="product-card__stock ' + stockInfo.cls + '">' + stockInfo.label + '</span>' +
        '</div>' +
        '<h3 class="product-card__name">' + product.name + '</h3>' +
        '<p class="product-card__desc">' + product.shortDesc + '</p>' +

        weightSelectorHTML +
        '<div class="product-card__footer">' +
        '<span class="product-card__price">' + product.price + '</span>' +
        '<div class="product-card__actions">' +

        '<button class="btn btn--outline btn--sm" onclick="addToInquiryFromCard(\'' + product.id + '\')" aria-label="Add ' + product.name + ' to order inquiry">+ Inquire</button>' +
        '<button class="btn btn--primary btn--sm" onclick="openProductModal(\'' + product.id + '\')" aria-label="View details for ' + product.name + '">View</button>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</article>'
    );
}

function renderProducts(filterCategory) {
    var grid = document.getElementById('products-grid');
    var emptyState = document.getElementById('products-empty');
    if (!grid) return;


    var active = PRODUCTS.filter(function(p) {
        return !p.disabled;
    });
    var filtered = filterCategory && filterCategory !== 'all' ?
        active.filter(function(p) {
            return p.category === filterCategory;
        }) :
        active;

    if (filtered.length === 0) {
        grid.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        return;
    }

    if (emptyState) emptyState.style.display = 'none';
    grid.innerHTML = filtered.map(function(p, i) {
        return buildProductCard(p, i);
    }).join('');


    initScrollReveal();
}

function selectWeightOnCard(productId, weightKey, priceValue, clickedEl) {

    var card = document.querySelector('[data-product-id="' + productId + '"]');
    if (!card) return;


    var allPills = card.querySelectorAll('.weight-pill');
    allPills.forEach(function(pill) {
        pill.classList.remove('weight-pill--active');
        pill.setAttribute('aria-pressed', 'false');
    });


    clickedEl.classList.add('weight-pill--active');
    clickedEl.setAttribute('aria-pressed', 'true');


    var priceEl = card.querySelector('.product-card__price');
    if (priceEl) {
        priceEl.textContent = priceValue;
    }


    var msg = card.querySelector('.weight-required-msg');
    if (msg) {
        msg.style.display = 'none';
    }




}

function addToInquiryFromCard(productId) {
    var product = PRODUCTS.find(function(p) {
        return p.id === productId;
    });
    if (!product) return;


    var card = document.querySelector('[data-product-id="' + productId + '"]');


    if (product.weights && Object.keys(product.weights).length > 0) {
        var activePill = card ? card.querySelector('.weight-pill--active') : null;

        if (!activePill) {

            var msg = card ? card.querySelector('.weight-required-msg') : null;
            if (msg) {
                msg.style.display = 'block';

                setTimeout(function() {
                    msg.style.display = 'none';
                }, 3000);
            }
            return;
        }


        var selectedWeight = activePill.getAttribute('data-weight');
        var selectedPrice = activePill.getAttribute('data-price');
        addToInquiry(productId, selectedWeight, selectedPrice);

    } else {

        addToInquiry(productId, null, null);
    }
}

var _modalSelectedWeight = null;
var _modalSelectedPrice = null;

function selectWeightOnModal(weightKey, priceValue, clickedEl) {

    _modalSelectedWeight = weightKey;
    _modalSelectedPrice = priceValue;


    var selector = document.getElementById('modal-weight-selector');
    if (selector) {
        var allPills = selector.querySelectorAll('.weight-pill');
        allPills.forEach(function(pill) {
            pill.classList.remove('weight-pill--active');
            pill.setAttribute('aria-pressed', 'false');
        });
    }
    clickedEl.classList.add('weight-pill--active');
    clickedEl.setAttribute('aria-pressed', 'true');


    var priceEl = document.getElementById('modal-price');
    if (priceEl) {
        priceEl.textContent = priceValue;
    }


    var msg = document.getElementById('modal-weight-msg');
    if (msg) {
        msg.style.display = 'none';
    }



}

function addToInquiryFromModal(productId) {
    var product = PRODUCTS.find(function(p) {
        return p.id === productId;
    });
    if (!product) return;

    if (product.weights && Object.keys(product.weights).length > 0) {
        if (!_modalSelectedWeight) {

            var msg = document.getElementById('modal-weight-msg');
            if (msg) {
                msg.style.display = 'block';
                setTimeout(function() {
                    msg.style.display = 'none';
                }, 3000);
            }
            return;
        }
        addToInquiry(productId, _modalSelectedWeight, _modalSelectedPrice);
    } else {
        addToInquiry(productId, null, null);
    }
}

var _currentFilter = 'all';

function initShopFilters() {
    var filterBtns = document.querySelectorAll('[data-filter]');
    if (!filterBtns.length) return;

    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            var cat = this.getAttribute('data-filter');
            _currentFilter = cat;


            filterBtns.forEach(function(b) {
                b.classList.remove('filter-btn--active');
            });
            this.classList.add('filter-btn--active');


            renderProducts(cat);


            updateFilterCount(cat);
        });
    });


    renderProducts('all');
    updateFilterCount('all');
}

function updateFilterCount(cat) {
    var countEl = document.getElementById('filter-count');
    if (!countEl) return;
    var active = PRODUCTS.filter(function(p) {
        return !p.disabled;
    });
    var count = cat === 'all' ?
        active.length :
        active.filter(function(p) {
            return p.category === cat;
        }).length;
    countEl.textContent = count + ' item' + (count !== 1 ? 's' : '');
}

var INQUIRY_KEY = 'gg_order_inquiry';

function getInquiry() {
    try {
        return JSON.parse(sessionStorage.getItem(INQUIRY_KEY) || '[]');
    } catch (e) {
        return [];
    }
}

function saveInquiry(items) {
    try {
        sessionStorage.setItem(INQUIRY_KEY, JSON.stringify(items));
    } catch (e) {
        console.warn('Got Green: Could not save inquiry to sessionStorage.', e);
    }
}

function addToInquiry(productId, weight, priceOverride) {
    var product = PRODUCTS.find(function(p) {
        return p.id === productId;
    });
    if (!product) return;


    var displayPrice = priceOverride || product.price;
    var items = getInquiry();



    var existing = items.find(function(item) {
        return item.id === productId && (item.weight || null) === (weight || null);
    });

    if (existing) {
        existing.qty = (existing.qty || 1) + 1;
    } else {
        items.push({
            id: product.id,
            name: product.name,
            weight: weight || null,
            price: displayPrice,
            qty: 1
        });
    }

    saveInquiry(items);
    updateInquiryUI();


    var toastLabel = product.name + (weight ? ' \u2014 ' + getWeightLabel(weight) : '');
    showInquiryToast(toastLabel);
}

function removeFromInquiry(productId) {

    var items = getInquiry().filter(function(item) {
        return item.id !== productId;
    });
    saveInquiry(items);
    updateInquiryUI();
    renderInquiryPanel();
}

function removeInquiryItem(idx) {
    var items = getInquiry();
    items.splice(idx, 1);
    saveInquiry(items);
    updateInquiryUI();
    renderInquiryPanel();
}

function clearInquiry() {
    saveInquiry([]);
    updateInquiryUI();
    renderInquiryPanel();
}

function updateInquiryUI() {
    var items = getInquiry();
    var count = items.reduce(function(sum, item) {
        return sum + (item.qty || 1);
    }, 0);


    var badge = document.getElementById('inquiry-badge');
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }


    var floatBtn = document.getElementById('inquiry-float-btn');
    if (floatBtn) {
        floatBtn.style.display = count > 0 ? 'flex' : 'none';
        floatBtn.querySelector('.inquiry-float-btn__count').textContent = count;
    }
}

function showInquiryToast(label) {

    var old = document.getElementById('inquiry-toast');
    if (old) old.remove();

    var toast = document.createElement('div');
    toast.id = 'inquiry-toast';
    toast.className = 'inquiry-toast';
    toast.innerHTML =
        '<span>✓ <strong>' + label + '</strong> added to inquiry</span>' +
        '<button onclick="openInquiryPanel()" class="inquiry-toast__btn">View List</button>';
    document.body.appendChild(toast);


    requestAnimationFrame(function() {
        toast.classList.add('inquiry-toast--visible');
    });


    setTimeout(function() {
        toast.classList.remove('inquiry-toast--visible');
        setTimeout(function() {
            toast.remove();
        }, 400);
    }, 3500);
}

function openInquiryPanel() {
    var panel = document.getElementById('inquiry-panel');
    if (!panel) return;
    renderInquiryPanel();
    panel.classList.add('open');
    document.body.classList.add('modal-open');
}

function closeInquiryPanel() {
    var panel = document.getElementById('inquiry-panel');
    if (!panel) return;
    panel.classList.remove('open');
    document.body.classList.remove('modal-open');
}

function renderInquiryPanel() {
    var list = document.getElementById('inquiry-list');
    var actions = document.getElementById('inquiry-actions');
    var emptyMsg = document.getElementById('inquiry-empty');
    var items = getInquiry();

    if (!list) return;

    if (items.length === 0) {
        list.innerHTML = '';
        if (emptyMsg) emptyMsg.style.display = 'block';
        if (actions) actions.style.display = 'none';
        return;
    }

    if (emptyMsg) emptyMsg.style.display = 'none';
    if (actions) actions.style.display = 'block';



    list.innerHTML = items.map(function(item, idx) {

        var weightDisplay = item.weight ? ' \u2014 ' + getWeightLabel(item.weight) : '';
        var displayName = item.name + weightDisplay;

        return (
            '<div class="inquiry-item">' +
            '<div class="inquiry-item__info">' +
            '<strong class="inquiry-item__name">' + displayName + '</strong>' +
            '<span class="inquiry-item__price">' + item.price + '</span>' +
            '</div>' +
            '<div class="inquiry-item__qty">' +

            '<button class="inquiry-qty-btn" onclick="changeInquiryQtyByIdx(' + idx + ', -1)" aria-label="Decrease quantity">&#8722;</button>' +
            '<span>' + (item.qty || 1) + '</span>' +
            '<button class="inquiry-qty-btn" onclick="changeInquiryQtyByIdx(' + idx + ', 1)" aria-label="Increase quantity">+</button>' +
            '<button class="inquiry-remove-btn" onclick="removeInquiryItem(' + idx + ')" aria-label="Remove ' + item.name + '">\u2715</button>' +
            '</div>' +
            '</div>'
        );
    }).join('');
}

function changeInquiryQtyByIdx(idx, delta) {
    var items = getInquiry();
    if (!items[idx]) return;
    items[idx].qty = Math.max(1, (items[idx].qty || 1) + delta);
    saveInquiry(items);
    updateInquiryUI();
    renderInquiryPanel();
}

function changeInquiryQty(productId, delta) {
    var items = getInquiry();
    var item = items.find(function(i) {
        return i.id === productId;
    });
    if (!item) return;
    item.qty = Math.max(1, (item.qty || 1) + delta);
    saveInquiry(items);
    updateInquiryUI();
    renderInquiryPanel();
}

function buildInquiryEmailLink() {
    var items = getInquiry();
    if (!items.length) return 'mailto:orders@gotgreendispensary.com';

    var subject = 'Order Inquiry \u2014 Got Green Dispensary';
    var body = 'Hi Got Green,\n\nI\'d like to inquire about the following products:\n\n';

    items.forEach(function(item) {

        var weightStr = item.weight ? ' \u2014 ' + getWeightLabel(item.weight) : '';
        body += '\u2022 ' + item.name + weightStr + '  (x' + (item.qty || 1) + ')  \u2014  ' + item.price + '\n';
    });

    body += '\nPlease let me know availability and how to complete my order.\n\nThank you!';
    body += '\n\n---\nNote: This is an inquiry only, not a completed order or payment.';

    return 'mailto:orders@gotgreendispensary.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
}

function buildInquirySMSLink() {
    var items = getInquiry();
    var body = 'Hi Got Green! I\'d like to order: ';

    body += items.map(function(item) {
        var weightStr = item.weight ? ' \u2014 ' + getWeightLabel(item.weight) : '';
        return item.name + weightStr + ' x' + (item.qty || 1);
    }).join(', ');

    body += '. Please let me know next steps. (Inquiry only, not payment.)';


    return 'sms:+18323688366?body=' + encodeURIComponent(body);
}

function sendInquiryEmail() {
    window.location.href = buildInquiryEmailLink();
}

function sendInquirySMS() {
    window.location.href = buildInquirySMSLink();
}

function initInquiryPanel() {
    updateInquiryUI();


    var panel = document.getElementById('inquiry-panel');
    if (panel) {
        var backdrop = panel.querySelector('.inquiry-panel__backdrop');
        if (backdrop) backdrop.addEventListener('click', closeInquiryPanel);
    }
}

function openProductModal(productId) {

    var product;
    if (typeof productId === 'string' && productId.indexOf(' ') === -1) {
        product = PRODUCTS.find(function(p) {
            return p.id === productId;
        });
    }

    if (!product) {
        product = PRODUCTS.find(function(p) {
            return p.name === productId;
        });
    }
    if (!product) return;

    var modal = document.getElementById('product-modal');
    if (!modal) return;


    _modalSelectedWeight = null;
    _modalSelectedPrice = null;


    var el = function(id) {
        return document.getElementById(id);
    };
    el('modal-product-name').textContent = product.name;
    el('modal-type').textContent = product.strain;
    el('modal-desc').textContent = product.longDesc;


    el('modal-price').textContent = product.price;

    var modalImg = el('modal-img');

    modalImg.innerHTML = '';

    if (product.image) {
        modalImg.style.backgroundImage = 'url("' + product.image + '")';
        modalImg.style.backgroundColor = '#f5f1e8';
        modalImg.style.backgroundSize = 'contain';
        modalImg.style.backgroundPosition = product.imagePosition || 'center center';
        modalImg.style.backgroundRepeat = 'no-repeat';
    } else {
        modalImg.style.backgroundImage = '';
        modalImg.style.background = product.gradient;
    }


    var stockInfo = STOCK_LABELS[product.stock] || STOCK_LABELS['in-stock'];
    var stockEl = el('modal-stock');
    if (stockEl) {
        stockEl.textContent = stockInfo.label;
        stockEl.className = 'product-card__stock ' + stockInfo.cls;
    }


    var tagsEl = el('modal-tags');
    if (tagsEl) {
        tagsEl.innerHTML = product.tags.map(function(t) {
            return '<li>' + t + '</li>';
        }).join('');
    }


    var weightSelectorEl = el('modal-weight-selector');
    var weightMsgEl = el('modal-weight-msg');

    if (weightSelectorEl) {
        if (product.weights && Object.keys(product.weights).length > 0) {

            var pillsHTML = '<p class="weight-selector__label">Select Weight:</p>';
            Object.keys(product.weights).forEach(function(key) {
                var displayLabel = getWeightLabel(key);
                var priceValue = product.weights[key];
                pillsHTML +=
                    '<button' +
                    ' class="weight-pill"' +
                    ' onclick="selectWeightOnModal(\'' + key + '\',\'' + priceValue + '\',this)"' +
                    ' data-weight="' + key + '"' +
                    ' aria-label="Select ' + displayLabel + '"' +
                    ' aria-pressed="false"' +
                    '>' + displayLabel + '</button>';
            });
            weightSelectorEl.innerHTML = pillsHTML;
            weightSelectorEl.style.display = 'grid';
        } else {

            weightSelectorEl.innerHTML = '';
            weightSelectorEl.style.display = 'none';
        }
    }


    if (weightMsgEl) {
        weightMsgEl.style.display = 'none';
    }


    var coaEl = el('modal-coa-status');
    if (coaEl) {
        if (product.coaStatus === 'available' && product.coaFile) {
            coaEl.innerHTML = '<a href="' + product.coaFile + '" target="_blank" rel="noopener" class="btn btn--outline btn--sm">\uD83D\uDCCB View COA</a>';
        } else {
            coaEl.innerHTML = '<a href="mailto:orders@gotgreendispensary.com?subject=COA Request \u2014 ' + encodeURIComponent(product.name) + '" class="btn btn--outline btn--sm">\uD83D\uDCCB Request COA</a>';
        }
    }



    var modalInquireBtn = el('modal-inquire-btn');
    if (modalInquireBtn) {
        modalInquireBtn.onclick = function() {
            addToInquiryFromModal(product.id);

        };
    }


    var modalEmailBtn = el('modal-email-btn');
    if (modalEmailBtn) {
        var emailSubject = 'Order Inquiry \u2014 ' + product.name;
        var weightNote = _modalSelectedWeight ?
            ' (' + getWeightLabel(_modalSelectedWeight) + ')' :
            '';
        var emailBody =
            'Hi Got Green,\n\nI\'d like to order: ' + product.name + weightNote +
            ' (' + product.strain + ')\nPrice: ' + product.price +
            '\n\nPlease let me know availability and how to complete my order.\n\nThank you!';
        modalEmailBtn.href =
            'mailto:orders@gotgreendispensary.com' +
            '?subject=' + encodeURIComponent(emailSubject) +
            '&body=' + encodeURIComponent(emailBody);
    }


    var modalSMSBtn = el('modal-sms-btn');
    if (modalSMSBtn) {
        var smsBody = 'Hi Got Green! I\'d like to inquire about: ' + product.name + ' (' + product.price + '). Is it available?';

        modalSMSBtn.href = 'sms:+18323688366?body=' + encodeURIComponent(smsBody);
    }

    modal.classList.add('open');
    document.body.classList.add('modal-open');


    setTimeout(function() {
        var closeBtn = modal.querySelector('.product-modal__close');
        if (closeBtn) closeBtn.focus();
    }, 100);
}

function closeProductModal() {
    var modal = document.getElementById('product-modal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
}

function renderCOAList() {
    var list = document.getElementById('coa-product-list');
    if (!list) return;

    var activeProducts = PRODUCTS.filter(function(p) {
        return !p.disabled && p.category === 'flower';
    });

    list.innerHTML = activeProducts.map(function(product) {
        var statusLabel, statusClass, actionHTML;

        if (product.coaStatus === 'available' && product.coaFile) {
            statusLabel = 'Available';
            statusClass = 'coa-item__status--available';
            actionHTML = '<a href="' + product.coaFile + '" target="_blank" rel="noopener" class="btn btn--outline btn--sm">View COA \u2197</a>';
        } else if (product.coaStatus === 'pending') {
            statusLabel = 'Pending';
            statusClass = 'coa-item__status--pending';
            actionHTML = '<span class="coa-item__pending">Testing in progress</span>';
        } else {
            statusLabel = 'By Request';
            statusClass = 'coa-item__status--request';
            actionHTML = '<a href="mailto:orders@gotgreendispensary.com?subject=' + encodeURIComponent('COA Request \u2014 ' + product.name) + '" class="btn btn--outline btn--sm">Request COA</a>';
        }

        return (
            '<div class="coa-item">' +
            '<div class="coa-item__info">' +
            '<strong class="coa-item__name">' + product.name + '</strong>' +
            '<span class="coa-item__strain">' + product.strain + '</span>' +
            '<span class="coa-item__lab">Lab: ' + product.coaLab + '</span>' +
            '</div>' +
            '<div class="coa-item__right">' +
            '<span class="coa-item__status ' + statusClass + '">' + statusLabel + '</span>' +
            actionHTML +
            '</div>' +
            '</div>'
        );
    }).join('');
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    var form = e.target;
    var input = form.querySelector('input[type="email"]');
    var msg = document.getElementById('newsletter-msg');
    var btn = form.querySelector('button[type="submit"]');
    if (!input || !msg) return;

    var email = input.value.trim();


    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        msg.textContent = '\u2717 Please enter a valid email address.';
        msg.className = 'newsletter__msg newsletter__msg--error';
        input.focus();
        return;
    }


    if (btn) btn.disabled = true;
    msg.textContent = 'Signing you up\u2026';
    msg.className = 'newsletter__msg';


    setTimeout(function() {
        msg.textContent = '\u2713 You\'re on the list! We\'ll be in touch soon.';
        msg.className = 'newsletter__msg newsletter__msg--success';
        input.value = '';
        if (btn) btn.disabled = false;
    }, 1200);
}

(function initAgeGate() {
    var gate = document.getElementById('age-gate');
    if (!gate) return;

    var passed = sessionStorage.getItem('gg_age_verified');
    if (passed === 'yes') {
        gate.style.display = 'none';
        return;
    }

    document.body.classList.add('modal-open');

    document.getElementById('age-yes').addEventListener('click', function() {
        sessionStorage.setItem('gg_age_verified', 'yes');
        gate.style.transition = 'opacity 0.5s ease';
        gate.style.opacity = '0';
        setTimeout(function() {
            gate.style.display = 'none';
            document.body.classList.remove('modal-open');
        }, 500);
    });

    document.getElementById('age-no').addEventListener('click', function() {
        window.location.href = 'https://www.google.com';
    });


    gate.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') e.stopPropagation();
    });
})();

(function initNavbar() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;
    var ticking = false;

    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(function() {
                navbar.classList.toggle('scrolled', window.scrollY > 40);
                ticking = false;
            });
            ticking = true;
        }
    }
    window.addEventListener('scroll', onScroll, {
        passive: true
    });
    onScroll();
})();

(function initMobileMenu() {
    var hamburger = document.getElementById('hamburger');
    var drawer = document.getElementById('mobile-drawer');
    var overlay = document.getElementById('mobile-overlay');
    if (!hamburger || !drawer) return;

    function openMenu() {
        hamburger.classList.add('open');
        hamburger.setAttribute('aria-expanded', 'true');
        drawer.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        overlay.classList.add('open');
        document.body.classList.add('modal-open');
    }

    function closeMenu() {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        drawer.classList.remove('open');
        drawer.setAttribute('aria-hidden', 'true');
        overlay.classList.remove('open');
        document.body.classList.remove('modal-open');
    }

    hamburger.addEventListener('click', function() {
        drawer.classList.contains('open') ? closeMenu() : openMenu();
    });
    overlay.addEventListener('click', closeMenu);
    document.querySelectorAll('.drawer__link').forEach(function(link) {
        link.addEventListener('click', closeMenu);
    });
})();

function initScrollReveal() {
    var revealEls = document.querySelectorAll('.reveal:not(.revealed)');
    if (!revealEls.length) return;


    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        revealEls.forEach(function(el) {
            el.classList.add('revealed');
        });
        return;
    }

    var observer = new IntersectionObserver(
        function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        }
    );

    revealEls.forEach(function(el) {
        observer.observe(el);
    });
}

var _textWidgetOpen = false;

function toggleTextWidget(forceClose) {
    var widget = document.getElementById('text-widget');
    if (!widget) return;

    if (forceClose || _textWidgetOpen) {
        widget.classList.remove('open');
        widget.setAttribute('aria-hidden', 'true');
        _textWidgetOpen = false;
    } else {
        widget.classList.add('open');
        widget.setAttribute('aria-hidden', 'false');
        _textWidgetOpen = true;
    }
}

var legalContent = {
    privacy: {
        title: 'Privacy Policy',
        html: '<p>Last updated: May 2026.</p>' +
            '<h3>Information We Collect</h3>' +
            '<p>Got Green Dispensary may collect personal information you voluntarily provide, including your email address when signing up for our newsletter, and order information when you contact us directly.</p>' +
            '<h3>How We Use Your Information</h3>' +
            '<p>We use your information solely to fulfill orders, respond to inquiries, and send newsletter communications you have opted into. We do not sell your personal data to third parties.</p>' +
            '<h3>Cookies &amp; Session Storage</h3>' +
            '<p>This site uses session storage solely to store your age verification status and any active order inquiry list. No tracking or advertising cookies are used.</p>' +
            '<h3>Contact</h3>' +
            '<p>For privacy questions, email us at orders@gotgreendispensary.com.</p>'
    },
    terms: {
        title: 'Terms of Service',
        html: '<p>Last updated: May 2026.</p>' +
            '<h3>Age Requirement</h3>' +
            '<p>You must be 21 years of age or older to use this website and purchase any products. By accessing this site, you confirm you meet this requirement.</p>' +
            '<h3>Product Information</h3>' +
            '<p>All products sold by Got Green Dispensary are hemp-derived and contain \u22640.3% \u03949-THC on a dry weight basis, in compliance with the 2018 Farm Bill. These statements have not been evaluated by the FDA. Products are not intended to diagnose, treat, cure, or prevent any disease.</p>' +
            '<h3>Order Inquiries</h3>' +
            '<p>Submitting an order inquiry via email or text message does not constitute a completed order or guarantee product availability. All orders are confirmed directly by Got Green Dispensary staff.</p>' +
            '<h3>Local Laws</h3>' +
            '<p>Hemp laws vary by state and locality. It is your responsibility to review and comply with all applicable local, state, and federal laws before purchasing or possessing hemp-derived products.</p>' +
            '<h3>No Medical Claims</h3>' +
            '<p>Nothing on this website constitutes medical advice. Consult a qualified healthcare professional before using any hemp-derived product.</p>' +
            '<h3>Limitation of Liability</h3>' +
            '<p>Got Green Dispensary is not liable for any damages arising from use of products purchased through this site beyond the purchase price of those products.</p>'
    },
    age: {
        title: 'Age Verification Policy',
        html: '<p>Last updated: May 2026.</p>' +
            '<h3>21+ Requirement</h3>' +
            '<p>Got Green Dispensary requires all visitors and customers to be 21 years of age or older. We ask every visitor to confirm their age upon entering the website.</p>' +
            '<h3>Verification</h3>' +
            '<p>By clicking \u201cYes, I\'m 21+\u201d on our age gate, you confirm under penalty of misrepresentation that you are 21 years of age or older. We may require additional verification for purchases.</p>' +
            '<h3>Minors</h3>' +
            '<p>We take the protection of minors seriously. If you have reason to believe a minor has accessed this site, please contact us immediately at orders@gotgreendispensary.com.</p>'
    }
};

function showLegal(type) {
    var modal = document.getElementById('legal-modal');
    var titleEl = document.getElementById('legal-title');
    var contentEl = document.getElementById('legal-content');
    var data = legalContent[type];
    if (!modal || !data) return;

    titleEl.textContent = data.title;
    contentEl.innerHTML = data.html;
    modal.classList.add('open');
    document.body.classList.add('modal-open');


    setTimeout(function() {
        var closeBtn = modal.querySelector('.legal-modal__close');
        if (closeBtn) closeBtn.focus();
    }, 100);
}

function closeLegal() {
    var modal = document.getElementById('legal-modal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.classList.remove('modal-open');
}

(function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            var href = this.getAttribute('href');
            if (href === '#') return;
            var target = document.querySelector(href);
            if (!target) return;
            e.preventDefault();
            var offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-h'), 10) || 72;
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - offset,
                behavior: 'smooth'
            });
        });
    });
})();

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
        closeLegal();
        closeInquiryPanel();
        toggleTextWidget(true);
    }
});

document.addEventListener('DOMContentLoaded', function() {
    initShopFilters();
    renderCOAList();
    initInquiryPanel();
    initScrollReveal();
});

window.openProductModal = openProductModal;
window.closeProductModal = closeProductModal;
window.toggleTextWidget = toggleTextWidget;
window.handleNewsletterSubmit = handleNewsletterSubmit;
window.showLegal = showLegal;
window.closeLegal = closeLegal;

window.addToInquiry = addToInquiry;
window.addToInquiryFromCard = addToInquiryFromCard;
window.addToInquiryFromModal = addToInquiryFromModal;
window.removeFromInquiry = removeFromInquiry;
window.removeInquiryItem = removeInquiryItem;
window.changeInquiryQty = changeInquiryQty;
window.changeInquiryQtyByIdx = changeInquiryQtyByIdx;
window.openInquiryPanel = openInquiryPanel;
window.closeInquiryPanel = closeInquiryPanel;
window.sendInquiryEmail = sendInquiryEmail;
window.sendInquirySMS = sendInquirySMS;
window.clearInquiry = clearInquiry;

window.selectWeightOnCard = selectWeightOnCard;
window.selectWeightOnModal = selectWeightOnModal;


(function initTicker() {
    var track = document.querySelector('.announce-strip__track');
    if (!track) return;

    var x = 0;
    var speed = 0.6;
    var halfWidth = 0;

    function measure() {
        halfWidth = track.scrollWidth / 2;
    }

    function tick() {
        x -= speed;
        if (x <= -halfWidth) {
            x += halfWidth;
        }
        track.style.transform = 'translate3d(' + x + 'px, 0, 0)';
        requestAnimationFrame(tick);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            measure();
            requestAnimationFrame(tick);
        });
    } else {
        measure();
        requestAnimationFrame(tick);
    }
})();
