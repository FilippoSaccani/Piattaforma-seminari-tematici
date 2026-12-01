
import { useState } from "react";
import { Link } from "react-router-dom";

import { calcolaOraFine, formattaData } from "../utils/date";

import Pulsante from "./Pulsante";
import PopupConferma from "./PopupConferma";
import TabellaResponsive from "./TabellaResponsive";

function CardPrenotazioneAttesa({
    prenotazione,
    onAccetta,
    onRifiutaTutte,
    onEliminaData,
    onAnnullaRichiesta,
    dataOccupata = () => false,
    utente
}) {
    const [mostraConfermaRifiuto, setMostraConfermaRifiuto] = useState(false);
    const [mostraConfermaAnnullamento, setMostraConfermaAnnullamento] = useState(false);
    const [propostaDaEliminare, setPropostaDaEliminare] = useState(null);

    const dateOrdinate = [...prenotazione.dateProposte].sort((a, b) => {
        if (a.stato === "In attesa" && b.stato !== "In attesa") return -1;
        if (a.stato !== "In attesa" && b.stato === "In attesa") return 1;
        return 0;
    });

    // Pulsante di ogni data ancora in attesa: il docente la accetta, la scuola la elimina
    function azione(proposta) {
        if (proposta.stato !== "In attesa") {
            return null;
        }

        if (utente.ruolo !== "Docente") {
            return <Pulsante testo="Elimina" onClick={() => setPropostaDaEliminare(proposta)} />;
        }

        return dataOccupata(proposta) ? (
            <span className="info-label">Hai già un incontro in questa fascia</span>
        ) : (
            <Pulsante testo="Accetta" onClick={() => onAccetta(prenotazione, proposta)} />
        );
    }

    const colonne = [
        { titolo: "Giorno proposto", valore: proposta => formattaData(proposta.data) },
        {
            titolo: "Fascia oraria",
            valore: proposta => `${proposta.oraInizio} - ${calcolaOraFine(proposta.oraInizio, prenotazione.durata)}`
        },
        { titolo: "Stato", valore: proposta => proposta.stato },
        { titolo: "Azione", senzaEtichetta: true, valore: azione }
    ];

    return (
        <div className="background-white border rounded padding-1 shadow flex-column gap-1 shadow-hover">

            {/* Intestazione */}
            <div className="flex-align-center flex-between column-phone reverse">
                <div className="flex-column gap-05">
                    <h2 className="color-granato">
                        <Link to={`/dettagli-seminario/${prenotazione.idSeminario}`} className="underline-hover">{prenotazione.titolo}</Link>
                    </h2>

                    {utente.ruolo === "Docente" ? (
                        <div className="flex-column">
                            <p className="color-grey">{prenotazione.scuola}</p>
                            <p className="info-label a-capo">
                                {prenotazione.indirizzoScuola} - {prenotazione.emailScuola}
                            </p>
                        </div>
                    ) : (
                        <p className="color-grey a-capo">
                            {prenotazione.docente} - {prenotazione.email}
                        </p>
                    )}
                </div>
                
                <span className="background-cream color-granato width-fit padding-03-1 rounded-20 flex gap-05 flex-align-center">
                    <i className="fa-solid fa-clock"></i>
                    In attesa di conferma
                </span>
            </div>

            {/* Date proposte */}
            <TabellaResponsive
                colonne={colonne}
                righe={dateOrdinate}
                limite={3}
            />

            {/* Azione finale */}
            <div className="border-top width-100">
                {utente.ruolo === "Docente" ? (
                    <Pulsante
                        testo="Rifiuta tutte"
                        classe="width-100"
                        onClick={() => setMostraConfermaRifiuto(true)}
                    />
                ) : (
                    <Pulsante
                        testo="Annulla richiesta"
                        classe="width-100"
                        onClick={() => setMostraConfermaAnnullamento(true)}
                    />
                )}
            </div>

            {/* Popup rifiuto docente */}
            {mostraConfermaRifiuto && (
                <PopupConferma
                    titolo="Rifiuta tutte le date"
                    messaggio={`Vuoi davvero rifiutare tutte le date proposte per "${prenotazione.titolo}"?`}
                    testoConferma="Rifiuta tutte"
                    onConferma={() => {
                        onRifiutaTutte(prenotazione);
                        setMostraConfermaRifiuto(false);
                    }}
                    onAnnulla={() => setMostraConfermaRifiuto(false)}
                />
            )}

            {/* Popup annullamento scuola */}
            {mostraConfermaAnnullamento && (
                <PopupConferma
                    titolo="Annulla richiesta"
                    messaggio={`Vuoi davvero annullare la richiesta di prenotazione per "${prenotazione.titolo}"? Tutte le date proposte verranno rimosse.`}
                    testoConferma="Annulla richiesta"
                    onConferma={() => {
                        onAnnullaRichiesta(prenotazione);
                        setMostraConfermaAnnullamento(false);
                    }}
                    onAnnulla={() => setMostraConfermaAnnullamento(false)}
                />
            )}

            {/* Popup eliminazione singola data */}
            {propostaDaEliminare && (
                <PopupConferma
                    titolo="Elimina data proposta"
                    messaggio={`Vuoi davvero eliminare la data del ${formattaData(propostaDaEliminare.data)} alle ${propostaDaEliminare.oraInizio}?`}
                    testoConferma="Elimina data"
                    onConferma={() => {
                        onEliminaData(prenotazione, propostaDaEliminare);
                        setPropostaDaEliminare(null);
                    }}
                    onAnnulla={() => setPropostaDaEliminare(null)}
                />
            )}
        </div>
    );
}

export default CardPrenotazioneAttesa;
