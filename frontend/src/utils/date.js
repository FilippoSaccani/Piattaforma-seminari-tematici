// Converte una data da YYYY-MM-DD a DD/MM/YYYY
export function formattaData(data) {
    const [anno, mese, giorno] = data.split("-");

    return `${giorno}/${mese}/${anno}`;
}

// Mese (da 1 a 12) in cui inizia l'anno accademico
const MESE_INIZIO_ANNO_ACCADEMICO = 9;

// Restituisce l'anno accademico di una data YYYY-MM-DD, per esempio "2025/2026"
export function annoAccademico(data) {
    const [anno, mese] = data.split("-").map(Number);
    const annoInizio = mese >= MESE_INIZIO_ANNO_ACCADEMICO ? anno : anno - 1;

    return `${annoInizio}/${annoInizio + 1}`;
}

// Restituisce l'anno accademico in corso
export function annoAccademicoCorrente() {
    const oggi = new Date();

    return annoAccademico(`${oggi.getFullYear()}-${oggi.getMonth() + 1}-${oggi.getDate()}`);
}

// Converte un orario HH:MM nei minuti passati dalla mezzanotte, per esempio "09:30" -> 570
export function convertiMinuti(orario) {
    const [ore, minuti] = orario.split(":").map(Number);

    return ore * 60 + minuti;
}

// Converte i minuti passati dalla mezzanotte in un orario HH:MM, per esempio 570 -> "09:30"
export function formattaOra(minutiTotali) {
    const ore = String(Math.floor(minutiTotali / 60)).padStart(2, "0");
    const minuti = String(minutiTotali % 60).padStart(2, "0");

    return `${ore}:${minuti}`;
}

// Calcola l'orario di fine.
// Restituisce una stringa vuota se l'orario o la durata non sono ancora stati inseriti
// (per esempio mentre il docente compila il form) o se la fine andrebbe oltre la mezzanotte.
export function calcolaOraFine(oraInizio, durata) {
    if (!/^\d{2}:\d{2}$/.test(oraInizio ?? "") || !(Number(durata) > 0)) {
        return "";
    }

    const minutiTotali = convertiMinuti(oraInizio) + Number(durata);

    if (minutiTotali >= 24 * 60) {
        return "";
    }

    return formattaOra(minutiTotali);
}

// Converte una data e un orario nel formato Date
export function convertiDataOra(data, oraInizio, durata) {
    const [anno, mese, giorno] = data.split("-").map(Number);

    // Date accetta anche più di 59 minuti e li converte in ore
    return new Date(anno, mese - 1, giorno, 0, convertiMinuti(oraInizio) + Number(durata));
}
