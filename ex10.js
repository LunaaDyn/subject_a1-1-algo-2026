//ex10.js

function sumArray(arr) {
	let a = 0;
	for (let i = 0; i < arr.length; i++) {
		a += arr[i];
	}
	return a;
}

console.log(sumArray([])); // 0;
console.log(sumArray([1, 2, 3])); // 6;
console.log(sumArray([-1, 0, 1])); // 0;
console.log(sumArray([-10, 100, 1, 4, 5])); // 100;
