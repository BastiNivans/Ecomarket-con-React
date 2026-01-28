import React from 'react';

function Card({ titulo, imagen, descripcion }) {
    return (
        <div className="col">
            <div className="card h-100 shadow-sm border-light">
                <div className="text-center p-3">
                    <img src={imagen} className="card-img-top img-fluid" alt={titulo} style={{ maxHeight: '200px', objectFit: 'contain' }} />
                </div>
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-bold">{titulo}</h5>
                    <p className="card-text text-secondary">{descripcion}</p>
                    <div className="mt-auto">
                        <button className="btn btn-outline-success w-100">
                            <i className="fa-solid fa-eye me-2"></i> Ver detalles
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Card;