import { Link } from "react-router-dom";

import { formattaDecimale } from "../utils/statistiche";

function CardSeminario({
    id,
    titolo,
    descrizione,
    categoria,
    dipartimento,
    mediaRecensioni,
    numeroRecensioni
}) {
    return (
        <Link
            to={`/dettagli-seminario/${id}`}
            className="shadow border rounded padding-1 flex flex-column gap-1 pointer shadow-hover background-white"
        >
            <div className="flex-between flex-align-center">
                <div className="flex-align-center gap-05">
                    <span className="background-red color-cream width-fit padding-01-04 rounded-20">
                        {categoria}
                    </span>
                </div>

                {numeroRecensioni > 0 && (
                    <div className="flex-align-center gap-025">
                        <i className="fa-regular fa-star stella"></i>
                        <span>{formattaDecimale(mediaRecensioni)}</span>
                        <span className="info-label numero-tra-parentesi">({numeroRecensioni})</span>
                    </div>
                )}
            </div>

            <h3>{titolo}</h3>

            <p className="color-grey">{descrizione}</p>

            <div className="border-top">
                <span className="info-label">Dipartimento</span>
                <p className="info-value">{dipartimento}</p>
            </div>
        </Link>
    );
}

export default CardSeminario;