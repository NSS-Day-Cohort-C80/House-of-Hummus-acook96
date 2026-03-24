import { setEntreeChoice } from "./TransientState.js"

const handleEntreeChoice = (changeEvent) => {
    if(changeEvent.target.name === "entree") {
        const convertedToInteger = parseInt(changeEvent.target.id)
        setEntreeChoice(convertedToInteger)
    }
}


export const Entrees = async () => {
    //call entrees from api
    const response = await fetch("http://localhost:8088/entrees")
    const dishes = await response.json()

    //sort through each entree and make a button for each
    const entreesHTML = dishes.map(
        (entree) => {
            return `<li>
                        <input type="radio"
                        id="${entree.id}"
                        name="entree"
                        price="${entree.price}" />
                        ${entree.name}, $${entree.price}
                    </li>`
        }
    ).join("")

    //opening html
    let html = `
        <div>
            <h2>Entrees</h2>
            <ul>
                ${entreesHTML}
            </ul>
        </div>
    `

    return html
}

document.addEventListener("change", handleEntreeChoice)