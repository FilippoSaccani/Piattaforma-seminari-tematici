function BarraRicerca({placeholder, value, onChange}) {
    return(
        // label: toccando qualsiasi punto della barra si scrive nel campo
        <label className="width-100 flex-center padding-05-1 background-white border gap-1 rounded">
            <i className="fa-solid fa-magnifying-glass color-grey"></i>
            <input 
                type="text" 
                placeholder={placeholder} 
                className="width-100" 
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </label>
    )
}

export default BarraRicerca;