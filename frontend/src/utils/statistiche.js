import { annoAccademico, annoAccademicoCorrente } from "./date";

// Conta le prenotazioni dei seminari del docente (stato calcolato dal backend).
// Se viene indicato un anno accademico, considera solo le date di quell'anno.
export function contaPrenotazioni(seminari, anno = null) {
    let completati = 0;
    let prenotati = 0;
    let disdette = 0;
    let studentiCoinvolti = 0;

    seminari.forEach(seminario => {
        (seminario.prenotazioni ?? []).forEach(prenotazione => {
            if (anno !== null && annoAccademico(prenotazione.data) !== anno) {
                return;
            }

            if (prenotazione.stato === "Disdetto") {
                disdette++;
            } else if (prenotazione.stato === "Concluso") {
                completati++;
                studentiCoinvolti += prenotazione.numeroStudenti;
            } else {
                prenotati++;
            }
        });
    });

    return { completati, prenotati, disdette, studentiCoinvolti };
}

// Elenca gli anni accademici delle date indicate (YYYY-MM-DD), dal più recente
export function elencoAnniAccademici(date) {
    return [...new Set(date.filter(Boolean).map(annoAccademico))].sort().reverse();
}

// Anno da mostrare all'apertura della pagina: quello in corso se ha dati, altrimenti il più recente
export function annoIniziale(anni) {
    const corrente = annoAccademicoCorrente();

    return anni.includes(corrente) ? corrente : anni[0] ?? corrente;
}

// Scrive un numero con un decimale e la virgola, per esempio 4,5
export function formattaDecimale(numero) {
    return numero.toFixed(1).replace(".", ",");
}

// Calcola la media dei voti delle recensioni, oppure null se non ce ne sono
export function calcolaMediaRecensioni(recensioni) {
    if (recensioni.length === 0) {
        return null;
    }

    return recensioni.reduce((somma, recensione) => somma + recensione.voto, 0) / recensioni.length;
}

// Restituisce i valori distinti di un campo dei seminari, in ordine alfabetico
export function valoriDistinti(seminari, campo) {
    return [...new Set(seminari.map(seminario => seminario[campo]))].sort();
}
