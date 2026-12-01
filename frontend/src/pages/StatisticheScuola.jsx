import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import api from "../services/api";
import { annoAccademico } from "../utils/date";
import { annoIniziale } from "../utils/statistiche";

import nessuna_statistica_disponibile from "../assets/nessuna_statistica_disponibile.png";

import Titolo from "../components/Titolo";
import IntestazioneStatistiche from "../components/IntestazioneStatistiche";
import Riepilogo from "../components/Riepilogo";
import GraficoStatoPrenotazioni from "../components/GraficoStatoPrenotazioni";
import ProposteScuole from "../components/ProposteScuole";
import StatoVuoto from "../components/StatoVuoto";

function StatisticheScuola() {
    const { utente } = useOutletContext();

    const [statistiche, setStatistiche] = useState(null);
    const [proposte, setProposte] = useState([]);
    // null finché la scuola non sceglie un anno: si usa quello iniziale
    const [annoSelezionato, setAnnoSelezionato] = useState(null);
    const [caricate, setCaricate] = useState(false);

    useEffect(() => {
        Promise.all([
            api.get("/statistiche-scuola"),
            api.get("/proposte")
        ])
            .then(([rispostaStatistiche, rispostaProposte]) => {
                setStatistiche(rispostaStatistiche.data);

                // Proposte della scuola numerate dalla più vecchia ("Proposta 1", "Proposta 2", ...),
                // ripartendo da 1 in ogni anno accademico
                const contatori = {};

                const proposteScuola = rispostaProposte.data
                    .filter(proposta => proposta.scuola === utente.nome)
                    .sort((a, b) => a.data.localeCompare(b.data) || a.id - b.id)
                    .map(proposta => {
                        const anno = annoAccademico(proposta.data);
                        contatori[anno] = (contatori[anno] ?? 0) + 1;

                        return { ...proposta, numero: contatori[anno] };
                    });

                setProposte(proposteScuola);
                setCaricate(true);
            })
            .catch(errore => {
                console.error("Errore nel recupero delle statistiche:", errore);
                setCaricate(true);
            });
    }, [utente.nome]);

    if (!caricate || !statistiche) {
        return (
            <div className="page-content flex-column gap-2">
                <Titolo
                    titolo="Statistiche"
                    sottotitolo="Consulta le statistiche relative all'attività della tua scuola."
                />
            </div>
        );
    }

    // Anni con prenotazioni o proposte della scuola: il backend dà i dati di ciascuno
    const anno = annoSelezionato ?? annoIniziale(statistiche.anni);
    const { prenotazioni } = statistiche.perAnno[anno];

    const proposteAnno = proposte.filter(proposta => annoAccademico(proposta.data) === anno);

    const nessunaPrenotazione =
        prenotazioni.conclusi + prenotazioni.prenotati + prenotazioni.disdetti + prenotazioni.inAttesa === 0;

    const riepiloghi = [
        {
            // Tutte quelle inviate, senza le disdette
            numero: prenotazioni.conclusi + prenotazioni.prenotati + prenotazioni.inAttesa,
            testo: "Prenotazioni effettuate"
        },
        {
            numero: prenotazioni.inAttesa,
            testo: "Prenotazioni in attesa di conferma"
        },
        {
            numero: prenotazioni.conclusi,
            testo: "Incontri svolti"
        },
        {
            numero: prenotazioni.studentiCoinvolti,
            testo: "Studenti coinvolti"
        }
    ];

    return (
        <div className="page-content flex-column gap-2">
            <IntestazioneStatistiche
                sottotitolo="Consulta le statistiche relative all'attività della tua scuola."
                anni={statistiche.anni}
                anno={anno}
                onCambiaAnno={setAnnoSelezionato}
            />

            {nessunaPrenotazione ? (
                <StatoVuoto
                    titolo="Non ci sono statistiche disponibili"
                    descrizione="Non sono ancora presenti prenotazioni o seminari per l'anno accademico selezionato."
                    immagine={nessuna_statistica_disponibile}
                />
            ) : (
                <>
                    <Riepilogo
                        riepiloghi={riepiloghi}
                        classe="grid-4 width-100"
                    />

                    <div className="background-white border rounded padding-1 shadow shadow-hover flex-column gap-1">
                        <h2 className="color-granato">
                            Stato delle prenotazioni
                        </h2>

                        <GraficoStatoPrenotazioni prenotazioni={prenotazioni} />
                    </div>
                </>
            )}

            <ProposteScuole
                proposte={proposteAnno}
                setProposte={setProposte}
                utente={utente}
            />
        </div>
    );
}

export default StatisticheScuola;