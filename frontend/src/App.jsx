import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import api, { impostaRuolo } from "./services/api";
import { salvaImpostazioni } from "./utils/disponibilita";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import DettagliSeminario from "./pages/DettagliSeminario";
import PrenotazioniScuola from "./pages/PrenotazioniScuola";
import PrenotazioniDocente from "./pages/PrenotazioniDocente";
import AggiungiSeminario from "./pages/AggiungiSeminario";
import ModificaSeminario from "./pages/ModificaSeminario";
import StatisticheDocente from "./pages/StatisticheDocente";
import StatisticheAdmin from "./pages/StatisticheAdmin";
import StatisticheScuola from "./pages/StatisticheScuola";
import PaginaNonTrovata from "./pages/PaginaNonTrovata";

function App() {
    const [utente, setUtente] = useState(null);
    const [impostazioniCaricate, setImpostazioniCaricate] = useState(false);

    useEffect(() => {
        api.get("/utente").then(risposta => setUtente(risposta.data));

        // Preavviso e termine di disdetta sono decisi dal server
        api.get("/impostazioni").then(risposta => {
            salvaImpostazioni(risposta.data);
            setImpostazioniCaricate(true);
        });
    }, []);

    // Cambia il tipo di utente dal selettore del prototipo
    function cambiaRuolo(ruolo) {
        impostaRuolo(ruolo);
        api.get("/utente").then(risposta => setUtente(risposta.data));
    }

    // Attende il ruolo dell'utente e le impostazioni prima di mostrare le pagine
    if (!utente || !impostazioniCaricate) {
        return null;
    }

    function haAccesso(utente, ruoli) {
        return ruoli.includes(utente.ruolo);
    }

    return (
        <BrowserRouter>
            <Routes>
                <Route element={<MainLayout utente={utente} onCambiaRuolo={cambiaRuolo} />}>
                    <Route path="/" element={<Home />} />

                    <Route path="/dettagli-seminario/:id" element={<DettagliSeminario />} />

                    <Route
                        path="/scuola/prenotazioni"
                        element={
                            haAccesso(utente, ["Scuola"])
                                ? <PrenotazioniScuola />
                                : <Navigate to="/" replace />
                        }
                    />

                    <Route
                        path="/docente/prenotazioni"
                        element={
                            haAccesso(utente, ["Docente"])
                                ? <PrenotazioniDocente />
                                : <Navigate to="/" replace />
                        }
                    />

                    <Route
                        path="/aggiungi-seminario"
                        element={
                            haAccesso(utente, ["Docente"])
                                ? <AggiungiSeminario />
                                : <Navigate to="/" replace />
                        }
                    />

                    <Route
                        path="/modifica-seminario/:id"
                        element={
                            haAccesso(utente, ["Docente"])
                                ? <ModificaSeminario />
                                : <Navigate to="/" replace />
                        }
                    />

                    <Route
                        path="/docente/statistiche"
                        element={
                            haAccesso(utente, ["Docente"])
                                ? <StatisticheDocente />
                                : <Navigate to="/" replace />
                        }
                    />

                    <Route
                        path="/admin/statistiche"
                        element={
                            haAccesso(utente, ["Admin"])
                                ? <StatisticheAdmin />
                                : <Navigate to="/" replace />
                        }
                    />

                    <Route
                        path="/scuola/statistiche"
                        element={
                            haAccesso(utente, ["Scuola"])
                                ? <StatisticheScuola />
                                : <Navigate to="/" replace />
                        }
                    />

                    <Route path="*" element={<PaginaNonTrovata />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;