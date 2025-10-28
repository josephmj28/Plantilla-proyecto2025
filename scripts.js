document.addEventListener('DOMContentLoaded', function() {
    debugger;
    const menuToggle = document.querySelector('.menu-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');

    menuToggle.addEventListener('click', function() {
        // Alterna la clase 'active' en el botón y el menú
        menuToggle.classList.toggle('active');
        dropdownMenu.classList.toggle('open');
    });
});

const btnUsuario = document.getElementById('btn-usuario');
const btnEmprendedor = document.getElementById('btn-emprendedor');
const btnUsuario2 = document.getElementById('btn-usuario2');
const btnEmprendedor2 = document.getElementById('btn-emprendedor2');

const formUsuario = document.getElementById('form-usuario');
const formEmprendedor = document.getElementById('form-emprendedor');

function activarUsuario() {
    formUsuario.classList.add('active');
    formEmprendedor.classList.remove('active');

    btnUsuario.classList.add('active-selector');
    btnEmprendedor.classList.remove('active-selector');
    btnUsuario2.classList.add('active-selector');
    btnEmprendedor2.classList.remove('active-selector');
}

function activarEmprendedor() {
    formUsuario.classList.remove('active');
    formEmprendedor.classList.add('active');

    btnUsuario.classList.remove('active-selector');
    btnEmprendedor.classList.add('active-selector');
    btnUsuario2.classList.remove('active-selector');
    btnEmprendedor2.classList.add('active-selector');
}

btnUsuario.addEventListener('click', activarUsuario);
btnUsuario2.addEventListener('click', activarUsuario);

btnEmprendedor.addEventListener('click', activarEmprendedor);
btnEmprendedor2.addEventListener('click', activarEmprendedor);
