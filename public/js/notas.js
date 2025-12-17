var notas = [8, 4, 10, 6, 3, 9, 5, 7, 2];

var btn_agregar = document.getElementById('btn_agregar');
var btn_limpiar = document.getElementById('btn_limpiar');

btn_agregar.addEventListener('click', function () {

    var txt_nota = document.getElementById('txt_nota');
    var nota = parseInt(txt_nota.value);

    if (txt_nota.value == '' || nota < 0 || nota > 10) {
        console.log('Debe ingresar una nota entre 0 y 10');
        return;
    }
    notas.push(nota);
    txt_nota.value = "";

    mostrarNotas();
});

btn_limpiar.addEventListener('click', function () {
    notas = [];
    mostrarNotas();
});


function mostrarNotas() {

    var lista_notas = document.getElementById('lista_notas');
    lista_notas.innerHTML = '';

    notas.forEach(function (nota) {

        var label = document.createElement('label');
        label.classList.add('list-group-item');
        label.textContent = 'Nota: ' + nota;

        
        lista_notas.appendChild(label);

    });

    calcularCurso();
}

function calcularCurso() {

    aprobados = document.getElementById('txt_aprobados').textContent;
    reprobados = document.getElementById('txt_reprobados').textContent;
    supletorio = document.getElementById('txt_supletorio').textContent;
    promedio =  document.getElementById('txt_promedio').textContent;
    estado= document.getElementById('txt_estado_curso').textContent;

    var aprobados = 0;
    var reprobados = 0;
    var supletorio = 0;
    var suma = 0;
    var promedio = 0;
    var estado = '';

    notas.forEach(function (nota) {

        suma = suma + nota;

        if (nota >= 7) {
            aprobados++;
        } else if (nota >= 5) {
            supletorio++;
        } else {
            reprobados++;
        }

    });

    if (notas.length > 0) {
        promedio = suma / notas.length;
    } else {
        promedio = 0;
    }

    if (promedio >= 7) {
        estado = 'CURSO APROBADO';
    } else {
        estado = 'CURSO REPROBADO';
    }

    aprobados = document.getElementById('txt_aprobados').textContent;
    reprobados = document.getElementById('txt_reprobados').textContent;
    supletorio = document.getElementById('txt_supletorio').textContent;
    promedio =  document.getElementById('txt_promedio').textContent;
    estado= document.getElementById('txt_estado_curso').textContent;
}

mostrarNotas();
