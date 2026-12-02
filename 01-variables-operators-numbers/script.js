// PLANNING A TRIP FORM AWKA TO LAGOS

// Naming our variables
const totalDistance = "124";
const totalFuel = "50";
const totalFuelAmount = "1500";
const totalTripBudget = "500000";
const totalTimeTaken = "5.5 hours";

// The Calculation:

// using the parseFloat property to hide the word values after the numbers
let aveDrivingSpeed = totalDistance / parseFloat(totalTimeTaken); 



// The Results:

// The Math.round value is used to round to the nearest whole number 
console.log(`The total average speed is ${Math.round(aveDrivingSpeed)} Km/h`);
console.log(`The total liters of fuel is ${totalFuel} Liters`);
