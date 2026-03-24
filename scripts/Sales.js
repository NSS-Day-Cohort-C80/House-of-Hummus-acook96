export const Sales = async () => {
    const sales = await fetch("http://localhost:8088/orders").then(res => res.json())


    if(sales.length === 0) {
        return ""
    }

    let salesDivs = sales.map(
        (receipt) => {
            return `
            <div>  
                Receipt #${receipt.id} = $${receipt.total.toFixed(2)}
            </div>
            `
        }).join("")

    return salesDivs
}