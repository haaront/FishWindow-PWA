export default async function handler(req, res) {
  try {
    const station = String(req.query.station || '').trim();
    if (!station) return res.status(400).json({ error: 'station is required' });

    const now = new Date();
    const begin = now.toISOString().slice(0, 10).replaceAll('-', '');
    const endDate = new Date(now.getTime() + 36 * 60 * 60 * 1000);
    const end = endDate.toISOString().slice(0, 10).replaceAll('-', '');

    const url = new URL('https://api.tidesandcurrents.noaa.gov/api/prod/datagetter');
    url.searchParams.set('product', 'predictions');
    url.searchParams.set('application', 'FishWindow');
    url.searchParams.set('begin_date', begin);
    url.searchParams.set('end_date', end);
    url.searchParams.set('datum', 'MLLW');
    url.searchParams.set('station', station);
    url.searchParams.set('time_zone', 'lst_ldt');
    url.searchParams.set('units', 'english');
    url.searchParams.set('interval', 'hilo');
    url.searchParams.set('format', 'json');

    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`NOAA tides failed: ${resp.status}`);
    const data = await resp.json();
    if (data.error) throw new Error(data.error.message || 'NOAA tides returned an error');

    const predictions = (data.predictions || []).map(p => ({
      time: p.t,
      heightFeet: Number(p.v),
      type: p.type === 'H' ? 'High' : p.type === 'L' ? 'Low' : p.type
    }));

    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=3600');
    return res.status(200).json({
      source: 'NOAA CO-OPS',
      station,
      updated: new Date().toISOString(),
      predictions
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Tide lookup failed' });
  }
}
