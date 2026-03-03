import React from 'react';
import './Home.css';
import Card from '../../components/Card/Card';
import gunsnroses from '../../assets/gunsnroses.png';
import beatles from '../../assets/beatles.jpg';
import ledzeppelin from '../../assets/ledzeppelin.jpg';

function Home() {
return(
    <main>
        <section class="home section">
            <div class="main-info">
                <div className="cards__container container">
                    <Card 
                        imagen={gunsnroses}
                        titulo="Guns N' Roses"
                        descripcion="Es una icónica banda estadounidense de hard rock formada en Los Ángeles en 1985. Son conocidos por su sonido crudo y emotivo y por su mezcla de hard rock con influencias del blues y el punk."
                    />
                    <Card 
                        imagen={beatles}
                        titulo="The Beatles"
                        descripcion="Evolucionaron del pop/rock a la psicodelia, redefiniendo la música popular con composiciones colectivas, innovación en estudio, canciones icónicas y un impacto cultural masivo, convirtiéndose en el grupo más influyente de la historia."
                    />
                    <Card
                        imagen={ledzeppelin}
                        titulo="Led Zeppelin"
                        descripcion="Fue una de las bandas de rock más influyentes de los años 70, pionera del hard rock y heavy metal. La banda es reconocida por su virtuosismo técnico y sus intensas actuaciones en directo, consolidándose como uno de los pilares fundamentales en la historia del rock."
                    />
                </div>

            </div>
            
        </section>
    </main>
)
}

export default Home