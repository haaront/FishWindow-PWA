# FishWindow Live PWA

This is the next prototype version with live public data.

## Live data included

- Browser geolocation
- National Weather Service weather and hourly forecast through `/api/weather`
- NOAA CO-OPS tide predictions through `/api/tides`
- USGS instantaneous streamflow/gage readings through `/api/usgs`
- Bite scores and hourly activity adjust from live weather/tide/flow data
- Catch log saved locally in the browser

## Important limitation

The app still uses a curated/sample list of fishable waters and spot pins. Live data now adjusts the recommendations, but it does not yet discover every pond, lake, river, or ocean spot automatically. That requires a map/waterbody database such as OpenStreetMap/Overpass, Mapbox, Google Maps, or a paid places/geospatial source.

## Deploy to Vercel

This version includes `api/` serverless functions, so Vercel is the recommended host.

1. Unzip this folder.
2. Create a GitHub repo, for example `fishwindow-live-pwa`.
3. Upload all files and folders.
4. Go to Vercel.
5. Import the GitHub repo.
6. Use:
   - Framework preset: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
7. Deploy.

## Run locally

The frontend can run with:

```bash
npm install
npm run dev
```

However, the `/api/*` live endpoints are designed for Vercel serverless functions. For full local API testing, install Vercel CLI and run:

```bash
npm install -g vercel
vercel dev
```

## Use on iPhone

1. Deploy it to Vercel.
2. Open the Vercel URL in Safari.
3. Tap Share.
4. Tap Add to Home Screen.
5. Open FishWindow like an app.

## Next real upgrades

1. Add Mapbox or Google Maps.
2. Add real waterbody search near the user's GPS location.
3. Add a database for custom saved spots.
4. Add species-by-region data.
5. Add a real waterbody detail page.
6. Add user accounts only if you want cloud sync across devices.
