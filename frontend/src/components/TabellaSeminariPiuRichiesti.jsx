import { useState } from "react";
import { Link } from "react-router-dom";
import Filtro from "./Filtro";
import TabellaResponsive from "./TabellaResponsive";
import { formattaDecimale } from "../utils/statistiche";

const COLONNE = [
    {
        titolo: "Seminario",
        valore: seminario => (
            <Link to={`/dettagli-seminario/${seminario.id}`} className="underline-hover">
                {seminario.titolo}
            </Link>
        )
    },
    { titolo: "Prenotazioni", classe: "flex-center", valore: seminario => seminario.prenotazioni },
    {
        titolo: "Media recensioni",
        classe: "flex-end",
        valore: seminario => seminario.mediaRecensioni !== null ? (
            <span>
                <i className="fa-solid fa-star stella"></i>
                {" "}{formattaDecimale(seminario.mediaRecensioni)}/5
            </span>
        ) : (
            "Nessuna recensione"
        )
    }
];

function TabellaSeminariPiuRichiesti({ seminari, dipartimenti, categorie }) {
    const [ordinamento, setOrdinamento] = useState("Dal più richiesto");
    const [dipartimentoSelezionato, setDipartimentoSelezionato] = useState("");
    const [categoriaSelezionata, setCategoriaSelezionata] = useState("");

    // Applica i filtri e ordina i seminari
    const seminariFiltrati = seminari
        .filter(seminario =>
            (!dipartimentoSelezionato ||
                seminario.dipartimento === dipartimentoSelezionato) &&
            (!categoriaSelezionata ||
                seminario.categoria === categoriaSelezionata)
        )
        .sort((a, b) =>
            ordinamento === "Dal più richiesto"
                ? b.prenotazioni - a.prenotazioni
                : a.prenotazioni - b.prenotazioni
        );

    return (
        <div className="flex-column gap-1">
            <div className="flex-align-center gap-1 wrap column-phone">
                <Filtro
                    opzioni={["Dal più richiesto", "Dal meno richiesto"]}
                    opzioneSelezionata={ordinamento}
                    onChange={setOrdinamento}
                />

                <Filtro
                    opzioni={dipartimenti}
                    opzioneSelezionata={dipartimentoSelezionato}
                    onChange={setDipartimentoSelezionato}
                    testoPredefinito="Tutti i dipartimenti"
                />

                <Filtro
                    opzioni={categorie}
                    opzioneSelezionata={categoriaSelezionata}
                    onChange={setCategoriaSelezionata}
                    testoPredefinito="Tutte le categorie"
                />
            </div>

            {seminariFiltrati.length === 0 ? (
                <p className="color-grey">
                    Nessun seminario trovato con i filtri selezionati.
                </p>
            ) : (
                <TabellaResponsive
                    colonne={COLONNE}
                    righe={seminariFiltrati}
                    limite={3}
                    testoMostraTutte="Mostra tutti"
                />
            )}
        </div>
    );
}

export default TabellaSeminariPiuRichiesti;
