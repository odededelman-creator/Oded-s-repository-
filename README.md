# Passage Weather Planner

Live route forecast for a motor-boat passage from Hong Kong to the Philippines (Subic Bay,
Manila, San Fernando). It shows wind, gusts, waves, swell, rain and pressure for the time you
reach each section of the route, plus reefs and navigational warnings along the way.

- Open `index.html` through GitHub Pages. Forecasts load live in the browser from
  [Open-Meteo](https://open-meteo.com) (ECMWF IFS, NOAA GFS, DWD ICON, Open-Meteo Marine).
- The hazard list (reefs, NAVPHIL warnings, ReCAAP anchorage robberies, payao advisory) is
  fixed in the page and was checked on 28 Nov 2026.
- Routing: finds the best path across the open-sea section for the forecast (balanced, most
  comfortable or fastest), keeping clear of land, reefs and warning areas. It uses a weather grid
  of about 45 nm and a simplified coastline, so check the track on a real chart.
- Boat model: an editable speed and fuel curve (default: estimates for an Iliad 53F), speed lost
  in head seas, and a sea-comfort rating from wave height, period and direction.
- Not for navigation. Check official forecasts and warnings (PAGASA, JTWC, Hong Kong
  Observatory, NAMRIA) before departure.

This branch holds only the planner; the repository's other branch is unrelated.
