
const convertbutton = document.querySelector(".convert-button");
const currencySelectFrom = document.querySelector(".currency-select-from")
const currencySelect = document.querySelector(".currency-select")


function updateAvailableCurrencies() {
    const selectedFrom = currencySelectFrom.value;
    const optionsTo = currencySelect.querySelectorAll("option");

    optionsTo.forEach((option) => {

        if (option.value === selectedFrom) {
            option.disabled = true;
            option.hidden = true;
            option.style.display = "none";
        } else {

            option.disabled = false;
            option.hidden = false;
            option.style.display = "block";
        }
    });

    if (currencySelect.value === selectedFrom) {
        const nextOption = Array.from(optionsTo).find((opt) => !opt.disabled);
        if (nextOption) {
            currencySelect.value = nextOption.value;
        }
    }
}

function convertValues() {
    const inputCurrencyValue = document.querySelector(".input-currency").value
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")
    const currencyValueConverted = document.querySelector(".currency-value")

    const dolarToday = 5.20
    const euroToday = 6.20
    const libraToday = 7.43
    const bitcoinToday = 274510
    const realToday = 1

    let valueInReais = inputCurrencyValue

    if (currencySelectFrom.value == "dolar") {
        valueInReais = inputCurrencyValue * dolarToday
    }
    if (currencySelectFrom.value == "euro") {
        valueInReais = inputCurrencyValue * euroToday
    }
    if (currencySelectFrom.value == "libra") {
        valueInReais = inputCurrencyValue * libraToday
    }
    if (currencySelectFrom.value == "bitcoin") {
        valueInReais = inputCurrencyValue * bitcoinToday
    }
    if (currencySelectFrom.value == "real") {
        valueInReais = inputCurrencyValue * realToday
    }


    if (currencySelect.value == "dolar") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(valueInReais / dolarToday)
    }

    if (currencySelect.value == "euro") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(valueInReais / euroToday)

    }

    if (currencySelect.value == "libra") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(valueInReais / libraToday)
    }

    if (currencySelect.value == "bitcoin") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BTC"
        }).format(valueInReais / bitcoinToday)
    }

    if (currencySelect.value == "real") {
        currencyValueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(valueInReais / realToday)
    }

    if (currencySelectFrom.value == "dolar") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputCurrencyValue)
    }
    if (currencySelectFrom.value == "euro") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputCurrencyValue)
    }
    if (currencySelectFrom.value == "libra") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-GB", {
            style: "currency",
            currency: "GBP"
        }).format(inputCurrencyValue)
    }
    if (currencySelectFrom.value == "bitcoin") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BTC"
        }).format(inputCurrencyValue)
    }
    if (currencySelectFrom.value == "real") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputCurrencyValue)
    }
}


function changeCurrencyFrom() {
    const currencyImgFrom = document.getElementById("currency-img-from")
    const currencyNameFrom = document.getElementById("currency-name-from");
    const currencyValueToConvert = document.querySelector(".currency-value-to-convert")

    if (currencySelectFrom.value == "dolar") {
        currencyNameFrom.innerHTML = "Dólar americano"
        currencyImgFrom.src = "./assets/dolar.png"
    }

    if (currencySelectFrom.value == "euro") {
        currencyNameFrom.innerHTML = "Euro"
        currencyImgFrom.src = "./assets/euro.png"
    }

    if (currencySelectFrom.value == "libra") {
        currencyNameFrom.innerHTML = "Libra"
        currencyImgFrom.src = "./assets/libra.png"
    }

    if (currencySelectFrom.value == "bitcoin") {
        currencyNameFrom.innerHTML = "Bitcoin"
        currencyImgFrom.src = "./assets/bitcoin.png"
    }

    if (currencySelectFrom.value == "real") {
        currencyNameFrom.innerHTML = "Real"
        currencyImgFrom.src = "./assets/real.png"
    }

    function changeCurrencyFrom() {
        convertValues();
    }

}

function changeCurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyImage = document.querySelector(".currency-img")

    if (currencySelect.value == "dolar") {
        currencyName.innerHTML = "Dólar americano"
        currencyImage.src = "./assets/dolar.png"
    }

    if (currencySelect.value == "euro") {
        currencyName.innerHTML = "Euro"
        currencyImage.src = "./assets/euro.png"
    }

    if (currencySelect.value == "libra") {
        currencyName.innerHTML = "Libra"
        currencyImage.src = "./assets/libra.png"
    }

    if (currencySelect.value == "bitcoin") {
        currencyName.innerHTML = "Bitcoin"
        currencyImage.src = "./assets/bitcoin.png"
    }

    if (currencySelect.value == "real") {
        currencyName.innerHTML = "Real"
        currencyImage.src = "./assets/real.png"
    }

    convertValues()

}

currencySelectFrom.addEventListener("change", () => {
    updateAvailableCurrencies();
    changeCurrencyFrom();
    changeCurrency();
});


currencySelect.addEventListener("change", changeCurrency)
convertbutton.addEventListener("click", convertValues)

updateAvailableCurrencies();

