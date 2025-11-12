// ex03.js

function max3(a, b, c) {
	let result = 0;
	if (a > b && a > c) {
		result = a;
	} else if (b > a && b > c) {
		result = b;
	} else if (c > b && c > a) {
		result = c;
	}
	return console.log(result);
}

max3(1, 3, 4); // 4
max3(-1, -2, -3); // -1
max3(-1, 69, -3); // -1
