import { useEffect, useState } from "react";
import PowerChart from "./components/PowerChart.jsx";

const RATE_PER_KWH = 12.5; // PHP / kWh estimate

function createSample(prevWatts, loadOn) {
  const delta = (Math.random() - 0.46) * 28;
  const watts = Math.max(25, Math.min(340, prevWatts + delta));
  const voltage = Number((18.2 + (watts / 340) * 3.4).toFixed(2));
  const current = Number((watts / voltage).toFixed(2));
  const batterySoc = Number((loadOn ? 78.4 + Math.random() * 2 : 84.5 + Math.random() * 2).toFixed(1));
  return {
    ts: new Date().toLocaleTimeString(),
    watts: Number(watts.toFixed(1)),
    voltage,
    current,
    batterySoc
  };
}

export default function App() {
  const [streaming, setStreaming] = useState(true);
  const [loadOn, setLoadOn] = useState(true);
  const [samples, setSamples] = useState(() => {
    const initial = [];
    let w = 165;
    for (let i = 0; i < 18; i += 1) {
      const s = createSample(w, true);
      w = s.watts;
      initial.push(s);
    }
    return initial;
  });

  useEffect(() => {
    if (!streaming) return undefined;
    const id = setInterval(() => {
      setSamples((prev) => {
        const last = prev[prev.length - 1];
        const next = createSample(last.watts, loadOn);
        return [...prev.slice(-23), next];
      });
    }, 1500);
    return () => clearInterval(id);
  }, [streaming, loadOn]);

  const latest = samples[samples.length - 1];
  const avgWatts = samples.reduce((sum, s) => sum + s.watts, 0) / samples.length;
  const estDailyKwh = (avgWatts * 6.5) / 1000;
  const estSavings = estDailyKwh * RATE_PER_KWH;

  function exportCsv() {
    const header = "timestamp,watts,voltage,current,battery_soc\n";
    const rows = samples
      .map((s) => `${s.ts},${s.watts},${s.voltage},${s.current},${s.batterySoc}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "solarflow-telemetry.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">SolarFlow Telemetry Web</h1>
            <p className="text-sm text-slate-400">
              Live PV Harvest, Battery SoC &amp; DC Load Monitor
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStreaming((v) => !v)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
                streaming
                  ? "bg-emerald-600/20 border-emerald-500 text-emerald-300"
                  : "bg-slate-800 border-slate-700 text-slate-300"
              }`}
            >
              {streaming ? "Stream: Live" : "Stream: Paused"}
            </button>
            <button
              type="button"
              onClick={() => setLoadOn((v) => !v)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold border ${
                loadOn
                  ? "bg-sky-600/20 border-sky-500 text-sky-300"
                  : "bg-slate-800 border-slate-700 text-slate-300"
              }`}
            >
              DC Load: {loadOn ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-800 border border-slate-700 hover:border-sky-500"
            >
              Export CSV
            </button>
          </div>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
            <p className="text-xs uppercase text-slate-400">PV Power</p>
            <p className="text-3xl font-bold text-sky-400 mt-1">{latest.watts} W</p>
            <p className="text-xs text-slate-400 mt-1">
              {latest.voltage} V · {latest.current} A
            </p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
            <p className="text-xs uppercase text-slate-400">Battery SoC</p>
            <p className="text-3xl font-bold text-emerald-400 mt-1">{latest.batterySoc}%</p>
            <p className="text-xs text-slate-400 mt-1">12V LiFePO4 Bank</p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
            <p className="text-xs uppercase text-slate-400">Est. Daily Yield</p>
            <p className="text-3xl font-bold text-amber-400 mt-1">
              {estDailyKwh.toFixed(2)} kWh
            </p>
            <p className="text-xs text-slate-400 mt-1">6.5 peak sun hours</p>
          </div>

          <div className="rounded-xl bg-slate-900 border border-slate-800 p-4">
            <p className="text-xs uppercase text-slate-400">Est. Daily Savings</p>
            <p className="text-3xl font-bold text-violet-400 mt-1">
              ₱{estSavings.toFixed(2)}
            </p>
            <p className="text-xs text-slate-400 mt-1">@ ₱{RATE_PER_KWH}/kWh</p>
          </div>
        </section>

        <section className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold">Live Solar Harvest Trend (Watts)</h2>
            <span className="text-xs text-slate-400">Last {samples.length} samples</span>
          </div>
          <PowerChart samples={samples} />
        </section>

        <section className="rounded-xl bg-slate-900 border border-slate-800 p-5">
          <h2 className="text-base font-semibold mb-3">Recent Telemetry Log</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs uppercase text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-2 pr-4">Timestamp</th>
                  <th className="py-2 pr-4">Power (W)</th>
                  <th className="py-2 pr-4">Voltage (V)</th>
                  <th className="py-2 pr-4">Current (A)</th>
                  <th className="py-2">Battery (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {[...samples].reverse().slice(0, 6).map((row, idx) => (
                  <tr key={`${row.ts}-${idx}`}>
                    <td className="py-2 pr-4 font-mono text-xs text-slate-300">{row.ts}</td>
                    <td className="py-2 pr-4">{row.watts}</td>
                    <td className="py-2 pr-4">{row.voltage}</td>
                    <td className="py-2 pr-4">{row.current}</td>
                    <td className="py-2">{row.batterySoc}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
