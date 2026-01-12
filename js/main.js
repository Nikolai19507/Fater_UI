import {
    noAnimateMenu, initMenuHoverBlur, callAnimate
} from './animation.js';

const scrollPx = window.innerWidth - document.documentElement.clientWidth;


// =======================
//  Hover-анимация кнопок авторизации
// =======================
const btnSignup = document.querySelector('.auth-buttons__signup');
const btnLogin = document.querySelector('.auth-buttons__login');

function initAuthButtons() {

    if (!btnSignup || !btnLogin) return;

    const toggleActive = hovered => {
        btnSignup.classList.toggle('active', !hovered);
        btnLogin.classList.toggle('active', hovered);
    };

    btnLogin.addEventListener('mouseenter', () => toggleActive(true));
    btnLogin.addEventListener('mouseleave', () => toggleActive(false));

};


// =======================
//  Swiper
// =======================

function initSwiper() {
    if (typeof Swiper === 'undefined') {
        console.warn('Swiper не подключён!');
        return;
    }

    new Swiper(".mySwiper", {
        centeredSlides: true,
        slidesPerView: 1,
        loop: true,
        autoplay: {
            delay: 2500,
            pauseOnMouseEnter: false,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
                spaceBetween: 20,
            },
            1024: {
                slidesPerView: 2,
                spaceBetween: 32,
                autoplay: {
                    delay: 2500,
                    pauseOnMouseEnter: true,
                },
            },
        },
    });
}


// =======================
//  Перемещение блока авторизации
// =======================
function initAdaptiveAuthButtons() {
    const isMobile = window.innerWidth < 1025;
    const headerInner = document.querySelector('.header__inner');
    const authButtons = document.querySelector('.auth-buttons');
    const menuWrap = document.querySelector('.menu-wrap');
    if (!authButtons || !headerInner || !menuWrap) return;

    let isMobileLayout = null;

    function move() {
        if (isMobile && isMobileLayout !== true) {
            menuWrap.appendChild(authButtons);
            isMobileLayout = true;
        }
        else if (!isMobile && isMobileLayout !== false) {
            headerInner.appendChild(authButtons);
            isMobileLayout = false;
        }
    }

    move();
    window.addEventListener('resize', move);
}


// =======================
//  Бургер
// =======================


function initBurgerMenu() {
    const burger = document.querySelector('[aria-label="Menu"]');
    const menuWrap = document.querySelector('.menu-wrap');
    if (!burger || !menuWrap) return;

    burger.addEventListener('click', () => {
        const isOpen = menuWrap.classList.contains('active');

        if (!isOpen) {
            lockScroll();
        } else {
            unlockScroll();
        }

        burger.classList.toggle('active');
        menuWrap.classList.toggle('active');
    });
}


// =======================
//  Клонирование меню в футер
// =======================

function initFooterMenuClone() {
    const menu = document.querySelector('.menu-nav');
    const footerMenu = document.getElementById('clone-menu');
    if (!menu || !footerMenu) return;

    footerMenu.append(menu.cloneNode(true));
}



// =======================
//  Клик по пунктам меню внутри бургера
// =======================
const burger = document.querySelector('[aria-label="Menu"]');
const menuWrap = document.querySelector('.menu-wrap');
const items = document.querySelectorAll('.menu-nav__list li');

function initMenuClickClose() {
    if (!burger || !menuWrap || !items.length) return;

    items.forEach(item => {
        item.addEventListener('click', () => {
            burger.classList.remove('active');
            menuWrap.classList.remove('active');
            unlockScroll();
        });
    });
}


// =======================
//  Аккордеон
// =======================

function initAccordions() {
    const accordions = document.querySelectorAll('.accordion');
    if (!accordions.length) return;

    accordions.forEach(accordion => {
        accordion.addEventListener('click', () => {
            const control = accordion.querySelector('.accordion__control');
            const content = accordion.querySelector('.accordion__content');

            accordion.classList.toggle('open');
            const isOpen = accordion.classList.contains('open');

            control.setAttribute('aria-expanded', isOpen);
            content.setAttribute('aria-hidden', !isOpen);
            content.style.maxHeight = isOpen ? content.scrollHeight + 'px' : null;
        });
    });
}



// =======================
//  popup
// =======================

function lockScroll() {
    document.body.style.paddingRight = scrollPx + 'px';
    document.body.style.overflowY = 'hidden';
}
function unlockScroll() {
    document.body.style.paddingRight = '';
    document.body.style.overflowY = '';
}

const popup = document.querySelector('.popup');
const popupCloseBtn = document.querySelector('.popup__close');

btnSignup.addEventListener('click', () => {
    popup.classList.add('active');
    lockScroll();
});

popup.addEventListener('click', (e) => {
    if (e.target === popup) hidePopup();
});

function hidePopup() {
    popup.classList.remove('active');

    if (burger.classList.contains('active') && menuWrap.classList.contains('active')) {
        lockScroll();
    } else {
        unlockScroll();
    }

}
popupCloseBtn.addEventListener('click', hidePopup);

document.addEventListener('keydown', (e) => {

    if (e.key === 'Escape') hidePopup();
});




// =======================
//  кнопка вверх
// =======================

const btnScrollTop = document.querySelector('.scroll-top');

function handleScroll() {
    if (window.scrollY > 600) {
        btnScrollTop.classList.add('active');
    } else {
        btnScrollTop.classList.remove('active');
    }
}

function initScrollTop() {
    window.removeEventListener('scroll', handleScroll);

    if (window.innerWidth > 1025) {
        window.addEventListener('scroll', handleScroll);
    } else {
        btnScrollTop.classList.remove('active');
    }
}
initScrollTop();


btnScrollTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// =======================
//  Запуск
// =======================

function resizePage() {
    window.addEventListener('resize', () => {
        initAdaptiveAuthButtons();
        initScrollTop();
        noAnimateMenu();
    })
}

document.addEventListener('DOMContentLoaded', () => {
    initAdaptiveAuthButtons();
    initAccordions();
    initAuthButtons();
    initSwiper();
    initBurgerMenu();
    initFooterMenuClone();
    initMenuHoverBlur();
    initMenuClickClose();
    noAnimateMenu();
    resizePage();
    callAnimate();

});


