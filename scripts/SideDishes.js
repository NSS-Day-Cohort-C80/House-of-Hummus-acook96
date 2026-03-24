import { setSideChoice } from "./TransientState.js"

const handleSideChoice = (changeEvent) => {
    if(changeEvent.target.name === "side") {
        const convertedToInteger = parseInt(changeEvent.target.id)
        setSideChoice(convertedToInteger)
    }
}

export const Sides = async () => {
    //call sides from api
    const response = await fetch("http://localhost:8088/sides")
    const dishes = await response.json()

    //sort through each side and make a button for each
    const sidesHTML = dishes.map(
        (side) => {
            return `<li>
                        <input type="radio"
                        id="${side.id}"
                        name="side"
                        price="${side.price}" />
                        ${side.title}, $${side.price}
                    </li>`
        }
    ).join("")

    //opening html
    let html = `
        <div>
            <h2>Side Dishes</h2>
            <ul>
                ${sidesHTML}
            </ul>
        </div>
    `

    return html
}

document.addEventListener("change", handleSideChoice)