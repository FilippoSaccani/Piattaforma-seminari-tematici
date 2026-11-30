
import { useEffect, useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

import api from "../services/api";
import { useCategorieDipartimenti } from "../hooks/useCategorieDipartimenti";

import seminari_non_disponibili from "../assets/seminari_non_disponibili.png";

import StatoVuoto from "../components/StatoVuoto";
import Titolo from "../components/Titolo";
import BarraRicerca from "../components/BarraRicerca";
import Filtro from "../components/Filtro";
import TextareaProposta from "../components/TextareaProposta";
import GrigliaSeminari from "../components/GrigliaSeminari";
import Pulsante from "../components/Pulsante";

function Home() {
    const { utente } = useOutletContext();
    const navigate = useNavigate();
    
    const [idDocente, setIdDocente] = useState(null);
    const [visualizzazione, setVisualizzazione] = useState("I miei seminari");
    const { categorie, dipartimenti } = useCategorieDipartimenti();
    const [seminari, setSeminari] = useState(null);

    useEffect(() => {
        api.get("/seminari").then(risposta => setSeminari(risposta.data));

        if (utente.ruolo === "Docente") {
            api.get("/utente").then(risposta => setIdDocente(risposta.data.id));
        }
    }, [utente.ruolo]);

    // Finché non arrivano i seminari (e, per il docente, il suo id) non si mostra l'elenco,
    // così non compare per un attimo "Nessun seminario disponibile"
    const datiPronti = seminari !== null && (utente.ruolo !== "Docente" || idDocente !== null);

    const seminariVisualizzati = !datiPronti
        ? []
        : utente.ruolo === "Docente"
        ? seminari.filter(seminario =>
            visualizzazione === "Tutti i seminari" ||
            seminario.idDocente === idDocente
        )
        : seminari;

    const [testoRicerca, setTestoRicerca] = useState("");
    const [categoriaSelezionata, setCategoriaSelezionata] = useState("");
    const [dipartimentoSelezionato, setDipartimentoSelezionato] = useState("");

    return (
        <div className="page-content flex-column gap-2">
            <Titolo
                titolo="Seminari tematici"
                sottotitolo="I seminari tematici si propongono di approfondire i contenuti delle discipline curricolari e di avvicinare gli studenti al mondo universitario, attraverso l’esplorazione di tematiche di attualità e di particolare rilevanza scientifica e sociale."
                paragrafo={seminari?.length > 0 && utente.ruolo === "Scuola" ? "Non trovi l'argomento che cerchi? Puoi suggerire nuove categorie e seminari selezionando la categoria «Altro»!" : ""}
            />

            {!datiPronti ? null : seminari.length === 0 ? (
                <StatoVuoto
                    titolo="Nessun seminario disponibile"
                    descrizione="Al momento non ci sono seminari da consultare. Torna a trovarci!"
                    immagine={seminari_non_disponibili}
                />
            ) : (
                <>
                    <div className="flex-column gap-05">
                        <BarraRicerca
                            placeholder="Cerca seminari, docenti, categorie o dipartimenti..."
                            value={testoRicerca}
                            onChange={setTestoRicerca}
                        />

                        <div className="flex-align-center gap-1 column">
                            <div className="flex-align-center gap-1 column-phone width-phone">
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
                                    mostraAltro={utente.ruolo === "Scuola"}
                                />
                            </div>


                            {utente.ruolo === "Docente" && (
                                <Filtro
                                    opzioni={["I miei seminari", "Tutti i seminari"]}
                                    opzioneSelezionata={visualizzazione}
                                    onChange={setVisualizzazione}
                                />
                            )}
                        </div>
                    </div>

                    { utente.ruolo === "Docente" && (
                        <Pulsante
                            testo="Aggiungi seminario"
                            icona="fa-solid fa-plus"
                            onClick={() => navigate("/aggiungi-seminario")}
                        />
                    )}

                    {categoriaSelezionata === "Altro" ? (
                        <TextareaProposta />
                    ) : seminariVisualizzati.length === 0 ? (
                        // Succede solo al docente che non ha ancora seminari propri
                        <p className="color-grey">
                            Non hai ancora pubblicato seminari. Scegli «Tutti i seminari» per vedere quelli degli altri docenti.
                        </p>
                    ) : (
                        <GrigliaSeminari
                            seminari={seminariVisualizzati}
                            testoRicerca={testoRicerca}
                            categoriaSelezionata={categoriaSelezionata}
                            dipartimentoSelezionato={dipartimentoSelezionato}
                        />
                    )}
                </>
            )}
        </div>
    );
}

export default Home;
