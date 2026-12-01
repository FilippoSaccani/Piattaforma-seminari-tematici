
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import api from "../services/api";
import { annoAccademico } from "../utils/date";
import { annoIniziale, elencoAnniAccademici, valoriDistinti } from "../utils/statistiche";

import nessunaStatistica from "../assets/nessuna_statistica_disponibile.png";

import Titolo from "../components/Titolo";
import IntestazioneStatistiche from "../components/IntestazioneStatistiche";
import Riepilogo from "../components/Riepilogo";
import StatoVuoto from "../components/StatoVuoto";
import GraficoStatoPrenotazioni from "../components/GraficoStatoPrenotazioni";
import GraficoMediaRecensioniSeminari from "../components/GraficoMediaRecensioniSeminari";
import GraficoInteressiScuole from "../components/GraficoInteressiScuole";
import ProposteScuole from "../components/ProposteScuole";
import TabellaSeminariPiuRichiesti from "../components/TabellaSeminariPiuRichiesti";

function StatisticheAdmin() {
    const { utente } = useOutletContext();

    const [proposte, setProposte] = useState([]);
    const [statistiche, setStatistiche] = useState(null);
    const [seminari, setSeminari] = useState([]);
    const [recensioni, setRecensioni] = useState([]);
    const [ricerche, setRicerche] = useState([]);
    const [seminariCaricati, setSeminariCaricati] = useState(false);

    // null finché l'amministrazione non sceglie un anno: si usa quello iniziale
    const [annoSelezionato, setAnnoSelezionato] = useState(null);

    useEffect(() => {
        api.get("/proposte")
            .then(risposta => setProposte(risposta.data))
            .catch(errore => console.error("Errore nel recupero delle proposte:", errore));

        api.get("/statistiche-admin")
            .then(risposta => setStatistiche(risposta.data))
            .catch(errore => console.error("Errore nel recupero delle statistiche:", errore));

        Promise.all([
            api.get("/seminari"),
            api.get("/recensioni"),
            api.get("/ricerche")
        ])
            .then(([rispostaSeminari, rispostaRecensioni, rispostaRicerche]) => {
                setSeminari(rispostaSeminari.data);
                setRecensioni(rispostaRecensioni.data);
                setRicerche(rispostaRicerche.data);
                setSeminariCaricati(true);
            })
            .catch(errore =>
                console.error("Errore nel recupero dei seminari e delle recensioni:", errore)
            );
    }, []);

    if (!statistiche || !seminariCaricati) {
        return null;
    }

    if (seminari.length === 0) {
        return (
            <div className="page-content flex-column gap-2">
                <Titolo
                    titolo="Statistiche"
                    sottotitolo="Monitora l'attività della piattaforma e consulta i dati relativi ai seminari."
                />

                <StatoVuoto
                    immagine={nessunaStatistica}
                    titolo="Nessun seminario disponibile"
                    descrizione="Quando verranno pubblicati i primi seminari, potrai consultare le statistiche della piattaforma."
                />
            </div>
        );
    }

    // Anni accademici con prenotazioni o recensioni (dal backend), con proposte o con ricerche delle scuole
    const anni = [...new Set([
        ...statistiche.anni,
        ...elencoAnniAccademici([
            ...proposte.map(proposta => proposta.data),
            ...ricerche.map(ricerca => ricerca.data)
        ])
    ])].sort().reverse();

    const anno = annoSelezionato ?? annoIniziale(anni);

    // Statistiche dell'anno scelto (vuote se nell'anno non c'è attività)
    const datiAnno = statistiche.perAnno[anno] ?? {
        riepilogo: {
            totaleSeminari: seminari.length,
            studentiCoinvolti: 0,
            docentiAttivi: 0,
            totaleRecensioni: 0
        },
        prenotazioni: { completati: 0, prenotati: 0, disdette: 0 },
        seminariPiuRichiesti: []
    };

    const dipartimenti = valoriDistinti(seminari, "dipartimento");
    const categorie = valoriDistinti(seminari, "categoria");

    return (
        <div className="page-content flex-column gap-2">
            <IntestazioneStatistiche
                sottotitolo="Monitora l'attività della piattaforma, analizza il coinvolgimento delle scuole e consulta i dati relativi ai seminari."
                anni={anni}
                anno={anno}
                onCambiaAnno={setAnnoSelezionato}
            />

            <Riepilogo
                riepiloghi={[
                    {
                        numero: datiAnno.riepilogo.totaleSeminari,
                        testo: "Totale seminari"
                    },
                    {
                        numero: datiAnno.riepilogo.studentiCoinvolti,
                        testo: "Studenti coinvolti"
                    },
                    {
                        numero: datiAnno.riepilogo.docentiAttivi,
                        testo: "Docenti attivi"
                    },
                    {
                        numero: datiAnno.riepilogo.totaleRecensioni,
                        testo: "Totale recensioni"
                    }
                ]}
                classe="grid-4"
            />

            <div className="background-white border rounded padding-1 shadow flex-column gap-1 shadow-hover">
                <div className="flex-column gap-05">
                    <h2 className="color-granato">Stato delle prenotazioni</h2>
                    <p className="color-grey">
                        Distribuzione delle prenotazioni tra completate, prenotate e disdette.
                    </p>
                </div>

                <GraficoStatoPrenotazioni
                    completati={datiAnno.prenotazioni.completati}
                    prenotati={datiAnno.prenotazioni.prenotati}
                    disdette={datiAnno.prenotazioni.disdette}
                />
            </div>

            <div className="background-white border rounded padding-1 shadow flex-column gap-1 shadow-hover">
                <div className="flex-column gap-05">
                    <h2 className="color-granato">Gradimento dei seminari</h2>
                    <p className="color-grey">
                        Consulta la media delle recensioni ricevute dai seminari e confronta i risultati tra docenti.
                    </p>
                </div>

                <GraficoMediaRecensioniSeminari
                    seminari={seminari}
                    recensioni={recensioni}
                    anno={anno}
                    dipartimenti={dipartimenti}
                    categorie={categorie}
                    docenti={valoriDistinti(seminari, "docente")}
                />
            </div>

            <div className="background-white border rounded padding-1 shadow flex-column gap-1 shadow-hover">
                <div className="flex-column gap-05">
                    <h2 className="color-granato">Seminari più richiesti</h2>
                    <p className="color-grey">
                        I seminari che hanno ricevuto il maggior numero di prenotazioni.
                    </p>
                </div>

                <TabellaSeminariPiuRichiesti
                    seminari={datiAnno.seminariPiuRichiesti}
                    dipartimenti={dipartimenti}
                    categorie={categorie}
                />
            </div>

            <GraficoInteressiScuole
                ricerche={ricerche}
                anno={anno}
            />

            <ProposteScuole
                proposte={proposte.filter(proposta => annoAccademico(proposta.data) === anno)}
                utente={utente}
            />
        </div>
    );
}

export default StatisticheAdmin;
