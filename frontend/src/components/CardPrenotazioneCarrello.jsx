    import { useState } from "react";

    import { calcolaOraFine, formattaData } from "../utils/date";

    import GestioneDisponibilita from "./GestioneDisponibilita";
    import Pulsante from "./Pulsante";

    export const MAX_STUDENTI = 1000;

    function CardPrenotazioneCarrello({
        seminario,
        onInvia,
        onRimuovi
    }) {
        const modalitaDisponibili = seminario.modalitaDisponibili || [];

        const [datiProposta, setDatiProposta] = useState({
            dateProposte: [],
            numeroStudenti: "",
            modalita: modalitaDisponibili.length === 1
                ? modalitaDisponibili[0]
                : seminario.modalita || ""
        });

        const storicoDateProposte = seminario.storicoDateProposte || [];

        const [mostraErrori, setMostraErrori] = useState(false);

        function aggiornaCampo(campo, valore) {
            setDatiProposta(precedenti => ({
                ...precedenti,
                [campo]: valore
            }));
        }

        function aggiornaDateProposte(aggiornamento) {
            setDatiProposta(precedenti => ({
                ...precedenti,
                dateProposte: typeof aggiornamento === "function"
                    ? aggiornamento(precedenti.dateProposte)
                    : aggiornamento
            }));
        }

        function verificaValidita() {
            const errori = {};
            const dateProposte = datiProposta.dateProposte;

            if (dateProposte.length === 0) {
                errori.dateProposte = "Inserisci almeno una data proposta.";
            }

            dateProposte.forEach((giorno, indiceData) => {
                if (!giorno.data) {
                    errori[`data_${indiceData}`] = "Seleziona una data.";
                }

                if (giorno.fasceOrarie.length === 0) {
                    errori[`fasce_${indiceData}`] =
                        "Inserisci almeno una fascia oraria.";
                }

                giorno.fasceOrarie.forEach((fascia, indiceFascia) => {
                    if (!fascia.oraInizio) {
                        errori[`fascia_${indiceData}_${indiceFascia}`] =
                            "Seleziona un orario.";
                    }
                });
            });

            if (
                datiProposta.numeroStudenti === "" ||
                !Number.isInteger(Number(datiProposta.numeroStudenti)) ||
                Number(datiProposta.numeroStudenti) < 1 ||
                Number(datiProposta.numeroStudenti) > MAX_STUDENTI
            ) {
                errori.numeroStudenti =
                    `Inserisci un numero intero di studenti tra 1 e ${MAX_STUDENTI}.`;
            }

            if (
                modalitaDisponibili.length > 1 &&
                !datiProposta.modalita
            ) {
                errori.modalita = "Seleziona una modalità.";
            }

            return errori;
        }

        function inviaProposta() {
            setMostraErrori(true);

            const errori = verificaValidita();

            if (Object.keys(errori).length > 0) {
                return;
            }

            onInvia({
                ...datiProposta,
                dateProposte: datiProposta.dateProposte.flatMap(giorno =>
                    giorno.fasceOrarie.map(fascia => ({
                        id: crypto.randomUUID(),
                        data: giorno.data,
                        oraInizio: fascia.oraInizio,
                        stato: "In attesa"
                    }))
                ),
                modalita: modalitaDisponibili.length === 1
                    ? modalitaDisponibili[0]
                    : datiProposta.modalita
            });
        }

        const errori = mostraErrori ? verificaValidita() : {};

        return (
            <div className="background-white border rounded padding-1 shadow flex-column gap-2 shadow-hover">

                <div className="flex-align-center flex-between column-phone reverse">
                    <div className="flex-column gap-05">
                        <h2 className="color-granato">{seminario.titolo}</h2>
                        <p className="color-grey">{seminario.dipartimento}</p>
                    </div>

                    <span className="background-cream color-granato width-fit padding-03-1 rounded-20 flex gap-05 flex-align-center">
                        <i className="fa-solid fa-list-check"></i>
                        Da confermare
                    </span>
                </div>

                {storicoDateProposte.length > 0 && (
                    <div className="flex-column gap-1">
                        <div className="grid-3 flex-align-center none">
                            <p className="info-value">Giorno proposto</p>
                            <p className="info-value">Fascia oraria</p>
                            <p className="info-value">Stato</p>
                        </div>

                        <div className="flex-column gap-1">
                            {storicoDateProposte.map(proposta => (
                                <div
                                    key={proposta.id}
                                    className="grid-3 border-top flex-align-center"
                                >
                                    <span
                                        className="info-label span-flex-between"
                                        data-label="Giorno proposto"
                                    >
                                        {formattaData(proposta.data)}
                                    </span>

                                    <span
                                        className="info-label span-flex-between"
                                        data-label="Fascia oraria"
                                    >
                                        {proposta.oraInizio} - {calcolaOraFine(
                                            proposta.oraInizio,
                                            seminario.durata
                                        )}
                                    </span>

                                    <span
                                        className="info-label span-flex-between"
                                        data-label="Stato"
                                    >
                                        {proposta.stato}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <GestioneDisponibilita
                    dateProposte={datiProposta.dateProposte}
                    durata={seminario.durata}
                    storicoDateProposte={storicoDateProposte}
                    setDateProposte={aggiornaDateProposte}
                    errori={errori}
                />

                {mostraErrori && errori.dateProposte && (
                    <p className="color-red">{errori.dateProposte}</p>
                )}

                <div className="flex-column gap-05">
                    <label htmlFor={`studenti_${seminario.id}`}>
                        Numero di studenti <span className="color-red">*</span>
                    </label>

                    <input
                        id={`studenti_${seminario.id}`}
                        type="number"
                        min="1"
                        max={MAX_STUDENTI}
                        value={datiProposta.numeroStudenti}
                        onChange={event =>
                            aggiornaCampo(
                                "numeroStudenti",
                                event.target.value === ""
                                    ? ""
                                    : Number(event.target.value)
                            )
                        }
                        className="border rounded padding-05-1"
                    />

                    {mostraErrori && errori.numeroStudenti && (
                        <p className="color-red">{errori.numeroStudenti}</p>
                    )}
                </div>

                {modalitaDisponibili.length > 1 && (
                    <div className="flex-column gap-05">
                        <label htmlFor={`modalita_${seminario.id}`}>
                            Modalità <span className="color-red">*</span>
                        </label>

                        <select
                            id={`modalita_${seminario.id}`}
                            value={datiProposta.modalita}
                            onChange={event =>
                                aggiornaCampo("modalita", event.target.value)
                            }
                            className="border rounded padding-05-1"
                        >
                            <option value="">Seleziona una modalità</option>

                            {modalitaDisponibili.map(modalita => (
                                <option key={modalita} value={modalita}>
                                    {modalita}
                                </option>
                            ))}
                        </select>

                        {mostraErrori && errori.modalita && (
                            <p className="color-red">{errori.modalita}</p>
                        )}
                    </div>
                )}

                <div className="flex-end width-100 flex-align-center border-top">
                    <div className="width-fit flex gap-1">
                        <Pulsante
                            testo="Invia proposta"
                            onClick={inviaProposta}
                        />

                        <Pulsante
                            testo="Rimuovi"
                            onClick={onRimuovi}
                        />
                    </div>
                </div>

            </div>
        );
    }

    export default CardPrenotazioneCarrello;