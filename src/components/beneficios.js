import React from 'react';

function Beneficios() {
    return (
        <section className="container my-5">
            <h2 className="text-center text-success mb-5">Nuestros Beneficios</h2>
            <div className="row">

                <div className="col-md-4 mb-3">
                    <div className="card h-100 border-success text-center p-3">
                        <div className="card-body">
                            <i className="fa-solid fa-recycle fa-3x text-success mb-3"></i>
                            <h5 className="card-title">100% Reciclable</h5>
                            <p className="card-text">Empaques biodegradables que cuidan el planeta.</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card h-100 border-success text-center p-3">
                        <div className="card-body">
                            <i className="fa-solid fa-paw fa-3x text-success mb-3"></i>
                            <h5 className="card-title">Cruelty Free</h5>
                            <p className="card-text">Productos libres de testeo animal.</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card h-100 border-success text-center p-3">
                        <div className="card-body">
                            <i className="fa-solid fa-earth-americas fa-3x text-success mb-3"></i>
                            <h5 className="card-title">Sostenibilidad</h5>
                            <p className="card-text">Apoyamos la producción local y consciente.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Beneficios;