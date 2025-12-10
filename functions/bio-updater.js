const { Api } = require('telegram/tl')

async function startBioUpdater(client) {
	console.log('[i] Bio yangilash tizimi ishga tushdi...')

	setInterval(async () => {
		try {
			const now = new Date()
			// O'zbekiston vaqtini hisoblash (UTC+5)
			const utcTime = now.getTime() + now.getTimezoneOffset() * 60000
			const uzTime = new Date(utcTime + 3600000 * 5)

			const time = uzTime.toLocaleTimeString('en-GB', {
				hour: '2-digit',
				minute: '2-digit',
			})
			const date = uzTime.toISOString().split('T')[0]

			const bio = `⌚Soat: ${time} | 📅 Sana: ${date} | My link: userabdullo.link`

			await client.invoke(new Api.account.UpdateProfile({ about: bio }))
			console.log(bio)
		} catch (e) {
			console.error(`[!] Bio xatolik:`, e)
		}
	}, 60000) // 1 daqiqa
}

module.exports = { startBioUpdater }
