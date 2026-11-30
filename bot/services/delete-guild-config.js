/**
 *
 * @param guildId {string}
 * @return {Promise<void>}
 */
export default async function (guildId) {
	const resp = await fetch(`${process.env.API_URL}/guilds/${guildId}`, { method: 'DELETE' });
	await resp.arrayBuffer();
}
