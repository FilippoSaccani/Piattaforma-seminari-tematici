
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import api from "../services/api";
import nessunaStatistica from "../assets/nessuna_statistica_disponibile.png";
import { annoAccademico } from "../utils/date";
import {
    annoIniziale,
    calcolaMediaRecensioni,
    contaPrenotazioni,
    elencoAnniAccademici,
    formattaDecimale,
    valoriDistinti
} from "../utils/statistiche";

import Titolo from "../components/Titolo";
import IntestazioneStatistiche from "../components/IntestazioneStatistiche";
import Riepilogo from "../components/Riepilogo";
import GraficoStatoPrenotazioni from "../components/GraficoStatoPrenotazioni";
import GraficoMediaRecensioniSeminari from "../components/GraficoMediaRecensioniSeminari";
import StatoVuoto from "../components/StatoVuoto";
import ProposteScuole from "../components/ProposteScuole";

const SOTTOTITOLO = "Monitora l'attività dei tuoi seminari, consulta il gradimento delle scuole e scopri gli argomenti di maggiore interesse.";

function StatisticheDocente() {
    const { utente } = useOutletContext();

    const [seminari, setSeminari] = useState([]);
    const [recensioni, setRecensioni] = useState([]);
    const [proposte, setProposte] = useState([]);
    const [caricate, setCaricate] = useState(false);

    // null finché il docente non sceglie un anno: si usa quello iniziale
    const [annoSelezionato, setAnnoSelezionato] = useState(null);

    useEffect(() => {
        // Le statistiche riguardano solo i seminari del docente collegato
        Promise.all([
            api.get("/miei-seminari"),
            api.get("/recensioni"),
            api.get("/proposte")
        ])
            .then(([rispostaSeminari, rispostaRecensioni, rispostaProposte]) => {
                const mieiSeminari = rispostaSeminari.data;

                setSeminari(mieiSeminari);
                setRecensioni(rispostaRecensioni.data.filter(recensione =>
                    mieiSeminari.some(seminario => seminario.id === recensione.idSeminario)
                ));
                setProposte(rispostaProposte.data);
                setCaricate(true);
            })
            .catch(errore => console.error("Errore nel recupero delle statistiche:", errore));
    }, []);

    if (!caricate) {
        return null;
    }

    if (seminari.length === 0) {
        return (
            <div className="page-content flex-column gap-2">
                <Titolo
                    titolo="Statistiche"
                    sottotitolo="Monitora l'attività dei tuoi seminari e consulta il gradimento delle scuole."
                />

                <StatoVuoto
                    immagine={nessunaStatistica}
                    titolo="Nessun seminario disponibile"
                    descrizione="Pubblica il tuo primo seminario per iniziare a consultare le statistiche."
                />
            </div>
        );
    }

    // Date delle richieste ancora da accettare (contano nell'anno in cui sono state create)
    const dateRichiesteInAttesa = seminari.flatMap(seminario => seminario.richiesteInAttesa ?? []);

    // Anni accademici con incontri, richieste, recensioni o proposte
    const anni = elencoAnniAccademici([
        ...seminari.flatMap(seminario => (seminario.prenotazioni ?? []).map(prenotazione => prenotazione.data)),
        ...dateRichiesteInAttesa,
        ...recensioni.map(recensione => recensione.data),
        ...proposte.map(proposta => proposta.data)
    ]);

    const anno = annoSelezionato ?? annoIniziale(anni);

    const prenotazioniAnno = contaPrenotazioni(seminari, anno);
    const richiesteInAttesaAnno = dateRichiesteInAttesa.filter(data => annoAccademico(data) === anno).length;
    const recensioniAnno = recensioni.filter(recensione => annoAccademico(recensione.data) === anno);
    const mediaRecensioni = calcolaMediaRecensioni(recensioniAnno);

    const riepiloghi = [
        { numero: prenotazioniAnno.completati, testo: "Incontri svolti" },
        {
            // Come nella pagina Prenotazioni: anche le richieste da accettare, senza le disdette
            numero: prenotazioniAnno.completati + prenotazioniAnno.prenotati + richiesteInAttesaAnno,
            testo: "Prenotazioni ricevute"
        },
        { numero: prenotazioniAnno.studentiCoinvolti, testo: "Studenti coinvolti" },
        {
            numero: mediaRecensioni === null
                ? "-"
                : `${formattaDecimale(mediaRecensioni)}/5`,
            testo: "Media recensioni",
            icona: "fa-solid fa-star"
        }
    ];

    const dipartimenti = valoriDistinti(seminari, "dipartimento");
    const categorie = valoriDistinti(seminari, "categoria");

    return (
        <div className="page-content flex-column gap-2">
            <IntestazioneStatistiche
                sottotitolo={SOTTOTITOLO}
                anni={anni}
                anno={anno}
                onCambiaAnno={setAnnoSelezionato}
            />

            <Riepilogo
                riepiloghi={riepiloghi}
                classe="grid-4"
            />

            <div className="background-white border rounded padding-1 shadow flex-column gap-1 shadow-hover">
                <div className="flex-column gap-05">
                    <h2 className="color-granato">Attività e gradimento</h2>
                    <p className="color-grey">Consulta le statistiche di attività e il gradimento delle scuole.</p>
                </div>

                <div className="background-white border rounded padding-1 shadow flex-column gap-1">
                    <h3>Stato delle prenotazioni</h3>

                    <GraficoStatoPrenotazioni
                        completati={prenotazioniAnno.completati}
                        prenotati={prenotazioniAnno.prenotati}
                        disdette={prenotazioniAnno.disdette}
                    />
                </div>

                <div className="background-white border rounded padding-1 shadow flex-column gap-1">
                    <h3>Media recensioni per seminario</h3>

                    <GraficoMediaRecensioniSeminari
                        seminari={seminari}
                        recensioni={recensioni}
                        anno={anno}
                        dipartimenti={dipartimenti}
                        categorie={categorie}
                    />
                </div>
            </div>

            <ProposteScuole
                proposte={proposte.filter(proposta => annoAccademico(proposta.data) === anno)}
                utente={utente}
            />
        </div>
    );
}

export default StatisticheDocente;
