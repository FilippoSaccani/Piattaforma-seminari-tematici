import { annoAccademicoCorrente } from "./date";

// Anno da mostrare all'apertura della pagina: quello in corso se ha dati, altrimenti il più recente
export function annoIniziale(anni) {
    const corrente = annoAccademicoCorrente();

    return anni.includes(corrente) ? corrente : anni[0] ?? corrente;
}

// Scrive un numero con un decimale e la virgola, per esempio 4,5
export function formattaDecimale(numero) {
    return numero.toFixed(1).replace(".", ",");
}

// Restituisce i valori distinti di un campo dei seminari, in ordine alfabetico
export function valoriDistinti(seminari, campo) {
    return [...new Set(seminari.map(seminario => seminario[campo]))].sort();
}
