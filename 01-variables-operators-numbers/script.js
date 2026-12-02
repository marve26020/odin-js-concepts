// PLANNING A TRIP FORM AWKA TO LAGOS

// Naming our variables
const totalDistance = "124";
const totalFuel = "50";
const totalFuelAmount = "1500";
const totalTripBudget = "500000";
const totalTimeTaken = "5.5 hours";

// The Calculation
let aveDrivingSpeed = totalDistance / parseFloat(totalTimeTaken); 



// The Results
console.log(`The total average speed is ${Math.round(aveDrivingSpeed)} Km/h`);
