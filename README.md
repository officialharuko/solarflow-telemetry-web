# SolarFlow Telemetry Web

A responsive **React 18 + Tailwind CSS** telemetry web dashboard for monitoring solar PV generation, battery state-of-charge (SoC), estimated daily energy savings, and DC load switching.


## Screenshot

![SolarFlow Telemetry Web Screenshot](./docs/screenshot.png)

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | React 18 (Hooks) |
| Styling | Tailwind CSS 3 + PostCSS |
| Data Visualization | Custom Responsive SVG Area Chart |
| Build Tool | Vite 6 |

## Features

- **Real-Time Telemetry Stream** with pause/resume control
- **DC Load Toggle** reflecting load draw impact on battery SoC
- **Live SVG Area Chart** scaling dynamically to recent wattage samples
- **Yield & Savings Estimator** computing daily kWh and PHP cost savings
- **CSV Export** for spreadsheet or lab report analysis

## Project Structure

```text
solarflow-telemetry-web/
├── docs/
│   └── ARCHITECTURE.md
├── src/
│   ├── components/
│   │   └── PowerChart.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Documentation

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the telemetry data pipeline and ESP32/WebSocket integration notes.
