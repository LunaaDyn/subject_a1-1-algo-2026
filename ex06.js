// ex06.js

function rankUpElo(level, isWin) {
	let newLevel = 0;
	if (isWin == true) {
		newLevel = level * 1.2;
	} else {
		newLevel = level * 0.75;
	}
	return console.log(newLevel);
}

rankUpElo(10, false); // 7.5
rankUpElo(5, true); // 6
