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
        "modalita": ["In presenza"],
        "anni": [3, 4, 5],
        "limite_prenotazioni": 10,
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
        "modalita": ["In presenza", "A distanza"],
        "anni": [3, 4, 5],
        "limite_prenotazioni": 10,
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
        "modalita": ["In presenza"],
        "anni": [3, 4, 5],
        "limite_prenotazioni": 10,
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
        "modalita": ["A distanza"],
        "anni": [1, 2, 3],
        "limite_prenotazioni": 8,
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
        "modalita": ["In presenza"],
        "anni": [3, 4, 5],
        "limite_prenotazioni": 10,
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
        "modalita": ["In presenza"],
        "anni": [1, 2],
        "limite_prenotazioni": 6,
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
        "modalita": ["In presenza", "A distanza"],
        "anni": [4, 5],
        "limite_prenotazioni": 8,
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
        "modalita": ["A distanza"],
        "anni": [3, 4, 5],
        "limite_prenotazioni": 10,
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
        "modalita": ["In presenza"],
        "anni": [3, 4, 5],
        "limite_prenotazioni": 6,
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
        "modalita": ["A distanza"],
        "anni": [4, 5],
        "limite_prenotazioni": 12,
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
        "modalita": ["In presenza"],
        "anni": [1, 2, 3, 4, 5],
        "limite_prenotazioni": 10,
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
        "modalita": ["In presenza"],
        "anni": [4, 5],
        "limite_prenotazioni": 8,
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
        "modalita": ["In presenza"],
        "anni": [1, 2, 3],
        "limite_prenotazioni": 6,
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
        "modalita": ["A distanza"],
        "anni": [1, 2, 3],
        "limite_prenotazioni": 12,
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
        "modalita": ["In presenza"],
        "anni": [4, 5],
        "limite_prenotazioni": 8,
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
        "numeroStudenti": 22,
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
        "numeroStudenti": 20,
        "modalita": "A distanza",
        "stato": "Da confermare",
        "dateProposte": [],
        "idDataAccettata": None,
        "dataCreazione": "2026-11-28"
    },

    # Richiesta in attesa di conferma del docente
    {
        "id": 1,
        "idSeminario": 1,
        "scuola": "Liceo Scientifico Aldo Moro",
        "numeroStudenti": 25,
        "modalita": "In presenza",
        "stato": "In attesa di conferma",
        "dateProposte": [
            {"id": 1, "data": "2027-01-15", "oraInizio": "09:00", "stato": "In attesa"},
            {"id": 2, "data": "2027-01-19", "oraInizio": "10:00", "stato": "In attesa"},
            {"id": 3, "data": "2027-01-21", "oraInizio": "14:00", "stato": "In attesa"}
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
        "testo": "Proponiamo un seminario dedicato all'intelligenza artificiale.",
        "data": "2026-11-22"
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

        # Servono al form di modifica per bloccare durata, classi e modalità già prenotate
        "haPrenotazioniAttive": len(attive) > 0,
        "modalitaPrenotate": sorted({elemento["modalita"] for elemento in attive}),

        # Richieste inviate dalle scuole che il docente deve ancora accettare
        "richiesteInAttesa": sum(
            elemento["stato"] == "In attesa di conferma" for elemento in attive
        )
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
        # Esclude le prenotazioni di altre scuole e quelle disdette
        if elemento["scuola"] != scuola or elemento["stato"] == "Disdetto":
            continue

        seminario = trova_seminario(elemento["idSeminario"])

        if seminario is None:
            continue

        docente = trova_docente(seminario["idDocente"])

        # Data eventualmente accettata dal docente
        data_accettata = trova_data_accettata(elemento)

        # Recupera l'eventuale recensione della scuola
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
            "oraInizio": data_accettata["oraInizio"] if data_accettata else None,
            "durata": seminario["durata"],
            "numeroStudenti": elemento["numeroStudenti"],
            "modalita": elemento["modalita"],
            "modalitaDisponibili": seminario["modalita"],
            "dateProposte": elemento["dateProposte"],
            "storicoDateProposte": [
                proposta
                for proposta in elemento["dateProposte"]
                if proposta["stato"] == "Rifiutata"
            ],
            "idDataAccettata": elemento["idDataAccettata"],
            "dataCreazione": elemento["dataCreazione"],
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
            
        docente = trova_docente(seminario["idDocente"])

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
            "docente": docente["nome"],
            "email": docente["email"],
            "scuola": elemento["scuola"],
            "indirizzoScuola": scuola.get("indirizzo", ""),
            "emailScuola": scuola.get("email", ""),
            "data": data_accettata["data"] if data_accettata else None,
            "oraInizio": data_accettata["oraInizio"] if data_accettata else None,
            "durata": seminario["durata"],
            "numeroStudenti": elemento["numeroStudenti"],
            "modalita": elemento["modalita"],
            "modalitaDisponibili": seminario["modalita"],
            "dateProposte": [
                proposta
                for proposta in elemento["dateProposte"]
                if proposta["stato"] == "In attesa"
            ],
            "idDataAccettata": elemento["idDataAccettata"],
            "dataCreazione": elemento["dataCreazione"],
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
            "Prenotati",
            "Conclusi"
        ])

    if ruolo == "Scuola":
        return jsonify([
            "Da confermare",
            "In attesa di conferma",
            "Prenotati",
            "Conclusi"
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


def statistiche_admin(adesso):
    # Individua l'anno accademico corrente (settembre-agosto)
    anno_inizio = adesso.year if adesso.month >= 9 else adesso.year - 1
    inizio_anno_accademico = datetime(anno_inizio, 9, 1)
    fine_anno_accademico = datetime(anno_inizio + 1, 9, 1)
    anno_corrente = f"{anno_inizio}/{anno_inizio + 1}"

    riepilogo = {
        "totaleSeminari": len(SEMINARI),
        "studentiCoinvolti": 0,
        "docentiAttivi": 0,
        "totaleRecensioni": len(RECENSIONI)
    }

    prenotazioni = {
        "completate": 0,
        "prenotate": 0,
        "disdette": 0
    }

    prenotazioni_anno_corrente = {
        "completati": 0,
        "prenotati": 0,
        "disdette": 0
    }

    richieste_seminari = {
        seminario["id"]: 0
        for seminario in SEMINARI
    }

    docenti_attivi = set()

    for elemento in PRENOTAZIONI:
        seminario = trova_seminario(elemento["idSeminario"])

        if seminario is None:
            continue

        # Contano le richieste inviate al docente e non disdette
        # (non quelle ancora nel carrello della scuola)
        richieste_seminari[seminario["id"]] += (
            elemento["stato"] not in ("Da confermare", "Disdetto")
        )

        # Data eventualmente accettata dal docente
        data_accettata = trova_data_accettata(elemento)

        stato = calcola_stato_prenotazione(
            elemento,
            data_accettata,
            seminario["durata"],
            adesso
        )

        # Per l'anno accademico considera la data di creazione
        # oppure, per le prenotazioni storiche, la data accettata
        data_riferimento = elemento["dataCreazione"]

        if data_riferimento is None and data_accettata is not None:
            data_riferimento = data_accettata["data"]

        nell_anno_corrente = False

        if data_riferimento is not None:
            data_riferimento = datetime.strptime(
                data_riferimento, "%Y-%m-%d"
            )

            nell_anno_corrente = (
                inizio_anno_accademico <= data_riferimento
                < fine_anno_accademico
            )

        if stato == "Disdetto":
            prenotazioni["disdette"] += 1

            if nell_anno_corrente:
                prenotazioni_anno_corrente["disdette"] += 1

        elif stato == "Concluso":
            prenotazioni["completate"] += 1
            riepilogo["studentiCoinvolti"] += elemento["numeroStudenti"]
            docenti_attivi.add(seminario["idDocente"])

            if nell_anno_corrente:
                prenotazioni_anno_corrente["completati"] += 1

        elif stato == "Prenotato":
            prenotazioni["prenotate"] += 1
            docenti_attivi.add(seminario["idDocente"])

            if nell_anno_corrente:
                prenotazioni_anno_corrente["prenotati"] += 1

    # Seminari più richiesti
    seminari_piu_richiesti = []

    for seminario in SEMINARI:
        numero_prenotazioni = richieste_seminari[seminario["id"]]

        if numero_prenotazioni == 0:
            continue

        completo = componi_seminario(seminario)

        seminari_piu_richiesti.append({
            "id": seminario["id"],
            "titolo": seminario["titolo"],
            "dipartimento": seminario["dipartimento"],
            "categoria": seminario["categoria"],
            "prenotazioni": numero_prenotazioni,
            "mediaRecensioni": (
                completo["mediaRecensioni"]
                if completo["numeroRecensioni"] > 0
                else None
            )
        })

    seminari_piu_richiesti.sort(
        key=lambda s: s["prenotazioni"],
        reverse=True
    )

    riepilogo["docentiAttivi"] = len(docenti_attivi)

    return {
        "riepilogo": riepilogo,
        "prenotazioni": prenotazioni,
        "annoCorrente": anno_corrente,
        "prenotazioniAnnoCorrente": prenotazioni_anno_corrente,
        "seminariPiuRichiesti": seminari_piu_richiesti,
    }


@api_bp.get("/statistiche-admin")
def statistiche_admin_endpoint():
    return jsonify(statistiche_admin(datetime.now()))

