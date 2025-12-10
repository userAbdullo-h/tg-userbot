// // Animatsiyani import qilamiz (papkadan tashqariga chiqib, keyin animations ga kiramiz)
// const { runMagicAnimation } = require('../animations/magic')

// async function commandHandler(event) {
// 	const message = event.message
// 	const text = message.text

// 	// Faqat o'zimiz yozgan xabarlar uchun
// 	if (!message.out) return

// 	// 1. .ping
// 	if (text === '.ping') {
// 		const start = Date.now()
// 		await message.edit({ text: '🏓 Pong!' })
// 		const end = Date.now()
// 		await message.edit({ text: `🏓 Pong! (${end - start}ms)` })
// 	}

// 	// 2. .magic (Animatsiyani ishga tushirish)
// 	if (text === '.magic') {
// 		await runMagicAnimation(message)
// 	}

// 	// 3. .help
// 	if (text === '.help') {
// 		await message.edit({
// 			text: `**Commands:**\n\n**.ping** - Check ping\n**.magic** - Play animation`,
// 			parseMode: 'markdown',
// 		})
// 	}
// }

// module.exports = { commandHandler }

// Animatsiyalarni import qilamiz
const AnimFun = require('../animations/fun')
const AnimText = require('../animations/text')

const helpText = `
**🤖 Mening Userbotim**

Buyruqlar ro'yxati:
• **.ping** - Bot tezligini o'lchash
• **.help** - Profil haqida ma'lumot
• **.type <text>** - Typing animation
• **.emoji** - Emoji
• **.bomb** - Bomb animation
• **.loading** - Loading animation
• **.snake** - Snake animation
• **.heart** - Heart animation
• **.clock** - Clock animation
• **.clown** - Clown animation
• **.muah** - animation
• **.nothappy** - Not Happy animation
• **.gym** - Gym animation
• **.earth** - Earth animation
• **.moon** - Moon animation
• **.smoon** - SMoon animation
• **.tmoon** - TMoon animation
• **.rain** - Rain animation
• **.star** - Star animation
• **.box** - Box animation
• **.magic** - animation
• **.candy** - Candy animation
        `

async function commandHandler(event) {
	const message = event.message
	let text = message.text

	// Faqat o'zingiz yozgan xabarlarga ishlaydi
	if (!message.out || !text) return

	// Argumentlarni ajratib olish (Masalan: ".type Salom Dunyo")
	// command = ".type"
	// args = ["Salom", "Dunyo"]
	const args = text.split(' ')
	const command = args.shift().toLowerCase()

	try {
		switch (command) {
			// --- Tizim buyruqlari ---
			case '.ping':
				const start = Date.now()
				await message.edit({ text: '🏓 Pong!' })
				await message.edit({ text: `🏓 Pong! (${Date.now() - start}ms)` })
				break

			case '.help':
				await message.edit({
					text: helpText,
				})
				break

			// --- Matnli Effektlar ---
			case '.type':
				await AnimText.typeEffect(message, args)
				break

			case '.emoji':
				await AnimText.emojiText(message, args)
				break
			case '.magic':
				await runMagicAnimation(message)
				break

			// --- Vizual Animatsiyalar ---
			case '.bomb':
				await AnimFun.bomb(message)
				break
			case '.loading':
				await AnimFun.loading(message)
				break
			case '.snake':
				await AnimFun.snake(message)
				break
			case '.nothappy':
				await AnimFun.nothappy(message)
				break
			case '.clock':
				await AnimFun.clock(message)
				break
			case '.muah':
				await AnimFun.muah(message)
				break
			case '.heart':
				await AnimFun.heart(message)
				break
			case '.gym':
				await AnimFun.gym(message)
				break
			case '.earth':
				await AnimFun.earth(message)
				break
			case '.moon':
				await AnimFun.moon(message)
				break
			case '.candy':
				await AnimFun.candy(message)
				break
			case '.smoon':
				await AnimFun.smoon(message)
				break
			case '.tmoon':
				await AnimFun.tmoon(message)
				break
			case '.clown':
				await AnimFun.clown(message)
				break
			case '.star':
				await AnimFun.star(message)
				break
			case '.box':
				await AnimFun.boxs(message)
				break
			case '.rain':
				await AnimFun.rain(message)
				break

			default:
				// Hech narsa qilinmaydi agar buyruq topilmasa
				break
		}
	} catch (e) {
		console.log('Xatolik:', e)
	}
}

module.exports = { commandHandler }
