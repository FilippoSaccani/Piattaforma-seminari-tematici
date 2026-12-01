// variante "secondario": pulsante bianco con testo granato, per esempio per "Annulla"
function Pulsante({ testo, icona = "", classe = "", onClick, disabled = false, variante = "primario", ref }) {
    const colori = variante === "secondario"
        ? "background-white color-granato border"
        : "background-red border-red color-cream";

    return (
        <button
            ref={ref}
            type="button"
            className={`flex-center gap-05 ${colori} padding-05-1 rounded pointer hover ${classe}`}
            onClick={onClick}
            disabled={disabled}
        >
            {icona && <i className={icona}></i>}
            {testo}
        </button>
    );
}

export default Pulsante;