import React from 'react';

function Carrusel() {
  return (
    <div id="carruselEcoMarket" className="carousel slide shadow-sm mb-5" data-bs-ride="carousel">

      <div className="carousel-indicators">
        <button type="button" data-bs-target="#carruselEcoMarket" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#carruselEcoMarket" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#carruselEcoMarket" data-bs-slide-to="2"></button>
      </div>

      <div className="carousel-inner">
        <div className="carousel-item active" data-bs-interval="4000">
          <img
            src="/images/carousel1.jpg"
            className="d-block w-100"
            alt="Oferta 1"
            style={{ height: '500px', objectFit: 'contain', backgroundColor: '#f0f0f0' }}
          />

          <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
            <h5 className="fw-bold">Ofertas de Verano</h5>
            <p>Descuentos increíbles</p>
          </div>
        </div>

        <div className="carousel-item" data-bs-interval="4000">
          <img
            src="/images/carousel2.webp"
            className="d-block w-100"
            alt="Oferta 2"
            style={{ height: '500px', objectFit: 'contain', backgroundColor: '#f0f0f0' }}
          />

          <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
            <h5 className="fw-bold">Nuevos Productos</h5>
            <p>Descubre la nueva colección</p>
          </div>
        </div>

        <div className="carousel-item" data-bs-interval="4000">
          <img
            src="/images/carousel3.webp"
            className="d-block w-100"
            alt="Oferta 3"
            style={{ height: '500px', objectFit: 'contain', backgroundColor: '#f0f0f0' }}
          />

          <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded">
            <h5 className="fw-bold">Envío Gratis</h5>
            <p>A todo el país</p>
          </div>
        </div>
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#carruselEcoMarket" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true" style={{ filter: 'invert(1)' }}></span>
      </button>

      <button className="carousel-control-next" type="button" data-bs-target="#carruselEcoMarket" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true" style={{ filter: 'invert(1)' }}></span>
      </button>
    </div>
  );
}

export default Carrusel;