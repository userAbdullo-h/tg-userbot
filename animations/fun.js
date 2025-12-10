/**
 * Umumiy animatsiya yurituvchi yordamchi funksiya
 */
const runAnim = async (message, frames, delay = 1000) => {
	for (const frame of frames) {
		try {
			await message.edit({ text: frame })
			await new Promise(r => setTimeout(r, delay))
		} catch (e) {
			// Xatolik bo'lsa (masalan chat o'chsa) to'xtaydi
			break
		}
	}
}

// 1. Bomb
const bomb = async msg => {
	const frames = ['💣', '🔥', '💥', '💨', '☠️']
	await runAnim(msg, frames, 500)
}

// 2. Loading
const loading = async msg => {
	const frames = [
		'Loading... 0%',
		'Loading... 10% █▒▒▒▒▒▒▒▒▒',
		'Loading... 30% ███▒▒▒▒▒▒▒',
		'Loading... 50% █████▒▒▒▒▒',
		'Loading... 80% ████████▒▒',
		'Loading... 100% ██████████',
		'✅ Completed!',
	]
	await runAnim(msg, frames, 500)
}

// 3. Snake
const snake = async msg => {
	const frames = ['🐍 🌿', '🌿 🐍', '🌿 🍎 🐍', '🌿 🐍 🍎', '🐍 😋']
	await runAnim(msg, frames, 600)
}

// 4. NotHappy
const nothappy = async msg => {
	const frames = ['😐', '😕', '😟', '😣', '😫', '🤬', '👿']
	await runAnim(msg, frames, 500)
}

// 5. Clock
const clock = async msg => {
	const frames = [
		'🕛',
		'🕐',
		'🕑',
		'🕒',
		'🕓',
		'🕔',
		'🕕',
		'🕖',
		'🕗',
		'🕘',
		'🕙',
		'🕚',
		'🕛',
	]
	await runAnim(msg, frames, 400)
}

// 6. Muah (Kiss)
const muah = async msg => {
	const frames = ['😚', '😘', '😘 💌', '😘 💌 📬', '💌 📬 🏃', '📬 🏃 ❤️']
	await runAnim(msg, frames, 600)
}

// 7. Heart
const heart = async msg => {
	const frames = [
		'❤️',
		'🧡',
		'💛',
		'💚',
		'💙',
		'💜',
		'🖤',
		'🤍',
		'🤎',
		'💔',
		'❤️',
	]
	await runAnim(msg, frames, 1000)
}

// 8. Gym
const gym = async msg => {
	const frames = ['🏋️‍♂️', '🏋️‍♂️ 🆙', '🏋️‍♂️ 🔝', '🏋️‍♂️ 🆙', '🏋️‍♂️ 😰', '💪😎']
	await runAnim(msg, frames, 800)
}

// 9. Earth
const earth = async msg => {
	const frames = ['🌍', '🌎', '🌏', '🌍', '🌎', '🌏']
	await runAnim(msg, frames, 800)
}

// 10. Moon
const moon = async msg => {
	const frames = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘', '🌑']
	await runAnim(msg, frames, 700)
}

// 11. Candy
const candy = async msg => {
	const frames = ['🍬', '🍭', '🍫', '🍩', '🍪', '🍬']
	await runAnim(msg, frames, 900)
}

// 12. Smoon (Sun & Moon)
const smoon = async msg => {
	const frames = ['☀️', '🌤', '🌥', '☁️', '🌑', '🌒', '🌓', '🌕']
	await runAnim(msg, frames, 800)
}

// 13. Tmoon (Transformer Moon)
const tmoon = async msg => {
	const frames = ['🌑', '🌗', '🌕', '🌔', '🌓', '🌒', '🌚']
	await runAnim(msg, frames, 700)
}

// 14. Clown
const clown = async msg => {
	const frames = ['🤡', '🤡 🎈', '🤡 🎈 💥', '🤡 😢']
	await runAnim(msg, frames, 800)
}

// 15. Star
const star = async msg => {
	const frames = ['✨', '⭐️', '🌟', '💫', '🦋', '✨']
	await runAnim(msg, frames, 900)
}

// 16. Boxs
const boxs = async msg => {
	const frames = ['🟥', '🟧', '🟨', '🟩', '🟦', '🟪', '⬛️', '⬜️']
	await runAnim(msg, frames, 800)
}

// 17. Rain
const rain = async msg => {
	const frames = ['☁️', '☁️ ⚡️', '⛈', '🌧', '🌧 ☔️', '🌤', '☀️']
	await runAnim(msg, frames, 900)
}

module.exports = {
	bomb,
	loading,
	snake,
	nothappy,
	clock,
	muah,
	heart,
	gym,
	earth,
	moon,
	candy,
	smoon,
	tmoon,
	clown,
	star,
	boxs,
	rain,
}
