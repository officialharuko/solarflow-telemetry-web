# SolarFlow Telemetry Web

A responsive **React 18 + Tailwind CSS** telemetry web dashboard for monitoring solar PV generation, battery state-of-charge (SoC), estimated daily energy savings, and DC load switching.

## Screenshot & UI Walkthrough

![SolarFlow Telemetry Web Screenshot](./docs/screenshot.png)

- **Header Controls**: Pause/resume the live telemetry stream (`Stream: Live`), toggle the simulated DC load (`DC Load: ON/OFF`), or export the rolling telemetry buffer to CSV.
- **KPI Summary Cards**: Displays real-time PV power (`W`), panel voltage/current (`V` / `A`), LiFePO4 battery SoC (`%`), estimated daily yield (`kWh`), and daily electricity savings (`₱`).
- **Live SVG Harvest Trend & Log Table**: Renders a responsive SVG area chart of recent wattage samples alongside a timestamped telemetry log table.

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI Framework | React 18 (Hooks) |
| Styling | Tailwind CSS 3 + PostCSS |
| Data Visualization | Custom Responsive SVG Area Chart |
| Build Tool | Vite 6 |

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
