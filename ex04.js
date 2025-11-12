// ex04.js

function dateToSeconds(days, hours, minutes, seconds) {
	let total = days * 24 * 3600 + hours * 3600 + minutes * 60 + seconds;
	return console.log(total);
}

dateToSeconds(0, 1, 3, 2); // 3782
dateToSeconds(1, 68, 2, 87); // 331407
