let fromSelect = document.querySelector("#fromSelect")
let toSelect = document.querySelector("#toSelect")
let fromDropdown = document.querySelectorAll("#fromSelect option")
let toDropdown = document.querySelectorAll("#toSelect option")
let fromAmount = document.querySelector("#from-Amount")
let toAmount = document.querySelector("#to-Amount")
let image1 = document.querySelector(".image1")
let image2 = document.querySelector(".image2")


function formList(drop, push) {
    for (let curr in countryList) {
        let option = document.createElement("option")
        option.value = curr
        option.innerText = curr
        option.style.color = "black"
        push.appendChild(option)
    }
}
formList(fromDropdown, fromSelect)
formList(toDropdown, toSelect)


async function getValue(from, to) {
    let country1 = from.value
    let country2 = to.value
    const apiUrl = `https://latest.currency-api.pages.dev/v1/currencies/${country1.toLowerCase()}.json`

    let response = await fetch(apiUrl);
    let data = await response.json();
    let exh = fromAmount.value * data[country1.toLowerCase()][country2.toLowerCase()]
    toAmount.value = exh
    
    image1.innerHTML = ""
    image2.innerHTML = ""
    let img1 = document.createElement("img")
    img1.src = `https://flagsapi.com/${countryList[country1.toUpperCase()]}/shiny/64.png`
    img1.classList.add("image1")
    image1.append(img1)

    let img2 = document.createElement("img")
    img2.src = `https://flagsapi.com/${countryList[country2.toUpperCase()]}/shiny/64.png`
    img2.classList.add("image2")
    image2.append(img2)
}

getValue(fromSelect, toSelect)

fromSelect.addEventListener('change', () => {
    getValue(fromSelect, toSelect)
})

toSelect.addEventListener('change', () => {
    getValue(fromSelect, toSelect)
})

fromAmount.addEventListener('input', () => {
    getValue(fromSelect, toSelect)
})

