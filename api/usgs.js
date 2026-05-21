export default async function handler(req, res) {
  try {
    const site = String(req.query.site || '').trim();
    if (!site) return res.status(400).json({ error: 'site is required' });

    const url = new URL('https://waterservices.usgs.gov/nwis/iv/');
    url.searchParams.set('format', 'json');
    url.searchParams.set('sites', site);
    url.searchParams.set('parameterCd', '00060,00065');
    url.searchParams.set('siteStatus', 'all');

    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`USGS IV failed: ${resp.status}`);
    const data = await resp.json();

    const series = data.value?.timeSeries || [];
    const readings = series.map(s => {
      const variableCode = s.variable?.variableCode?.[0]?.value;
      const variableName = s.variable?.variableName || '';
      const values = s.values?.[0]?.value || [];
      const latest = values[values.length - 1] || null;
      return {
        code: variableCode,
        name: variableName,
        value: latest?.value != null ? Number(latest.value) : null,
        unit: s.variable?.unit?.unitCode || '',
        dateTime: latest?.dateTime || null,
        siteName: s.sourceInfo?.siteName || ''
      };
    });

    res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=1800');
    return res.status(200).json({
      source: 'USGS Water Services',
      site,
      updated: new Date().toISOString(),
      siteName: readings[0]?.siteName || '',
      dischargeCfs: readings.find(r => r.code === '00060') || null,
      gageHeightFt: readings.find(r => r.code === '00065') || null,
      readings
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'USGS streamflow lookup failed' });
  }
}
