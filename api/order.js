export async function handler(event) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
    'Access-Control-Allow-Headers': '*',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: 'ok' };
  }

  try {
    const rawBody = event.body || '{}';
    const data = typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody;
    const text = data.text || data.message;

    if (!text) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'No text' }) };
    }

    const tgResponse = await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: process.env.CHAT_ID,
        text: text,
        parse_mode: 'Markdown'
      }),
    });

    const result = await tgResponse.json();
    return {
      statusCode: tgResponse.ok ? 200 : 500,
      headers,
      body: JSON.stringify(result),
    };
  } catch (e) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: e.message }),
    };
  }
}
