// app.js
const { TelegramClient } = require('telegram')
const { StringSession } = require('telegram/sessions')
const { NewMessage } = require('telegram/events')
const input = require('input')
const express = require('express') // <--- YANGI

// --- SERVERNI UXLAB QOLISHINI OLDINI OLISH ---
const app = express()
const port = process.env.PORT || 3000

app.get('/', (req, res) => {
	res.send('Userbot ishlab turibdi!')
})

app.listen(port, () => {
	console.log(`Server http://localhost:${port} da eshitmoqda...`)
})
// ---------------------------------------------

const config = require('./config')
const { startBioUpdater } = require('./functions/bio-updater')
const { commandHandler } = require('./functions/command-handler')

;(async () => {
	console.log('Userbot ishga tushmoqda (app.js)...')

	const stringSession = new StringSession(config.session)

	const client = new TelegramClient(
		stringSession,
		config.apiId,
		config.apiHash,
		{
			connectionRetries: 5,
		}
	)

	await client.start({
		phoneNumber: async () => await input.text('Telefon raqamingiz: '),
		password: async () => await input.text('Parol (2FA): '),
		phoneCode: async () => await input.text('Kod: '),
		onError: err => console.log(err),
	})

	console.log('✅ Userbot muvaffaqiyatli ulandi!')

	// 1. Bio yangilashni ishga tushiramiz
	startBioUpdater(client)

	// 2. Buyruqlarni tinglashni boshlaymiz
	client.addEventHandler(commandHandler, new NewMessage({ outgoing: true }))

	// Dasturni to'xtatib qo'ymaslik uchun
	await new Promise(() => {})
})()
