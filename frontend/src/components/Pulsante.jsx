function Pulsante({
    testo,
    icona = "",
    classe = "",
    variante = "primario",
    onClick,
    disabled = false,
    ref
}) {
    return (
        <button
            ref={ref}
            type="button"
            className={`flex-center gap-05 ${variante === "primario" ? "border-red color-cream background-red" : "border color-granato background-white"} padding-05-1 rounded pointer hover ${classe}`}
            onClick={onClick}
            disabled={disabled}
        >
            {icona && <i className={icona}></i>}
            {testo}
        </button>
    );
}

export default Pulsante;