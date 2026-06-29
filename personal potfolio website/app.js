const hamb = document.querySelector('.header .nav-bar .nav-list .hamb');
const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
const header = document.querySelector('.header .container');

if (hamb && mobile_menu) {
    hamb.addEventListener('click', () => {
        hamb.classList.toggle('active');
        mobile_menu.classList.toggle('active');
    });
}

document.addEventListener('scroll', () => {
    const scroll_position = window.scrollY;
    if (header) {
        header.style.backgroundColor = scroll_position > 250 ? '#29323c' : 'transparent';
    }
});