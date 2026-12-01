import { useEffect, useState } from "react";
import { useParams, useNavigate, useOutletContext } from "react-router-dom";

import api from "../services/api";
import { useCategorieDipartimenti } from "../hooks/useCategorieDipartimenti";

import Titolo from "../components/Titolo";
import FormSeminario from "../components/FormSeminario";
import PaginaNonTrovata from "./PaginaNonTrovata";

function ModificaSeminario() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { utente } = useOutletContext();

    const { categorie, dipartimenti } = useCategorieDipartimenti();
    const [seminario, setSeminario] = useState(null);
    const [nonTrovato, setNonTrovato] = useState(false);

    useEffect(() => {
        api.get(`/seminari/${id}`)
            .then(risposta => setSeminario(risposta.data))
            // Il seminario non esiste (per esempio un indirizzo scritto a mano)
            .catch(errore => {
                if (errore.response?.status === 404) {
                    setNonTrovato(true);
                }
            });
    }, [id]);

    function salvaModifiche(event) {
        event.preventDefault();

        navigate(`/dettagli-seminario/${id}`);
    }

    if (!seminario && !nonTrovato) return null;

    // Seminario inesistente oppure di un altro docente
    if (nonTrovato || seminario.email !== utente.email) {
        return <PaginaNonTrovata />;
    }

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
