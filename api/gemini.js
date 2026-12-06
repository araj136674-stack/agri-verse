
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Method not allowed'
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: 'Gemini API key not configured'
    });
  }

  try {
    const { contents, generationConfig } = req.body || {};

    if (
      !Array.isArray(contents) ||
      contents.length === 0 ||
      contents.length > 10
    ) {
      return res.status(400).json({
        error: 'Invalid Gemini request'
      });
    }

    const response = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        },
        body: JSON.stringify({
          contents,
          generationConfig
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || 'Gemini request failed'
      });
    }

    return res.status(200).json(data);

  } catch (error) {
    console.error('Gemini error:', error);

    return res.status(502).json({
      error: 'Gemini service unavailable'
    });
  }
}
