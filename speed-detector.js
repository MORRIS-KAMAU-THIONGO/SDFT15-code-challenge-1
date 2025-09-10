// Challenge 2: Speed Detector

// readline for user input
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Ask user for car speed
rl.question("Enter the speed of the car: ", function(input) {
    // Convert string to a number
    const speed = Number(input);

    // Function to check speed and calculate demerit points
    function speedDetector(speed) {
        const speedLimit = 70;   // allowed speed
        const kmPerPoint = 5;    // for every 5 km/s above limit you get 1 demerit point

        // If speed is within the limit
        if (speed <= speedLimit) {
            return "Ok";
        } else {  
            // calculate how much the driver exceeded the speed
            let excessSpeed = speed - speedLimit;
            // divide excess by 5 to get number of points
            let points = Math.floor(excessSpeed / kmPerPoint);

            // if points exceed 12, license is suspended
            if (points > 12) {
                return "License suspended";
            } else {
               return `Points: ${points}`;

            }
        }
    }

    // Display result
    console.log(speedDetector(speed));

    // Close readline interface
    rl.close();
});