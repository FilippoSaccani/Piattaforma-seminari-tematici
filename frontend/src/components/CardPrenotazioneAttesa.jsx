
import { useState } from "react";

import { calcolaOraFine, formattaData } from "../utils/date";

import Pulsante from "./Pulsante";
import PopupConferma from "./PopupConferma";

function CardPrenotazioneAttesa({
    prenotazione,
    onAccetta,
    onRifiutaTutte,
    onEliminaData,
    onAnnullaRichiesta,
    dataOccupata = () => false,
    utente
}) {
    const [mostraTutte, setMostraTutte] = useState(false);
    const [mostraConfermaRifiuto, setMostraConfermaRifiuto] = useState(false);
    const [mostraConfermaAnnullamento, setMostraConfermaAnnullamento] = useState(false);
    const [propostaDaEliminare, setPropostaDaEliminare] = useState(null);

    const dateOrdinate = [...prenotazione.dateProposte].sort((a, b) => {
        if (a.stato === "In attesa" && b.stato !== "In attesa") return -1;
        if (a.stato !== "In attesa" && b.stato === "In attesa") return 1;
        return 0;
    });

    const dateVisibili = mostraTutte
        ? dateOrdinate
        : dateOrdinate.slice(0, 3);

    return (
        <div className="background-white border rounded padding-1 shadow flex-column gap-1 shadow-hover">

            {/* Intestazione */}
            <div className="flex-align-center flex-between column-phone reverse">
                <div className="flex-column gap-05">
                    <h2 className="color-granato">
                        {prenotazione.titolo}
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

            {/* Intestazione tabella */}
            <div className="grid-4 flex-align-center none-tablet">
                <p className="info-value">Giorno proposto</p>
                <p className="info-value">Fascia oraria</p>
                <p className="info-value">Stato</p>
                <p className="info-value">Azione</p>
            </div>

            {/* Date proposte */}
            <div className="flex-column gap-1">
                {dateVisibili.map(proposta => (
                    <div
                        key={proposta.id}
                        className="grid-4 border-top flex-align-center"
                    >
                        <span className="info-label span-flex-between" data-label="Giorno proposto">
                            {formattaData(proposta.data)}
                        </span>

                        <span className="info-label span-flex-between" data-label="Fascia oraria">
                            {proposta.oraInizio} - {calcolaOraFine(proposta.oraInizio, prenotazione.durata)}
                        </span>

                        <span className="info-label span-flex-between" data-label="Stato">
                            {proposta.stato}
                        </span>

                        <div className="flex-align-center">
                            {proposta.stato === "In attesa" && (
                                utente.ruolo === "Docente" ? (
                                    dataOccupata(proposta) ? (
                                        <span className="info-label">
                                            Hai già un incontro in questa fascia
                                        </span>
                                    ) : (
                                        <Pulsante
                                            testo="Accetta"
                                            onClick={() => onAccetta(prenotazione, proposta)}
                                        />
                                    )
                                ) : (
                                    <Pulsante
                                        testo="Elimina"
                                        onClick={() => setPropostaDaEliminare(proposta)}
                                    />
                                )
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Mostra tutte */}
            {prenotazione.dateProposte.length > 3 && (
                <Pulsante
                    testo={mostraTutte ? "Mostra meno" : "Mostra tutte"}
                    onClick={() => setMostraTutte(!mostraTutte)}
                />
            )}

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
