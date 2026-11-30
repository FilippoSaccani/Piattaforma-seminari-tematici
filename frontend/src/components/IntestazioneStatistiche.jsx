import Titolo from "./Titolo";
import Filtro from "./Filtro";

// Titolo delle pagine di statistiche con il filtro dell'anno accademico, che vale per tutta la pagina
function IntestazioneStatistiche({ sottotitolo, anni, anno, onCambiaAnno }) {
    return (
        <div className="flex-between flex-align-center gap-1 column-phone">
            <Titolo
                titolo="Statistiche"
                sottotitolo={sottotitolo}
            />

            {anni.length > 0 && (
                <Filtro
                    opzioni={anni}
                    opzioneSelezionata={anno}
                    onChange={onCambiaAnno}
                />
            )}
        </div>
    );
}

export default IntestazioneStatistiche;
