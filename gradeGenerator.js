function StudentGradeGenerator(marks) {
  if (marks > 79 && marks <= 100) {
    return "A";
  } else if (marks >= 60 && marks <= 79) {
    return "B";
  } else if (marks >= 49 && marks <= 59) {
    return "C";
  } else if (marks >= 40 && marks <= 48) {
    return "D";
  } else if (marks >= 0 && marks < 40) {
    return "E";
  } else {
    return "Invalid input";
  }
}


//Example test
console.log(StudentGradeGenerator(85)); 
console.log(StudentGradeGenerator(73)); 
console.log(StudentGradeGenerator(55)); 
console.log(StudentGradeGenerator(42)); 
console.log(StudentGradeGenerator(30)); 


// export for testing in Node.js
if (typeof module !== "undefined" && module.exports) {
  module.exports = StudentGradeGenerator;
}