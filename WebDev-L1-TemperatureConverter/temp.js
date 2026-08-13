function convertTemperature() {

    let temperature = parseFloat(document.getElementById("temperature").value);

    let from = document.getElementById("from").value;

    let to = document.getElementById("to").value;

    let output = document.getElementById("output");

    if (isNaN(temperature)) {
        output.innerHTML = "Please enter a valid number";
        output.style.color = "red";
        return;
    }

    let celsius;

    if (from === "Celsius") {
        celsius = temperature;
    }

    else if (from === "Fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    }

    else {
        celsius = temperature - 273.15;
    }

    let result;

    if (to === "Celsius") {
        result = celsius;
    }

    else if (to === "Fahrenheit") {
        result = (celsius * 9 / 5) + 32;
    }

    else {
        result = celsius + 273.15;
    }

    let symbol = "";

    if (to === "Celsius") {
        symbol = "°C";
    }

    else if (to === "Fahrenheit") {
        symbol = "°F";
    }

    else {
        symbol = "K";
    }

    output.style.color = "#0077ff";

    output.innerHTML = result.toFixed(2) + " " + symbol;
}