import React from 'react';

function Contacto() {
    return (
        <main className="container my-5">
            <h1 className="text-center mb-5 text-success fw-bold">Contáctanos</h1>

            <div className="row">

                <div className="col-md-6 mb-4">
                    <div className="card shadow-sm p-4 h-100">
                        <h3 className="mb-4 fw-bold">Envíanos un mensaje</h3>
                        <form>
                            <div className="mb-3">
                                <label htmlFor="nombre" className="form-label">Nombre Completo</label>
                                <input type="text" className="form-control" id="nombre" placeholder="Tu nombre" required />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Correo Electrónico</label>
                                <input type="email" className="form-control" id="email" placeholder="nombre@ejemplo.com" required />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="mensaje" className="form-label">Mensaje</label>
                                <textarea className="form-control" id="mensaje" rows="4" placeholder="Escribe tu consulta aquí" required></textarea>
                            </div>

                            <button type="submit" className="btn btn-success w-100 fw-bold">Enviar Mensaje</button>
                        </form>
                    </div>
                </div>

                <div className="col-md-6 mb-4">
                    <div className="h-100 p-4 bg-light rounded">
                        <h3 className="mb-3 fw-bold">Información de Contacto</h3>
                        <p className="mb-4">
                            Estamos atentos a tus dudas sobre nuestros productos ecologicos, como tambien sobre nuestros servicios y promociones.
                        </p>

                        <ul className="list-unstyled">

                            <li className="mb-4 d-flex align-items-center">
                                <i className="fa-solid fa-location-dot text-success fs-4 me-3"></i>
                                <span>Av. San carlos 123, Santiago, Chile</span>
                            </li>

                            <li className="mb-4 d-flex align-items-center">
                                <i className="fa-solid fa-phone text-success fs-4 me-3"></i>
                                <span>+56 9 1234 5678</span>
                            </li>

                            <li className="mb-4 d-flex align-items-center">
                                <i className="fa-solid fa-envelope text-success fs-4 me-3"></i>
                                <span>contacto@ecomarket.cl</span>
                            </li>
                        </ul>
                    </div>
                </div>

            </div>
        </main>
    );
}

export default Contacto;