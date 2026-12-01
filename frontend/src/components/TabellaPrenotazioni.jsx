import TabellaResponsive from "./TabellaResponsive";

import { formattaData } from "../utils/date";

const COLONNE = [
    { titolo: "Scuola", valore: prenotazione => prenotazione.scuola },
    { titolo: "Data", valore: prenotazione => formattaData(prenotazione.data) },
    { titolo: "Orario", valore: prenotazione => prenotazione.orario },
    { titolo: "Stato", valore: prenotazione => prenotazione.stato }
];

// Prenotazioni di un seminario, mostrate all'amministrazione nella pagina di dettaglio
function TabellaPrenotazioni({ prenotazioni }) {
    if (prenotazioni.length === 0) {
        return null;
    }

    return (
        <TabellaResponsive
            colonne={COLONNE}
            righe={prenotazioni}
            limite={3}
        />
    );
}

export default TabellaPrenotazioni;
