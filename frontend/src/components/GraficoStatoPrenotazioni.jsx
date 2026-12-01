
import { Bar } from "react-chartjs-2";
import { formattaDecimale } from "../utils/statistiche";
import { ETICHETTE_STATI } from "../utils/stati";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip
);

// Le tre parti della barra, con lo stato a cui corrispondono e il loro colore
const PARTI = [
    { chiave: "conclusi", stato: "Concluso", colore: "#93021F", classe: "color-granato" },
    { chiave: "prenotati", stato: "Prenotato", colore: "#D14124", classe: "color-red" },
    { chiave: "disdetti", stato: "Disdetto", colore: "#B0B0B0", classe: "color-grey" }
];

// prenotazioni: conteggio dal backend, per esempio { conclusi: 3, prenotati: 1, disdetti: 1 }
function GraficoStatoPrenotazioni({ prenotazioni }) {
    const totale = PARTI.reduce((somma, parte) => somma + prenotazioni[parte.chiave], 0);

    const percentuali = PARTI.map(parte =>
        totale > 0 ? prenotazioni[parte.chiave] / totale * 100 : 0
    );

    const dati = {
        labels: ["Prenotazioni"],
        datasets: PARTI.map((parte, indice) => ({
            label: ETICHETTE_STATI[parte.stato],
            data: [percentuali[indice]],
            backgroundColor: parte.colore,
            borderSkipped: false
        }))
    };

    const opzioni = {
        indexAxis: "y",
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                stacked: true,
                display: false,
                min: 0,
                max: 100
            },
            y: {
                stacked: true,
                display: false
            }
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: contesto =>
                        `${contesto.dataset.label}: ${formattaDecimale(contesto.raw)}%`
                }
            }
        }
    };

    return (
        <>
            <div className="grafico-stato-prenotazioni">
                <Bar data={dati} options={opzioni} />
            </div>

            <div className="grid-3">
                {PARTI.map((parte, indice) => (
                    <div key={parte.chiave} className="flex-column flex-align-center gap-05">
                        <h2 className={parte.classe}>
                            {formattaDecimale(percentuali[indice])}%
                        </h2>
                        <p className="info-label">{ETICHETTE_STATI[parte.stato]}</p>
                    </div>
                ))}
            </div>
        </>
    );
}

export default GraficoStatoPrenotazioni;
