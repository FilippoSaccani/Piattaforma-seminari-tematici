
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams, useOutletContext } from "react-router-dom";

import carrello_vuoto from "../assets/carrello_vuoto.png";

import api from "../services/api";
import { disdettaPossibile } from "../utils/disponibilita";
import { convertiDataOra } from "../utils/date";
import { calcolaMediaRecensioni, formattaDecimale } from "../utils/statistiche";

import StatoVuoto from "../components/StatoVuoto";
import BarraRicerca from "../components/BarraRicerca";
import Filtro from "../components/Filtro";
import Titolo from "../components/Titolo";
import Riepilogo from "../components/Riepilogo";
import Pulsante from "../components/Pulsante";
import PopupConferma from "../components/PopupConferma";
import CardPrenotazioneStorico from "../components/CardPrenotazioneStorico";
import CardPrenotazioneAttesa from "../components/CardPrenotazioneAttesa";

function PrenotazioniDocente() {
    const { utente } = useOutletContext();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const [prenotazioni, setPrenotazioni] = useState([]);

    // Diventa vero quando arrivano le prenotazioni: prima non si mostra lo stato vuoto
    const [caricate, setCaricate] = useState(false);
    const [statiPrenotazioni, setStatiPrenotazioni] = useState([]);
    const [testoRicerca, setTestoRicerca] = useState("");
    const [mediaRecensioni, setMediaRecensioni] = useState(0);

    const [statoSelezionato, setStatoSelezionato] = useState(
        searchParams.get("stato") || ""
    );

    const [prenotazioneDaDisdire, setPrenotazioneDaDisdire] = useState(null);

    useEffect(() => {
        api.get("/prenotazioni-docente").then(risposta => {
            setPrenotazioni(risposta.data);
            setCaricate(true);
        });

        api.get("/stati-prenotazioni").then(risposta => {
            setStatiPrenotazioni(risposta.data);
        });

        api.get("/miei-seminari").then(risposta => {
            // Media calcolata dai voti, come nelle statistiche
            const recensioni = risposta.data.flatMap(seminario => seminario.recensioni);

            setMediaRecensioni(calcolaMediaRecensioni(recensioni) ?? 0);
        });
    }, []);

    const numeroPrenotazioni = prenotazioni.length;

    const numeroConclusi = prenotazioni.filter(
        prenotazione => prenotazione.stato === "Concluso"
    ).length;

    const riepiloghi = [
        // Le disdette non arrivano dal backend: contano le richieste da accettare e quelle confermate
        { numero: numeroPrenotazioni, testo: "Prenotazioni ricevute" },
        { numero: numeroConclusi, testo: "Prenotazioni concluse" },
        {
            numero: `${formattaDecimale(mediaRecensioni)}/5`,
            testo: "Media recensioni",
            icona: "fa-solid fa-star"
        }
    ];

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

    // Indica se una data proposta si sovrappone a un incontro già prenotato del docente
    function dataOccupata(prenotazione, proposta) {
        const inizio = convertiDataOra(proposta.data, proposta.oraInizio, 0);
        const fine = convertiDataOra(proposta.data, proposta.oraInizio, prenotazione.durata);

        return prenotazioni.some(altra =>
            altra.stato === "Prenotato" &&
            convertiDataOra(altra.data, altra.oraInizio, 0) < fine &&
            inizio < convertiDataOra(altra.data, altra.oraInizio, altra.durata)
        );
    }

    const accettaData = (prenotazione, proposta) => {
        if (dataOccupata(prenotazione, proposta)) {
            return;
        }

        // TODO: chiamare l'API per accettare la data proposta.

        setPrenotazioni(precedenti =>
            precedenti.map(elemento =>
                elemento.id === prenotazione.id
                    ? {
                        ...elemento,
                        stato: "Prenotato",
                        idDataAccettata: proposta.id,
                        data: proposta.data,
                        oraInizio: proposta.oraInizio,
                        dateProposte: elemento.dateProposte.map(data =>
                            data.id === proposta.id
                                ? { ...data, stato: "Accettata" }
                                : { ...data, stato: "Rifiutata" }
                        )
                    }
                    : elemento
            )
        );
    };

    const rifiutaTutte = (prenotazione) => {
        // TODO: chiamare l'API per rifiutare tutte le date proposte.

        setPrenotazioni(precedenti =>
            precedenti.filter(elemento => elemento.id !== prenotazione.id)
        );
    };

    function disdiciPrenotazione(prenotazione) {
        setPrenotazioneDaDisdire(prenotazione);
    }

    function confermaDisdetta() {
        const dataAccettata = prenotazioneDaDisdire.dateProposte?.find(
            proposta => proposta.id === prenotazioneDaDisdire.idDataAccettata
        );

        const data = dataAccettata?.data ?? prenotazioneDaDisdire.data;
        const oraInizio = dataAccettata?.oraInizio ?? prenotazioneDaDisdire.oraInizio;

        if (!disdettaPossibile(data, oraInizio)) {
            setPrenotazioneDaDisdire(null);
            return;
        }

        setPrenotazioni(precedenti =>
            precedenti.filter(p => p.id !== prenotazioneDaDisdire.id)
        );

        setPrenotazioneDaDisdire(null);

        // TODO: chiamare l'API per disdire la prenotazione.
    }

    return (
        <div className="page-content flex-column gap-2">
            <Titolo
                titolo="Prenotazioni ricevute"
                sottotitolo="Consulta le prenotazioni ricevute dalle scuole e tieni traccia delle attività svolte."
            />

            <Pulsante
                testo="Aggiungi seminario"
                icona="fa-solid fa-plus"
                onClick={() => navigate("/aggiungi-seminario")}
            />

            {!caricate ? null : prenotazioni.length === 0 ? (
                <StatoVuoto
                    titolo="Nessuna prenotazione ricevuta"
                    descrizione="Quando una scuola prenoterà uno dei tuoi seminari, potrai gestire la prenotazione da questa sezione."
                    immagine={carrello_vuoto}
                />
            ) : (
                <>
                    <Riepilogo riepiloghi={riepiloghi} classe="grid-3 width-100" />

                    <div className="flex gap-1 width-100 column-phone">
                        <BarraRicerca
                            placeholder="Cerca le prenotazioni..."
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
                        {prenotazioniFiltrate.length === 0 ? (
                            <p className="color-grey">
                                Nessuna prenotazione trovata.
                            </p>
                        ) : (
                            prenotazioniFiltrate.map(prenotazione => (
                                prenotazione.stato === "In attesa di conferma" ? (
                                    <CardPrenotazioneAttesa
                                        key={prenotazione.id}
                                        prenotazione={prenotazione}
                                        onAccetta={accettaData}
                                        onRifiutaTutte={rifiutaTutte}
                                        dataOccupata={proposta => dataOccupata(prenotazione, proposta)}
                                        utente={utente}
                                    />
                                ) : prenotazione.stato === "Prenotato" ||
                                prenotazione.stato === "Concluso" ? (
                                    <CardPrenotazioneStorico
                                        key={prenotazione.id}
                                        prenotazione={prenotazione}
                                        onDisdici={disdiciPrenotazione}
                                        utente={utente}
                                    />
                                ) : null
                            ))
                        )}
                    </div>
                </>
            )}

            {prenotazioneDaDisdire && (
                <PopupConferma
                    titolo="Conferma disdetta"
                    messaggio={`Vuoi davvero disdire la prenotazione di "${prenotazioneDaDisdire.titolo}"?`}
                    testoConferma="Disdici"
                    onConferma={confermaDisdetta}
                    onAnnulla={() => setPrenotazioneDaDisdire(null)}
                />
            )}
        </div>
    );
}

export default PrenotazioniDocente;
