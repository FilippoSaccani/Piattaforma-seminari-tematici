
import { useEffect, useState } from "react";

import api from "../services/api";
import Pulsante from "./Pulsante";
import { calcolaOraFine } from "../utils/date";
import { giorniPreavviso } from "../utils/disponibilita";

function GestioneDisponibilita({
    dateProposte,
    durata,
    storicoDateProposte = [],
    setDateProposte,
    errori
}) {
    const [erroriDate, setErroriDate] = useState({});
    const [erroriFasce, setErroriFasce] = useState({});
    const [impostazioni, setImpostazioni] = useState(null);

    useEffect(() => {
        api.get("/impostazioni").then(risposta => {
            setImpostazioni(risposta.data);
        });
    }, []);

    function fasceSovrapposte(oraInizio1, oraInizio2) {
        const [ore1, minuti1] = oraInizio1.split(":").map(Number);
        const [ore2, minuti2] = oraInizio2.split(":").map(Number);

        const inizio1 = ore1 * 60 + minuti1;
        const inizio2 = ore2 * 60 + minuti2;

        const fine1 = inizio1 + Number(durata);
        const fine2 = inizio2 + Number(durata);

        return inizio1 < fine2 && inizio2 < fine1;
    }

    // Prefisso unico per gli id dei campi: nella pagina possono esserci più card del carrello
    const prefissoId = useId();

    // Prima data proponibile, calcolata una volta sola con il preavviso deciso dal server
    const [dataMinima] = useState(calcolaDataMinima);

    function calcolaDataMinima() {
        if (!impostazioni) {
            return "";
        }

        const dataMinima = new Date();
        dataMinima.setDate(
            dataMinima.getDate() + impostazioni.giorniPreavvisoPrenotazione
        );

        const anno = dataMinima.getFullYear();
        const mese = String(dataMinima.getMonth() + 1).padStart(2, "0");
        const giorno = String(dataMinima.getDate()).padStart(2, "0");

        return `${anno}-${mese}-${giorno}`;
    }

    function calcolaUltimoOrarioInizio() {
        if (!impostazioni || !durata || Number(durata) <= 0) {
            return "";
        }

        const [ore, minuti] = impostazioni.oraFineDisponibilita
            .split(":")
            .map(Number);

        const minutiTotali = ore * 60 + minuti - Number(durata);

        const oreFormattate = String(Math.floor(minutiTotali / 60)).padStart(2, "0");
        const minutiFormattati = String(minutiTotali % 60).padStart(2, "0");

        return `${oreFormattate}:${minutiFormattati}`;
    }

    function aggiornaDateProposte(aggiornamento) {
        setDateProposte(precedenti =>
            aggiornamento(precedenti)
        );
    }

    function aggiungiData() {
        aggiornaDateProposte(precedenti => [
            ...precedenti,
            {
                idTemporaneo: crypto.randomUUID(),
                data: "",
                fasceOrarie: [
                    {
                        idTemporaneo: crypto.randomUUID(),
                        oraInizio: ""
                    }
                ]
            }
        ]);
    }

    function rimuoviData(indiceData) {
        const elemento = dateProposte[indiceData];

        setErroriDate(precedenti => {
            const aggiornati = { ...precedenti };
            delete aggiornati[elemento.idTemporaneo];
            return aggiornati;
        });

        setErroriFasce(precedenti => {
            const aggiornati = { ...precedenti };

            elemento.fasceOrarie.forEach(fascia => {
                delete aggiornati[fascia.idTemporaneo];
            });

            return aggiornati;
        });

        aggiornaDateProposte(precedenti =>
            precedenti.filter((_, indice) => indice !== indiceData)
        );
    }

    function aggiungiFascia(indiceData) {
        aggiornaDateProposte(precedenti =>
            precedenti.map((elemento, indice) =>
                indice === indiceData
                    ? {
                        ...elemento,
                        fasceOrarie: [
                            ...elemento.fasceOrarie,
                            {
                                idTemporaneo: crypto.randomUUID(),
                                oraInizio: ""
                            }
                        ]
                    }
                    : elemento
            )
        );
    }

    function rimuoviFascia(indiceData, indiceFascia) {
        const fascia = dateProposte[indiceData].fasceOrarie[indiceFascia];

        setErroriFasce(precedenti => {
            const aggiornati = { ...precedenti };
            delete aggiornati[fascia.idTemporaneo];
            return aggiornati;
        });

        aggiornaDateProposte(precedenti =>
            precedenti.map((giorno, indice) =>
                indice === indiceData
                    ? {
                        ...giorno,
                        fasceOrarie: giorno.fasceOrarie.filter(
                            (_, indice) => indice !== indiceFascia
                        )
                    }
                    : giorno
            )
        );
    }

    function aggiornaData(indiceData, data) {
        const elemento = dateProposte[indiceData];

        if (data) {
            if (data < calcolaDataMinima()) {
                setErroriDate(precedenti => ({
                    ...precedenti,
                    [elemento.idTemporaneo]:
                        `La data deve rispettare un preavviso minimo di ${impostazioni.giorniPreavvisoPrenotazione} giorni.`
                }));
                return;
            }

            const dataSelezionata = new Date(`${data}T12:00:00`);

            if (dataSelezionata.getDay() === 0) {
                setErroriDate(precedenti => ({
                    ...precedenti,
                    [elemento.idTemporaneo]: "Non è possibile selezionare una domenica."
                }));
                return;
            }

            if (dateProposte.some((giorno, indice) =>
                indice !== indiceData && giorno.data === data
            )) {
                setErroriDate(precedenti => ({
                    ...precedenti,
                    [elemento.idTemporaneo]: "Questa data è già stata inserita."
                }));
                return;
            }

            const fasciaRifiutata = elemento.fasceOrarie.some(fascia =>
                fascia.oraInizio &&
                storicoDateProposte.some(proposta =>
                    proposta.data === data &&
                    fasceSovrapposte(fascia.oraInizio, proposta.oraInizio)
                )
            );

            if (fasciaRifiutata) {
                setErroriDate(precedenti => ({
                    ...precedenti,
                    [elemento.idTemporaneo]:
                        "Questa data contiene una fascia oraria già rifiutata."
                }));
                return;
            }
        }

        setErroriDate(precedenti => ({
            ...precedenti,
            [elemento.idTemporaneo]: ""
        }));

        aggiornaDateProposte(precedenti =>
            precedenti.map((giorno, indice) =>
                indice === indiceData
                    ? { ...giorno, data }
                    : giorno
            )
        );
    }

    function aggiornaOraInizio(indiceData, indiceFascia, valore) {
        const elemento = dateProposte[indiceData];
        const fascia = elemento.fasceOrarie[indiceFascia];

        if (valore) {
            const [ore, minuti] = valore.split(":").map(Number);
            const minutiInizio = ore * 60 + minuti;
            const minutiFine = minutiInizio + Number(durata);

            const [oreMinime, minutiMinimi] =
                impostazioni.oraInizioDisponibilita.split(":").map(Number);

            const inizioConsentito = oreMinime * 60 + minutiMinimi;

            const [oreMassime, minutiMassimi] =
                impostazioni.oraFineDisponibilita.split(":").map(Number);

            const fineConsentita = oreMassime * 60 + minutiMassimi;

            if (
                minutiInizio < inizioConsentito ||
                minutiFine > fineConsentita
            ) {
                setErroriFasce(precedenti => ({
                    ...precedenti,
                    [fascia.idTemporaneo]:
                        `La fascia oraria deve svolgersi tra le ${impostazioni.oraInizioDisponibilita} e le ${impostazioni.oraFineDisponibilita}, considerando la durata del seminario.`
                }));
                return;
            }

            const fasciaRifiutata = storicoDateProposte.some(proposta =>
                proposta.data === elemento.data &&
                fasceSovrapposte(valore, proposta.oraInizio)
            );

            if (fasciaRifiutata) {
                setErroriFasce(precedenti => ({
                    ...precedenti,
                    [fascia.idTemporaneo]:
                        "Questa fascia oraria è già stata rifiutata."
                }));
                return;
            }

            const sovrapposta = elemento.fasceOrarie.some((altraFascia, indice) => {
                if (indice === indiceFascia || !altraFascia.oraInizio) {
                    return false;
                }

                const [oreAltra, minutiAltra] = altraFascia.oraInizio
                    .split(":")
                    .map(Number);

                const inizioAltro = oreAltra * 60 + minutiAltra;
                const fineAltro = inizioAltro + Number(durata);

                return minutiInizio < fineAltro && inizioAltro < minutiFine;
            });

            if (sovrapposta) {
                setErroriFasce(precedenti => ({
                    ...precedenti,
                    [fascia.idTemporaneo]:
                        "Questa fascia oraria si sovrappone a un'altra."
                }));
                return;
            }
        }

        setErroriFasce(precedenti => ({
            ...precedenti,
            [fascia.idTemporaneo]: ""
        }));

        aggiornaDateProposte(precedenti =>
            precedenti.map((giorno, indice) =>
                indice === indiceData
                    ? {
                        ...giorno,
                        fasceOrarie: giorno.fasceOrarie.map((fascia, posizione) =>
                            posizione === indiceFascia
                                ? { ...fascia, oraInizio: valore }
                                : fascia
                        )
                    }
                    : giorno
            )
        );
    }

    return (
        <div className={`flex-column ${durata > 0 ? "gap-1" : ""}`}>
            <p>Date proposte <span className="color-red">*</span></p>

            {dateProposte.map((elemento, indiceData) => (
                <div
                    key={elemento.idTemporaneo}
                    className="flex-column gap-1 border rounded padding-1"
                >
                    <div className="flex-between flex-align-center">
                        <h3>Data {indiceData + 1}</h3>

                        {dateProposte.length > 1 && (
                            <Pulsante
                                testo="Rimuovi data"
                                onClick={() => rimuoviData(indiceData)}
                            />
                        )}
                    </div>

                    <div className="flex-column gap-05">
                        <label htmlFor={`${prefissoId}data_${indiceData}`}>
                            Data del seminario
                        </label>

                        <input
                            id={`${prefissoId}data_${indiceData}`}
                            name={`data_${indiceData}`}
                            type="date"
                            min={dataMinima}
                            value={elemento.data}
                            onChange={event =>
                                aggiornaData(indiceData, event.target.value)
                            }
                            className="border rounded padding-05-1"
                            required
                            disabled={!impostazioni}
                        />

                        {erroriDate[elemento.idTemporaneo] && (
                            <span className="color-red">
                                {erroriDate[elemento.idTemporaneo]}
                            </span>
                        )}

                        {errori[`data_${indiceData}`] && (
                            <span className="color-red">
                                {errori[`data_${indiceData}`]}
                            </span>
                        )}
                    </div>

                    <div className="flex-column gap-1">
                        <p>Fasce orarie</p>

                        {elemento.fasceOrarie.map((fascia, indiceFascia) => (
                            <div
                                key={fascia.idTemporaneo}
                                className="width-100 flex-between flex-align-end gap-1"
                            >
                                <div className="grid-2 width-80">
                                    <div className="flex-column gap-05">
                                        <label
                                            htmlFor={`${prefissoId}ora_inizio_${indiceData}_${indiceFascia}`}
                                            className="info-label"
                                        >
                                            Ora di inizio
                                        </label>

                                        <input
                                            id={`${prefissoId}ora_inizio_${indiceData}_${indiceFascia}`}
                                            name={`fascia_${indiceData}_${indiceFascia}`}
                                            type="time"
                                            min={impostazioni?.oraInizioDisponibilita}
                                            max={calcolaUltimoOrarioInizio()}
                                            value={fascia.oraInizio}
                                            onChange={event =>
                                                aggiornaOraInizio(
                                                    indiceData,
                                                    indiceFascia,
                                                    event.target.value
                                                )
                                            }
                                            className="border rounded padding-05-1"
                                            required
                                            disabled={!impostazioni}
                                        />

                                        {erroriFasce[fascia.idTemporaneo] && (
                                            <span className="color-red">
                                                {erroriFasce[fascia.idTemporaneo]}
                                            </span>
                                        )}

                                        {errori[`fascia_${indiceData}_${indiceFascia}`] && (
                                            <span className="color-red">
                                                {errori[`fascia_${indiceData}_${indiceFascia}`]}
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex-column gap-05">
                                        <label
                                            htmlFor={`${prefissoId}ora_fine_${indiceData}_${indiceFascia}`}
                                            className="info-label"
                                        >
                                            Ora di fine
                                        </label>

                                        <input
                                            id={`${prefissoId}ora_fine_${indiceData}_${indiceFascia}`}
                                            type="text"
                                            value={calcolaOraFine(fascia.oraInizio, durata)}
                                            placeholder="Calcolata automaticamente"
                                            className="border rounded padding-05-1 background-light color-grey"
                                            readOnly
                                            disabled
                                        />
                                    </div>
                                </div>

                                {elemento.fasceOrarie.length > 1 && (
                                    <Pulsante
                                        testo={
                                            <span className="none">
                                                Rimuovi fascia
                                            </span>
                                        }
                                        icona="fa-solid fa-trash visible"
                                        onClick={() =>
                                            rimuoviFascia(indiceData, indiceFascia)
                                        }
                                    />
                                )}
                            </div>
                        ))}

                        {errori[`fasce_${indiceData}`] && (
                            <span className="color-red">
                                {errori[`fasce_${indiceData}`]}
                            </span>
                        )}

                        <Pulsante
                            testo="Aggiungi fascia oraria"
                            icona="fa-solid fa-plus"
                            onClick={() => aggiungiFascia(indiceData)}
                        />
                    </div>
                </div>
            ))}

            {durata && Number(durata) > 0 ? (
                <Pulsante
                    testo="Aggiungi data"
                    icona="fa-solid fa-plus"
                    onClick={aggiungiData}
                />
            ) : (
                <span className="color-red padding-05-1">
                    Inserisci la durata del seminario per poter aggiungere le date e le fasce orarie.
                </span>
            )}
        </div>
    );
}

export default GestioneDisponibilita;
