/**
 * Oddiy animatsiya funksiyasi
 * Xabar matnini ketma-ket o'zgartiradi
 */
async function runMagicAnimation(message) {
	const frames = [
		'🔥',
		'🔥 H',
		'🔥 Ha',
		'🔥 Hal',
		'🔥 Hall',
		'🔥 Hello',
		'🔥 Hello W',
		'🔥 Hello Wo',
		'🔥 Hello Wor',
		'🔥 Hello Worl',
		'🔥 Hello World',
		'👋 Hello World!',
	]

	for (const frame of frames) {
		await message.edit({ text: frame })
		// Har bir kadr orasida ozgina kutish (200ms)
		await new Promise(r => setTimeout(r, 200))
	}
}

module.exports = { runMagicAnimation }
