import React from 'react';
import Bienvenida from '../components/bienvenida';
import Beneficios from '../components/beneficios';

function Home() {
    return (
        <main>
            <Bienvenida />

            <section className="container my-5 text-center">
                <h2 className="text-success mb-4">Quiénes Somos</h2>
                <div className="row justify-content-center">
                    <div className="col-md-8">
                        <p>EcoMarket es una empresa chilena nacida con la misión de acercar la sustentabilidad a todos los hogares. Seleccionamos cuidadosamente productos que respetan el medio ambiente.</p>
                        <p>Creemos firmemente que pequeños cambios en nuestros hábitos de consumo pueden generar un gran impacto en el planeta.</p>
                    </div>
                </div>
            </section>

            <Beneficios />
        </main>
    );
}

export default Home;