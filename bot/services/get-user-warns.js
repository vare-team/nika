import Warns from '../models/Warns.js';

/**
 *
 * @param userId {string}
 * @return {Promise<Warns>}
 */
export default async function (userId) {
	const resp = await fetch(`${process.env.API_URL}/warns/${userId}`);
	return new Warns(await resp.json());
}
