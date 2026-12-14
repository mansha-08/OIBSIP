function convertTemperature() {
    let input = document.getElementById("temperature").value.trim();
    let unit = document.getElementById("unit").value;
    let error = document.getElementById("error");
    if (input === "") {
        error.innerHTML = "Please enter a temperature value.";
        clearResults();
        return;
    }
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(input) ||
        !Number.isFinite(Number(input))) {
        error.innerHTML = "Please enter a valid numeric value.";
        clearResults();
        return;
    }
    let temp = Number(input);
    let celsius, fahrenheit, kelvin;
    if (unit === "C") {
        celsius = temp;
    }
    else if (unit === "F") {
        celsius = (temp - 32) * 5 / 9;
    }
    else {
        celsius = temp - 273.15;
    }
    if (celsius < -273.15 - 1e-10) {
        error.innerHTML =
            "Temperature cannot be below absolute zero!";
        clearResults();
        return;
    }
    error.innerHTML = "";
    fahrenheit = (celsius * 9 / 5) + 32;
    kelvin = celsius + 273.15;
    document.getElementById("celsius").innerHTML =
        "Celsius: " + celsius.toFixed(2) + " °C";

    document.getElementById("fahrenheit").innerHTML =
        "Fahrenheit: " + fahrenheit.toFixed(2) + " °F";

    document.getElementById("kelvin").innerHTML =
        "Kelvin: " + kelvin.toFixed(2) + " K";
}
function clearResults() {
    document.getElementById("celsius").innerHTML =
        "Celsius: --";

    document.getElementById("fahrenheit").innerHTML =
        "Fahrenheit: --";

    document.getElementById("kelvin").innerHTML =
        "Kelvin: --";
}
document.getElementById("temperature").addEventListener("input", function() {
    let value = this.value.trim();
    let error = document.getElementById("error");

    if (value === "") {
        error.innerHTML = "Please enter a temperature value.";
    }
    else if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value) ||
             !Number.isFinite(Number(value))) {
        error.innerHTML = "Please enter a valid numeric value.";
    }
    else {
        let temp = Number(value);
        let unit = document.getElementById("unit").value;
        let celsius = unit === "C" ? temp :
                      unit === "F" ? (temp - 32) * 5 / 9 :
                      temp - 273.15;

        error.innerHTML = celsius < -273.15 - 1e-10
            ? "Temperature cannot be below absolute zero!"
            : "";
    }
});