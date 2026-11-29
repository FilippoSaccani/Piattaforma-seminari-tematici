
import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router-dom";

import { formattaData } from "../utils/date";
import { elencoPrenotazioni } from "../utils/disponibilita";
import api from "../services/api";

import Titolo from "../components/Titolo";
import TabellaPrenotazioni from "../components/TabellaPrenotazioni";
import Pulsante from "../components/Pulsante";
import PopupConferma from "../components/PopupConferma";

function DettagliSeminario() {
    const { utente } = useOutletContext();

    const { id } = useParams();
    const navigate = useNavigate();

    const [seminario, setSeminario] = useState(null);
    const [emailDocente, setEmailDocente] = useState(null);
    const [mostraPopupCarrello, setMostraPopupCarrello] = useState(false);
    const [mostraPopupElimina, setMostraPopupElimina] = useState(false);

    // Momento di apertura della pagina, usato per distinguere le prenotazioni concluse
    const [adesso] = useState(() => new Date());

    useEffect(() => {
        api.get(`/seminari/${id}`).then(risposta => setSeminario(risposta.data));
    }, [id]);

    useEffect(() => {
        if (utente === "Docente") {
            api.get("/utente").then(risposta => setEmailDocente(risposta.data.email));
        }
    }, [utente]);

    if (!seminario) {
        return null;
    }

    const classi = seminario.anni.length > 1
        ? `${seminario.anni.slice(0, -1).join(", ")} e ${seminario.anni.at(-1)}`
        : seminario.anni[0];

    // Prenotazioni in ordine cronologico, mostrate all'amministrazione
    const prenotazioni = elencoPrenotazioni(seminario, adesso);

    const numeroRecensioni = seminario.numeroRecensioni;
    const mediaRecensioni = seminario.mediaRecensioni;

    const numeroPrenotazioniConcluse = prenotazioni.filter(
        prenotazione => prenotazione.conclusa && !prenotazione.disdetta
    ).length;

    const haStorico =
        numeroPrenotazioniConcluse > 0 ||
        numeroRecensioni > 0;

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
                <div className="flex-between flex-align-center column-phone reverse">
                    <h2 className="color-granato">Modalità di erogazione</h2>

                    <span className="width-fit padding-03-1 rounded-20 background-red color-cream flex-align-center gap-05">
                        <i className="fa-solid fa-location-dot"></i>
                        {seminario.modalita.join(" e ")}
                    </span>
                </div>
            </div>
            

            {utente === "Admin" && prenotazioni.length > 0 && (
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
                            <span className="info-value">{mediaRecensioni.toFixed(1)}</span>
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

            {utente === "Scuola" && (
                <Pulsante
                    testo="Aggiungi al carrello"
                    icona="fa-solid fa-cart-plus"
                    onClick={() => setMostraPopupCarrello(true)}
                />
            )}

            {utente === "Docente" && emailDocente === seminario.email && (
                <div className={!haStorico ? "grid-2" : "width-100"}>
                    <Pulsante
                        testo="Modifica"
                        classe="width-100"
                        onClick={() =>
                            navigate(`/modifica-seminario/${seminario.id}`, {
                                state: { daDettagli: true }
                            })
                        }
                    />

                    {!haStorico && (
                        <Pulsante
                            testo="Elimina"
                            onClick={() => setMostraPopupElimina(true)}
                        />
                    )}
                </div>
            )}

            {mostraPopupCarrello && (
                <PopupConferma
                    titolo="Seminario aggiunto al carrello"
                    messaggio="Ricordati di compilare il modulo di prenotazione nel carrello, indicando una o più date e fasce orarie alternative."
                    testoAnnulla="Annulla"
                    testoConferma="Vai al carrello"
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
                    messaggio="Sei sicuro di voler eliminare questo seminario?"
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
