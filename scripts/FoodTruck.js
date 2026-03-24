import { Sales } from "./Sales.js"
import { Entrees } from "./Entrees.js"
import { Sides } from "./SideDishes.js"
import { Veggies } from "./Vegetables.js"
import { orderButton } from "./OrderButton.js"

export const FoodTruck = async () => {
    const entreesHTML = await Entrees()
    const sidesHTML = await Sides()
    const veggiesHTML = await Veggies()
    const salesHTML = await Sales()
    return `
        <header class="header">
            <img src="./images/hummus.png" class="logo" />
            <h1 class="title">Laura Kathryn's House of Hummus</h1>
        </header>

        <article>
            <div>
                ${entreesHTML}
            </div>
            <div>
                ${sidesHTML}
            </div>
            <div>
                ${veggiesHTML}
            </div>
        </article>

        <article>
            ${orderButton()}
        </article>

        <article class="customerOrders">
            <h2>Monthly Sales</h2>
            ${salesHTML}
        </article>

    `
}
