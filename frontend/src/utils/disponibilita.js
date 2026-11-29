import { calcolaOraFine, convertiDataOra } from "./date";

// Impostazioni lette dal server all'avvio dell'app (vedi App.jsx)
let impostazioni = null;

export function salvaImpostazioni(dati) {
    impostazioni = dati;
}

// Tutte le impostazioni della piattaforma (preavviso, termine di disdetta, orari consentiti)
export function leggiImpostazioni() {
    return impostazioni;
}

// Giorni di anticipo minimo con cui una scuola può disdire una prenotazione
export function giorniTermineDisdetta() {
    return impostazioni.giorniTermineDisdetta;
}

// Indica se una fascia è ad almeno un certo numero di giorni da oggi (contati dalla mezzanotte)
function mancanoAlmenoGiorni(data, oraInizio, giorni) {
    const primaDataValida = new Date();
    primaDataValida.setHours(0, 0, 0, 0);
    primaDataValida.setDate(primaDataValida.getDate() + giorni);

    return convertiDataOra(data, oraInizio, 0) >= primaDataValida;
}

// Indica se una prenotazione si può ancora disdire
export function disdettaPossibile(data, oraInizio) {
    return mancanoAlmenoGiorni(data, oraInizio, giorniTermineDisdetta());
}

// Elenca le prenotazioni di un seminario (già in ordine di data dal backend),
// con lo stato da mostrare in tabella
export function elencoPrenotazioni(seminario) {
    return (seminario.prenotazioni ?? []).map(prenotazione => ({
        ...prenotazione,
        orario: `${prenotazione.oraInizio} - ${calcolaOraFine(prenotazione.oraInizio, seminario.durata)}`,
        conclusa: prenotazione.stato === "Concluso",
        disdetta: prenotazione.stato === "Disdetto",
        stato: prenotazione.stato === "Disdetto"
            ? "Disdetta"
            : prenotazione.stato === "Concluso" ? "Conclusa" : "In programma"
    }));
}
