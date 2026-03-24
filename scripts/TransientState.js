const state = {
    selectedEntreeId: null,
    selectedSideId: null,
    selectedVegId: null
}

// setter functions
export const setEntreeChoice = (entreeId) => {
    state.selectedEntreeId = entreeId
    console.log(`The current entree ID is: ${state.selectedEntreeId}`)
}
export const setSideChoice = (sideId) => {
    state.selectedSideId = sideId
    console.log(`The current side ID is: ${state.selectedSideId}`)
}
export const setVegetableChoice = (veggieId) => {
    state.selectedVegId = veggieId
    console.log(`The current veg ID is ${state.selectedVegId}`)
}

//Total up selections and POST order to database
export const placeOrder = async () => {
    const entreesResponse = await fetch("http://localhost:8088/entrees")
    const entrees = await entreesResponse.json()
    const sidesResponse = await fetch("http://localhost:8088/sides")
    const sides = await sidesResponse.json()
    const vegetableResponse = await fetch("http://localhost:8088/vegetables")
    const vegetables = await vegetableResponse.json()
    let order = {
        entreeId: state.selectedEntreeId,
        sideId: state.selectedSideId,
        veggieId: state.selectedVegId,
        total: 0
    }

    for (const entree of entrees) {
        if (entree.id === state.selectedEntreeId) {
            order.total += entree.price
        }
    }

    for (const side of sides) {
        if (side.id === state.selectedSideId) {
            order.total += side.price
        }
    }

    for (const veggie of vegetables) {
        if (veggie.id === state.selectedVegId) {
            order.total += veggie.price
        }
    }

    const postOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(order)
    }

    if(state.selectedEntreeId > 0 && state.selectedSideId > 0 
        && state.selectedVegId > 0) {
            const response = await fetch("http://localhost:8088/orders", postOptions)
                document.dispatchEvent(new CustomEvent("order-placed"))

    } else {
        window.alert(`Please select an entree, a side, and a vegetable.`)
    }
}