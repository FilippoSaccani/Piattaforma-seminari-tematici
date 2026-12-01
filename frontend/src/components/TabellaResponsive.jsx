import { useState } from "react";

import Pulsante from "./Pulsante";

// Tabella che su telefono diventa un elenco di schede: l'intestazione sparisce
// e ogni cella mostra il nome della sua colonna a sinistra del valore.
//
// colonne: [{ titolo, valore, classe, senzaEtichetta }]
//   valore: funzione che riceve una riga e restituisce il contenuto della cella
//   classe: classi aggiunte all'intestazione e alle celle della colonna (per esempio "flex-end")
//   senzaEtichetta: la cella non mostra il nome della colonna su telefono (per esempio i pulsanti)
// righe: elementi da mostrare, ciascuno con un id
// limite: righe mostrate prima di "Mostra tutte" (se manca, si vedono tutte)
// testoMostraTutte: per esempio "Mostra tutti" se le righe sono seminari
function TabellaResponsive({ colonne, righe, limite = null, testoMostraTutte = "Mostra tutte" }) {
    const [mostraTutte, setMostraTutte] = useState(false);

    const righeVisibili = mostraTutte || limite === null
        ? righe
        : righe.slice(0, limite);

    const griglia = `grid-${colonne.length}`;

    return (
        <div className="flex-column gap-1">
            <div className={`${griglia} gap-05 flex-align-center none-phone`}>
                {colonne.map(colonna => (
                    <p key={colonna.titolo} className={`info-value ${colonna.classe ?? ""}`}>
                        {colonna.titolo}
                    </p>
                ))}
            </div>

            <div className="flex-column gap-1">
                {righeVisibili.map(riga => (
                    <div key={riga.id} className={`${griglia} gap-05 border-top flex-align-center`}>
                        {colonne.map(colonna => colonna.senzaEtichetta ? (
                            <div key={colonna.titolo} className={`flex-align-center ${colonna.classe ?? ""}`}>
                                {colonna.valore(riga)}
                            </div>
                        ) : (
                            <span
                                key={colonna.titolo}
                                className={`info-label span-flex-between ${colonna.classe ?? ""}`}
                                data-label={colonna.titolo}
                            >
                                {colonna.valore(riga)}
                            </span>
                        ))}
                    </div>
                ))}
            </div>

            {limite !== null && righe.length > limite && (
                <Pulsante
                    testo={mostraTutte ? "Mostra meno" : testoMostraTutte}
                    onClick={() => setMostraTutte(!mostraTutte)}
                />
            )}
        </div>
    );
}

export default TabellaResponsive;
