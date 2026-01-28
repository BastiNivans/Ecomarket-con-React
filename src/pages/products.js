import React from 'react';
import Card from '../components/Card';
import Carrusel from '../components/carrusel';

function Products() {
    const listaProductos = [
        {
            id: 1,
            titulo: "Cepillo de Bambú",
            imagen: "/images/cepillobambu.webp",
            descripcion: "Biodegradable y suave."
        },
        {
            id: 2,
            titulo: "Shampoo en Barra",
            imagen: "/images/shampoo.png",
            descripcion: "Sin plásticos ni sulfatos."
        },
        {
            id: 3,
            titulo: "Bolsa Reutilizable",
            imagen: "/images/bolsa.jpg",
            descripcion: "Algodón orgánico resistente."
        },
        {
            id: 4,
            titulo: "Botella de Vidrio",
            imagen: "/images/botella.webp",
            descripcion: "Reutilizable y térmica."
        },
        {
            id: 5,
            titulo: "Jabón Artesanal",
            imagen: "/images/jabon.webp",
            descripcion: "Hecho con aceites esenciales."
        },
        {
            id: 6,
            titulo: "Set Bombillas",
            imagen: "/images/bombilla.jpg",
            descripcion: "Acero inoxidable con limpiador."
        }
    ];

    return (
        <main>
            <Carrusel />

            <div className="container my-5">
                <h1 className="text-center mb-5 text-success fw-bold">Catálogo Completo</h1>

                <div className="row row-cols-1 row-cols-md-3 g-4">
                    {listaProductos.map((producto) => (
                        <Card
                            key={producto.id}
                            titulo={producto.titulo}
                            imagen={producto.imagen}
                            descripcion={producto.descripcion}
                        />
                    ))}
                </div>
            </div>
        </main>
    );
}

export default Products;