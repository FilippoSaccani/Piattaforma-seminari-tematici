import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import api from "../services/api";
import { annoAccademico } from "../utils/date";
import { annoIniziale, elencoAnniAccademici } from "../utils/statistiche";

import nessuna_statistica_disponibile from "../assets/nessuna_statistica_disponibile.png";

import Titolo from "../components/Titolo";
import IntestazioneStatistiche from "../components/IntestazioneStatistiche";
import Riepilogo from "../components/Riepilogo";
import GraficoStatoPrenotazioni from "../components/GraficoStatoPrenotazioni";
import ProposteScuole from "../components/ProposteScuole";
import StatoVuoto from "../components/StatoVuoto";

// Anno accademico di una data, oppure null se la data manca (per esempio richieste senza data fissata)
function ricavaAnnoAccademico(data) {
    return data ? annoAccademico(data) : null;
}

// Anno accademico a cui appartiene una prenotazione: quello dell'incontro se la data è fissata,
// altrimenti quello in cui la richiesta è stata creata
function annoPrenotazione(prenotazione) {
    return ricavaAnnoAccademico(prenotazione.data ?? prenotazione.dataCreazione);
}

function StatisticheScuola() {
    const { utente } = useOutletContext();

    const [prenotazioni, setPrenotazioni] = useState([]);
    const [proposte, setProposte] = useState([]);
    // null finché la scuola non sceglie un anno: si usa quello iniziale
    const [annoSelezionato, setAnnoSelezionato] = useState(null);
    const [caricate, setCaricate] = useState(false);

    useEffect(() => {
        Promise.all([
            api.get("/prenotazioni-statistiche"),
            api.get("/proposte")
        ])
            .then(([rispostaPrenotazioni, rispostaProposte]) => {
                // Le richieste ancora da compilare non sono state inviate: non contano
                const datiPrenotazioni = rispostaPrenotazioni.data.filter(
                    prenotazione => prenotazione.stato !== "Da confermare"
                );

                setPrenotazioni(datiPrenotazioni);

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

    // Anni con prenotazioni o con proposte della scuola
    const anniAccademici = elencoAnniAccademici([
        ...prenotazioni.map(prenotazione => prenotazione.data ?? prenotazione.dataCreazione),
        ...proposte.map(proposta => proposta.data)
    ]);

    const anno = annoSelezionato ?? annoIniziale(anniAccademici);

    const prenotazioniAnno = prenotazioni.filter(
        prenotazione => annoPrenotazione(prenotazione) === anno
    );

    const seminariAnno = prenotazioni.filter(
        prenotazione =>
            ricavaAnnoAccademico(prenotazione.data) === anno
    );

    const proposteAnno = proposte.filter(
        proposta =>
            ricavaAnnoAccademico(proposta.data) === anno
    );

    const disdette = prenotazioniAnno.filter(
        prenotazione => prenotazione.stato === "Disdetto"
    ).length;

    const completati = seminariAnno.filter(
        prenotazione => prenotazione.stato === "Concluso"
    ).length;

    const prenotati = prenotazioniAnno.filter(
        prenotazione => prenotazione.stato === "Prenotato"
    ).length;

    const inAttesa = prenotazioniAnno.filter(
        prenotazione => prenotazione.stato === "In attesa di conferma"
    ).length;

    const prenotazioniEffettuate = prenotazioniAnno.filter(
        prenotazione => prenotazione.stato !== "Disdetto"
    ).length;

    // Come per docenti e amministrazione: solo gli incontri già svolti
    const studentiCoinvolti = seminariAnno
        .filter(prenotazione => prenotazione.stato === "Concluso")
        .reduce(
            (totale, prenotazione) =>
                totale + (prenotazione.numeroStudenti || 0),
            0
        );

    const riepiloghi = [
        {
            numero: prenotazioniEffettuate,
            testo: "Prenotazioni effettuate"
        },
        {
            numero: inAttesa,
            testo: "Prenotazioni in attesa di conferma"
        },
        {
            numero: completati,
            testo: "Seminari svolti"
        },
        {
            numero: studentiCoinvolti,
            testo: "Studenti coinvolti"
        }
    ];

    if (!caricate) {
        return (
            <div className="page-content flex-column gap-2">
                <Titolo
                    titolo="Statistiche"
                    sottotitolo="Consulta le statistiche relative all'attività della tua scuola."
                />
            </div>
        );
    }

    return (
        <div className="page-content flex-column gap-2">
            <IntestazioneStatistiche
                sottotitolo="Consulta le statistiche relative all'attività della tua scuola."
                anni={anniAccademici}
                anno={anno}
                onCambiaAnno={setAnnoSelezionato}
            />

            {prenotazioniAnno.length === 0 && seminariAnno.length === 0 ? (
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

                        <GraficoStatoPrenotazioni
                            completati={completati}
                            prenotati={prenotati}
                            disdette={disdette}
                        />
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