// --- Lógica de Navegación ---
const btnCalif = document.getElementById('btnNavCalif');
const btnConv = document.getElementById('btnNavConversion');
const modCalif = document.getElementById('moduloCalif');
const modConv = document.getElementById('moduloConversion');

btnCalif.onclick = () => {
    modCalif.classList.remove('oculto');
    modConv.classList.add('oculto');
    btnCalif.classList.add('activo');
    btnConv.classList.remove('activo');
};

btnConv.onclick = () => {
    modConv.classList.remove('oculto');
    modCalif.classList.add('oculto');
    btnConv.classList.add('activo');
    btnCalif.classList.remove('activo');
};

// --- Lógica de Calificaciones ---
document.getElementById('btnCalcular').onclick = () => {
    const notas = [
        parseFloat(document.getElementById('unidad1').value) || 0,
        parseFloat(document.getElementById('unidad2').value) || 0,
        parseFloat(document.getElementById('unidad3').value) || 0
    ];

    fetch('/calcular-promedio', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ notas })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById('promedio').value = data.promedio.toFixed(2);
        document.getElementById('estatus').value = data.promedio >= 6 ? "APROBADO" : "REPROBADO";
    });
};
// Función para el botón Limpiar
document.getElementById('btnLimpiar').onclick = () => {
    // Limpiar inputs de escritura
    document.getElementById('nombre').value = '';
    document.getElementById('unidad1').value = '';
    document.getElementById('unidad2').value = '';
    document.getElementById('unidad3').value = '';
    
    // Resetear campos de lectura
    document.getElementById('promedio').value = '---';
    document.getElementById('estatus').value = '---';
    
    console.log("Formulario de calificaciones limpio");
};

// --- Lógica de Conversión ---
document.getElementById('btnConvertir').onclick = () => {
    const pesos = document.getElementById('montoPesos').value;

    fetch('/convertir-moneda', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ pesos })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById('resultadoConversion').innerText = `Total: $${data.dolares.toFixed(2)} USD`;
    });
};