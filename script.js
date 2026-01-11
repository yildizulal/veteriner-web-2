const navToggle = document.getElementById('nav_toggle');
const navClose = document.getElementById('nav_close');
const navMenu = document.getElementById('nav_menu');
const nav_links = document.querySelectorAll('nav_link');



if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show_menu');
    })
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show_menu');
    })
}

nav_links.forEach(n => n.addEventListener('click', () => {
    navMenu.classList.remove('show_menu');
}))
