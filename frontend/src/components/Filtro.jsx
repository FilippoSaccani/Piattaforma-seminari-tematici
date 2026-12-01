
// etichette: testo da mostrare per alcune opzioni, se diverso dal valore
function Filtro({ opzioni, opzioneSelezionata, onChange, testoPredefinito, mostraAltro = false, etichette = {} }) {
    return (
        <select
            value={opzioneSelezionata}
            onChange={e => onChange(e.target.value)}
            className="padding-05-1 border width-fit width-phone background-white rounded"
        >
            {testoPredefinito && !opzioni.includes(testoPredefinito) && (
                <option value="">{testoPredefinito}</option>
            )}

            {opzioni.map(valore => (
                <option key={valore} value={valore}>
                    {etichette[valore] ?? valore}
                </option>
            ))}

            {mostraAltro && (
                <option value="Altro">Altro</option>
            )}
        </select>
    );
}

export default Filtro;
