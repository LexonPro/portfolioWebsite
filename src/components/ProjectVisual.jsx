import React from 'react';

/**
 * Architectural drafting SVG plates using the charcoal, graphite, off-white,
 * and muted sage (#A3B18A) palette. Zero purple, neon, or raster bloat.
 */
const ProjectVisual = ({ visualKey, className = '' }) => {
  return (
    <div
      className={`relative w-full h-full bg-[#14171A] overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      {visualKey === 'circular-match' && (
        <svg viewBox="0 0 560 300" className="w-full h-full" fill="none">
          <circle cx="280" cy="150" r="106" stroke="#303638" strokeWidth="1.2" strokeDasharray="4 6" />
          <circle cx="280" cy="150" r="68" stroke="#303638" strokeWidth="1.2" />
          <line x1="174" y1="150" x2="386" y2="150" stroke="#303638" strokeWidth="1" />
          <line x1="280" y1="44" x2="280" y2="256" stroke="#303638" strokeWidth="1" />
          <path d="M210 108 L280 150 L350 108 M210 192 L280 150 L350 192" stroke="#A3B18A" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="280" cy="150" r="18" fill="#1D2125" stroke="#A3B18A" strokeWidth="1.5" />
          <circle cx="210" cy="108" r="8" fill="#171A1D" stroke="#F2F2EF" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="350" cy="108" r="8" fill="#171A1D" stroke="#F2F2EF" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle cx="210" cy="192" r="8" fill="#171A1D" stroke="#8A9293" strokeWidth="1.2" />
          <circle cx="350" cy="192" r="8" fill="#171A1D" stroke="#8A9293" strokeWidth="1.2" />
          <text x="24" y="34" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            Plate 01 · Flagship slot · pending repository
          </text>
          <text x="24" y="276" fill="#777F80" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            Reserved for verified architecture diagram
          </text>
        </svg>
      )}

      {visualKey === 'cropiq' && (
        <svg viewBox="0 0 560 300" className="w-full h-full" fill="none">
          <rect x="28" y="48" width="136" height="204" rx="8" fill="#171A1D" stroke="#303638" />
          <text x="44" y="74" fill="#A3B18A" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">Inputs</text>
          {['N / P / K', 'Temperature', 'Humidity', 'Soil pH', 'Rainfall', 'Leaf image'].map((item, i) => (
            <g key={item}>
              <rect x="44" y={90 + i * 24} width="104" height="17" rx="4" fill="#1D2125" />
              <text x="52" y={102 + i * 24} fill="#F2F2EF" fillOpacity="0.85" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">{item}</text>
            </g>
          ))}
          <path d="M164 114 L208 114 M164 196 L208 196" stroke="#A3B18A" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="208" y="70" width="160" height="78" rx="8" fill="#171A1D" stroke="#A3B18A" strokeOpacity="0.55" />
          <text x="224" y="96" fill="#A3B18A" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">Random Forest</text>
          <text x="224" y="116" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">POST /predict</text>
          <text x="224" y="132" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9">300 trees · depth 12</text>

          <rect x="208" y="164" width="160" height="78" rx="8" fill="#171A1D" stroke="#303638" />
          <text x="224" y="190" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">ResNet-18</text>
          <text x="224" y="210" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">POST /predict-disease</text>
          <text x="224" y="226" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9">38 PlantVillage classes</text>

          <path d="M368 109 L408 150 M368 203 L408 150" stroke="#303638" strokeWidth="1.2" />
          <rect x="408" y="96" width="124" height="108" rx="8" fill="#171A1D" stroke="#303638" />
          <text x="424" y="122" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">FastAPI</text>
          <text x="424" y="144" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">Crop advice</text>
          <text x="424" y="162" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">Fertilizer</text>
          <text x="424" y="180" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">Water and prices</text>
          <text x="28" y="28" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="10">Plate 02 · CropIQ pipeline</text>
        </svg>
      )}

      {visualKey === 'datarace' && (
        <svg viewBox="0 0 480 300" className="w-full h-full" fill="none">
          <rect x="24" y="38" width="432" height="224" rx="8" fill="#171A1D" stroke="#303638" />
          <text x="44" y="66" fill="#C4B07E" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">G0 lost update · DSG cycle</text>
          <text x="366" y="66" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="10">k ≤ 2 DPOR</text>
          <line x1="44" y1="80" x2="436" y2="80" stroke="#303638" />

          <text x="44" y="126" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="11">T1</text>
          <line x1="72" y1="122" x2="430" y2="122" stroke="#303638" strokeWidth="1.5" />
          <rect x="86" y="106" width="76" height="32" rx="6" fill="#1D2125" stroke="#464E51" />
          <text x="98" y="126" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">R(x)=100</text>
          <rect x="234" y="106" width="76" height="32" rx="6" fill="#1D2125" stroke="#A3B18A" strokeOpacity="0.65" />
          <text x="248" y="126" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">W(x)=60</text>
          <rect x="334" y="106" width="72" height="32" rx="6" fill="#1D2125" stroke="#303638" />
          <text x="350" y="126" fill="#A3B18A" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">COMMIT</text>

          <text x="44" y="192" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="11">T2</text>
          <line x1="72" y1="188" x2="430" y2="188" stroke="#303638" strokeWidth="1.5" />
          <rect x="148" y="172" width="76" height="32" rx="6" fill="#1D2125" stroke="#464E51" />
          <text x="160" y="192" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">R(x)=100</text>
          <rect x="298" y="172" width="76" height="32" rx="6" fill="#1D2125" stroke="#C4B07E" strokeOpacity="0.8" />
          <text x="312" y="192" fill="#C4B07E" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">W(x)=50</text>

          <path d="M162 138 C186 156, 266 156, 298 176" stroke="#C4B07E" strokeWidth="1.3" strokeDasharray="4 3" />
          <text x="202" y="158" fill="#C4B07E" fontFamily="IBM Plex Mono, monospace" fontSize="9">rw / ww cycle</text>

          <rect x="44" y="222" width="392" height="24" rx="5" fill="#101214" stroke="#303638" />
          <text x="58" y="238" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            ddmin → minimal counterexample (4 ops)
          </text>
          <text x="24" y="26" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="10">Plate 03 · DataRace trace</text>
        </svg>
      )}

      {visualKey === 'career-compass' && (
        <svg viewBox="0 0 560 300" className="w-full h-full" fill="none">
          <rect x="28" y="44" width="148" height="212" rx="8" fill="#171A1D" stroke="#303638" />
          <text x="46" y="72" fill="#A3B18A" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">Resume parse</text>
          <rect x="46" y="88" width="112" height="8" rx="3" fill="#2A3034" />
          <rect x="46" y="106" width="90" height="7" rx="3" fill="#24292D" />
          <rect x="46" y="122" width="104" height="7" rx="3" fill="#24292D" />
          <rect x="46" y="148" width="112" height="36" rx="6" fill="#1D2125" stroke="#A3B18A" strokeOpacity="0.5" />
          <text x="58" y="170" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">spaCy + TF-IDF</text>
          <rect x="46" y="198" width="112" height="36" rx="6" fill="#1D2125" stroke="#303638" />
          <text x="58" y="220" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">Skill-gap map</text>

          <line x1="176" y1="150" x2="210" y2="150" stroke="#A3B18A" strokeOpacity="0.65" strokeWidth="1.2" />

          <rect x="210" y="44" width="322" height="98" rx="8" fill="#171A1D" stroke="#303638" />
          <text x="230" y="70" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">Application pipeline</text>
          {['Saved', 'Applied', 'Assess', 'Interview', 'Offer'].map((stage, i) => (
            <g key={stage}>
              <rect
                x={230 + i * 58}
                y="88"
                width="50"
                height="36"
                rx="5"
                fill="#1D2125"
                stroke={i === 3 ? '#A3B18A' : '#303638'}
              />
              <text
                x={235 + i * 58}
                y="110"
                fill={i === 3 ? '#A3B18A' : '#A4AAA9'}
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8"
              >
                {stage}
              </text>
            </g>
          ))}

          <rect x="210" y="158" width="322" height="98" rx="8" fill="#171A1D" stroke="#303638" />
          <text x="230" y="184" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">Core modules</text>
          {['scrypt + RBAC', 'CSRF & CSP', 'SSRF guard', 'SQLite migrations'].map((tag, i) => (
            <g key={tag}>
              <rect
                x={230 + (i % 2) * 144}
                y={198 + Math.floor(i / 2) * 26}
                width="134"
                height="20"
                rx="4"
                fill="#1D2125"
              />
              <text
                x={240 + (i % 2) * 144}
                y={211 + Math.floor(i / 2) * 26}
                fill="#A4AAA9"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="8.8"
              >
                {tag}
              </text>
            </g>
          ))}
          <text x="28" y="26" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="10">Plate 04 · Career Compass</text>
        </svg>
      )}

      {visualKey === 'shine-group' && (
        <svg viewBox="0 0 480 240" className="w-full h-full" fill="none">
          <rect x="24" y="34" width="132" height="106" rx="7" fill="#171A1D" stroke="#303638" />
          <rect x="174" y="34" width="132" height="106" rx="7" fill="#171A1D" stroke="#A3B18A" strokeOpacity="0.55" />
          <rect x="324" y="34" width="132" height="106" rx="7" fill="#171A1D" stroke="#303638" />
          <text x="42" y="68" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="11">Education</text>
          <text x="42" y="92" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">Course catalog</text>
          <text x="192" y="68" fill="#A3B18A" fontFamily="IBM Plex Mono, monospace" fontSize="11">Ventures</text>
          <text x="192" y="92" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">Solar estimator</text>
          <text x="342" y="68" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="11">Security</text>
          <text x="342" y="92" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">Service booking</text>
          <rect x="24" y="158" width="432" height="48" rx="7" fill="#171A1D" stroke="#303638" />
          <text x="44" y="186" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            Express · MongoDB · HttpOnly JWT · RBAC admin portal
          </text>
        </svg>
      )}

      {visualKey === 'nebula' && (
        <svg viewBox="0 0 480 240" className="w-full h-full" fill="none">
          <rect x="24" y="26" width="432" height="188" rx="8" fill="#171A1D" stroke="#303638" />
          <text x="44" y="54" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            Local-first habit matrix · Supabase RLS
          </text>
          {Array.from({ length: 4 }).map((_, row) =>
            Array.from({ length: 14 }).map((__, col) => {
              const active = (row * 7 + col * 3) % 5 !== 0;
              return (
                <rect
                  key={`${row}-${col}`}
                  x={44 + col * 28}
                  y={74 + row * 30}
                  width="20"
                  height="20"
                  rx="4"
                  fill={active ? '#A3B18A' : '#101214'}
                  fillOpacity={active ? 0.25 + ((row + col) % 4) * 0.22 : 1}
                  stroke={active ? 'none' : '#262C2E'}
                />
              );
            })
          )}
        </svg>
      )}

      {visualKey === 'spendiq' && (
        <svg viewBox="0 0 480 240" className="w-full h-full" fill="none">
          <rect x="164" y="18" width="152" height="204" rx="16" fill="#171A1D" stroke="#303638" strokeWidth="1.5" />
          <rect x="180" y="42" width="120" height="72" rx="7" fill="#101214" stroke="#262C2E" />
          <polyline
            points="190,98 208,82 228,88 248,66 268,74 290,54"
            stroke="#A3B18A"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="180" y="128" width="120" height="14" rx="3" fill="#1D2125" />
          <rect x="180" y="150" width="94" height="14" rx="3" fill="#1D2125" />
          <text x="192" y="198" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">
            Flutter · SQLite
          </text>
        </svg>
      )}

      {visualKey === 'cpu-scheduler' && (
        <svg viewBox="0 0 480 240" className="w-full h-full" fill="none">
          <rect x="24" y="30" width="432" height="180" rx="8" fill="#171A1D" stroke="#303638" />
          <text x="44" y="58" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="10">
            Gantt timeline · FCFS / SJF / Round Robin
          </text>
          <rect x="44" y="88" width="84" height="36" rx="5" fill="#A3B18A" fillOpacity="0.22" stroke="#A3B18A" />
          <rect x="136" y="88" width="60" height="36" rx="5" fill="#1D2125" stroke="#464E51" />
          <rect x="204" y="88" width="104" height="36" rx="5" fill="#A3B18A" fillOpacity="0.14" stroke="#6E7B5E" />
          <rect x="316" y="88" width="118" height="36" rx="5" fill="#1D2125" stroke="#303638" />
          <text x="76" y="110" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">P1</text>
          <text x="157" y="110" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">P2</text>
          <text x="248" y="110" fill="#F2F2EF" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">P3</text>
          <text x="366" y="110" fill="#A4AAA9" fontFamily="IBM Plex Mono, monospace" fontSize="10.5">P4</text>
          <line x1="44" y1="150" x2="434" y2="150" stroke="#303638" />
          <text x="44" y="174" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">t=0</text>
          <text x="134" y="174" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">t=4</text>
          <text x="202" y="174" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">t=7</text>
          <text x="314" y="174" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">t=12</text>
          <text x="404" y="174" fill="#8A9293" fontFamily="IBM Plex Mono, monospace" fontSize="9.5">t=18</text>
        </svg>
      )}
    </div>
  );
};

export default ProjectVisual;
