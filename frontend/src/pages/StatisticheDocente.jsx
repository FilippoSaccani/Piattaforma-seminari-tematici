import { useEffect, useState } from "react";

import api from "../services/api";
import nessunaStatistica from "../assets/nessuna_statistica_disponibile.png";
import { annoAccademicoCorrente } from "../utils/date";
import { calcolaMediaRecensioni, contaPrenotazioni, formattaDecimale, valoriDistinti } from "../utils/statistiche";

import Titolo from "../components/Titolo";
import Riepilogo from "../components/Riepilogo";
import GraficoStatoPrenotazioni from "../components/GraficoStatoPrenotazioni";
import GraficoMediaRecensioniSeminari from "../components/GraficoMediaRecensioniSeminari";
import GraficoInteressiScuole from "../components/GraficoInteressiScuole";
import ProposteScuole from "../components/ProposteScuole";
import StatoVuoto from "../components/StatoVuoto";

function StatisticheDocente() {
    const [proposte, setProposte] = useState([]);
    const [seminari, setSeminari] = useState([]);
    const [recensioni, setRecensioni] = useState([]);
    const [statistiche, setStatistiche] = useState(null);

    useEffect(() => {
        api.get("/proposte")
            .then(risposta => setProposte(risposta.data))
            .catch(errore => console.error("Errore nel recupero delle proposte:", errore));

        // Le statistiche riguardano solo i seminari del docente collegato
        Promise.all([api.get("/miei-seminari"), api.get("/recensioni")])
            .then(([rispostaSeminari, rispostaRecensioni]) => {
                const mieiSeminari = rispostaSeminari.data;
                const recensioniMieiSeminari = rispostaRecensioni.data.filter(recensione =>
                    mieiSeminari.some(seminario => seminario.id === recensione.idSeminario)
                );

                setSeminari(mieiSeminari);
                setRecensioni(recensioniMieiSeminari);
                const annoCorrente = annoAccademicoCorrente();

                setStatistiche({
                    totali: contaPrenotazioni(mieiSeminari),
                    richiesteInAttesa: mieiSeminari.reduce(
                        (totale, seminario) => totale + (seminario.richiesteInAttesa ?? 0),
                        0
                    ),
                    annoCorrente,
                    prenotazioniAnnoCorrente: contaPrenotazioni(mieiSeminari, annoCorrente),
                    mediaRecensioni: calcolaMediaRecensioni(recensioniMieiSeminari)
                });
            })
            .catch(errore => console.error("Errore nel recupero delle statistiche:", errore));
    }, []);

    if (!statistiche) {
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

    const { totali, prenotazioniAnnoCorrente } = statistiche;

    const riepiloghi = [
        { numero: totali.completati, testo: "Incontri svolti" },
        {
            // Come nella pagina Prenotazioni: anche le richieste da accettare, senza le disdette
            numero: totali.completati + totali.prenotati + statistiche.richiesteInAttesa,
            testo: "Prenotazioni ricevute"
        },
        { numero: totali.studentiCoinvolti, testo: "Studenti coinvolti" },
        {
            numero: statistiche.mediaRecensioni === null
                ? "-"
                : `${formattaDecimale(statistiche.mediaRecensioni)}/5`,
            testo: "Media recensioni",
            icona: "fa-solid fa-star"
        }
    ];

    // Le opzioni dei filtri sono solo quelle presenti nei seminari del docente
    const dipartimenti = valoriDistinti(seminari, "dipartimento");
    const categorie = valoriDistinti(seminari, "categoria");

    return (
        <div className="page-content flex-column gap-2">
            <Titolo
                titolo="Statistiche"
                sottotitolo="Monitora l'attività dei tuoi seminari, consulta il gradimento delle scuole e scopri gli argomenti di maggiore interesse."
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
                    <div className="flex-column gap-05">
                        <h3>Stato delle prenotazioni</h3>
                        <p className="info-label">Anno accademico {statistiche.annoCorrente}</p>
                    </div>

                    <GraficoStatoPrenotazioni
                        completati={prenotazioniAnnoCorrente.completati}
                        prenotati={prenotazioniAnnoCorrente.prenotati}
                        disdette={prenotazioniAnnoCorrente.disdette}
                    />
                </div>

                <div className="background-white border rounded padding-1 shadow flex-column gap-1">
                    <h3>Media recensioni per seminario</h3>
                    
                    <GraficoMediaRecensioniSeminari
                        seminari={seminari}
                        recensioni={recensioni}
                        dipartimenti={dipartimenti}
                        categorie={categorie}
                    />
                </div>
            </div>

            <GraficoInteressiScuole />

            <ProposteScuole proposte={proposte} />
        </div>
    );
}

export default StatisticheDocente;
