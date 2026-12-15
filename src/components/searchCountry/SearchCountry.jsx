
function SearchCountry({ searchText, setSearchText,region, setRegion }) {

    return (
        <>
        <div>
            <input type="text" value={searchText} onChange={(e) => setSearchText(e.target.value)} placeholder="Buscar país"/>
        </div>
        <div>
<select value={region} onChange={(e) => setRegion(e.target.value)}>
    <option value="">Todas las regiones</option>
    <option value="Africa">África</option>
    <option value="Americas">América</option>
    <option value="Asia">Asia</option>
    <option value="Europe">Europa</option>
    <option value="Oceania">Oceanía</option>
</select>        </div>
        </>
    );
}

export default SearchCountry;