import { useState, useEffect, useRef } from 'react';

export default function RegularPolygon() {
  const [sides, setSides] = useState<number>(5);
  const svgRef = useRef<SVGSVGElement>(null);

  const sumAngles = (sides - 2) * 180;
  const singleAngle = sumAngles / sides;
  const totalDiagonals = (sides * (sides - 3)) / 2;
  const vertexDiagonals = sides - 3;

  const polygonNames: Record<number, string> = {
    4: 'Cuadrado',
    5: 'Pentágono',
    6: 'Hexágono',
    7: 'Heptágono',
    8: 'Octágono',
    9: 'Eneágono',
    10: 'Decágono',
    11: 'Endecágono',
    12: 'Dodecágono',
    13: 'Tridecágono',
    14: 'Tetradecágono',
    15: 'Pentadecágono',
    16: 'Hexadecágono',
    17: 'Heptadecágono',
    18: 'Octadecágono',
    19: 'Eneadecágono',
    20: 'Icoságono',
  };

  // Generate polygon points
  const generatePolygon = () => {
    const size = 300;
    const center = size / 2;
    const radius = size * 0.4;
    const points = [];
    
    for (let i = 0; i < sides; i++) {
      // Start from top (-Math.PI / 2)
      const angle = (i * 2 * Math.PI) / sides - Math.PI / 2;
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      points.push({ x, y, angle });
    }
    return { points, center, radius };
  };

  const { points, center, radius } = generatePolygon();
  const pointsString = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div className="flex flex-col md:flex-row h-full p-6 gap-8 overflow-y-auto">
      {/* Controls and Info */}
      <div className="w-full md:w-1/3 flex flex-col gap-6">
        <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
          <h2 className="text-xl font-bold text-indigo-900 mb-4">Configuración</h2>
          
          <div className="mb-4">
            <label htmlFor="sides" className="block text-sm font-medium text-indigo-800 mb-2">
              Número de lados: <span className="font-bold text-indigo-600 text-lg">{sides}</span>
            </label>
            <input
              type="range"
              id="sides"
              min="4"
              max="20"
              value={sides}
              onChange={(e) => setSides(parseInt(e.target.value))}
              className="w-full h-2 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-indigo-500 mt-1">
              <span>4</span>
              <span>20</span>
            </div>
          </div>
          
          <div className="mt-2">
            <select
              value={sides}
              onChange={(e) => setSides(parseInt(e.target.value))}
              className="w-full p-2 border border-indigo-200 rounded-md bg-white text-indigo-900 focus:ring-indigo-500 focus:border-indigo-500"
            >
              {Object.entries(polygonNames).map(([num, name]) => (
                <option key={num} value={num}>
                  {name} ({num} lados)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex-grow">
          <h2 className="text-xl font-bold text-slate-800 mb-4">Cálculos</h2>
          
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-sm text-blue-800 font-medium">Suma de ángulos internos</p>
              <p className="text-2xl font-bold text-blue-600">{sumAngles}°</p>
              <p className="text-xs text-blue-500 mt-1">Fórmula: (n - 2) × 180°</p>
            </div>
            
            <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-100">
              <p className="text-sm text-emerald-800 font-medium">Cada ángulo interno</p>
              <p className="text-2xl font-bold text-emerald-600">{singleAngle.toFixed(1)}°</p>
              <p className="text-xs text-emerald-500 mt-1">Fórmula: Suma / n</p>
            </div>
            
            <div className="p-3 bg-purple-50 rounded-lg border border-purple-100">
              <p className="text-sm text-purple-800 font-medium">Diagonales totales</p>
              <p className="text-2xl font-bold text-purple-600">{totalDiagonals}</p>
              <p className="text-xs text-purple-500 mt-1">Fórmula: n(n - 3) / 2</p>
            </div>
            
            <div className="p-3 bg-amber-50 rounded-lg border border-amber-100">
              <p className="text-sm text-amber-800 font-medium">Diagonales desde un vértice</p>
              <p className="text-2xl font-bold text-amber-600">{vertexDiagonals}</p>
              <p className="text-xs text-amber-500 mt-1">Fórmula: n - 3</p>
            </div>
          </div>
        </div>
      </div>

      {/* Visualization */}
      <div className="w-full md:w-2/3 flex flex-col items-center justify-center bg-slate-50 rounded-xl border border-slate-200 p-4 min-h-[400px]">
        <h2 className="text-2xl font-bold text-slate-700 mb-6">{polygonNames[sides]}</h2>
        
        <div className="relative w-full max-w-[500px] aspect-square">
          <svg
            ref={svgRef}
            viewBox="0 0 300 300"
            className="w-full h-full drop-shadow-md"
          >
            {/* Draw diagonals from the first vertex (index 0) */}
            {points.map((p, i) => {
              if (i > 1 && i < sides - 1) {
                return (
                  <line
                    key={`diag-${i}`}
                    x1={points[0].x}
                    y1={points[0].y}
                    x2={p.x}
                    y2={p.y}
                    stroke="#f59e0b" // amber-500
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    opacity="0.6"
                  />
                );
              }
              return null;
            })}

            {/* Draw Polygon */}
            <polygon
              points={pointsString}
              fill="#e0e7ff" // indigo-100
              stroke="#4f46e5" // indigo-600
              strokeWidth="3"
              strokeLinejoin="round"
            />

            {/* Draw Angles */}
            {points.map((p, i) => {
              // Calculate angle arc
              const prev = points[(i - 1 + sides) % sides];
              const next = points[(i + 1) % sides];
              
              // Angle of the lines
              const anglePrev = Math.atan2(prev.y - p.y, prev.x - p.x);
              const angleNext = Math.atan2(next.y - p.y, next.x - p.x);
              
              // Draw an arc for the angle
              const arcRadius = 25;
              const startX = p.x + arcRadius * Math.cos(anglePrev);
              const startY = p.y + arcRadius * Math.sin(anglePrev);
              const endX = p.x + arcRadius * Math.cos(angleNext);
              const endY = p.y + arcRadius * Math.sin(angleNext);
              
              // For regular polygons, the internal angle is always < 180
              // But SVG arc sweep flag depends on the drawing direction
              // Since we draw clockwise, the interior is on the right
              
              // Determine if large arc flag is needed (angle > 180)
              // For regular polygons, internal angle is always < 180
              const largeArcFlag = 0;
              // Sweep flag: 1 for clockwise, 0 for counter-clockwise
              const sweepFlag = 1;

              // Text position (bisector)
              let bisector = (anglePrev + angleNext) / 2;
              // Ensure bisector points inward
              // Cross product to check orientation
              const cross = (prev.x - p.x) * (next.y - p.y) - (prev.y - p.y) * (next.x - p.x);
              if (cross < 0) {
                // Adjust bisector if it points outward
                // Actually, for regular polygon centered at origin, inward is towards center
                bisector = Math.atan2(center - p.y, center - p.x);
              } else {
                 bisector = Math.atan2(center - p.y, center - p.x);
              }

              const textDist = arcRadius + 15;
              const textX = p.x + textDist * Math.cos(bisector);
              const textY = p.y + textDist * Math.sin(bisector);

              return (
                <g key={`angle-${i}`}>
                  <path
                    d={`M ${startX} ${startY} A ${arcRadius} ${arcRadius} 0 ${largeArcFlag} ${sweepFlag} ${endX} ${endY}`}
                    fill="none"
                    stroke="#10b981" // emerald-500
                    strokeWidth="2"
                  />
                  {/* Only show text for a few angles if there are too many sides, to avoid clutter */}
                  {(sides <= 10 || i % 2 === 0) && (
                    <text
                      x={textX}
                      y={textY}
                      fontSize="10"
                      fontWeight="bold"
                      fill="#047857" // emerald-700
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      {Math.round(singleAngle)}°
                    </text>
                  )}
                  {/* Vertex point */}
                  <circle cx={p.x} cy={p.y} r="4" fill="#4f46e5" />
                </g>
              );
            })}
          </svg>
        </div>
        <p className="text-slate-500 mt-4 text-center max-w-md">
          Las líneas punteadas naranjas muestran las diagonales que salen desde un solo vértice.
        </p>
      </div>
    </div>
  );
}
