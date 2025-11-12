// ex07.js

function gradeMe(grade) {
	let result = "";
	if (grade < 0.33) {
		result = "NA";
	} else if (grade >= 0.33 && grade <= 0.65) {
		result = "EC";
	} else if (grade >= 0.66 && grade <= 0.74) {
		result = "A1";
	} else if (grade <= 0.75) {
		result = "A2";
	}
	return result;
}

console.log(gradeMe(0.2)); // "NA:
console.log(gradeMe(0.75)); // "A2"
console.log(gradeMe(0.66)); // "A1"
console.log(gradeMe(0.33)); // "EC"
