// export default async function handler(req, res) {
//   const { q } = req.query;

//   if (!q) {
//     return res.status(400).json({ error: "Missing search query" });
//   }

//   try {
//     const deezerRes = await fetch(
//       `https://api.deezer.com/search?q=${encodeURIComponent(q)}`
//     );

//     const data = await deezerRes.json();

//     res.status(200).json(data);
//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch from Deezer" });
//   }
// }