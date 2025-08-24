let url = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies"


const dropdown = document.querySelectorAll(".dropdown select")

let message = document.querySelector(".msg")

const btn = document.querySelector("form button")
let i=0






for(let select of dropdown) {
    for (code in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = code
        newOption.value = code
        if(select.name === "from" && code ==="USD"){
            newOption.selected = "selected";
        } else if(select.name === "to" && code ==="PKR"){
            newOption.selected = "selected";
        }
        select.append(newOption)
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target)
    })
}

const updateFlag = (element) => {
    let currCode = element.value
    element.classList.add("option")
    let countryCode = countryList[currCode]
    let newLink = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector("img")
    img.src = newLink
}

btn.addEventListener("click",  (evt) => {
    evt.preventDefault();
    updateExchangeRate();
})

updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input")
    let amountValue = amount.value
    if(amountValue === "" || amountValue < 1){
        amountValue = 1
        amount.value = "1"
    }
    let Curr = document.querySelectorAll(".option")
    let fromCurr = Curr[0].value.toLowerCase()
    let toCurr = Curr[1].value.toLowerCase()
    const api = `${url}/${fromCurr}.json`
    const newUrl = await fetch(api)
    const data = await newUrl.json()
    let rate = data[fromCurr][toCurr]
    let totalAmount = rate*amountValue
    message.innerText = `${amountValue} ${fromCurr} = ${totalAmount} ${toCurr}`
}