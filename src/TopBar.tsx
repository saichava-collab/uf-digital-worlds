// src/TopBar.tsx
import React from "react";

export function TopBar({
  model, setModel,
  temperature, setTemperature,
  system, setSystem,
}: {
  model: string;
  setModel: (v: string) => void;
  temperature: number;
  setTemperature: (v: number) => void;
  system: string;
  setSystem: (v: string) => void;
}) {
  return (
    <header className="navbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
      {/* Left brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{
          fontWeight: 700,
          backgroundImage: "linear-gradient(90deg, #1d4ed8, #f97316)", /* blue → orange */
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent"
        }}>
          UF WORLDS GPT
        </span>
      </div>

      {/* Right controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <label style={{ fontSize: 12, opacity: 0.8 }}>Model</label>
        <select
          value={model}
          onChange={(e) => setModel(e.target.value)}
          style={{ padding: "6px 8px", borderRadius: 8 }}
        >
          <option value="gpt-4o-mini">gpt-4o-mini</option>
          <option value="gpt-4o">gpt-4o</option>
          <option value="claude-3.5-sonnet">claude-3.5-sonnet</option>
          <option value="llama-3.1-70b">llama-3.1-70b</option>
        </select>

        <label style={{ fontSize: 12, opacity: 0.8, marginLeft: 8 }}>Temp</label>
        <input
          type="range"
          min={0}
          max={2}
          step={0.1}
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          style={{ width: 120 }}
        />
        <span style={{ width: 28, textAlign: "right", fontSize: 12, opacity: 0.8 }}>
          {temperature.toFixed(1)}
        </span>

        <textarea
          placeholder="System prompt / role"
          value={system}
          onChange={(e) => setSystem(e.target.value)}
          style={{ height: 36, minWidth: 260, width: 360, maxWidth: 520, padding: "6px 8px", borderRadius: 8, resize: "vertical" }}
        />
      </div>
    </header>
  );
}
