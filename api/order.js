export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });

  try {
    const { text } = req.body || {};
    if (!text) return res.status(400).json({ error: 'Empty message' });

    const tgResponse = await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: process.env.CHAT_ID,
        text: text,
      }),
    });

    const result = await tgResponse.json();
    return res.status(tgResponse.ok ? 200 : 500).json(result);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
