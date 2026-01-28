import React from 'react';
import { Link } from 'react-router-dom';

function Bienvenida() {
    return (
        <section className="bg-success text-white py-5 text-center">
            <div className="container py-5">
                <h1 className="display-3 fw-bold mb-3">Bienvenido a EcoMarket</h1>
                <p className="lead mb-4">Productos 100% naturales y sustentables para tu hogar y cuidado personal.</p>
                <Link to="/productos" className="btn btn-dark btn-lg">Ver Catálogo</Link>
            </div>
        </section>
    );
}

export default Bienvenida;