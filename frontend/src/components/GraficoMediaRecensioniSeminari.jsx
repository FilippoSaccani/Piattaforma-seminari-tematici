
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip
} from "chart.js";

import Filtro from "./Filtro";
import { annoAccademico } from "../utils/date";
import { formattaDecimale } from "../utils/statistiche";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip
);

// Su schermi stretti le barre diventano orizzontali: i nomi dei seminari stanno a sinistra
// e si leggono tutti, invece di essere stretti (o nascosti) sotto barre verticali
const SCHERMO_STRETTO = "(max-width: 650px)";

function useSchermoStretto() {
    const [stretto, setStretto] = useState(() => window.matchMedia(SCHERMO_STRETTO).matches);

    useEffect(() => {
        const media = window.matchMedia(SCHERMO_STRETTO);
        const aggiorna = () => setStretto(media.matches);

        media.addEventListener("change", aggiorna);
        return () => media.removeEventListener("change", aggiorna);
    }, []);

    return stretto;
}

// Nome del seminario su più righe se è lungo: parole raggruppate in righe di circa 14 caratteri
function etichettaSuPiuRighe(etichetta) {
    const righe = [];

    etichetta.split(" ").forEach(parola => {
        const ultima = righe.at(-1);

        if (ultima !== undefined && (ultima + " " + parola).length <= 14) {
            righe[righe.length - 1] = ultima + " " + parola;
        } else {
            righe.push(parola);
        }
    });

    return righe.length > 1 ? righe : etichetta;
}

// L'anno accademico arriva dal filtro generale della pagina.
// Se si passa l'elenco dei docenti compare anche il filtro per docente (statistiche dell'amministrazione)
function GraficoMediaRecensioniSeminari({ seminari, recensioni, anno, dipartimenti, categorie, docenti = null }) {
    const [dipartimentoSelezionato, setDipartimentoSelezionato] = useState("");
    const [categoriaSelezionata, setCategoriaSelezionata] = useState("");
    const [docenteSelezionato, setDocenteSelezionato] = useState("");
    const orizzontale = useSchermoStretto();
    const navigate = useNavigate();

    // Calcolo della media per seminario e anno accademico
    const medie = {};

    recensioni.forEach(recensione => {
        const seminario = seminari.find(s => s.id === recensione.idSeminario);

        if (seminario) {
            const anno = annoAccademico(recensione.data);
            const chiave = `${seminario.id}-${anno}`;

            if (!medie[chiave]) {
                medie[chiave] = {
                    idSeminario: seminario.id,
                    seminario: seminario.titolo,
                    anno,
                    dipartimento: seminario.dipartimento,
                    categoria: seminario.categoria,
                    docente: seminario.docente,
                    somma: 0,
                    numero: 0
                };
            }

            medie[chiave].somma += recensione.voto;
            medie[chiave].numero++;
        }
    });

    const dati = Object.values(medie).map(elemento => ({
        ...elemento,
        media: elemento.somma / elemento.numero
    }));

    // Applicazione dei filtri
    const recensioniFiltrate = dati.filter(r =>
        r.anno === anno &&
        (dipartimentoSelezionato === "" || r.dipartimento === dipartimentoSelezionato) &&
        (categoriaSelezionata === "" || r.categoria === categoriaSelezionata) &&
        (docenteSelezionato === "" || r.docente === docenteSelezionato)
    );

    const datiGrafico = {
        labels: recensioniFiltrate.map(r => r.seminario),
        datasets: [{
            label: "Media recensioni",
            data: recensioniFiltrate.map(r => r.media),
            backgroundColor: "#93021F",
            borderSkipped: false,
            barPercentage: 0.5,
            categoryPercentage: 0.7
        }]
    };

    // Asse dei seminari: tutti i nomi visibili, senza saltarne qualcuno
    const asseSeminari = {
        ticks: {
            autoSkip: false,
            callback: function(valore) {
                return etichettaSuPiuRighe(this.getLabelForValue(valore));
            }
        }
    };

    // Asse dei voti da 0 a 5
    const asseVoti = {
        min: 0,
        max: 5,
        ticks: {
            stepSize: 1
        }
    };

    const opzioni = {
        indexAxis: orizzontale ? "y" : "x",
        // Cliccando una barra si apre la pagina del seminario
        onClick: (_, barre) => {
            if (barre.length > 0) {
                navigate(`/dettagli-seminario/${recensioniFiltrate[barre[0].index].idSeminario}`);
            }
        },
        onHover: (evento, barre) => {
            evento.native.target.style.cursor = barre.length > 0 ? "pointer" : "default";
        },
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: contesto => `Media: ${formattaDecimale(contesto.raw)}/5`
                }
            }
        },
        scales: orizzontale
            ? { x: asseVoti, y: asseSeminari }
            : { x: asseSeminari, y: asseVoti }
    };

    return (
        <>   
            <div className="flex-align-center gap-1 wrap column-phone">
                <Filtro
                    opzioni={dipartimenti}
                    opzioneSelezionata={dipartimentoSelezionato}
                    onChange={setDipartimentoSelezionato}
                    testoPredefinito="Tutti i dipartimenti"
                />

                <Filtro
                    opzioni={categorie}
                    opzioneSelezionata={categoriaSelezionata}
                    onChange={setCategoriaSelezionata}
                    testoPredefinito="Tutte le categorie"
                />

                {docenti && (
                    <Filtro
                        opzioni={docenti}
                        opzioneSelezionata={docenteSelezionato}
                        onChange={setDocenteSelezionato}
                        testoPredefinito="Tutti i docenti"
                    />
                )}
            </div>

            {recensioniFiltrate.length > 0 ? (
                <div
                    className="grafico"
                    // In orizzontale l'altezza cresce con il numero di seminari
                    style={orizzontale ? { height: `${Math.max(200, recensioniFiltrate.length * 55 + 40)}px` } : undefined}
                >
                    <Bar data={datiGrafico} options={opzioni} />
                </div>
            ) : (
                <p className="color-grey">
                    Non sono presenti recensioni per i filtri selezionati.
                </p>
            )}
        </>
    );
}

export default GraficoMediaRecensioniSeminari;
