
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import api from "../services/api";
import nessunaStatistica from "../assets/nessuna_statistica_disponibile.png";
import { annoAccademico } from "../utils/date";
import { annoIniziale, formattaDecimale, valoriDistinti } from "../utils/statistiche";

import Titolo from "../components/Titolo";
import IntestazioneStatistiche from "../components/IntestazioneStatistiche";
import Riepilogo from "../components/Riepilogo";
import GraficoStatoPrenotazioni from "../components/GraficoStatoPrenotazioni";
import GraficoMediaRecensioniSeminari from "../components/GraficoMediaRecensioniSeminari";
import StatoVuoto from "../components/StatoVuoto";
import ProposteScuole from "../components/ProposteScuole";

const SOTTOTITOLO = "Monitora l'attività dei tuoi seminari e consulta il gradimento delle scuole.";

function StatisticheDocente() {
    const { utente } = useOutletContext();

    const [seminari, setSeminari] = useState([]);
    const [recensioni, setRecensioni] = useState([]);
    const [proposte, setProposte] = useState([]);
    const [statistiche, setStatistiche] = useState(null);
    const [caricate, setCaricate] = useState(false);

    // null finché il docente non sceglie un anno: si usa quello iniziale
    const [annoSelezionato, setAnnoSelezionato] = useState(null);

    useEffect(() => {
        // Le statistiche riguardano solo i seminari del docente collegato
        Promise.all([
            api.get("/miei-seminari"),
            api.get("/recensioni"),
            api.get("/proposte"),
            api.get("/statistiche-docente")
        ])
            .then(([rispostaSeminari, rispostaRecensioni, rispostaProposte, rispostaStatistiche]) => {
                const mieiSeminari = rispostaSeminari.data;

                setSeminari(mieiSeminari);
                setRecensioni(rispostaRecensioni.data.filter(recensione =>
                    mieiSeminari.some(seminario => seminario.id === recensione.idSeminario)
                ));
                setProposte(rispostaProposte.data);
                setStatistiche(rispostaStatistiche.data);
                setCaricate(true);
            })
            .catch(errore => console.error("Errore nel recupero delle statistiche:", errore));
    }, []);

    if (!caricate) {
        return null;
    }

    if (seminari.length === 0) {
        return (
            <div className="page-content flex-column gap-2">
                <Titolo
                    titolo="Statistiche"
                    sottotitolo={SOTTOTITOLO}
                />

                <StatoVuoto
                    immagine={nessunaStatistica}
                    titolo="Nessun seminario disponibile"
                    descrizione="Pubblica il tuo primo seminario per iniziare a consultare le statistiche."
                />
            </div>
        );
    }

    // Anni con incontri, richieste, recensioni o proposte: il backend dà i dati di ciascuno
    const anno = annoSelezionato ?? annoIniziale(statistiche.anni);
    const { prenotazioni, mediaRecensioni } = statistiche.perAnno[anno];

    const riepiloghi = [
        { numero: prenotazioni.conclusi, testo: "Incontri svolti" },
        {
            // Come nella pagina Prenotazioni: anche le richieste da accettare, senza le disdette
            numero: prenotazioni.conclusi + prenotazioni.prenotati + prenotazioni.inAttesa,
            testo: "Prenotazioni ricevute"
        },
        { numero: prenotazioni.studentiCoinvolti, testo: "Studenti coinvolti" },
        {
            numero: mediaRecensioni === null
                ? "-"
                : `${formattaDecimale(mediaRecensioni)}/5`,
            testo: "Media recensioni",
            icona: "fa-solid fa-star"
        }
    ];

    const dipartimenti = valoriDistinti(seminari, "dipartimento");
    const categorie = valoriDistinti(seminari, "categoria");

    return (
        <div className="page-content flex-column gap-2">
            <IntestazioneStatistiche
                sottotitolo={SOTTOTITOLO}
                anni={statistiche.anni}
                anno={anno}
                onCambiaAnno={setAnnoSelezionato}
            />

            <Riepilogo
                riepiloghi={riepiloghi}
                classe="grid-4"
            />

            <div className="background-white border rounded padding-1 shadow flex-column gap-1 shadow-hover">
                <div className="flex-column gap-05">
                    <h2 className="color-granato">Attività e gradimento</h2>
                    <p className="color-grey">Consulta le statistiche di attività e il gradimento delle scuole.</p>
                </div>

                <div className="background-white border rounded padding-1 shadow flex-column gap-1">
                    <h3>Stato delle prenotazioni</h3>

                    <GraficoStatoPrenotazioni prenotazioni={prenotazioni} />
                </div>

                <div className="background-white border rounded padding-1 shadow flex-column gap-1">
                    <h3>Media recensioni per seminario</h3>

                    <GraficoMediaRecensioniSeminari
                        seminari={seminari}
                        recensioni={recensioni}
                        anno={anno}
                        dipartimenti={dipartimenti}
                        categorie={categorie}
                    />
                </div>
            </div>

            <ProposteScuole
                proposte={proposte.filter(proposta => annoAccademico(proposta.data) === anno)}
                utente={utente}
            />
        </div>
    );
}

export default StatisticheDocente;
