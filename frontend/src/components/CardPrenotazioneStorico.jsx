import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { formattaData, calcolaOraFine } from "../utils/date";
import { disdettaPossibile, giorniTermineDisdetta } from "../utils/disponibilita";
import { trovaDataAccettata } from "../utils/prenotazioni";

import FormRecensione from "./FormRecensione";
import Pulsante from "./Pulsante";
import PopupConferma from "./PopupConferma";

function CardPrenotazioneStorico({ prenotazione, onDisdici, onRecensisci, utente }) {
    const svolta = prenotazione.stato === "Concluso";

    const { data: dataPrenotazione, oraInizio } = trovaDataAccettata(prenotazione);

    const disdicibile = prenotazione.stato === "Prenotato" &&
        disdettaPossibile(dataPrenotazione, oraInizio);

    const [mostraFormRecensione, setMostraFormRecensione] = useState(false);
    const [mostraRecensione, setMostraRecensione] = useState(false);
    const [mostraConfermaDisdetta, setMostraConfermaDisdetta] = useState(false);

    const cardRef = useRef(null);

    // Il nome del seminario porta alla sua pagina (uguale nelle tre viste della card)
    const titolo = (
        <h2 className="color-granato">
            <Link to={`/dettagli-seminario/${prenotazione.idSeminario}`} className="underline-hover">
                {prenotazione.titolo}
            </Link>
        </h2>
    );

    useEffect(() => {
        if (mostraFormRecensione || mostraRecensione) {
            setTimeout(() => {
                cardRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 100);
        }
    }, [mostraFormRecensione, mostraRecensione]);

    return (
        <div ref={cardRef} className="scroll-card background-white border rounded padding-1 shadow flex-column gap-1 shadow-hover">

            {mostraFormRecensione ? (
                <>
                    {titolo}

                    <FormRecensione
                        onInvia={(recensione) => {
                            onRecensisci(prenotazione, recensione);
                            setMostraFormRecensione(false);
                        }}
                        onAnnulla={() => setMostraFormRecensione(false)}
                    />
                </>
            ) : mostraRecensione ? (
                <>
                    {titolo}

                    <div className="flex-column gap-1">
                        <div className="flex-column gap-2">
                            <div className="flex-column gap-05">
                                <p className="info-label">Valutazione</p>

                                <div className="flex gap-05">
                                    {[1, 2, 3, 4, 5].map(stella => (
                                        <i
                                            key={stella}
                                            className={`fa-star ${stella <= prenotazione.recensione.voto ? "fa-solid stella" : "fa-regular color-grey"}`}
                                        ></i>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <p className="info-label">
                                    {utente.ruolo === "Docente" ? "Recensione della scuola" : "La tua recensione"}
                                </p>
                                <p className="info-value">
                                    {prenotazione.recensione.testo}
                                </p>
                            </div>
                        </div>

                        <div className="flex-end border-top">
                            <Pulsante testo="Torna ai dati" onClick={() => setMostraRecensione(false)} />
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className="flex-between flex-align-center column-phone reverse">
                        <div className="flex-column gap-05">
                            {titolo}
                            <p className="color-grey">{prenotazione.dipartimento}</p>
                        </div>

                        <span className="background-cream color-granato width-fit padding-03-1 rounded-20 flex gap-05 flex-align-center">
                            {svolta ? (
                                <>
                                    <i className="fa-regular fa-circle-check"></i>
                                    Concluso
                                </>
                            ) : (
                                <>
                                    <i className="fa-regular fa-hourglass"></i>
                                    Prenotato
                                </>
                            )}
                        </span>
                    </div>

                    <div className="grid-2">
                        {utente.ruolo === "Docente" ? (
                            <>
                                <div>
                                    <p className="info-label">Scuola</p>
                                    <p className="info-value">{prenotazione.scuola}</p>
                                </div>

                                <div>
                                    <p className="info-label">Indirizzo</p>
                                    <p className="info-value a-capo">{prenotazione.indirizzoScuola}</p>
                                </div>

                                <div>
                                    <p className="info-label">Email scuola</p>
                                    <p className="info-value a-capo">{prenotazione.emailScuola}</p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div>
                                    <p className="info-label">Docente</p>
                                    <p className="info-value">{prenotazione.docente}</p>
                                </div>

                                <div>
                                    <p className="info-label">Email docente</p>
                                    <p className="info-value a-capo">{prenotazione.email}</p>
                                </div>
                            </>
                        )}

                        <div>
                            <p className="info-label">Data</p>
                            <p className="info-value">{formattaData(dataPrenotazione)}</p>
                        </div>

                        <div>
                            <p className="info-label">Fascia oraria</p>
                            <p className="info-value">
                                {oraInizio} - {calcolaOraFine(oraInizio, prenotazione.durata)}
                            </p>
                        </div>

                        <div>
                            <p className="info-label">Numero di studenti</p>
                            <p className="info-value">{prenotazione.numeroStudenti}</p>
                        </div>

                        <div>
                            <p className="info-label">Modalità</p>
                            <p className="info-value">{prenotazione.modalita}</p>
                        </div>
                    </div>

                    { prenotazione.stato === "Prenotato" && !disdicibile && (
                        <p className="info-label">
                            Non è più possibile disdire: la disdetta va fatta almeno {giorniTermineDisdetta()} giorni
                            prima del seminario.
                        </p>
                    )}

                    <div className="flex-end width-100 flex-align-center border-top">
                        {svolta ? (
                            prenotazione.recensione ? (
                                <Pulsante
                                    testo="Visualizza recensione"
                                    onClick={() => setMostraRecensione(true)}
                                />
                            ) : utente.ruolo !== "Docente" ? (
                                <Pulsante
                                    testo="Lascia recensione"
                                    onClick={() => setMostraFormRecensione(true)}
                                />
                            ) : null
                        ) : (
                            <Pulsante
                                testo="Disdici prenotazione"
                                onClick={() => setMostraConfermaDisdetta(true)}
                                disabled={!disdicibile}
                            />
                        )}
                    </div>
                </>
            )}

            {mostraConfermaDisdetta && (
                <PopupConferma
                    titolo="Disdici prenotazione"
                    messaggio={`Vuoi davvero disdire la prenotazione di "${prenotazione.titolo}"?`}
                    testoConferma="Disdici"
                    onConferma={() => {
                        // Il termine per disdire potrebbe essere scaduto mentre il popup era aperto
                        if (disdettaPossibile(dataPrenotazione, oraInizio)) {
                            onDisdici(prenotazione);
                        }

                        setMostraConfermaDisdetta(false);
                    }}
                    onAnnulla={() => setMostraConfermaDisdetta(false)}
                />
            )}
        </div>
    );
}

export default CardPrenotazioneStorico;