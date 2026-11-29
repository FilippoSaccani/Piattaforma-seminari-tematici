import { useNavigate } from "react-router-dom";

import pagina_non_trovata from "../assets/pagina_non_trovata.png";

import StatoVuoto from "../components/StatoVuoto";

function PaginaNonTrovata() {
    const navigate = useNavigate();

    return (
        <div className="page-content">
            <StatoVuoto
                titolo="Pagina non trovata"
                descrizione="La pagina che stai cercando non esiste oppure è stata spostata."
                immagine={pagina_non_trovata}
                testoPulsante="Torna alla Home"
                onClick={() => navigate("/")}
            />
        </div>
    );
}

export default PaginaNonTrovata;