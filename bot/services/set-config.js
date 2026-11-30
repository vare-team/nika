/**
 *
 * @param path {string}
 * @param config {Guilds | Warns}
 * @return {Promise<void>}
 */
export default async function (path, config) {
	const resp = await fetch(`${process.env.API_URL}/${path}/${config.id}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(config),
	});
	await resp.arrayBuffer();
}
