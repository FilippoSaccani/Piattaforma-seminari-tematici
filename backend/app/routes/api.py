from datetime import datetime, timedelta
from flask import Blueprint, jsonify, request

api_bp = Blueprint("api", __name__)


# Docenti

DOCENTI = [
    {"id": 1, "nome": "Marco Rossi", "email": "marco.rossi@unimore.it"},
    {"id": 2, "nome": "Giulia Bianchi", "email": "giulia.bianchi@unimore.it"},
    {"id": 3, "nome": "Luca Ferrari", "email": "luca.ferrari@unimore.it"},
    {"id": 4, "nome": "Elena Conti", "email": "elena.conti@unimore.it"},
    {"id": 5, "nome": "Andrea Gallo", "email": "andrea.gallo@unimore.it"},
    {"id": 6, "nome": "Sara Moretti", "email": "sara.moretti@unimore.it"},
    {"id": 7, "nome": "Paolo Ricci", "email": "paolo.ricci@unimore.it"},
    {"id": 8, "nome": "Chiara Marino", "email": "chiara.marino@unimore.it"},
    {"id": 9, "nome": "Davide Greco", "email": "davide.greco@unimore.it"}
]


# Utenti

# Nella vista docente l'utente collegato è Marco Rossi
UTENTE_DOCENTE = {
    "ruolo": "Docente",
    **DOCENTI[0]
}

UTENTE_SCUOLA = {
    "ruolo": "Scuola",
    "nome": "Liceo Scientifico Aldo Moro",
    "indirizzo": "Via XX Settembre 5, Reggio Emilia",
    "email": "liceo.aldo.moro@gmail.com"
}

UTENTE_ADMIN = {
    "ruolo": "Admin"
}

UTENTE = UTENTE_DOCENTE

UTENTI = {
    "Docente": UTENTE_DOCENTE,
    "Scuola": UTENTE_SCUOLA,
    "Admin": UTENTE_ADMIN
}

SCUOLE = [
    {
        "nome": "Liceo Scientifico Aldo Moro",
        "indirizzo": "Via XX Settembre 5, Reggio Emilia",
        "email": "liceo.aldo.moro@gmail.com"
    },
    {
        "nome": "Istituto Tecnico Einaudi",
        "indirizzo": "Via G. Verdi 12, Reggio Emilia",
        "email": "segreteria.einaudi@example.com"
    },
    {
        "nome": "Istituto Tecnico Fermi",
        "indirizzo": "Via G. Galilei 8, Modena",
        "email": "segreteria.fermi@example.com"
    },
    {
        "nome": "Istituto Tecnico Blaise Pascal",
        "indirizzo": "Via Makallè 15, Reggio Emilia",
        "email": "segreteria.pascal@example.com"
    },
    {
        "nome": "Liceo delle Scienze Applicate",
        "indirizzo": "Viale Monte Kosica 30, Modena",
        "email": "segreteria.scienzeapplicate@example.com"
    },
    {
        "nome": "Liceo Classico Ariosto",
        "indirizzo": "Via Gabriele D'Annunzio 4, Reggio Emilia",
        "email": "segreteria.ariosto@example.com"
    },
    {
        "nome": "Istituto Professionale Galvani",
        "indirizzo": "Via Emilia Est 52, Modena",
        "email": "segreteria.galvani@example.com"
    }
]


# Valori fissi
CATEGORIE = [
    "Scienze e Ingegneria",
    "Medicina e Vita",
    "Società e Cultura"
]

DIPARTIMENTI = [
    "DIEF",
    "Scienze e Metodi dell'Ingegneria",
    "Scienze fisiche, informatiche e matematiche",
    "Scienze chimiche e geologiche",
    "Scienze della Vita",
    "Scienze Biomediche, Metaboliche e Neuroscienze",
    "Economia Marco Biagi",
    "Studi Linguistici e Culturali",
    "Educazione e Scienze Umane"
]


# Impostazioni della piattaforma (in futuro modificabili dall'amministrazione)

IMPOSTAZIONI = {
    "giorniPreavvisoPrenotazione": 14,
    "giorniTermineDisdetta": 2,
    "oraInizioDisponibilita": "08:00",
    "oraFineDisponibilita": "18:00"
}


VIDEO_ESEMPIO = "/video/esempio.mp4"


SEMINARI = [
    {
        "id": 1,
        "idDocente": 1,
        "titolo": "Intelligenza artificiale",
        "descrizione_breve": "Introduzione alle nuove tecnologie e alle applicazioni dell'intelligenza artificiale.",
        "descrizione_dettagliata": "Un seminario dedicato alla scoperta dell'intelligenza artificiale, delle sue principali applicazioni e delle prospettive di sviluppo.\n\nNon sono richieste conoscenze pregresse di programmazione.",
        "requisiti": "",
        "categoria": "Scienze e Ingegneria",
        "dipartimento": "DIEF",
        "durata": 120,
        "anni": [3, 4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 2,
        "idDocente": 1,
        "titolo": "Robotica",
        "descrizione_breve": "Alla scoperta dei robot e dei sistemi automatizzati.",
        "descrizione_dettagliata": "Un viaggio nel mondo della robotica, dai componenti fondamentali dei robot ai sistemi automatizzati e alle loro applicazioni industriali.",
        "requisiti": "",
        "categoria": "Scienze e Ingegneria",
        "dipartimento": "DIEF",
        "durata": 120,
        "anni": [3, 4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 3,
        "idDocente": 1,
        "titolo": "Sicurezza informatica",
        "descrizione_breve": "I principali rischi informatici e le tecniche per proteggere dati e sistemi.",
        "descrizione_dettagliata": "Un'introduzione alle minacce informatiche, alle vulnerabilità dei sistemi e alle principali tecniche utilizzate per proteggere informazioni e infrastrutture digitali.",
        "requisiti": "",
        "categoria": "Scienze e Ingegneria",
        "dipartimento": "DIEF",
        "durata": 120,
        "anni": [3, 4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 4,
        "idDocente": 1,
        "titolo": "Introduzione alla programmazione",
        "descrizione_breve": "I primi passi nel mondo del codice, dagli algoritmi ai programmi.",
        "descrizione_dettagliata": "Gli studenti scoprono che cos'è un algoritmo e scrivono i loro primi programmi con esempi pratici e giochi di logica.\n\nIl seminario si svolge online con esercizi da svolgere insieme.",
        "requisiti": "Un computer per ogni gruppo di studenti.",
        "categoria": "Scienze e Ingegneria",
        "dipartimento": "DIEF",
        "durata": 90,
        "anni": [1, 2, 3],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 5,
        "idDocente": 2,
        "titolo": "Sostenibilità e cambiamento climatico",
        "descrizione_breve": "Le sfide ambientali e le possibili soluzioni.",
        "descrizione_dettagliata": "Un'analisi delle principali sfide ambientali contemporanee e delle soluzioni tecnologiche e sociali per promuovere uno sviluppo sostenibile.",
        "requisiti": "",
        "categoria": "Società e Cultura",
        "dipartimento": "Scienze chimiche e geologiche",
        "durata": 120,
        "anni": [3, 4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 6,
        "idDocente": 2,
        "titolo": "La chimica in cucina",
        "descrizione_breve": "Le reazioni chimiche che avvengono ogni giorno ai fornelli.",
        "descrizione_dettagliata": "Perché il pane lievita? Che cosa succede quando si cuoce un uovo? Attraverso semplici esperimenti gli studenti scoprono la chimica nascosta negli alimenti.",
        "requisiti": "",
        "categoria": "Scienze e Ingegneria",
        "dipartimento": "Scienze chimiche e geologiche",
        "durata": 90,
        "anni": [1, 2],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 7,
        "idDocente": 3,
        "titolo": "Il mondo dei quanti",
        "descrizione_breve": "Un viaggio tra le stranezze della fisica quantistica.",
        "descrizione_dettagliata": "Sovrapposizione, entanglement e computer quantistici spiegati con esempi intuitivi e senza formule complesse.",
        "requisiti": "Conoscenze di base di fisica.",
        "categoria": "Scienze e Ingegneria",
        "dipartimento": "Scienze fisiche, informatiche e matematiche",
        "durata": 120,
        "anni": [4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 8,
        "idDocente": 3,
        "titolo": "Matematica e crittografia",
        "descrizione_breve": "Come i numeri proteggono i nostri messaggi.",
        "descrizione_dettagliata": "Dal cifrario di Cesare alla crittografia moderna: gli studenti scoprono la matematica che rende sicuri pagamenti e messaggi.",
        "requisiti": "",
        "categoria": "Scienze e Ingegneria",
        "dipartimento": "Scienze fisiche, informatiche e matematiche",
        "durata": 90,
        "anni": [3, 4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 9,
        "idDocente": 4,
        "titolo": "Biotecnologie e DNA",
        "descrizione_breve": "Che cosa sono le biotecnologie e come leggiamo il DNA.",
        "descrizione_dettagliata": "Il seminario presenta le tecniche con cui si studia il DNA e le applicazioni delle biotecnologie in medicina, agricoltura e ambiente.",
        "requisiti": "Conoscenze di base di biologia.",
        "categoria": "Medicina e Vita",
        "dipartimento": "Scienze della Vita",
        "durata": 120,
        "anni": [3, 4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 10,
        "idDocente": 5,
        "titolo": "Economia e risparmio",
        "descrizione_breve": "Le basi dell'educazione finanziaria per i più giovani.",
        "descrizione_dettagliata": "Come funzionano banche, interessi e inflazione? Un incontro per imparare a gestire il denaro in modo consapevole.",
        "requisiti": "",
        "categoria": "Società e Cultura",
        "dipartimento": "Economia Marco Biagi",
        "durata": 60,
        "anni": [4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 11,
        "idDocente": 6,
        "titolo": "Lingue e culture nell'era digitale",
        "descrizione_breve": "Come internet sta cambiando il modo in cui comunichiamo.",
        "descrizione_dettagliata": "Emoji, traduttori automatici e nuove parole: un percorso tra linguistica e culture per capire come evolvono le lingue online.",
        "requisiti": "",
        "categoria": "Società e Cultura",
        "dipartimento": "Studi Linguistici e Culturali",
        "durata": 90,
        "anni": [1, 2, 3, 4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 12,
        "idDocente": 7,
        "titolo": "Il cervello e le neuroscienze",
        "descrizione_breve": "Come funziona il cervello quando impariamo e ricordiamo.",
        "descrizione_dettagliata": "Neuroni, memoria e attenzione: il seminario racconta le scoperte più recenti delle neuroscienze e i loro effetti sullo studio.",
        "requisiti": "",
        "categoria": "Medicina e Vita",
        "dipartimento": "Scienze Biomediche, Metaboliche e Neuroscienze",
        "durata": 120,
        "anni": [4, 5],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 13,
        "idDocente": 7,
        "titolo": "Primo soccorso e salute",
        "descrizione_breve": "Le manovre di base che tutti dovrebbero conoscere.",
        "descrizione_dettagliata": "Un incontro pratico sulle principali manovre di primo soccorso e sui comportamenti corretti in caso di emergenza.",
        "requisiti": "",
        "categoria": "Medicina e Vita",
        "dipartimento": "Scienze Biomediche, Metaboliche e Neuroscienze",
        "durata": 90,
        "anni": [1, 2, 3],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 14,
        "idDocente": 8,
        "titolo": "Educazione digitale e social media",
        "descrizione_breve": "Usare i social in modo consapevole e sicuro.",
        "descrizione_dettagliata": "Privacy, notizie false e benessere digitale: un confronto con gli studenti sulle abitudini online e su come difendersi dai rischi.",
        "requisiti": "",
        "categoria": "Società e Cultura",
        "dipartimento": "Educazione e Scienze Umane",
        "durata": 60,
        "anni": [1, 2, 3],
        "video": VIDEO_ESEMPIO
    },
    {
        "id": 15,
        "idDocente": 9,
        "titolo": "Energie rinnovabili",
        "descrizione_breve": "Sole, vento e acqua: l'energia del futuro.",
        "descrizione_dettagliata": "Come funzionano pannelli solari, turbine eoliche e accumulatori, e quali sfide restano per la transizione energetica.",
        "requisiti": "",
        "categoria": "Scienze e Ingegneria",
        "dipartimento": "Scienze e Metodi dell'Ingegneria",
        "durata": 120,
        "anni": [4, 5],
        "video": VIDEO_ESEMPIO
    }
]


# "data" è il giorno in cui si è svolto il seminario recensito
RECENSIONI = [
    # Intelligenza artificiale
    {"id": 1, "idSeminario": 1, "scuola": "Liceo Scientifico Aldo Moro", "voto": 5, "data": "2025-03-14",
     "testo": "Seminario molto interessante e ben organizzato. Gli studenti hanno apprezzato particolarmente gli esempi pratici."},
    {"id": 2, "idSeminario": 1, "scuola": "Istituto Tecnico Blaise Pascal", "voto": 4, "data": "2025-05-09",
     "testo": "Un'esperienza formativa interessante, che ha permesso di approfondire argomenti affrontati durante le lezioni."},
    {"id": 3, "idSeminario": 1, "scuola": "Liceo delle Scienze Applicate", "voto": 5, "data": "2025-11-10",
     "testo": "Relatore molto preparato e contenuti spiegati in modo chiaro e coinvolgente."},
    {"id": 4, "idSeminario": 1, "scuola": "Istituto Tecnico Fermi", "voto": 4, "data": "2026-04-22",
     "testo": "Bel seminario, forse un po' lungo per le classi terze."},

    

    # Sicurezza informatica
    {"id": 8, "idSeminario": 3, "scuola": "Istituto Professionale Galvani", "voto": 5, "data": "2025-04-03",
     "testo": "Argomento attualissimo, gli studenti hanno fatto moltissime domande."},
    {"id": 9, "idSeminario": 3, "scuola": "Istituto Tecnico Fermi", "voto": 5, "data": "2026-01-15",
     "testo": "Consigli pratici utili per la vita di tutti i giorni."},
    {"id": 10, "idSeminario": 3, "scuola": "Istituto Tecnico Blaise Pascal", "voto": 4, "data": "2026-03-20",
     "testo": "Chiaro ed esauriente."},
    {"id": 11, "idSeminario": 3, "scuola": "Istituto Tecnico Einaudi", "voto": 5, "data": "2026-11-10",
     "testo": "Esempi concreti e molto coinvolgenti."},
    {"id": 12, "idSeminario": 3, "scuola": "Liceo Scientifico Aldo Moro", "voto": 4, "data": "2026-11-10",
     "testo": "Molto utile, avremmo voluto più tempo per le domande."},

    # Introduzione alla programmazione
    {"id": 13, "idSeminario": 4, "scuola": "Istituto Tecnico Fermi", "voto": 5, "data": "2026-10-14",
     "testo": "Perfetto per avvicinare i ragazzi alla programmazione."},

    # Sostenibilità e cambiamento climatico
    {"id": 14, "idSeminario": 5, "scuola": "Liceo Classico Ariosto", "voto": 4, "data": "2026-02-11",
     "testo": "Dati aggiornati e spunti di riflessione per tutta la classe."},
    {"id": 15, "idSeminario": 5, "scuola": "Liceo delle Scienze Applicate", "voto": 5, "data": "2026-10-16",
     "testo": "La relatrice ha saputo coinvolgere tutti gli studenti."},

    # Il mondo dei quanti
    {"id": 16, "idSeminario": 7, "scuola": "Istituto Tecnico Blaise Pascal", "voto": 5, "data": "2026-03-03",
     "testo": "Argomenti difficili spiegati in modo semplice."},

    # Economia e risparmio
    {"id": 17, "idSeminario": 10, "scuola": "Istituto Tecnico Blaise Pascal", "voto": 4, "data": "2026-09-29",
     "testo": "Utile e concreto."},
    {"id": 18, "idSeminario": 10, "scuola": "Liceo Classico Ariosto", "voto": 5, "data": "2026-11-12",
     "testo": "Gli studenti hanno chiesto di approfondire l'argomento."},

    # Il cervello e le neuroscienze
    {"id": 19, "idSeminario": 12, "scuola": "Istituto Tecnico Einaudi", "voto": 5, "data": "2026-04-15",
     "testo": "Affascinante, con molti collegamenti al metodo di studio."},

    # Primo soccorso e salute
    {"id": 20, "idSeminario": 13, "scuola": "Liceo delle Scienze Applicate", "voto": 4, "data": "2026-11-03",
     "testo": "Molto pratico, le simulazioni sono state la parte migliore."}
]


PRENOTAZIONI = [
    # Richieste da completare: la scuola deve ancora proporre le date
    {
        "id": 101,
        "idSeminario": 2,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": 25,
        "modalita": "In presenza",
        "stato": "Da confermare",
        "dateProposte": [
            {
                "id": 1,
                "data": "2027-01-15",
                "oraInizio": "09:00",
                "stato": "Rifiutata"
            },
            {
                "id": 2,
                "data": "2027-01-19",
                "oraInizio": "10:00",
                "stato": "Rifiutata"
            },
            {
                "id": 3,
                "data": "2027-01-21",
                "oraInizio": "14:00",
                "stato": "Rifiutata"
            }
        ],
        "idDataAccettata": None,
        "dataCreazione": "2026-11-28"
    },
    {
        "id": 102,
        "idSeminario": 3,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": None,
        "modalita": "In presenza",
        "stato": "Da confermare",
        "dateProposte": [],
        "idDataAccettata": None,
        "dataCreazione": "2026-11-28"
    },
    {
        "id": 103,
        "idSeminario": 4,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": None,
        "modalita": "A distanza",
        "stato": "Da confermare",
        "dateProposte": [],
        "idDataAccettata": None,
        "dataCreazione": "2026-11-28"
    },

    # Richiesta in attesa di conferma del docente
    {
        "id": 104,
        "idSeminario": 1,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": 25,
        "modalita": "In presenza",
        "stato": "In attesa di conferma",
        "dateProposte": [
            {"id": 1, "data": "2027-01-18", "oraInizio": "09:00", "stato": "In attesa"},
            {"id": 2, "data": "2027-01-20", "oraInizio": "11:00", "stato": "In attesa"},
            {"id": 3, "data": "2027-01-22", "oraInizio": "14:00", "stato": "In attesa"}
        ],
        "idDataAccettata": None,
        "dataCreazione": "2026-11-28"
    },

    # Prenotazioni storiche

    # Intelligenza artificiale
    {
        "id": 201,
        "idSeminario": 1,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": 25,
        "modalita": "In presenza",
        "stato": "Prenotato",
        "dateProposte": [
            {"id": 1, "data": "2026-12-15", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 202,
        "idSeminario": 1,
        "scuola": "Istituto Tecnico Blaise Pascal",
        "numeroStudenti": 20,
        "modalita": "In presenza",
        "stato": "Disdetto",
        "dateProposte": [
            {"id": 1, "data": "2026-12-17", "oraInizio": "10:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Sicurezza informatica
    {
        "id": 203,
        "idSeminario": 3,
        "scuola": "Istituto Tecnico Einaudi",
        "numeroStudenti": 24,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-11-10", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 204,
        "idSeminario": 3,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": 20,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-11-10", "oraInizio": "14:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Introduzione alla programmazione
    {
        "id": 205,
        "idSeminario": 4,
        "scuola": "Istituto Tecnico Fermi",
        "numeroStudenti": 25,
        "modalita": "A distanza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-10-14", "oraInizio": "10:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Sostenibilità e cambiamento climatico
    {
        "id": 206,
        "idSeminario": 5,
        "scuola": "Liceo delle Scienze Applicate",
        "numeroStudenti": 22,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-10-16", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 207,
        "idSeminario": 5,
        "scuola": "Liceo Classico Ariosto",
        "numeroStudenti": 28,
        "modalita": "In presenza",
        "stato": "Prenotato",
        "dateProposte": [
            {"id": 1, "data": "2026-12-10", "oraInizio": "14:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Il mondo dei quanti
    {
        "id": 208,
        "idSeminario": 7,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": 22,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-10-20", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Biotecnologie e DNA
    {
        "id": 209,
        "idSeminario": 9,
        "scuola": "Istituto Professionale Galvani",
        "numeroStudenti": 18,
        "modalita": "In presenza",
        "stato": "Prenotato",
        "dateProposte": [
            {"id": 1, "data": "2026-12-16", "oraInizio": "14:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Economia e risparmio
    {
        "id": 210,
        "idSeminario": 10,
        "scuola": "Istituto Tecnico Blaise Pascal",
        "numeroStudenti": 30,
        "modalita": "A distanza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-09-29", "oraInizio": "11:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 211,
        "idSeminario": 10,
        "scuola": "Liceo Classico Ariosto",
        "numeroStudenti": 26,
        "modalita": "A distanza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-11-12", "oraInizio": "11:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Primo soccorso e salute
    {
        "id": 212,
        "idSeminario": 13,
        "scuola": "Liceo delle Scienze Applicate",
        "numeroStudenti": 24,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-11-03", "oraInizio": "10:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Educazione digitale e social media
    {
        "id": 213,
        "idSeminario": 14,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": 27,
        "modalita": "A distanza",
        "stato": "Prenotato",
        "dateProposte": [
            {"id": 1, "data": "2026-12-11", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Energie rinnovabili
    {
        "id": 214,
        "idSeminario": 15,
        "scuola": "Istituto Tecnico Fermi",
        "numeroStudenti": 23,
        "modalita": "In presenza",
        "stato": "Prenotato",
        "dateProposte": [
            {"id": 1, "data": "2027-01-14", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },

    # Incontri già svolti a cui si riferiscono le recensioni delle scuole
    {
        "id": 215,
        "idSeminario": 1,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": 26,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2025-03-14", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 216,
        "idSeminario": 1,
        "scuola": "Istituto Tecnico Blaise Pascal",
        "numeroStudenti": 22,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2025-05-09", "oraInizio": "10:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 217,
        "idSeminario": 1,
        "scuola": "Liceo delle Scienze Applicate",
        "numeroStudenti": 24,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2025-11-10", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 218,
        "idSeminario": 1,
        "scuola": "Istituto Tecnico Fermi",
        "numeroStudenti": 20,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-04-22", "oraInizio": "14:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 219,
        "idSeminario": 3,
        "scuola": "Istituto Professionale Galvani",
        "numeroStudenti": 18,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2025-04-03", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 220,
        "idSeminario": 3,
        "scuola": "Istituto Tecnico Fermi",
        "numeroStudenti": 25,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-01-15", "oraInizio": "10:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 221,
        "idSeminario": 3,
        "scuola": "Istituto Tecnico Blaise Pascal",
        "numeroStudenti": 21,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-03-20", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 222,
        "idSeminario": 5,
        "scuola": "Liceo Classico Ariosto",
        "numeroStudenti": 27,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-02-11", "oraInizio": "10:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 223,
        "idSeminario": 7,
        "scuola": "Istituto Tecnico Blaise Pascal",
        "numeroStudenti": 19,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-03-03", "oraInizio": "11:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    },
    {
        "id": 224,
        "idSeminario": 12,
        "scuola": "Istituto Tecnico Einaudi",
        "numeroStudenti": 23,
        "modalita": "In presenza",
        "stato": "Concluso",
        "dateProposte": [
            {"id": 1, "data": "2026-04-15", "oraInizio": "09:00", "stato": "Accettata"}
        ],
        "idDataAccettata": 1,
        "dataCreazione": None
    }
]


PROPOSTE = [
    {
        "id": 1,
        "scuola": "Istituto Tecnico Blaise Pascal",
        "testo": "Sarebbe interessante approfondire il tema della cybersecurity.",
        "data": "2026-11-20"
    },
    {
        "id": 2,
        "scuola": "Liceo Scientifico Aldo Moro",
        "testo": "Proponiamo l'organizzazione di un seminario dedicato all'intelligenza artificiale, con particolare attenzione alle applicazioni pratiche e alle opportunità offerte da questa tecnologia nel mondo del lavoro.",
        "data": "2026-11-28"
    },
    {
        "id": 3,
        "scuola": "Liceo Scientifico Aldo Moro",
        "testo": "Ci piacerebbe un seminario sulla fisica delle particelle, con qualche esperimento da vedere in laboratorio.",
        "data": "2025-03-12"
    },
    {
        "id": 4,
        "scuola": "Liceo Scientifico Aldo Moro",
        "testo": "Suggeriamo un incontro sull'educazione finanziaria per le classi quinte, utile anche per l'orientamento dopo il diploma.",
        "data": "2026-10-15"
    }
]


# Parole cercate dalle scuole nella barra di ricerca dei seminari, con le date delle ricerche
# (servono alla nuvola "Interessi delle scuole" delle statistiche, divisa per anno accademico)

RICERCHE = [
    {
        "parola": "Intelligenza artificiale",
        "date": [
            "2024-09-26", "2024-10-04", "2024-10-14", "2024-11-01",
            "2025-01-17", "2025-02-13", "2025-04-04", "2025-05-15",
            "2025-10-16", "2025-10-22", "2025-10-30", "2025-11-13",
            "2026-01-13", "2026-02-23", "2026-04-07", "2026-04-14",
            "2026-04-17", "2026-04-21", "2026-05-12", "2026-05-27",
            "2026-09-15", "2026-09-16", "2026-09-17", "2026-10-05",
            "2026-10-22", "2026-11-09", "2026-11-11", "2026-11-13",
            "2026-11-24", "2026-11-27"
        ]
    },
    {
        "parola": "Programmazione",
        "date": [
            "2024-09-23", "2024-09-30", "2024-10-10", "2024-11-25",
            "2025-02-03", "2025-03-25", "2025-04-22", "2025-10-08",
            "2026-01-09", "2026-01-26", "2026-03-20", "2026-04-01",
            "2026-04-20", "2026-09-22", "2026-10-01", "2026-10-06",
            "2026-11-16", "2026-11-18"
        ]
    },
    {
        "parola": "Robotica",
        "date": [
            "2024-10-03", "2024-10-11", "2024-12-04", "2025-02-21",
            "2025-02-27", "2025-11-13", "2025-12-05", "2025-12-08",
            "2026-01-09", "2026-02-02", "2026-03-06", "2026-06-02",
            "2026-09-11", "2026-10-12", "2026-10-14", "2026-10-21",
            "2026-11-09", "2026-11-25"
        ]
    },
    {
        "parola": "Sostenibilità",
        "date": [
            "2025-10-01", "2025-10-02", "2025-10-14", "2025-11-17",
            "2026-02-05", "2026-04-09", "2026-04-15", "2026-05-05",
            "2026-06-08", "2026-10-06", "2026-10-07", "2026-10-20",
            "2026-10-30", "2026-11-06", "2026-11-10", "2026-11-11",
            "2026-11-12"
        ]
    },
    {
        "parola": "Ambiente",
        "date": [
            "2024-10-01", "2025-02-13", "2025-04-18", "2025-04-22",
            "2025-10-06", "2025-10-22", "2025-12-22", "2026-03-04",
            "2026-03-27", "2026-04-30", "2026-09-17", "2026-10-15",
            "2026-10-23", "2026-11-26"
        ]
    },
    {
        "parola": "Cybersecurity",
        "date": [
            "2025-11-21", "2026-01-15", "2026-02-25", "2026-03-11",
            "2026-03-23", "2026-04-03", "2026-04-22", "2026-05-27",
            "2026-09-15", "2026-09-21", "2026-09-24", "2026-09-29",
            "2026-10-23", "2026-11-04"
        ]
    },
    {
        "parola": "Matematica",
        "date": [
            "2024-10-01", "2024-10-23", "2025-02-24", "2025-04-10",
            "2025-04-15", "2026-03-06", "2026-03-23", "2026-04-21",
            "2026-10-05", "2026-10-29"
        ]
    },
    {
        "parola": "Energia",
        "date": [
            "2024-09-25", "2024-09-26", "2024-11-27", "2025-09-24",
            "2025-10-07", "2026-02-23", "2026-05-22", "2026-09-22",
            "2026-10-05", "2026-11-27"
        ]
    },
    {
        "parola": "Biotecnologie",
        "date": [
            "2025-11-03", "2025-11-07", "2026-01-26", "2026-02-23",
            "2026-03-19", "2026-09-24", "2026-10-15", "2026-10-20",
            "2026-10-29"
        ]
    },
    {
        "parola": "Medicina",
        "date": [
            "2024-10-28", "2025-01-07", "2025-04-11", "2026-01-28",
            "2026-04-27", "2026-06-01", "2026-10-16", "2026-11-12"
        ]
    },
    {
        "parola": "Innovazione",
        "date": [
            "2026-01-15", "2026-01-26", "2026-04-13", "2026-04-17",
            "2026-10-19", "2026-11-23", "2026-11-26"
        ]
    },
    {
        "parola": "Fisica",
        "date": [
            "2024-11-28", "2025-04-22", "2025-05-07", "2025-05-08",
            "2026-10-12", "2026-11-10"
        ]
    }
]


# Funzioni di utilità

def calcola_fine(data, ora_inizio, durata):
    inizio = datetime.strptime(f"{data} {ora_inizio}", "%Y-%m-%d %H:%M")
    return inizio + timedelta(minutes=durata)

def calcola_stato_prenotazione(elemento, data_accettata, durata, adesso):
    stato = elemento["stato"]

    # Questi stati dipendono dal flusso della prenotazione
    if stato in ("Da confermare", "In attesa di conferma", "Disdetto"):
        return stato

    # Se non esiste ancora una data accettata, mantiene lo stato attuale
    if data_accettata is None:
        return stato

    fine = calcola_fine(
        data_accettata["data"],
        data_accettata["oraInizio"],
        durata
    )

    return "Concluso" if fine <= adesso else "Prenotato"

def trova_seminario(id_seminario):
    return next((s for s in SEMINARI if s["id"] == id_seminario), None)


def trova_docente(id_docente):
    return next((d for d in DOCENTI if d["id"] == id_docente), None)


def recensioni_seminario(id_seminario):
    return [r for r in RECENSIONI if r["idSeminario"] == id_seminario]


# Data proposta che il docente ha accettato, oppure None
def trova_data_accettata(elemento):
    return next(
        (
            proposta for proposta in elemento["dateProposte"]
            if proposta["id"] == elemento["idDataAccettata"]
        ),
        None
    )


# Prenotazioni con una data già fissata (Prenotato, Concluso o Disdetto), in ordine di data.
# Servono al dettaglio del seminario e alle statistiche del docente.
def prenotazioni_seminario(seminario, adesso):
    risultato = []

    for elemento in PRENOTAZIONI:
        if elemento["idSeminario"] != seminario["id"]:
            continue

        data_accettata = trova_data_accettata(elemento)

        if data_accettata is None:
            continue

        risultato.append({
            "id": elemento["id"],
            "scuola": elemento["scuola"],
            "numeroStudenti": elemento["numeroStudenti"],
            "modalita": elemento["modalita"],
            "data": data_accettata["data"],
            "oraInizio": data_accettata["oraInizio"],
            "stato": calcola_stato_prenotazione(elemento, data_accettata, seminario["durata"], adesso)
        })

    return sorted(risultato, key=lambda p: (p["data"], p["oraInizio"]))


# Richieste in attesa di conferma e prenotazioni ancora da svolgere del seminario
def richieste_attive(seminario, adesso):
    attive = []

    for elemento in PRENOTAZIONI:
        if elemento["idSeminario"] != seminario["id"]:
            continue

        stato = calcola_stato_prenotazione(
            elemento, trova_data_accettata(elemento), seminario["durata"], adesso
        )

        if stato in ("In attesa di conferma", "Prenotato"):
            attive.append(elemento)

    return attive


# Aggiunge al seminario i dati calcolati: docente, recensioni e prenotazioni
def componi_seminario(seminario):
    docente = trova_docente(seminario["idDocente"])
    recensioni = recensioni_seminario(seminario["id"])
    voti = [r["voto"] for r in recensioni]
    adesso = datetime.now()
    attive = richieste_attive(seminario, adesso)

    return {
        **seminario,
        "docente": docente["nome"],
        "email": docente["email"],
        "mediaRecensioni": round(sum(voti) / len(voti), 1) if voti else 0,
        "numeroRecensioni": len(voti),
        "recensioni": recensioni,
        "prenotazioni": prenotazioni_seminario(seminario, adesso),
        "haPrenotazioniAttive": len(attive) > 0
    }


# Dati della card di un seminario nell'elenco
def riassumi_seminario(seminario):
    completo = componi_seminario(seminario)

    return {
        "id": completo["id"],
        "titolo": completo["titolo"],
        "descrizione": completo["descrizione_breve"],
        "categoria": completo["categoria"],
        "dipartimento": completo["dipartimento"],
        "mediaRecensioni": completo["mediaRecensioni"],
        "numeroRecensioni": completo["numeroRecensioni"],
        "idDocente": seminario["idDocente"],
        "docente": completo["docente"]
    }


# Prenotazioni della scuola collegata: quelle nel carrello, quelle in attesa e quelle confermate
def prenotazioni_scuola(scuola, adesso):
    risultato = []

    for elemento in PRENOTAZIONI:
        if elemento["scuola"] != scuola:
            continue

        if elemento["stato"] == "Disdetto":
            continue

        seminario = trova_seminario(elemento["idSeminario"])

        if seminario is None:
            continue

        docente = trova_docente(seminario["idDocente"])
        data_accettata = trova_data_accettata(elemento)

        recensione = None

        if data_accettata is not None:
            recensione = next(
                (
                    {"voto": r["voto"], "testo": r["testo"]}
                    for r in recensioni_seminario(seminario["id"])
                    if r["scuola"] == scuola
                    and r["data"] == data_accettata["data"]
                ),
                None
            )

        stato = calcola_stato_prenotazione(
            elemento,
            data_accettata,
            seminario["durata"],
            adesso
        )

        risultato.append({
            "id": elemento["id"],
            "idSeminario": seminario["id"],
            "titolo": seminario["titolo"],
            "dipartimento": seminario["dipartimento"],
            "docente": docente["nome"],
            "email": docente["email"],
            "data": data_accettata["data"] if data_accettata else None,
            "dataCreazione": elemento["dataCreazione"],
            "oraInizio": data_accettata["oraInizio"] if data_accettata else None,
            "durata": seminario["durata"],
            "numeroStudenti": elemento["numeroStudenti"],
            "modalita": elemento["modalita"],
            "dateProposte": elemento["dateProposte"],
            "storicoDateProposte": [
                proposta
                for proposta in elemento["dateProposte"]
                if proposta["stato"] == "Rifiutata"
            ],
            "idDataAccettata": elemento["idDataAccettata"],
            "stato": stato,
            "recensione": recensione
        })

    return risultato


# Prenotazioni ricevute dal docente collegato
def recupera_prenotazioni_docente(id_docente, adesso):
    risultato = []

    for elemento in PRENOTAZIONI:
        seminario = trova_seminario(elemento["idSeminario"])

        # Considera solo le prenotazioni dei seminari del docente
        # ed esclude quelle disdette
        if (
            seminario is None
            or seminario["idDocente"] != id_docente
            or elemento["stato"] in ("Da confermare", "Disdetto")
        ):
            continue

        scuola = next(
            (s for s in SCUOLE if s["nome"] == elemento["scuola"]),
            {}
        )

        # Data eventualmente accettata dal docente
        data_accettata = trova_data_accettata(elemento)

        # Recupera la recensione lasciata dalla scuola
        recensione = None

        if data_accettata is not None:
            recensione = next(
                (
                    {"voto": r["voto"], "testo": r["testo"]}
                    for r in recensioni_seminario(seminario["id"])
                    if r["scuola"] == elemento["scuola"]
                    and r["data"] == data_accettata["data"]
                ),
                None
            )

        stato = calcola_stato_prenotazione(
            elemento,
            data_accettata,
            seminario["durata"],
            adesso
        )
        
        risultato.append({
            "id": elemento["id"],
            "idSeminario": seminario["id"],
            "titolo": seminario["titolo"],
            "dipartimento": seminario["dipartimento"],
            "scuola": elemento["scuola"],
            "indirizzoScuola": scuola.get("indirizzo", ""),
            "emailScuola": scuola.get("email", ""),
            "data": data_accettata["data"] if data_accettata else None,
            "oraInizio": data_accettata["oraInizio"] if data_accettata else None,
            "durata": seminario["durata"],
            "numeroStudenti": elemento["numeroStudenti"],
            "modalita": elemento["modalita"],
            "dateProposte": [
                proposta
                for proposta in elemento["dateProposte"]
                if proposta["stato"] == "In attesa"
            ],
            "idDataAccettata": elemento["idDataAccettata"],
            "stato": stato,
            "recensione": recensione
        })

    return risultato


# Endpoint

@api_bp.get("/utente")
def utente():
    # Il frontend indica nell'header X-Ruolo il ruolo scelto con il selettore
    return jsonify(UTENTI.get(request.headers.get("X-Ruolo"), UTENTE))


@api_bp.get("/impostazioni")
def impostazioni():
    return jsonify(IMPOSTAZIONI)


@api_bp.get("/categorie")
def categorie():
    return jsonify(CATEGORIE)


@api_bp.get("/dipartimenti")
def dipartimenti():
    return jsonify(DIPARTIMENTI)


@api_bp.get("/stati-prenotazioni")
def stati_prenotazioni():
    ruolo = request.headers.get("X-Ruolo", "Docente")

    if ruolo == "Docente":
        return jsonify([
            "In attesa di conferma",
            "Prenotato",
            "Concluso"
        ])

    if ruolo == "Scuola":
        return jsonify([
            "Da confermare",
            "In attesa di conferma",
            "Prenotato",
            "Concluso"
        ])

    return jsonify([])


@api_bp.get("/seminari")
def seminari():
    return jsonify([
        riassumi_seminario(seminario)
        for seminario in SEMINARI
    ])


@api_bp.get("/seminari/<int:id_seminario>")
def dettagli_seminario(id_seminario):
    seminario = trova_seminario(id_seminario)

    if seminario is None:
        return jsonify({"errore": "Seminario non trovato"}), 404

    return jsonify(componi_seminario(seminario))


@api_bp.get("/prenotazioni")
def prenotazioni():
    return jsonify(prenotazioni_scuola(UTENTE_SCUOLA["nome"], datetime.now()))


@api_bp.get("/prenotazioni-docente")
def prenotazioni_docente():
    return jsonify(
        recupera_prenotazioni_docente(
            UTENTE_DOCENTE["id"],
            datetime.now()
        )
    )

@api_bp.get("/miei-seminari")
def miei_seminari():
    return jsonify([
        componi_seminario(seminario)
        for seminario in SEMINARI
        if seminario["idDocente"] == UTENTE_DOCENTE["id"]
    ])


@api_bp.get("/recensioni")
def recensioni():
    return jsonify(RECENSIONI)


@api_bp.get("/proposte")
def proposte():
    return jsonify(PROPOSTE)


# Ricerche delle scuole, una per riga con la parola e la data
@api_bp.get("/ricerche")
def ricerche():
    return jsonify([
        {"parola": elemento["parola"], "data": data}
        for elemento in RICERCHE
        for data in elemento["date"]
    ])


# Anno accademico (settembre-agosto) di una data YYYY-MM-DD, per esempio "2026/2027"
def anno_accademico(data):
    giorno = datetime.strptime(data, "%Y-%m-%d")
    inizio = giorno.year if giorno.month >= 9 else giorno.year - 1

    return f"{inizio}/{inizio + 1}"


# Statistiche
# Tutti i ruoli usano le stesse regole, così i numeri sono coerenti tra le pagine:
# - le richieste ancora nel carrello ("Da confermare") non sono state inviate e non contano;
# - l'anno accademico è quello dell'incontro se la data è fissata,
#   altrimenti quello in cui la richiesta è stata creata;
# - gli studenti coinvolti sono quelli degli incontri già svolti.
# Ogni pagina sceglie l'anno con il filtro, anche nel sito statico: per questo i dati sono divisi per anno.

# Prenotazioni inviate che soddisfano il filtro, divise per anno accademico,
# ciascuna con il suo seminario e lo stato calcolato
def prenotazioni_per_anno(filtro, adesso):
    per_anno = {}

    for elemento in PRENOTAZIONI:
        if elemento["stato"] == "Da confermare":
            continue

        seminario = trova_seminario(elemento["idSeminario"])

        if seminario is None or not filtro(elemento, seminario):
            continue

        data_accettata = trova_data_accettata(elemento)

        data_riferimento = (
            data_accettata["data"] if data_accettata is not None
            else elemento["dataCreazione"]
        )

        if data_riferimento is None:
            continue

        stato = calcola_stato_prenotazione(elemento, data_accettata, seminario["durata"], adesso)

        per_anno.setdefault(anno_accademico(data_riferimento), []).append(
            (elemento, seminario, stato)
        )

    return per_anno


# Quante prenotazioni ci sono per ogni stato e quanti studenti hanno partecipato agli incontri svolti
def conta_prenotazioni(prenotazioni):
    conteggio = {"conclusi": 0, "prenotati": 0, "disdetti": 0, "inAttesa": 0, "studentiCoinvolti": 0}

    for elemento, _, stato in prenotazioni:
        if stato == "Concluso":
            conteggio["conclusi"] += 1
            conteggio["studentiCoinvolti"] += elemento["numeroStudenti"]
        elif stato == "Prenotato":
            conteggio["prenotati"] += 1
        elif stato == "Disdetto":
            conteggio["disdetti"] += 1
        elif stato == "In attesa di conferma":
            conteggio["inAttesa"] += 1

    return conteggio


# Media dei voti, oppure None se non ci sono voti
def media(voti):
    return sum(voti) / len(voti) if voti else None


# Anni accademici delle date indicate, dal più recente
def elenco_anni(date):
    return sorted({anno_accademico(data) for data in date}, reverse=True)


# Anni da mostrare nel filtro: quelli con prenotazioni e quelli delle altre date indicate.
# Se non ce n'è nessuno resta l'anno in corso, così la pagina mostra i totali a zero
def anni_statistiche(per_anno, altre_date, adesso):
    anni = set(per_anno) | set(elenco_anni(altre_date))

    return sorted(anni, reverse=True) or [anno_accademico(adesso.strftime("%Y-%m-%d"))]


def statistiche_docente(id_docente, adesso):
    per_anno = prenotazioni_per_anno(
        lambda elemento, seminario: seminario["idDocente"] == id_docente,
        adesso
    )

    id_seminari = {s["id"] for s in SEMINARI if s["idDocente"] == id_docente}
    recensioni = [r for r in RECENSIONI if r["idSeminario"] in id_seminari]

    # Il docente vede le proposte di tutte le scuole
    anni = anni_statistiche(per_anno, [r["data"] for r in recensioni] + [p["data"] for p in PROPOSTE], adesso)

    return {
        "anni": anni,
        "perAnno": {
            anno: {
                "prenotazioni": conta_prenotazioni(per_anno.get(anno, [])),
                "mediaRecensioni": media([
                    r["voto"] for r in recensioni if anno_accademico(r["data"]) == anno
                ])
            }
            for anno in anni
        }
    }


def statistiche_scuola(scuola, adesso):
    per_anno = prenotazioni_per_anno(
        lambda elemento, seminario: elemento["scuola"] == scuola,
        adesso
    )

    anni = anni_statistiche(per_anno, [p["data"] for p in PROPOSTE if p["scuola"] == scuola], adesso)

    return {
        "anni": anni,
        "perAnno": {
            anno: {"prenotazioni": conta_prenotazioni(per_anno.get(anno, []))}
            for anno in anni
        }
    }


def statistiche_admin(adesso):
    per_anno = prenotazioni_per_anno(lambda elemento, seminario: True, adesso)

    anni = anni_statistiche(
        per_anno,
        [r["data"] for r in RECENSIONI]
        + [p["data"] for p in PROPOSTE]
        + [data for elemento in RICERCHE for data in elemento["date"]],
        adesso
    )

    risultato = {}

    for anno in anni:
        prenotazioni = per_anno.get(anno, [])
        recensioni = [r for r in RECENSIONI if anno_accademico(r["data"]) == anno]

        # Richieste inviate ai docenti e non disdette, per seminario
        richieste = {}

        for _, seminario, stato in prenotazioni:
            if stato != "Disdetto":
                richieste[seminario["id"]] = richieste.get(seminario["id"], 0) + 1

        seminari_piu_richiesti = []

        for id_seminario, numero in richieste.items():
            seminario = trova_seminario(id_seminario)
            media_seminario = media([r["voto"] for r in recensioni if r["idSeminario"] == id_seminario])

            seminari_piu_richiesti.append({
                "id": seminario["id"],
                "titolo": seminario["titolo"],
                "dipartimento": seminario["dipartimento"],
                "categoria": seminario["categoria"],
                "prenotazioni": numero,
                # Media delle recensioni dello stesso anno
                "mediaRecensioni": round(media_seminario, 1) if media_seminario is not None else None
            })

        seminari_piu_richiesti.sort(key=lambda s: s["prenotazioni"], reverse=True)

        conteggio = conta_prenotazioni(prenotazioni)

        risultato[anno] = {
            "riepilogo": {
                "totaleSeminari": len(SEMINARI),
                "studentiCoinvolti": conteggio["studentiCoinvolti"],
                # Docenti con almeno un incontro svolto o da svolgere nell'anno
                "docentiAttivi": len({
                    seminario["idDocente"] for _, seminario, stato in prenotazioni
                    if stato in ("Concluso", "Prenotato")
                }),
                "totaleRecensioni": len(recensioni)
            },
            "prenotazioni": conteggio,
            "seminariPiuRichiesti": seminari_piu_richiesti
        }

    return {
        "anni": anni,
        "perAnno": risultato
    }


@api_bp.get("/statistiche-docente")
def statistiche_docente_endpoint():
    return jsonify(statistiche_docente(UTENTE_DOCENTE["id"], datetime.now()))


@api_bp.get("/statistiche-scuola")
def statistiche_scuola_endpoint():
    return jsonify(statistiche_scuola(UTENTE_SCUOLA["nome"], datetime.now()))


@api_bp.get("/statistiche-admin")
def statistiche_admin_endpoint():
    return jsonify(statistiche_admin(datetime.now()))

