const express = require('express');
const path = require('path');

const app = express();
const PUERTO = 3000;

// Permite recibir datos JSON y servir las páginas desde public/.
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Productos de ejemplo para el sitio El Mundo de las Mascotas.
const productos = [
    {
        id: 1,
        nombre: 'Alimento para perros',
        descripcion: 'Alimento balanceado para el cuidado diario de los perros.',
        precio: 12.50,
        categoria: 'Alimentos',
        imagen: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=900&q=80'
    },
    {
        id: 2,
        nombre: 'Juguete para gatos',
        descripcion: 'Juguete para mantener entretenidos a los gatos.',
        precio: 5.75,
        categoria: 'Juguetes',
        imagen: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=900&q=80'
    },
    {
        id: 3,
        nombre: 'Correa para perros',
        descripcion: 'Correa resistente para paseos seguros.',
        precio: 8.99,
        categoria: 'Accesorios',
        imagen: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=80'
    },
    {
        id: 4,
        nombre: 'Plato para mascotas',
        descripcion: 'Plato práctico para servir agua o alimento.',
        precio: 6.25,
        categoria: 'Accesorios',
        imagen: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80'
    }
];

// GET: devuelve los productos en formato JSON.
app.get('/api/menu', (req, res) => {
    res.json(productos);
});

// Los mensajes quedan guardados en memoria mientras el servidor esté encendido.
const mensajes = [];

// POST: recibe y valida el formulario de contacto.
app.post('/api/contacto', (req, res) => {
    const { nombre, correo, mascota, mensaje } = req.body || {};

    if (
        !nombre || !nombre.trim() ||
        !correo || !correo.trim() ||
        !correo.includes('@') ||
        !mensaje || !mensaje.trim()
    ) {
        return res.status(400).json({
            error: 'Completa nombre, correo válido y mensaje.'
        });
    }

    const nuevoMensaje = {
        id: mensajes.length + 1,
        nombre: nombre.trim(),
        correo: correo.trim(),
        mascota: mascota || 'No especificada',
        mensaje: mensaje.trim()
    };

    mensajes.push(nuevoMensaje);
    console.log('Mensaje recibido:', nuevoMensaje);

    return res.status(201).json({
        texto: '¡Mensaje enviado correctamente, ' + nuevoMensaje.nombre + '! Gracias por contactarnos.'
    });
});

// Ruta de comprobación para revisar los mensajes recibidos.
app.get('/api/mensajes', (req, res) => {
    res.json(mensajes);
});

app.listen(PUERTO, () => {
    console.log(`Servidor listo en http://localhost:${PUERTO}`);
});
