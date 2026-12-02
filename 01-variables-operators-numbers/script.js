// PLANNING A TRIP FORM AWKA TO LAGOS

// Naming our variables
const totalDistance = "124";
const totalFuel = "50";
const totalFuelAmount = "1500";
const totalTripBudget = "500000";
const totalTimeTaken = "5.5 hours";

// The Calculation:

// using the parseFloat property to hide the word values after the numbers
const aveDrivingSpeed = totalDistance / parseFloat(totalTimeTaken); 
const totalFuelCost = totalFuel * totalFuelAmount
const totalLeftBudget = totalTripBudget - totalFuelCost

// The Results:

// The Math.round value is used to round to the nearest whole number 
console.log(`The total average speed is ${Math.round(aveDrivingSpeed)} Km/h`);
console.log(`The total liters of fuel is ${totalFuel} Liters`);
console.log(`The total cost of fuel for the journey is ₦${totalFuelCost}`);
console.log(`The total remaining budget after buying 50 Liters of fuel is ₦${totalLeftBudget} `);

