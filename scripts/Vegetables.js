import { setVegetableChoice } from "./TransientState.js"

const handleVegetableChoice = (changeEvent) => {
    if(changeEvent.target.name === "veggie") {
        const convertedToInteger = parseInt(changeEvent.target.id)
        setVegetableChoice(convertedToInteger)
    }
}

export const Veggies = async () => {
    //call vegetables from api
    const response = await fetch("http://localhost:8088/vegetables")
    const dishes = await response.json()

    //sort through each veggie and make a button for each
    const veggiesHTML = dishes.map(
        (vegetable) => {
            return `<li>
                        <input type="radio"
                        id="${vegetable.id}"
                        name="veggie"
                        price="${vegetable.price}" />
                        ${vegetable.type}, $${vegetable.price}
                    </li>`
        }
    ).join("")

    //opening html
    let html = `
        <div>
            <h2>Vegetables</h2>
            <ul>
                ${veggiesHTML}
            </ul>
        </div>
    `

    return html
}

document.addEventListener("change", handleVegetableChoice)