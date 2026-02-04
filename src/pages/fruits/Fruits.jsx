function Fruits() {
    const fruitsNames = ["Melocotón", "Durian", "Guayaba", "Higo"]

    return (
        <>
            <h1>Listado de frutas con cara</h1>
            {
                fruitsNames.map((item, index)=>{
                    return <p key={index}>{item}</p>
                })
            }
        </>
    )
}
export default Fruits