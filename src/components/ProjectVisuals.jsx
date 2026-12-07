import { Activity, Building2, Languages, Mic, ShieldAlert, Workflow } from 'lucide-react';

export default function ProjectVisual({ type }) {
  if (type === 'thari') {
    return (
      <div className="relative h-48 w-full rounded-2xl bg-gradient-to-br from-[#031716] via-[#032F30] to-[#274D60]/70 border border-[#0A7075]/80 p-4 overflow-hidden flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-[#0C969C]/18 blur-2xl"
        />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#031716]/85 border border-[#0A7075]/80 text-[11px] font-medium text-[#D8EFF4]">
            <Languages className="w-3.5 h-3.5 text-[#0C969C]" />
            தமிழ் · EN Bilingual
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#274D60]/70 border border-[#0A7075] text-[11px] font-medium text-[#6BA3BE]">
            <Mic className="w-3.5 h-3.5 text-[#0C969C]" />
            Voice Assist
          </span>
        </div>

        {/* Conceptual Role & Workflow Nodes */}
        <div className="relative grid grid-cols-3 gap-2 my-2">
          {['Weavers', 'Masters', 'Admins'].map((role, index) => (
            <div
              key={role}
              className="rounded-xl bg-[#031716]/85 border border-[#0A7075]/80 px-2.5 py-2 text-center"
            >
              <Workflow
                className={`w-4 h-4 mx-auto mb-1 ${
                  index === 0
                    ? 'text-[#0C969C]'
                    : index === 1
                    ? 'text-[#6BA3BE]'
                    : 'text-[#D8EFF4]'
                }`}
              />
              <span className="text-[11px] font-semibold text-[#ECF7F8] block">{role}</span>
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between text-[11px] text-[#9EC3D2] pt-2 border-t border-[#274D60]/60">
          <span>Scheduling &amp; Pricing</span>
          <span className="text-[#6BA3BE] font-medium">Analytics · Payments</span>
        </div>
      </div>
    );
  }

  if (type === 'city-twin') {
    const bars = [44, 68, 56, 84, 62, 92, 74];
    return (
      <div className="relative h-48 w-full rounded-2xl bg-gradient-to-br from-[#031716] via-[#032F30] to-[#274D60]/70 border border-[#0A7075]/80 p-4 overflow-hidden flex flex-col justify-between">
        <div
          aria-hidden="true"
          className="absolute -left-8 -bottom-8 w-36 h-36 rounded-full bg-[#0C969C]/18 blur-2xl"
        />
        <div className="relative flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#031716]/85 border border-[#0A7075]/80 text-[11px] font-medium text-[#D8EFF4]">
            <Building2 className="w-3.5 h-3.5 text-[#0C969C]" />
            Urban Infrastructure
          </span>
          <span className="text-[11px] font-mono text-[#9EC3D2]">Digital Twin View</span>
        </div>

        {/* Conceptual Urban Telemetry Chart */}
        <div className="relative flex items-end justify-between gap-2 h-20 px-2 pt-2">
          {bars.map((height, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
              <div
                style={{ height: `${height}%` }}
                className="w-full rounded-t-md bg-gradient-to-t from-[#0A7075] via-[#0C969C] to-[#6BA3BE]"
              />
            </div>
          ))}
        </div>

        <div className="relative flex items-center justify-between text-[11px] text-[#9EC3D2] pt-2 border-t border-[#274D60]/60">
          <span>City Data Monitoring</span>
          <span className="text-[#6BA3BE] font-medium">Recharts · Tailwind</span>
        </div>
      </div>
    );
  }

  // Cybersecurity Attack Detection visual
  return (
    <div className="relative h-48 w-full rounded-2xl bg-gradient-to-br from-[#031716] via-[#032F30] to-[#274D60]/70 border border-[#0A7075]/80 p-4 overflow-hidden flex flex-col justify-between">
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 w-36 h-36 rounded-full bg-[#0C969C]/18 blur-2xl"
      />
      <div className="relative flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#031716]/85 border border-[#0A7075]/80 text-[11px] font-medium text-[#D8EFF4]">
          <ShieldAlert className="w-3.5 h-3.5 text-[#0C969C]" />
          Anomaly Detection
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#6BA3BE]">
          <Activity className="w-3.5 h-3.5 text-[#0C969C]" />
          ML Pipeline
        </span>
      </div>

      {/* Conceptual Anomaly & Classification Pipeline */}
      <svg
        viewBox="0 0 280 76"
        className="w-full h-20"
        role="img"
        aria-label="Conceptual anomaly detection visualization"
      >
        <path
          d="M10 56 Q 55 48, 90 52 T 165 44 T 215 18 T 270 48"
          fill="none"
          stroke="#0C969C"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="90" cy="52" r="3.5" fill="#6BA3BE" />
        <circle cx="165" cy="44" r="3.5" fill="#6BA3BE" />
        <circle cx="215" cy="18" r="6" fill="#0A7075" fillOpacity="0.6" stroke="#6BA3BE" strokeWidth="2" />
        <line x1="10" y1="66" x2="270" y2="66" stroke="#274D60" strokeWidth="1" strokeDasharray="3 3" />
      </svg>

      <div className="relative flex items-center justify-between text-[11px] text-[#9EC3D2] pt-2 border-t border-[#274D60]/60">
        <span>Isolation Forest · Random Forest</span>
        <span className="text-[#6BA3BE] font-medium">Decision Tree</span>
      </div>
    </div>
  );
}
