
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.OPENWEATHER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: 'OpenWeather API key not configured'
    });
  }

  const { action, lat, lon, city } = req.query;

  let endpoint;
  const params = new URLSearchParams({ appid: apiKey });

  if (action === 'current' || action === 'forecast') {
    const latitude = Number(lat);
    const longitude = Number(lon);

    if (
      lat === undefined || lon === undefined ||
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude) ||
      latitude < -90 || latitude > 90 ||
      longitude < -180 || longitude > 180
    ) {
      return res.status(400).json({
        error: 'Invalid coordinates'
      });
    }

    endpoint = action === 'current'
      ? 'https://api.openweathermap.org/data/2.5/weather'
      : 'https://api.openweathermap.org/data/2.5/forecast';

    params.set('lat', String(latitude));
    params.set('lon', String(longitude));
    params.set('units', 'metric');

  } else if (action === 'geocode') {
    if (
      typeof city !== 'string' ||
      city.trim().length < 2 ||
      city.length > 100
    ) {
      return res.status(400).json({
        error: 'Invalid city name'
      });
    }

    endpoint = 'https://api.openweathermap.org/geo/1.0/direct';
    params.set('q', city.trim());
    params.set('limit', '1');

  } else {
    return res.status(400).json({
      error: 'Invalid weather action'
    });
  }

  try {
    const response = await fetch(
      `${endpoint}?${params.toString()}`
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.message || 'Weather service failed'
      });
    }

    return res.status(200).json(data);

  } catch (error) {
    console.error('OpenWeather error:', error);

    return res.status(502).json({
      error: 'Weather service unavailable'
    });
  }
}
