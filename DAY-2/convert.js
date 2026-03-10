function convertTemperature(value, unit) {

  let result;

  if (unit === "C") {
    // Celsius to Fahrenheit
    result = (value * 9 / 5) + 32;
    console.log(value + "°C = " + result + "°F");
  } 
  
  else if (unit === "F") {
    // Fahrenheit to Celsius
    result = (value - 32) * 5 / 9;
    console.log(value + "°F = " + result + "°C");
  } 
  
  else {
    console.log("Invalid unit. Use C or F");
  }

  return result;
}


// Example
convertTemperature(25, "C");
convertTemperature(77, "F");