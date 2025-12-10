// 1. Typer (.type salom)
const typeEffect = async (msg, args) => {
	const text = args.join(' ') || 'Matn kiritilmadi'
	let currentText = ''

	for (const char of text) {
		currentText += char
		// Har 50ms da harf qo'shiladi
		await msg.edit({ text: currentText + ' 🖊' })
		await new Promise(r => setTimeout(r, 100))
	}
	await msg.edit({ text: currentText }) // Qalamni olib tashlash
}

// 2. Emoji Text (.emoji salom)
const emojiText = async (msg, args) => {
	const text = args.join(' ').toLowerCase()

	// Harflarni emoji harflarga o'girish
	const mapping = {
		a: '🇦',
		b: '🇧',
		c: '🇨',
		d: '🇩',
		e: '🇪',
		f: '🇫',
		g: '🇬',
		h: '🇭',
		i: '🇮',
		j: '🇯',
		k: '🇰',
		l: '🇱',
		m: '🇲',
		n: '🇳',
		o: '🇴',
		p: '🇵',
		q: '🇶',
		r: '🇷',
		s: '🇸',
		t: '🇹',
		u: '🇺',
		v: '🇻',
		w: '🇼',
		x: '🇽',
		y: '🇾',
		z: '🇿',
		0: '0️⃣',
		1: '1️⃣',
		2: '2️⃣',
		3: '3️⃣',
		4: '4️⃣',
		5: '5️⃣',
		6: '6️⃣',
		7: '7️⃣',
		8: '8️⃣',
		9: '9️⃣',
		'!': '❗️',
		'?': '❓',
		' ': '  ',
	}

	let result = ''
	for (const char of text) {
		result += mapping[char] || char // Agar emoji bo'lmasa o'zini yozadi
	}

	await msg.edit({ text: result })
}

module.exports = { typeEffect, emojiText }
