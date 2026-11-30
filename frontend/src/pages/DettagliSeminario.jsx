
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";

import { formattaData } from "../utils/date";
import { elencoPrenotazioni } from "../utils/disponibilita";
import { formattaDecimale } from "../utils/statistiche";
import api from "../services/api";

import Titolo from "../components/Titolo";
import TabellaPrenotazioni from "../components/TabellaPrenotazioni";
import Pulsante from "../components/Pulsante";
import PopupConferma from "../components/PopupConferma";
import PaginaNonTrovata from "./PaginaNonTrovata";

function DettagliSeminario() {
    const { utente } = useOutletContext();

    const { id } = useParams();
    const navigate = useNavigate();

    const [seminario, setSeminario] = useState(null);
    const [nonTrovato, setNonTrovato] = useState(false);
    const [mostraPopupCarrello, setMostraPopupCarrello] = useState(false);
    const [mostraPopupElimina, setMostraPopupElimina] = useState(false);


    useEffect(() => {
        api.get(`/seminari/${id}`)
            .then(risposta => setSeminario(risposta.data))
            // Il seminario non esiste (per esempio un indirizzo scritto a mano)
            .catch(errore => {
                if (errore.response?.status === 404) {
                    setNonTrovato(true);
                }
            });
    }, [id]);

    if (nonTrovato) {
        return <PaginaNonTrovata />;
    }

    if (!seminario) {
        return null;
    }

    const classi = seminario.anni.length > 1
        ? `${seminario.anni.slice(0, -1).join(", ")} e ${seminario.anni.at(-1)}`
        : seminario.anni[0];

    // Prenotazioni in ordine cronologico, mostrate all'amministrazione
    const prenotazioni = elencoPrenotazioni(seminario);

    const numeroRecensioni = seminario.numeroRecensioni;
    const mediaRecensioni = seminario.mediaRecensioni;

    const numeroPrenotazioniConcluse = prenotazioni.filter(
        prenotazione => prenotazione.conclusa
    ).length;

    // Un seminario si può eliminare solo se non ha incontri svolti, recensioni,
    // richieste in attesa o prenotazioni ancora da svolgere
    const eliminabile =
        numeroPrenotazioniConcluse === 0 &&
        numeroRecensioni === 0 &&
        !seminario.haPrenotazioniAttive;

    return (
        <div className="page-content flex-column gap-2">

            <div className="flex-column gap-1">
                <span className="width-fit padding-01-04 rounded-20 background-red color-cream">
                    {seminario.dipartimento}
                </span>

                <Titolo
                    titolo={seminario.titolo}
                    sottotitolo={`Rivolto alle classi ${classi} delle scuole superiori.`}
                />
            </div>

            <div className="grid-2">
                <div className="background-white border rounded padding-1 flex-column gap-1 shadow shadow-hover">
                    <h2 className="color-granato">Descrizione</h2>
                    <p className="color-grey">{seminario.descrizione_dettagliata}</p>

                    {seminario.requisiti?.trim() && (
                        <div>
                            <p className="info-label">Requisiti</p>
                            <p className="info-value">{seminario.requisiti}</p>
                        </div>
                    )}
                </div>

                <div className="background-white border rounded padding-1 flex-column gap-1 shadow shadow-hover">
                    <h2 className="color-granato">Relatore</h2>

                    <div className="flex-align-center gap-1">
                        <div className="avatar flex-center rounded-circle background-cream color-granato">
                            <i className="fa-solid fa-user"></i>
                        </div>

                        <div className="flex-column gap-05">
                            <p className="info-value">{seminario.docente}</p>
                            <span className="info-label">{seminario.email}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="background-white border rounded padding-1 flex-column gap-1 shadow shadow-hover">
                <div className="flex-between flex-align-center column-phone">
                    <h2 className="color-granato">Modalità di erogazione</h2>

                    <span className="width-fit padding-03-1 rounded-20 background-red color-cream flex-align-center gap-05">
                        <i className="fa-solid fa-location-dot"></i>
                        {seminario.modalita.join(" e ")}
                    </span>
                </div>
            </div>
            

            {utente.ruolo === "Admin" && prenotazioni.length > 0 && (
                <div className="background-white border rounded padding-1 flex-column gap-1 shadow shadow-hover">
                    <h2 className="color-granato">
                        Prenotazioni
                    </h2>

                    <TabellaPrenotazioni
                        prenotazioni={prenotazioni}
                        formattaData={formattaData}
                    />
                </div>
            )}

            {seminario.video && (
                <div className="background-white border rounded padding-1 flex-column gap-1 shadow shadow-hover">
                    <h2 className="color-granato">Trailer del seminario</h2>

                    <div className="video">
                        <video src={seminario.video} controls />
                    </div>
                </div>
            )}

            <div className="background-white border rounded padding-1 flex-column gap-1 shadow shadow-hover">
                <div className="flex-between flex-align-center">
                    <h2 className="color-granato">Recensioni</h2>

                    {numeroRecensioni > 0 && (
                        <div className="flex-align-center gap-05">
                            <i className="fa-solid fa-star stella"></i>
                            <span className="info-value">{formattaDecimale(mediaRecensioni)}</span>
                            <span className="info-label">({numeroRecensioni})</span>
                        </div>
                    )}
                </div>

                {numeroRecensioni === 0 ? (
                    <p className="color-grey">
                        Non sono ancora presenti recensioni per questo seminario.
                    </p>
                ) : (
                    <div className="altezza-lista-fissa flex-column gap-1">
                        {seminario.recensioni.map((recensione, index) => (
                            <div
                                key={recensione.id}
                                className={`${index > 0 ? "border-top " : ""}flex-column gap-05`}
                            >
                                <div className="flex-between flex-align-center gap-1">
                                    <p className="info-value">{recensione.scuola}</p>
                                    <span className="info-label">{formattaData(recensione.data)}</span>
                                </div>

                                <div className="flex gap-05">
                                    {[1, 2, 3, 4, 5].map(stella => (
                                        <i
                                            key={stella}
                                            className={`fa-star ${stella <= recensione.voto ? "fa-solid stella" : "fa-regular color-grey"}`}
                                        ></i>
                                    ))}
                                </div>

                                <p className="color-grey">{recensione.testo}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {utente.ruolo === "Scuola" && (
                <Pulsante
                    testo="Aggiungi alle prenotazioni"
                    icona="fa-solid fa-calendar-plus"
                    onClick={() => setMostraPopupCarrello(true)}
                />
            )}

            {utente.ruolo === "Docente" && utente.email === seminario.email && (
                <div className={eliminabile ? "grid-2" : "width-100"}>
                    <Pulsante
                        testo="Modifica"
                        classe="width-100"
                        onClick={() => navigate(`/modifica-seminario/${seminario.id}`)}
                    />

                    {eliminabile && (
                        <Pulsante
                            testo="Elimina"
                            onClick={() => setMostraPopupElimina(true)}
                        />
                    )}
                </div>
            )}

            {mostraPopupCarrello && (
                <PopupConferma
                    titolo="Seminario aggiunto alle prenotazioni"
                    messaggio="Ricordati di compilare il modulo di prenotazione nella pagina Prenotazioni, indicando una o più date e fasce orarie alternative."
                    testoAnnulla="Chiudi"
                    testoConferma="Vai alle prenotazioni"
                    onAnnulla={() => setMostraPopupCarrello(false)}
                    onConferma={() =>
                        navigate("/scuola/prenotazioni", {
                            state: { stato: "Da confermare" }
                        })
                    }
                />
            )}

            {mostraPopupElimina && (
                <PopupConferma
                    titolo="Eliminare il seminario?"
                    messaggio="Vuoi davvero eliminare questo seminario?"
                    testoAnnulla="Annulla"
                    testoConferma="Elimina"
                    onAnnulla={() => setMostraPopupElimina(false)}
                    onConferma={() => {
                        // TODO: eliminazione del seminario
                        navigate("/");
                    }}
                />
            )}

        </div>
    );
}

export default DettagliSeminario;
