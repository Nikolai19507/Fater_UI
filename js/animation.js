export { noAnimateMenu, initMenuHoverBlur, callAnimate };


// =======================
//  Hover эффект blur меню
// =======================
function initMenuHoverBlur() {
    const items = document.querySelectorAll('.li-blur');
    if (!items.length) return;

    items.forEach(item => {
        item.addEventListener('mouseover', () => {
            item.classList.add('active');
            items.forEach(el => el !== item && el.classList.add('active-blur'));
        });

        item.addEventListener('mouseout', () => {
            item.classList.remove('active');
            items.forEach(el => el !== item && el.classList.remove('active-blur'));
        });
    });
}

const animation = document.querySelectorAll('[data-animation="track"]');

const animateSwitcherCheckbox = document.getElementById('animate-checkbox');

const callback = (entries, observer) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animation-active');
        } else {
            entry.target.classList.remove('animation-active');
        }

    })
}

const options = {
    threshold: 0.1,
}

const observer = new IntersectionObserver(callback, options);


function callAnimate() {
    animation.forEach((item) => observer.observe(item));
};
function noAnimate() {
    observer.disconnect();
};


let deletClassAnimate = document.querySelectorAll('.animate-hidden');


animateSwitcherCheckbox.addEventListener('change', () => {

    if (animateSwitcherCheckbox.checked) {
        callAnimate();

        deletClassAnimate.forEach(e => {
            e.classList.add('animate-hidden');
        });

        if (window.innerWidth < 1025) {
            headerInner.classList.remove('animate-hidden');
        }

    } else {
        noAnimate();

        deletClassAnimate.forEach(e => {
            e.classList.remove('animate-hidden');
        });
    }
});

function noAnimateMenu() {

    const headerInner = document.querySelector('.header__inner');
    if (window.innerWidth < 1025) {
        headerInner.classList.remove('animate-hidden');
    }
}



