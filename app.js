const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// Ruta para moneda
app.post('/convertir-moneda', (req, res) => {
    const { pesos } = req.body;
    const tipoCambio = 17.16;
    const resultado = parseFloat(pesos) / tipoCambio;
    res.json({ dolares: resultado });
});

// Ruta para calificaciones
app.post('/calcular-promedio', (req, res) => {
    const { notas } = req.body;
    const suma = notas.reduce((a, b) => a + b, 0);
    const promedio = suma / notas.length;
    res.json({ promedio: promedio });
});

//liMPIAR CAMPO DE CALIFICACIONES

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
//app.listen(3000, () => {
//    console.log('Servidor corriendo en http://localhost:3000');

//});
