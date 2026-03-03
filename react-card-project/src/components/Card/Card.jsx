import React from "react";
import './Card.css';

const Card = ({ imagen, titulo, descripcion}) => {
return (
    <article className="card__article">
        <div className="card__superior">
            <img src={imagen} alt="album" />
        </div>
        <div className="card__middle">
            <h3 className="card__title">{titulo}</h3>
            <p className="card__description">
                {descripcion}
            </p>
        </div>
        <div className="card__inferior">
            <button className="card__button">▶ Seleccionar</button>
        </div>
    </article>
)
}

export default Card