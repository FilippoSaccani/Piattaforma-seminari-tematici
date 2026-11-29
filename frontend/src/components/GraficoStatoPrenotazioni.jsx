
import { Bar } from "react-chartjs-2";
import { formattaDecimale } from "../utils/statistiche";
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

function GraficoStatoPrenotazioni({ completati, prenotati, disdette }) {

    const totale = completati + prenotati + disdette;

    const percentuali = totale > 0 ? [
        completati / totale * 100,
        prenotati / totale * 100,
        disdette / totale * 100
    ] : [0, 0, 0];

    const dati = {
        labels: ["Prenotazioni"],
        datasets: [
            {
                label: "Completati",
                data: [percentuali[0]],
                backgroundColor: "#93021F",
                borderSkipped: false
            },
            {
                label: "Prenotati",
                data: [percentuali[1]],
                backgroundColor: "#D14124",
                borderSkipped: false
            },
            {
                label: "Disdette",
                data: [percentuali[2]],
                backgroundColor: "#B0B0B0",
                borderSkipped: false
            }
        ]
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
                <div className="flex-column flex-align-center gap-05">
                    <h2 className="color-granato">
                        {formattaDecimale(percentuali[0])}%
                    </h2>
                    <p className="info-label">Completati</p>
                </div>

                <div className="flex-column flex-align-center gap-05">
                    <h2 className="color-red">
                        {formattaDecimale(percentuali[1])}%
                    </h2>
                    <p className="info-label">Prenotati</p>
                </div>

                <div className="flex-column flex-align-center gap-05">
                    <h2 className="color-grey">
                        {formattaDecimale(percentuali[2])}%
                    </h2>
                    <p className="info-label">Disdette</p>
                </div>
            </div>
        </>
    );
}

export default GraficoStatoPrenotazioni;
