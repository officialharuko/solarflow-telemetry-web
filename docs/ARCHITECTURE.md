# SolarFlow Telemetry Architecture

## Component Hierarchy

- `App.jsx`: Owns the rolling 24-sample telemetry buffer (`samples`), streaming interval (`1500ms`), DC load state, derived KPIs (`estDailyKwh`, `estSavings`), and CSV export.
- `components/PowerChart.jsx`: Pure presentational SVG polyline/polygon renderer mapped from `(index, watts)` into SVG viewBox coordinates.

## Connecting to Hardware (ESP32 / ESP-IDF)

To replace the built-in simulator with live ESP32 data, swap the `setInterval` generator in `App.jsx` with a `fetch("/api/telemetry")` poller or a `WebSocket` listener returning JSON payloads of `{ watts, voltage, current, batterySoc }`.
