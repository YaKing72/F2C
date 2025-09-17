function convertToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

function describeTemperature(fahrenheit) {
  const celsius = convertToCelsius(fahrenheit);

  if (celsius < 0) {
    return "very cold";
  } else if (celsius < 20) {
    return "cold";
  } else if (celsius < 30) {
    return "warm";
  } else if (celsius < 40) {
    return "hot";
  } else {
    return "very hot";
  }
}

const userInput = prompt("Enter the temperature in Fahrenheit:");

const fahrenheit = parseFloat(userInput);

function startConversion() {
  const userInput = prompt("Enter the temperature in Fahrenheit:");
  const fahrenheit = parseFloat(userInput);

  if (!isNaN(fahrenheit)) {
    const celsius = convertToCelsius(fahrenheit);
    const description = describeTemperature(fahrenheit);
    alert(
      `That’s about ${celsius.toFixed(1)}°C – it's ${description} outside!`
    );
  } else {
    alert("Please enter a valid number.");
  }
}

if (!isNaN(fahrenheit)) {
  const celsius = convertToCelsius(fahrenheit);
  const description = describeTemperature(fahrenheit);
  alert(`That’s about ${celsius.toFixed(1)}°C – it's ${description} outside!`);
} else {
  alert("Please enter a valid number.");
}
