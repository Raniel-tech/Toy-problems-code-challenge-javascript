function SpeedDetector(speed) {
  const speedLimit = 70;
  const kmPerPoint = 5;

  if (speed <= speedLimit) {
    return "Ok";
  } else {
    let points = Math.floor((speed - speedLimit) / kmPerPoint);
    if (points > 12) {
      return "License suspended";
    } else {
      return "Points: " + points;
    }
  }
}

//Example test
console.log(SpeedDetector(65)); // Ok
console.log(SpeedDetector(75)); // Points: 1
console.log(SpeedDetector(85)); // Points: 3
console.log(SpeedDetector(135)); // License suspended
// export for testing in Node.js
if (typeof module !== "undefined" && module.exports) {
  module.exports = SpeedDetector;
}