import { placeOrder } from "./TransientState.js";

const handleOrderSubmission = (clickEvent) => {
    if(clickEvent.target.id === "order-button") {
        placeOrder()
    }
}

export const orderButton = () => {
    document.addEventListener("click", handleOrderSubmission)

    return `<button id='order-button'>Purchase Combo</button>`
}