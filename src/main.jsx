import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Fish, MapPin, Clock, Waves, CloudSun, Moon, Search, Star, Plus, CalendarDays, ThermometerSun, Wind, Droplets, Anchor, Activity, Map, NotebookPen, SlidersHorizontal, Navigation, Crosshair, Radio, RefreshCw, AlertTriangle, Gauge } from 'lucide-react';
import './styles.css';

const WATER_TYPES = ['All', 'Pond', 'Lake', 'River', 'Ocean', 'Bay', 'Pier'];
const TARGETS = ['Any', 'Bass', 'Bluegill', 'Crappie', 'Catfish', 'Trout', 'Striped Bass', 'Flounder', 'Redfish', 'Bluefish'];

const spotTypeStyles = {
  shoreline: 'spot-shoreline',
  structure: 'spot-structure',
  depth: 'spot-depth',
  current: 'spot-current',
  shade: 'spot-shade'
};

const waterBodies = [
  {
    id: 1, name: 'Willow Pond', type: 'Pond', distance: 1.8, access: 'Shore', saved: true,
    temp: 71, wind: 4, pressureTrend: 'Stable', cloud: 42, moon: 'Waxing crescent',
    tideStation: null, usgsSite: null, structure: ['weed line', 'shaded bank', 'fallen timber'],
    species: ['Largemouth Bass', 'Bluegill', 'Crappie', 'Channel Catfish'],
    windows: ['6:05–8:10 AM', '6:45–8:20 PM'],
    bestZone: 'Northwest corner near grass and overhanging trees',
    lures: ['topwater frog', 'weightless worm', 'small spinnerbait'],
    notes: 'Small ponds heat quickly, so early shade and evening shallows usually produce the most action.',
    base: 82,
    spots: [
      { name: 'NW Weed Line', type: 'shoreline', x: 22, y: 26, best: '6–8 AM', score: 94, target: 'Bass', tactic: 'Cast parallel to grass with a frog or weightless worm.' },
      { name: 'Fallen Timber', type: 'structure', x: 66, y: 34, best: '8–10 AM', score: 81, target: 'Bass / Crappie', tactic: 'Pitch soft plastics or small jigs into the shady limbs.' },
      { name: 'Deep Center Bowl', type: 'depth', x: 52, y: 58, best: 'Midday', score: 63, target: 'Catfish', tactic: 'Use bait near the bottom once shallow water warms up.' },
      { name: 'South Shade Bank', type: 'shade', x: 42, y: 78, best: '6–8 PM', score: 88, target: 'Bluegill / Bass', tactic: 'Work small poppers and worms tight to the shaded edge.' }
    ]
  },
  {
    id: 2, name: 'Cedar Lake', type: 'Lake', distance: 4.6, access: 'Boat + shore', saved: false,
    temp: 68, wind: 8, pressureTrend: 'Rising slowly', cloud: 55, moon: 'Waxing crescent',
    tideStation: null, usgsSite: null, structure: ['points', 'drop-offs', 'docks', 'submerged grass'],
    species: ['Largemouth Bass', 'Crappie', 'Bluegill', 'Walleye'],
    windows: ['5:55–7:50 AM', '7:05–9:00 PM'],
    bestZone: 'Wind-blown eastern points and dock shade',
    lures: ['paddletail swimbait', 'jig', 'crankbait'],
    notes: 'Light wind can push baitfish into points and pockets, making bass easier to locate.',
    base: 76,
    spots: [
      { name: 'Wind-Blown Point', type: 'shoreline', x: 72, y: 30, best: '6–9 AM', score: 89, target: 'Bass', tactic: 'Fan-cast crankbaits and swimbaits where bait stacks on the point.' },
      { name: 'Main Dock Row', type: 'structure', x: 36, y: 46, best: '9 AM–1 PM', score: 78, target: 'Bass / Bluegill', tactic: 'Skip jigs and worms into the darkest dock shade.' },
      { name: 'Creek Mouth', type: 'current', x: 20, y: 68, best: 'Evening', score: 84, target: 'Crappie / Bass', tactic: 'Fish the transition where cooler inflow meets the lake.' },
      { name: 'Drop-Off Edge', type: 'depth', x: 58, y: 66, best: 'Midday', score: 72, target: 'Walleye', tactic: 'Slow-roll swimbaits or troll along the contour edge.' }
    ]
  },
  {
    id: 3, name: 'Granite Creek', type: 'River', distance: 7.9, access: 'Wade + shore', saved: false,
    temp: 62, wind: 6, pressureTrend: 'Stable', cloud: 38, moon: 'Waxing crescent',
    tideStation: null, usgsSite: '01463500', structure: ['current seams', 'eddies', 'rock ledges', 'bridge pilings'],
    species: ['Smallmouth Bass', 'Trout', 'Catfish'],
    windows: ['7:20–9:10 AM', '5:55–8:15 PM'],
    bestZone: 'Eddies below riffles and shaded outside bends',
    lures: ['small tube', 'inline spinner', 'drifted worm'],
    notes: 'Stable flow helps fish hold predictable feeding lanes near current breaks.',
    base: 73,
    spots: [
      { name: 'Below Riffle Seam', type: 'current', x: 29, y: 28, best: '7–10 AM', score: 88, target: 'Smallmouth', tactic: 'Drift tubes or minnows through the soft edge of the current.' },
      { name: 'Bridge Eddy', type: 'structure', x: 62, y: 42, best: 'Late morning', score: 80, target: 'Trout / Smallmouth', tactic: 'Cast upstream and let spinners swing behind the piling.' },
      { name: 'Outside Bend', type: 'depth', x: 76, y: 66, best: 'Evening', score: 76, target: 'Catfish', tactic: 'Fish deeper cut-bank water with bait near bottom.' },
      { name: 'Shade Pocket', type: 'shade', x: 41, y: 74, best: '5–8 PM', score: 83, target: 'Trout', tactic: 'Use small natural presentations where shade meets moving water.' }
    ]
  },
  {
    id: 4, name: 'South Inlet Jetty', type: 'Ocean', distance: 14.3, access: 'Jetty + surf', saved: true,
    temp: 66, wind: 11, pressureTrend: 'Falling slightly', cloud: 61, moon: 'Waxing crescent',
    tideStation: '8531680', tideStationName: 'Sandy Hook, NJ', usgsSite: null,
    structure: ['inlet', 'rocks', 'current seam', 'bait schools'],
    species: ['Striped Bass', 'Flounder', 'Bluefish', 'Weakfish'],
    windows: ['7:25–9:35 AM', '7:50–10:05 PM'],
    bestZone: 'Ocean-side current seam at the end of the rocks',
    lures: ['bucktail jig', 'paddletail', 'diamond jig'],
    notes: 'Moving tide around hard structure concentrates bait and often creates short, intense bite windows.',
    base: 88,
    spots: [
      { name: 'Jetty Tip Current Seam', type: 'current', x: 74, y: 30, best: '1 hr before high', score: 96, target: 'Striped Bass', tactic: 'Cast bucktails up-current and let them sweep along the seam.' },
      { name: 'Ocean-Side Rocks', type: 'structure', x: 58, y: 45, best: 'Incoming tide', score: 90, target: 'Bluefish / Bass', tactic: 'Work swimming plugs along whitewater and rock edges.' },
      { name: 'Inside Sandy Pocket', type: 'depth', x: 35, y: 66, best: 'Slack to outgoing', score: 82, target: 'Flounder', tactic: 'Bounce bucktails or bait slowly along the bottom.' },
      { name: 'Bait Rip Line', type: 'current', x: 82, y: 70, best: 'Sunrise tide', score: 93, target: 'Bluefish', tactic: 'Look for birds or breaking bait and cast metal jigs beyond them.' }
    ]
  },
  {
    id: 5, name: 'Marsh Bay Flats', type: 'Bay', distance: 18.1, access: 'Kayak + boat', saved: false,
    temp: 74, wind: 9, pressureTrend: 'Stable', cloud: 47, moon: 'Waxing crescent',
    tideStation: '8723970', tideStationName: 'Vaca Key, FL', usgsSite: null,
    structure: ['grass flats', 'creek mouths', 'oyster bars'],
    species: ['Redfish', 'Flounder', 'Speckled Trout', 'Bluefish'],
    windows: ['8:15–10:30 AM', '4:50–6:40 PM'],
    bestZone: 'Creek mouths draining bait off the grass flats',
    lures: ['shrimp imitation', 'gold spoon', 'popping cork'],
    notes: 'Outgoing tide pulls bait from shallow grass into channels where predators wait.',
    base: 84,
    spots: [
      { name: 'Draining Creek Mouth', type: 'current', x: 28, y: 36, best: 'Outgoing tide', score: 94, target: 'Redfish', tactic: 'Cast shrimp imitations where water spills off the grass.' },
      { name: 'Oyster Bar Edge', type: 'structure', x: 64, y: 42, best: 'Moving tide', score: 87, target: 'Speckled Trout', tactic: 'Work soft plastics just above the shell edge.' },
      { name: 'Grass Flat Pocket', type: 'shoreline', x: 48, y: 70, best: 'High tide', score: 78, target: 'Redfish', tactic: 'Use weedless spoons over flooded grass.' },
      { name: 'Channel Drop', type: 'depth', x: 78, y: 75, best: 'Low tide', score: 85, target: 'Flounder', tactic: 'Drag bait slowly where the flat falls into the channel.' }
    ]
  }
];

function scoreWater(body, target, live) {
  let score = body.base;
  const current = live.weather?.current || {};
  const wind = current.windMph ?? body.wind;
  const temp = current.temperatureF ?? body.temp;
  const text = (current.text || '').toLowerCase();

  if (body.pressureTrend.includes('Stable')) score += 4;
  if (wind >= 5 && wind <= 12) score += 4;
  if (wind > 18) score -= 8;
  if (text.includes('cloud') || text.includes('overcast')) score += 4;
  if (text.includes('thunder') || text.includes('storm')) score -= 15;
  if (temp >= 55 && temp <= 78) score += 3;
  if (body.tideStation && live.tides?.predictions?.length) score += 5;
  if (body.usgsSite && live.usgs?.dischargeCfs?.value) score += 3;

  const nextTide = nextTidePrediction(live.tides);
  if (nextTide?.type === 'High' || nextTide?.type === 'Low') score += 2;

  if (target !== 'Any' && body.species.some((s) => s.toLowerCase().includes(target.toLowerCase()))) score += 7;
  if (target !== 'Any' && !body.species.some((s) => s.toLowerCase().includes(target.toLowerCase()))) score -= 14;
  return Math.max(18, Math.min(98, Math.round(score)));
}

function activityForHour(hourIndex, body, live) {
  const hour = live.weather?.hourly?.[hourIndex];
  const date = hour ? new Date(hour.startTime) : new Date(Date.now() + hourIndex * 60 * 60 * 1000);
  const h = date.getHours();
  const lowLight = h <= 8 || h >= 18 ? 92 : h >= 11 && h <= 15 ? 42 : 68;
  const temp = hour?.temperature ?? live.weather?.current?.temperatureF ?? body.temp;
  const windText = hour?.windSpeed || '';
  const wind = parseInt(windText, 10) || live.weather?.current?.windMph || body.wind;
  const precip = hour?.probabilityOfPrecipitation ?? 0;
  const forecast = (hour?.shortForecast || '').toLowerCase();

  let weather = 70;
  if (forecast.includes('cloud') || forecast.includes('overcast')) weather += 10;
  if (forecast.includes('rain')) weather -= precip > 60 ? 12 : 2;
  if (forecast.includes('thunder')) weather -= 25;
  if (wind >= 4 && wind <= 12) weather += 8;
  if (wind > 18) weather -= 14;

  let water = temp >= 55 && temp <= 78 ? 82 : temp > 84 || temp < 42 ? 45 : 64;
  let tideFlow = 0;
  if (body.tideStation && live.tides?.predictions?.length) tideFlow += 8;
  if (body.usgsSite && live.usgs?.dischargeCfs?.value) tideFlow += 5;

  return Math.max(15, Math.min(98, Math.round(lowLight * 0.32 + weather * 0.33 + water * 0.25 + tideFlow)));
}

function nextTidePrediction(tides) {
  const preds = tides?.predictions || [];
  const now = Date.now();
  return preds.map(p => ({...p, ms: new Date(p.time.replace(' ', 'T')).getTime()})).filter(p => p.ms >= now).sort((a,b) => a.ms-b.ms)[0] || preds[0] || null;
}

function Badge({ children, kind = '' }) {
  return <span className={`badge ${kind}`}>{children}</span>;
}

function Metric({ icon: Icon, label, value }) {
  return <div className="metric"><span><Icon size={16}/>{label}</span><b>{value ?? '—'}</b></div>;
}

function ScoreRing({ score }) {
  return <div className="score-ring" style={{'--score': `${score}%`}}><div className="score-number">{score}</div><div className="score-sub">/100</div></div>;
}

function LivePanel({ live, selected, onRefresh }) {
  const nextTide = nextTidePrediction(live.tides);
  return (
    <div className="card live-panel">
      <div className="live-head">
        <h3><Radio size={18}/> Live data</h3>
        <button onClick={onRefresh} disabled={live.loading}><RefreshCw size={16}/> Refresh</button>
      </div>
      {live.error && <div className="warn"><AlertTriangle size={16}/>{live.error}</div>}
      <div className="condition-grid">
        <Metric icon={ThermometerSun} label="Air temp" value={live.weather?.current?.temperatureF ? `${live.weather.current.temperatureF}°F` : 'Sample'} />
        <Metric icon={Wind} label="Wind" value={live.weather?.current?.windMph != null ? `${live.weather.current.windMph} mph` : 'Sample'} />
        <Metric icon={Droplets} label="Humidity" value={live.weather?.current?.humidity != null ? `${live.weather.current.humidity}%` : 'N/A'} />
        <Metric icon={Gauge} label="Pressure" value={live.weather?.current?.pressureMb ? `${live.weather.current.pressureMb} mb` : 'N/A'} />
      </div>
      <p className="live-summary">
        {live.weather?.current?.text || 'Use the location button to pull live National Weather Service data.'}
        {live.weather?.location?.city ? ` • ${live.weather.location.city}, ${live.weather.location.state}` : ''}
      </p>
      {selected.tideStation && (
        <div className="mini-live">
          <b>NOAA tide station: {selected.tideStationName || selected.tideStation}</b>
          <span>{nextTide ? `Next tide: ${nextTide.type} at ${nextTide.time}, ${nextTide.heightFeet} ft` : 'Tide data not loaded yet.'}</span>
        </div>
      )}
      {selected.usgsSite && (
        <div className="mini-live">
          <b>USGS river site: {live.usgs?.siteName || selected.usgsSite}</b>
          <span>{live.usgs?.dischargeCfs?.value ? `Flow: ${live.usgs.dischargeCfs.value} ${live.usgs.dischargeCfs.unit}` : 'Streamflow not loaded yet.'}</span>
          {live.usgs?.gageHeightFt?.value && <span>Gage height: {live.usgs.gageHeightFt.value} {live.usgs.gageHeightFt.unit}</span>}
        </div>
      )}
    </div>
  );
}

function FishingSpotMap({ body, selectedSpot, setSelectedSpot }) {
  const activeSpot = body.spots?.[selectedSpot] || body.spots?.[0];
  return (
    <div className="spot-map-wrap">
      <div className="section-title-row">
        <div>
          <h3>Where to fish on {body.name}</h3>
          <p>Tap a pin for timing, target species, and tactics.</p>
        </div>
        <Badge kind="dark">Spot-level map</Badge>
      </div>
      <div className={`spot-map ${body.type.toLowerCase()}`}>
        <div className="shore shore-left"></div>
        <div className="shore shore-right"></div>
        <div className="underwater-hump"></div>
        {body.type === 'River' && <div className="river-current"></div>}
        {['Ocean', 'Bay', 'Pier'].includes(body.type) && <div className="tide-label">Tide/current overlay</div>}
        {body.spots?.map((spot, index) => (
          <button
            key={spot.name}
            className={`map-pin ${spotTypeStyles[spot.type] || ''} ${selectedSpot === index ? 'active' : ''}`}
            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            onClick={() => setSelectedSpot(index)}
            aria-label={spot.name}
          />
        ))}
      </div>
      {activeSpot && (
        <div className="spot-detail">
          <div>
            <h4>{activeSpot.name}</h4>
            <p>Best time: {activeSpot.best} • Target: {activeSpot.target}</p>
          </div>
          <Badge kind="dark">{activeSpot.score}/100</Badge>
          <p className="tactic">{activeSpot.tactic}</p>
        </div>
      )}
      <div className="legend">
        {Object.entries(spotTypeStyles).map(([label, cls]) => <span key={label}><i className={cls}></i>{label}</span>)}
      </div>
    </div>
  );
}

function App() {
  const [selectedType, setSelectedType] = useState('All');
  const [target, setTarget] = useState('Any');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(4);
  const [selectedSpot, setSelectedSpot] = useState(0);
  const [locationLabel, setLocationLabel] = useState('Use my location');
  const [coords, setCoords] = useState(null);
  const [live, setLive] = useState({ loading: false, weather: null, tides: null, usgs: null, error: '' });
  const [catchLog, setCatchLog] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fishwindow-catches-live')) || []; } catch { return []; }
  });
  const [newCatch, setNewCatch] = useState('');

  useEffect(() => {
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('/service-worker.js').catch(() => {});
  }, []);

  useEffect(() => {
    localStorage.setItem('fishwindow-catches-live', JSON.stringify(catchLog));
  }, [catchLog]);

  const selectedBase = waterBodies.find(b => b.id === selectedId) || waterBodies[0];

  async function fetchJson(url) {
    const resp = await fetch(url);
    if (!resp.ok) {
      let msg = `Request failed: ${resp.status}`;
      try { msg = (await resp.json()).error || msg; } catch {}
      throw new Error(msg);
    }
    return resp.json();
  }

  async function loadLiveData(nextCoords = coords, body = selectedBase) {
    setLive(prev => ({ ...prev, loading: true, error: '' }));
    try {
      const calls = [];
      if (nextCoords) calls.push(fetchJson(`/api/weather?lat=${nextCoords.lat}&lon=${nextCoords.lon}`).then(data => ['weather', data]));
      if (body.tideStation) calls.push(fetchJson(`/api/tides?station=${body.tideStation}`).then(data => ['tides', data]));
      if (body.usgsSite) calls.push(fetchJson(`/api/usgs?site=${body.usgsSite}`).then(data => ['usgs', data]));

      const settled = await Promise.allSettled(calls);
      const next = { loading: false, weather: live.weather, tides: null, usgs: null, error: '' };
      const errors = [];

      settled.forEach(result => {
        if (result.status === 'fulfilled') {
          const [key, data] = result.value;
          next[key] = data;
        } else {
          errors.push(result.reason.message);
        }
      });
      if (errors.length) next.error = errors.join(' • ');
      setLive(next);
    } catch (err) {
      setLive(prev => ({ ...prev, loading: false, error: err.message || 'Live data failed' }));
    }
  }

  function useLocation() {
    if (!navigator.geolocation) {
      setLocationLabel('Location not supported');
      return;
    }
    setLocationLabel('Locating...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setCoords(next);
        setLocationLabel(`${next.lat.toFixed(3)}, ${next.lon.toFixed(3)}`);
        loadLiveData(next, selectedBase);
      },
      () => setLocationLabel('Location denied')
    );
  }

  useEffect(() => {
    loadLiveData(coords, selectedBase);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  const ranked = useMemo(() => waterBodies
    .filter((b) => selectedType === 'All' || b.type === selectedType)
    .filter((b) => `${b.name} ${b.type} ${b.species.join(' ')}`.toLowerCase().includes(query.toLowerCase()))
    .map((b) => ({ ...b, score: scoreWater(b, target, live) }))
    .sort((a, b) => b.score - a.score), [selectedType, target, query, live]);

  const selected = ranked.find((b) => b.id === selectedId) || ranked[0] || waterBodies[0];
  const selectedScore = scoreWater(selected, target, live);
  const bestNow = ranked[0] || selected;
  const activeSpot = selected.spots?.[selectedSpot] || selected.spots?.[0];

  const hourly = Array.from({ length: 10 }, (_, i) => {
    const hour = live.weather?.hourly?.[i];
    const label = hour ? new Date(hour.startTime).toLocaleTimeString([], { hour: 'numeric' }) : `${i + 5}h`;
    return { time: label, score: activityForHour(i, selected, live), forecast: hour?.shortForecast || '' };
  });
  const bestHour = [...hourly].sort((a, b) => b.score - a.score)[0];

  function addCatch() {
    if (!newCatch.trim()) return;
    setCatchLog([{ species: newCatch.trim(), place: selected.name, time: 'Just now', length: '—' }, ...catchLog]);
    setNewCatch('');
  }

  return (
    <main className="app">
      <header className="hero">
        <div className="brand"><div className="logo"><Fish size={28}/></div><div><h1>FishWindow Live</h1><p>Live weather, tides, flow, and spot guidance.</p></div></div>
        <button className="location-btn" onClick={useLocation}><Crosshair size={16}/>{locationLabel}</button>
      </header>

      <section className="grid top-grid">
        <div className="card hero-card">
          <div>
            <p className="eyebrow">Best nearby right now</p>
            <h2>{bestNow.name}</h2>
            <div className="badges">
              <Badge kind="peak">{bestNow.score >= 88 ? 'Peak' : bestNow.score >= 75 ? 'Great' : 'Good'} bite</Badge>
              <Badge><MapPin size={13}/>{bestNow.distance} mi</Badge>
              <Badge><Clock size={13}/>{bestNow.windows[0]}</Badge>
              <Badge kind="live"><Radio size={13}/>Live-adjusted</Badge>
            </div>
            <p className="summary">Fish the <b>{bestNow.bestZone}</b>. Likely catches: {bestNow.species.slice(0, 4).join(', ')}.</p>
          </div>
          <ScoreRing score={bestNow.score}/>
        </div>

        <LivePanel live={live} selected={selected} onRefresh={() => loadLiveData(coords, selected)} />
      </section>

      <section className="grid main-grid">
        <aside className="card finder">
          <h3><SlidersHorizontal size={18}/> Find water</h3>
          <label className="search"><Search size={16}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search lake, river, species..." /></label>
          <div className="chips">{WATER_TYPES.map((t) => <button key={t} className={selectedType === t ? 'active' : ''} onClick={() => setSelectedType(t)}>{t}</button>)}</div>
          <label className="select-label">Target species<select value={target} onChange={(e) => setTarget(e.target.value)}>{TARGETS.map((t) => <option key={t}>{t}</option>)}</select></label>
          <div className="water-list">
            {ranked.map((b) => (
              <button key={b.id} className={`water-row ${selected.id === b.id ? 'selected' : ''}`} onClick={() => { setSelectedId(b.id); setSelectedSpot(0); }}>
                <span><b>{b.name} {b.saved && <Star size={14} fill="currentColor"/>}</b><small>{b.type} • {b.distance} mi • {b.access}</small></span>
                <Badge kind={b.score >= 88 ? 'peak' : b.score >= 75 ? 'great' : ''}>{b.score}</Badge>
                <em>{b.windows[0]} • {b.species.slice(0, 3).join(', ')}</em>
                {(b.tideStation || b.usgsSite) && <em className="live-tag">Live {b.tideStation ? 'NOAA tides' : ''}{b.tideStation && b.usgsSite ? ' + ' : ''}{b.usgsSite ? 'USGS flow' : ''}</em>}
              </button>
            ))}
          </div>
        </aside>

        <section className="card detail">
          <div className="detail-head">
            <div><p className="eyebrow">Selected water</p><h2>{selected.name}</h2><p>{selected.notes}</p></div>
            <ScoreRing score={selectedScore}/>
          </div>

          <div className="metric-grid">
            <Metric icon={Waves} label="Water" value={selected.type}/>
            <Metric icon={Navigation} label="Best spot" value={activeSpot?.name || selected.bestZone}/>
            <Metric icon={Anchor} label="Live water" value={selected.tideStation ? (nextTidePrediction(live.tides)?.type || 'Tides') : selected.usgsSite ? (live.usgs?.dischargeCfs?.value ? `${live.usgs.dischargeCfs.value} cfs` : 'USGS flow') : 'N/A'}/>
            <Metric icon={Clock} label="Peak hour" value={bestHour.time}/>
          </div>

          <FishingSpotMap body={selected} selectedSpot={selectedSpot} setSelectedSpot={setSelectedSpot}/>

          <div className="hourly">
            <h3>Hourly fish activity for {activeSpot?.name || selected.name}</h3>
            {hourly.map((h) => <div className="bar-row" key={h.time} title={h.forecast}><span>{h.time}</span><div><i style={{width: `${h.score}%`}}></i></div><b>{h.score}</b></div>)}
          </div>

          <div className="info-grid">
            <div><h4>Likely catches</h4>{selected.species.map((s) => <Badge key={s} kind="fish">{s}</Badge>)}</div>
            <div><h4>Structure</h4>{selected.structure.map((s) => <Badge key={s}>{s}</Badge>)}</div>
            <div><h4>Recommended bait</h4>{selected.lures.map((s) => <Badge key={s} kind="bait">{s}</Badge>)}</div>
          </div>
        </section>
      </section>

      <section className="grid bottom-grid">
        <div className="card trip">
          <h3><CalendarDays size={18}/> Trip planner</h3>
          <div className="trip-box">
            <p>Recommended trip</p>
            <h2>Arrive at {selected.name} by {selected.windows[0].split('–')[0]}</h2>
            <p>Start at <b>{activeSpot?.name || selected.bestZone}</b>. Target <b>{activeSpot?.target || selected.species.slice(0, 2).join(' and ')}</b>. {activeSpot?.tactic}</p>
            <p className="muted">Live adjustment uses NWS weather, NOAA tides for coastal examples, and USGS streamflow for the river example.</p>
          </div>
        </div>

        <div className="card log">
          <h3><NotebookPen size={18}/> Catch log</h3>
          <div className="add-row"><input value={newCatch} onChange={(e) => setNewCatch(e.target.value)} placeholder="Log species..." /><button onClick={addCatch}><Plus size={18}/></button></div>
          {(catchLog.length ? catchLog : [{species:'Try logging your first catch', place:selected.name, time:'', length:''}]).map((c, i) => <div key={i} className="catch"><b>{c.species}</b><span>{c.place} {c.time ? `• ${c.time}` : ''}</span>{c.length && <small>Length: {c.length}</small>}</div>)}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
