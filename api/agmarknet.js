
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({
      error: 'Method not allowed'
    });
  }

  const apiKey = process.env.DATA_GOV_IN_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: 'Data.gov.in API key not configured'
    });
  }

  const resourceId =
    '9ef84268-d588-465a-a308-a864a43d0070';

  const params = new URLSearchParams();

  params.set('api-key', apiKey);
  params.set('format', 'json');

  // Forward supported dataset query parameters.
  const allowedParameters = [
    'limit',
    'offset',
    'filters[state]',
    'filters[district]',
    'filters[market]',
    'filters[commodity]',
    'filters[variety]',
    'filters[arrival_date]',
    'sort[arrival_date]'
  ];

  for (const name of allowedParameters) {
    const value = req.query[name];

    if (typeof value === 'string' && value.length <= 150) {
      params.set(name, value);
    }
  }

  const limit = Number(params.get('limit') || 20);

  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    return res.status(400).json({
      error: 'Limit must be between 1 and 100'
    });
  }

  try {
    const url =
      `https://api.data.gov.in/resource/${resourceId}?${params}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.message || 'Market data request failed'
      });
    }

    return res.status(200).json(data);

  } catch (error) {
    console.error('Agmarknet error:', error);

    return res.status(502).json({
      error: 'Market data service unavailable'
    });
  }
}
