
import { useEffect, useState } from "react";
import { useNavigate, useLocation, useOutletContext } from "react-router-dom";

import api from "../services/api";
import { disdettaPossibile } from "../utils/disponibilita";
import carrello_vuoto from "../assets/carrello_vuoto.png";

import BarraRicerca from "../components/BarraRicerca";
import Filtro from "../components/Filtro";
import Titolo from "../components/Titolo";
import CardPrenotazioneStorico from "../components/CardPrenotazioneStorico";
import CardPrenotazioneCarrello from "../components/CardPrenotazioneCarrello";
import CardPrenotazioneAttesa from "../components/CardPrenotazioneAttesa";
import StatoVuoto from "../components/StatoVuoto";
import PopupConferma from "../components/PopupConferma";

function PrenotazioniScuola() {
    const { utente } = useOutletContext();

    const navigate = useNavigate();
    const location = useLocation();
    const statoIniziale = location.state?.stato;

    const [prenotazioni, setPrenotazioni] = useState([]);

    // Diventa vero quando arrivano le prenotazioni: prima non si mostra lo stato vuoto
    const [caricate, setCaricate] = useState(false);
    const [statiPrenotazioni, setStatiPrenotazioni] = useState([]);

    const [testoRicerca, setTestoRicerca] = useState("");
    const [statoSelezionato, setStatoSelezionato] = useState(
        statoIniziale || ""
    );
    const [prenotazioneDaDisdire, setPrenotazioneDaDisdire] = useState(null);

    useEffect(() => {
        api.get("/prenotazioni").then(risposta => {
            setPrenotazioni(risposta.data);
            setCaricate(true);
        });
    }, []);

    useEffect(() => {
        api.get("/stati-prenotazioni").then(risposta => {
            setStatiPrenotazioni(risposta.data);
        });
    }, []);

    const nessunaPrenotazione = prenotazioni.length === 0;

    const prenotazioniFiltrate = prenotazioni.filter(prenotazione => {
        const corrispondeStato =
            statoSelezionato === "" ||
            prenotazione.stato === statoSelezionato;

        const corrispondeRicerca =
            prenotazione.titolo.toLowerCase().includes(
                testoRicerca.trim().toLowerCase()
            );

        return corrispondeStato && corrispondeRicerca;
    });

    function inviaProposta(prenotazione, proposta) {
        setPrenotazioni(precedenti =>
            precedenti.map(p =>
                p.id === prenotazione.id
                    ? {
                        ...p,
                        ...proposta,
                        dateProposte: [
                            ...(p.dateProposte || []),
                            ...proposta.dateProposte
                        ],
                        stato: "In attesa di conferma"
                    }
                    : p
            )
        );
    }

    function eliminaDataProposta(prenotazione, proposta) {
        setPrenotazioni(precedenti =>
            precedenti.map(p => {
                if (p.id !== prenotazione.id) {
                    return p;
                }

                const dateProposte = (p.dateProposte || []).filter(
                    data => data.id !== proposta.id
                );

                // Se non resta nessuna data da valutare, la richiesta torna nel carrello
                // e la scuola può proporre nuove date (quelle rifiutate restano come storico)
                if (!dateProposte.some(data => data.stato === "In attesa")) {
                    return {
                        ...p,
                        dateProposte,
                        storicoDateProposte: dateProposte.filter(data => data.stato === "Rifiutata"),
                        stato: "Da confermare"
                    };
                }

                return { ...p, dateProposte };
            })
        );

        // TODO: fetch DELETE per eliminare la data proposta
    }

    function annullaRichiesta(prenotazione) {
        setPrenotazioni(precedenti =>
            precedenti.filter(p => p.id !== prenotazione.id)
        );

        // TODO: fetch DELETE per annullare la richiesta
    }

    function disdiciPrenotazione(prenotazione) {
        setPrenotazioneDaDisdire(prenotazione);
    }

    function confermaDisdetta() {
        const dataAccettata = prenotazioneDaDisdire.dateProposte?.find(
            proposta => proposta.id === prenotazioneDaDisdire.idDataAccettata
        );

        const data = dataAccettata?.data ?? prenotazioneDaDisdire.data;
        const oraInizio = dataAccettata?.oraInizio ?? prenotazioneDaDisdire.oraInizio;

        if (
            prenotazioneDaDisdire.stato === "Prenotato" &&
            !disdettaPossibile(data, oraInizio)
        ) {
            setPrenotazioneDaDisdire(null);
            return;
        }

        setPrenotazioni(precedenti =>
            precedenti.filter(p => p.id !== prenotazioneDaDisdire.id)
        );

        setPrenotazioneDaDisdire(null);

        // TODO: fetch DELETE per disdire la prenotazione
    }

    function salvaRecensione(prenotazione, recensione) {
        setPrenotazioni(precedenti =>
            precedenti.map(p =>
                p.id === prenotazione.id
                    ? { ...p, recensione: recensione }
                    : p
            )
        );

        // TODO: fetch PUT per salvare la recensione
    }

    return (
        <div className="page-content width-100 flex-column gap-2">

            <Titolo
                titolo="Prenotazioni"
                sottotitolo="Consulta i tuoi seminari prenotati, gestisci eventuali disdette, condividi la tua esperienza con una recensione e tieni traccia dello storico delle attività svolte."
            />

            {!caricate ? null : nessunaPrenotazione ? (
                <StatoVuoto
                    titolo="Non hai prenotazioni"
                    descrizione="Consulta i seminari disponibili per prenotarne di nuovi"
                    immagine={carrello_vuoto}
                    testoPulsante="Scopri i seminari"
                    onClick={() => navigate("/")}
                />
            ) : (
                <>
                    <div className="flex gap-1 width-100 column-phone">
                        <BarraRicerca
                            placeholder="Cerca seminari prenotati..."
                            value={testoRicerca}
                            onChange={setTestoRicerca}
                        />

                        <Filtro
                            opzioni={statiPrenotazioni}
                            opzioneSelezionata={
                                statoSelezionato === "Prenotato" ? "Prenotati" :
                                statoSelezionato === "Concluso" ? "Conclusi" :
                                statoSelezionato
                            }
                            onChange={stato => setStatoSelezionato(
                                stato === "Prenotati" ? "Prenotato" :
                                stato === "Conclusi" ? "Concluso" :
                                stato
                            )}
                            testoPredefinito="Tutte le prenotazioni"
                        />
                    </div>

                    <div className="width-100 flex-column gap-1">
                        {prenotazioniFiltrate.length > 0 ? (
                            prenotazioniFiltrate.map(prenotazione => (
                                prenotazione.stato === "Da confermare" ? (
                                    <CardPrenotazioneCarrello
                                        key={prenotazione.id}
                                        seminario={prenotazione}
                                        onInvia={proposta =>
                                            inviaProposta(prenotazione, proposta)
                                        }
                                        onRimuovi={() =>
                                            disdiciPrenotazione(prenotazione)
                                        }
                                    />
                                ) : prenotazione.stato === "In attesa di conferma" ? (
                                    <CardPrenotazioneAttesa
                                        key={prenotazione.id}
                                        prenotazione={prenotazione}
                                        onEliminaData={eliminaDataProposta}
                                        onAnnullaRichiesta={annullaRichiesta}
                                        utente={utente}
                                    />
                                ) : (
                                    <CardPrenotazioneStorico
                                        key={prenotazione.id}
                                        prenotazione={prenotazione}
                                        onDisdici={disdiciPrenotazione}
                                        onRecensisci={salvaRecensione}
                                        utente={utente}
                                    />
                                )
                            ))
                        ) : (
                            <p className="color-grey">
                                Nessuna prenotazione trovata.
                            </p>
                        )}
                    </div>

                    {prenotazioneDaDisdire && (
                        <PopupConferma
                            {...(prenotazioneDaDisdire.stato === "Da confermare"
                                ? {
                                    titolo: "Rimuovi richiesta",
                                    messaggio: `Vuoi davvero rimuovere la richiesta per "${prenotazioneDaDisdire.titolo}"?`,
                                    testoConferma: "Rimuovi"
                                }
                                : {
                                    titolo: "Conferma disdetta",
                                    messaggio: `Vuoi davvero disdire la prenotazione di "${prenotazioneDaDisdire.titolo}"?`,
                                    testoConferma: "Disdici"
                                })}
                            onConferma={confermaDisdetta}
                            onAnnulla={() => setPrenotazioneDaDisdire(null)}
                        />
                    )}
                </>
            )}
        </div>
    );
}

export default PrenotazioniScuola;
