//!1
function celsiusToFahrenheit(celsius){
    return 32+((9/5)*celsius)
}

function fahrenheitToCelsius(fahrenheit){
    return (fahrenheit - 32) * (5/9); 
}
function kmToMiles(km){
    return km*0.621371
}

function milesTokm(mile){
    return mile/0.621371
}

export{celsiusToFahrenheit,fahrenheitToCelsius,kmToMiles,milesTokm}

export default function convertCurrency(amount,rate){
    return amount*rate
}

