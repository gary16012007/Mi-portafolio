function mostrarSeccion(id) {
    document.querySelectorAll('.seccion').forEach(sec => {
        sec.classList.remove('activa');
    });

    document.getElementById(id).classList.add('activa');

    document.querySelectorAll('.sidebar li').forEach(li => {
        li.classList.remove('activo');
        if (li.getAttribute('onclick').includes(id)) {
            li.classList.add('activo');
        }
    });
}

console.log("Dashboard cargado ✔️");
