import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";

import api from "../services/api";
import { useCategorieDipartimenti } from "../hooks/useCategorieDipartimenti";

import Titolo from "../components/Titolo";
import FormSeminario from "../components/FormSeminario";

function ModificaSeminario() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { categorie, dipartimenti } = useCategorieDipartimenti();
    const [seminario, setSeminario] = useState(null);

    useEffect(() => {
        api.get(`/seminari/${id}`).then(risposta => setSeminario(risposta.data));
    }, [id]);

    function salvaModifiche(event) {
        event.preventDefault();

        navigate(`/dettagli-seminario/${id}`);
    }

    if (!seminario) return null;

    return (
        <div className="page-content flex-column gap-2">

            <Titolo
                titolo="Modifica seminario"
                sottotitolo="Aggiorna le informazioni del tuo seminario."
            />

            <FormSeminario
                seminario={seminario}
                setSeminario={setSeminario}
                categorie={categorie}
                dipartimenti={dipartimenti}
                onSubmit={salvaModifiche}
                testoPulsante="Salva modifiche"
                onClickAnnulla={() => navigate(`/dettagli-seminario/${id}`)}
            />

        </div>
    );
}

export default ModificaSeminario;
