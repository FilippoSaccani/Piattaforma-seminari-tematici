
import { useState } from "react";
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

// L'anno accademico arriva dal filtro generale della pagina.
// Se si passa l'elenco dei docenti compare anche il filtro per docente (statistiche dell'amministrazione)
function GraficoMediaRecensioniSeminari({ seminari, recensioni, anno, dipartimenti, categorie, docenti = null }) {
    const [dipartimentoSelezionato, setDipartimentoSelezionato] = useState("");
    const [categoriaSelezionata, setCategoriaSelezionata] = useState("");
    const [docenteSelezionato, setDocenteSelezionato] = useState("");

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

    const opzioni = {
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
        scales: {
            x: {
                ticks: {
                    callback: function(valore) {
                        const etichetta = this.getLabelForValue(valore);
                        return etichetta.length > 16
                            ? etichetta.split(" ")
                            : etichetta;
                    }
                }
            },
            y: {
                min: 0,
                max: 5,
                ticks: {
                    stepSize: 1
                }
            }
        }
    };

    return (
        <>   
            <div className="flex-align-center gap-1 column wrap width-100">
                <div className="flex-align-center gap-1 column-phone">
                    <Filtro
                        opzioni={dipartimenti}
                        opzioneSelezionata={dipartimentoSelezionato}
                        onChange={setDipartimentoSelezionato}
                        testoPredefinito="Tutti i dipartimenti"
                    />

                </div>

                <div className="flex-align-center gap-1 column-phone">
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
            </div>

            {recensioniFiltrate.length > 0 ? (
                <div className="grafico">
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
