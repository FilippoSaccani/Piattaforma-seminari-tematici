
import { useState } from "react";

import { formattaData } from "../utils/date";
import PopupConferma from "./PopupConferma";
import Pulsante from "./Pulsante";

function ProposteScuole({ proposte, setProposte, utente }) {
    const [propostaInModifica, setPropostaInModifica] = useState(null);
    const [testoModificato, setTestoModificato] = useState("");
    const [propostaDaEliminare, setPropostaDaEliminare] = useState(null);

    const modificabili = utente.ruolo === "Scuola";

    function modificaProposta(proposta) {
        setPropostaInModifica(proposta.id);
        setTestoModificato(proposta.testo);
    }

    function salvaModifica(id) {
        if (!testoModificato.trim()) {
            return;
        }

        // TODO: collegare l'endpoint per modificare la proposta.

        setProposte(precedenti =>
            precedenti.map(proposta =>
                proposta.id === id
                    ? { ...proposta, testo: testoModificato.trim() }
                    : proposta
            )
        );

        setPropostaInModifica(null);
        setTestoModificato("");
    }

    function eliminaProposta() {
        // TODO: collegare l'endpoint per eliminare la proposta.

        setProposte(precedenti =>
            precedenti.filter(
                proposta => proposta.id !== propostaDaEliminare.id
            )
        );

        setPropostaDaEliminare(null);
    }

    return (
        <div className="background-white border rounded padding-1 flex-column gap-1 shadow shadow-hover">
            <div className="flex-column gap-05">
                <div className="flex-align-center gap-05">
                    <h2 className="color-granato">
                        {modificabili ? "Le mie proposte" : "Proposte ricevute"}
                    </h2>

                    <span className="info-label numero-tra-parentesi">
                        ({proposte.length})
                    </span>
                </div>

                <p className="color-grey">
                    {modificabili
                        ? "Consulta e gestisci le proposte inviate per nuovi seminari."
                        : "Consulta gli argomenti e le tematiche che le scuole vorrebbero approfondire attraverso nuovi seminari."
                    }
                </p>
            </div>

            {proposte.length === 0 ? (
                <p className="color-grey">
                    {modificabili
                        ? "Non hai ancora inviato proposte."
                        : "Non sono ancora presenti proposte da parte delle scuole."
                    }
                </p>
            ) : (
                <div className="altezza-lista-fissa flex-column gap-1">
                    {proposte.map((proposta, index) => (
                        <div
                            key={proposta.id}
                            className={`${index > 0 ? "border-top " : ""}flex-column gap-05`}
                        >
                            <div className="flex-between flex-align-center gap-1 column-phone">
                                <p className="info-value">
                                    {modificabili ? `Proposta ${proposta.numero ?? index + 1}` : proposta.scuola}
                                </p>

                                <span className="info-label">
                                    {formattaData(proposta.data)}
                                </span>
                            </div>

                            {propostaInModifica === proposta.id ? (
                                <>
                                    <textarea
                                        className="width-100 border rounded padding-05"
                                        value={testoModificato}
                                        onChange={evento =>
                                            setTestoModificato(evento.target.value)
                                        }
                                    />

                                    <div className="flex gap-05 flex-end">
                                        <button
                                            type="button"
                                            className="background-white color-granato border rounded padding-05-1 pointer hover"
                                            onClick={() => {
                                                setPropostaInModifica(null);
                                                setTestoModificato("");
                                            }}
                                        >
                                            Annulla
                                        </button>

                                        <Pulsante
                                            testo="Salva"
                                            onClick={() => salvaModifica(proposta.id)}
                                        />
                                    </div>
                                </>
                            ) : (
                                <>
                                    <p className="color-grey">
                                        {proposta.testo}
                                    </p>

                                    {modificabili && (
                                        <div className="flex gap-05 flex-end">
                                            <Pulsante
                                                testo="Modifica"
                                                onClick={() => modificaProposta(proposta)}
                                            />

                                            <Pulsante
                                                testo="Elimina"
                                                onClick={() => setPropostaDaEliminare(proposta)}
                                            />
                                        </div>
                                    )}
                                </>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {propostaDaEliminare && (
                <PopupConferma
                    titolo="Conferma eliminazione"
                    messaggio="Vuoi davvero eliminare questa proposta?"
                    testoConferma="Elimina"
                    onConferma={eliminaProposta}
                    onAnnulla={() => setPropostaDaEliminare(null)}
                />
            )}
        </div>
    );
}

export default ProposteScuole;
