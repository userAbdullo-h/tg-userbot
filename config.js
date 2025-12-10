require('dotenv').config()

module.exports = {
	apiId: Number(process.env.API_ID),
	apiHash: process.env.API_HASH,
	session: process.env.SESSION,
}
