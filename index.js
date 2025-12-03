const string = 'aaaafffffdddbfffddqqqzqq'

const firstUnique = (string) => {
	const symbols = new Map()

	for (symbol of string) {
		if (!symbols.has(symbol)) {
			symbols.set(symbol, 1)
		} else {
			symbols.set(symbol, symbols.get(symbol) + 1)
		}
	}

	for (symbol of symbols) {
		if (symbol[1] === 1) {
			return "First unique is " + symbol[0]
		}
	}

	return "No unique symbols"
}

const unique = firstUnique(string)
console.log(unique)