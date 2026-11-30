import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import api from "../services/api";
import { annoAccademicoCorrente } from "../utils/date";

import nessuna_statistica_disponibile from "../assets/nessuna_statistica_disponibile.png";

import Titolo from "../components/Titolo";
import Riepilogo from "../components/Riepilogo";
import GraficoStatoPrenotazioni from "../components/GraficoStatoPrenotazioni";
import ProposteScuole from "../components/ProposteScuole";
import Filtro from "../components/Filtro";
import StatoVuoto from "../components/StatoVuoto";

function ricavaAnnoAccademico(data) {
    if (!data) return null;

    const [anno, mese] = data.split("-").map(Number);
    const annoInizio = mese >= 9 ? anno : anno - 1;

    return `${annoInizio}/${annoInizio + 1}`;
}

function StatisticheScuola() {
    const { utente } = useOutletContext();

    const [prenotazioni, setPrenotazioni] = useState([]);
    const [proposte, setProposte] = useState([]);
    const [anniAccademici, setAnniAccademici] = useState([]);
    const [annoSelezionato, setAnnoSelezionato] = useState("");
    const [caricate, setCaricate] = useState(false);

    useEffect(() => {
        Promise.all([
            api.get("/prenotazioni-statistiche"),
            api.get("/proposte")
        ])
            .then(([rispostaPrenotazioni, rispostaProposte]) => {
                const datiPrenotazioni = rispostaPrenotazioni.data;

                setPrenotazioni(datiPrenotazioni);

                setProposte(
                    rispostaProposte.data.filter(
                        proposta => proposta.scuola === utente.nome
                    )
                );

                const anni = [
                    ...new Set(
                        datiPrenotazioni.flatMap(prenotazione => [
                            ricavaAnnoAccademico(prenotazione.data),
                            ricavaAnnoAccademico(prenotazione.dataCreazione)
                        ]).filter(Boolean)
                    )
                ].sort((a, b) => Number(b.split("/")[0]) - Number(a.split("/")[0]));

                setAnniAccademici(anni);

                const annoCorrente = annoAccademicoCorrente();

                setAnnoSelezionato(
                    anni.includes(annoCorrente) ? annoCorrente : anni[0] || ""
                );

                setCaricate(true);
            })
            .catch(errore => {
                console.error("Errore nel recupero delle statistiche:", errore);
                setCaricate(true);
            });
    }, [utente.nome]);

    const prenotazioniAnno = prenotazioni.filter(prenotazione => {
        const dataRiferimento = prenotazione.dataCreazione || prenotazione.data;

        return ricavaAnnoAccademico(dataRiferimento) === annoSelezionato;
    });

    const seminariAnno = prenotazioni.filter(
        prenotazione =>
            ricavaAnnoAccademico(prenotazione.data) === annoSelezionato
    );

    const proposteAnno = proposte.filter(
        proposta =>
            ricavaAnnoAccademico(proposta.data) === annoSelezionato
    );

    const disdette = prenotazioniAnno.filter(
        prenotazione =>
            prenotazione.stato === "Disdetto" ||
            prenotazione.stato === "Disdetta"
    ).length;

    const completati = seminariAnno.filter(
        prenotazione => prenotazione.stato === "Concluso"
    ).length;

    const prenotati = prenotazioniAnno.filter(
        prenotazione => prenotazione.stato === "Prenotato"
    ).length;

    const inAttesa = prenotazioniAnno.filter(
        prenotazione =>
            prenotazione.stato === "In attesa di conferma" ||
            prenotazione.stato === "Da confermare"
    ).length;

    const prenotazioniEffettuate = prenotazioniAnno.filter(
        prenotazione =>
            prenotazione.stato !== "Disdetto" &&
            prenotazione.stato !== "Disdetta"
    ).length;

    const studentiCoinvolti = seminariAnno
        .filter(
            prenotazione =>
                prenotazione.stato !== "Disdetto" &&
                prenotazione.stato !== "Disdetta"
        )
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
            <div className="flex-between flex-align-center column-phone">
                <Titolo
                    titolo="Statistiche"
                    sottotitolo="Consulta le statistiche relative all'attività della tua scuola."
                />

                {anniAccademici.length > 0 && (
                    <Filtro
                        opzioni={anniAccademici}
                        opzioneSelezionata={annoSelezionato}
                        onChange={setAnnoSelezionato}
                    />
                )}
            </div>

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