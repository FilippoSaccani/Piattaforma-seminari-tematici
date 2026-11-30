import { useNavigate, useOutletContext } from "react-router-dom";
import { useState } from "react";

import { useCategorieDipartimenti } from "../hooks/useCategorieDipartimenti";

import Titolo from "../components/Titolo";
import FormSeminario from "../components/FormSeminario";

function AggiungiSeminario() {
    const navigate = useNavigate();
    const { utente } = useOutletContext();

    const { categorie, dipartimenti } = useCategorieDipartimenti();

    const [seminario, setSeminario] = useState({
        // Il docente relatore è l'utente collegato
        docente: utente.nome,
        email: utente.email,
        dipartimento: "",
        categoria: "",
        titolo: "",
        descrizione_breve: "",
        descrizione_dettagliata: "",
        requisiti: "",
        durata: "",
        modalita: ["In presenza"],
        anni: [],
        limite_prenotazioni: "",
        video: null
    });

    function aggiungiSeminario(event) {
        event.preventDefault();

        // TODO: invio dei dati al backend tramite fetch

        // I seminari del docente ora si vedono nella Home (vista "I miei seminari")
        navigate("/");
    }

    return (
        <div className="page-content flex-column gap-2">

            <Titolo
                titolo="Aggiungi seminario"
                sottotitolo="Inserisci le informazioni necessarie per pubblicare un nuovo seminario."
            />

            <FormSeminario
                seminario={seminario}
                setSeminario={setSeminario}
                categorie={categorie}
                dipartimenti={dipartimenti}
                onSubmit={aggiungiSeminario}
                testoPulsante="Aggiungi seminario"
                onClickAnnulla={() => navigate("/docente/prenotazioni")}
            />

        </div>
    );
}

export default AggiungiSeminario;
