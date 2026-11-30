/**
 *
 * @return {Promise<number>}
 */
export default async function () {
	const resp = await fetch(`${process.env.API_URL}/warns`);
	return (await resp.json()).count;
}
