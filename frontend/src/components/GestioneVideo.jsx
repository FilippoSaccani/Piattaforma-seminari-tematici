import { useEffect, useRef, useState } from "react";

import Pulsante from "./Pulsante";

function GestioneVideo({ video, setVideo }) {
    const videoRef = useRef(null);
    const [errore, setErrore] = useState("");

    useEffect(() => {
        if (video instanceof File) {
            const url = URL.createObjectURL(video);
            videoRef.current.src = url;

            return () => URL.revokeObjectURL(url);
        }
    }, [video]);

    function selezionaVideo(event) {
        const file = event.target.files[0];

        if (!file) {
            return;
        }

        const formatiValidi = ["video/mp4", "video/webm"];

        if (!formatiValidi.includes(file.type)) {
            setErrore("Seleziona un video in formato MP4 o WebM.");
            event.target.value = "";
            return;
        }

        if (file.size > 100 * 1024 * 1024) {
            setErrore("Il video non può superare i 100 MB.");
            event.target.value = "";
            return;
        }

        setErrore("");
        setVideo(file);
        event.target.value = "";
    }

    function rimuoviVideo() {
        setVideo(null);
    }

    function formattaDimensione(dimensione) {
        return (dimensione / (1024 * 1024)).toFixed(2).replace(".", ",") + " MB";
    }

    return (
        <div className="flex-column gap-1">

            <div className="flex-column gap-05">
                <p>Video del seminario</p>

                <p className="info-label">
                    Aggiungi un video di presentazione del seminario.
                    Il caricamento avverrà al salvataggio.
                </p>
            </div>

            {video ? (

                <div className="video-preview-container">
                    <video
                        ref={videoRef}
                        src={video instanceof File ? undefined : video}
                        controls
                        className="video-preview"
                    />

                    <div className="flex-between flex-align-center gap-1">
                        <div className="flex-column gap-05">
                            <p className="video-file-name">
                                {video instanceof File
                                    ? video.name
                                    : "Video già caricato"}
                            </p>

                            {video instanceof File && (
                                <p className="info-label">
                                    {formattaDimensione(video.size)}
                                </p>
                            )}
                        </div>
                        
                        <Pulsante testo="Rimuovi" onClick={rimuoviVideo} />
                    </div>
                </div>

            ) : (

                <label className="video-upload-area">

                    <i className="fa-solid fa-cloud-arrow-up video-upload-icon"></i>

                    <span className="video-upload-title">
                        Seleziona un video
                    </span>

                    <span className="info-label">
                        MP4 o WebM · Massimo 100 MB
                    </span>

                    <input
                        type="file"
                        accept="video/mp4,video/webm"
                        onChange={selezionaVideo}
                        hidden
                    />

                </label>

            )}

            {errore && (
                <span className="color-red">{errore}</span>
            )}

            <p className="info-label">
                Un solo video per seminario.
            </p>

        </div>
    );
}

export default GestioneVideo;
