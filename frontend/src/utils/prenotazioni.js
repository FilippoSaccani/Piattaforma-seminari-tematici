export function filtraPrenotazioni(prenotazioni, statoSelezionato, testoRicerca) {
    return prenotazioni.filter(prenotazione => {
        const corrispondeStato =
            statoSelezionato === "" ||
            prenotazione.stato === statoSelezionato;

        const corrispondeRicerca =
            prenotazione.titolo.toLowerCase().includes(
                testoRicerca.trim().toLowerCase()
            );

        return corrispondeStato && corrispondeRicerca;
    });
}

export function trovaDataAccettata(prenotazione) {
    const dataAccettata = prenotazione.dateProposte?.find(
        proposta => proposta.id === prenotazione.idDataAccettata
    );

    return {
        data: dataAccettata?.data ?? prenotazione.data,
        oraInizio: dataAccettata?.oraInizio ?? prenotazione.oraInizio
    };
}