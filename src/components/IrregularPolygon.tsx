import React, { useState, useRef, useEffect } from 'react';
import { RotateCcw, Check } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

export default function IrregularPolygon() {
  const [points, setPoints] = useState<Point[]>([]);
  const [isClosed, setIsClosed] = useState(false);
  const [mousePos, setMousePos] = useState<Point | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Handle click on SVG
  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (isClosed) return;

    const svg = svgRef.current;
    if (!svg) return;

    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if clicking near the first point to close
    if (points.length >= 3) {
      const firstPoint = points[0];
      const dist = Math.sqrt(Math.pow(x - firstPoint.x, 2) + Math.pow(y - firstPoint.y, 2));
      if (dist < 20) {
        setIsClosed(true);
        setMousePos(null);
        return;
      }
    }

    setPoints([...points, { x, y }]);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (isClosed) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => {
    setMousePos(null);
  };

  const reset = () => {
    setPoints([]);
    setIsClosed(false);
    setMousePos(null);
  };

  const closePolygon = () => {
    if (points.length >= 3) {
      setIsClosed(true);
      setMousePos(null);
    }
  };

  // Calculate polygon orientation (signed area)
  // Positive if counter-clockwise, negative if clockwise
  const getSignedArea = () => {
    let area = 0;
    for (let i = 0; i < points.length; i++) {
      const j = (i + 1) % points.length;
      area += points[i].x * points[j].y - points[j].x * points[i].y;
    }
    return area / 2;
  };

  // Calculate internal angles
  const calculateAngles = () => {
    if (!isClosed || points.length < 3) return [];

    const angles = [];
    let sumAngles1 = 0;
    let sumAngles2 = 0;

    for (let i = 0; i < points.length; i++) {
      const prev = points[(i - 1 + points.length) % points.length];
      const curr = points[i];
      const next = points[(i + 1) % points.length];

      const v1 = { x: prev.x - curr.x, y: prev.y - curr.y };
      const v2 = { x: next.x - curr.x, y: next.y - curr.y };

      // Angle between 0 and 180
      const dot = v1.x * v2.x + v1.y * v2.y;
      const det = v1.x * v2.y - v1.y * v2.x;
      let angleRad = Math.atan2(det, dot);
      
      if (angleRad < 0) angleRad += 2 * Math.PI;
      
      const angleDeg1 = (angleRad * 180) / Math.PI;
      const angleDeg2 = 360 - angleDeg1;

      sumAngles1 += angleDeg1;
      sumAngles2 += angleDeg2;

      angles.push({
        deg1: angleDeg1,
        deg2: angleDeg2,
        rad1: angleRad,
        rad2: 2 * Math.PI - angleRad,
        vertex: curr,
        prev,
        next
      });
    }

    const expectedSum = (points.length - 2) * 180;
    
    // Determine which set of angles is the internal one
    // Allow a small margin of error for floating point arithmetic
    const useSet1 = Math.abs(sumAngles1 - expectedSum) < Math.abs(sumAngles2 - expectedSum);

    return angles.map(a => ({
      deg: useSet1 ? a.deg1 : a.deg2,
      rad: useSet1 ? a.rad1 : a.rad2,
      vertex: a.vertex,
      prev: a.prev,
      next: a.next,
      isSet1: useSet1
    }));
  };

  const angles = calculateAngles();
  const sumAngles = angles.reduce((sum, a) => sum + a.deg, 0);
  const expectedSum = (points.length - 2) * 180;

  return (
    <div className="flex flex-col h-full p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Polígono Irregular</h2>
          <p className="text-slate-600">
            {!isClosed 
              ? "Haz clic en el lienzo para añadir vértices. Haz clic en el primer punto para cerrar."
              : "Polígono cerrado. Se muestran los ángulos internos."}
          </p>
        </div>
        <div className="flex gap-3">
          {!isClosed && points.length >= 3 && (
            <button
              onClick={closePolygon}
              className="flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium"
            >
              <Check className="w-4 h-4 mr-2" />
              Cerrar Polígono
            </button>
          )}
          <button
            onClick={reset}
            className="flex items-center px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors font-medium"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reiniciar
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 flex-grow">
        {/* Canvas */}
        <div className="w-full md:w-3/4 bg-white rounded-xl border-2 border-slate-200 shadow-inner relative overflow-hidden cursor-crosshair min-h-[400px]">
          <svg
            ref={svgRef}
            className="w-full h-full absolute inset-0"
            onClick={handleSvgClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Grid background (GeoGebra style) */}
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Draw lines between points */}
            {points.length > 0 && (
              <polyline
                points={points.map(p => `${p.x},${p.y}`).join(' ')}
                fill={isClosed ? "rgba(99, 102, 241, 0.2)" : "none"}
                stroke="#4f46e5"
                strokeWidth="3"
                strokeLinejoin="round"
              />
            )}

            {/* Draw line to mouse if not closed */}
            {!isClosed && points.length > 0 && mousePos && (
              <line
                x1={points[points.length - 1].x}
                y1={points[points.length - 1].y}
                x2={mousePos.x}
                y2={mousePos.y}
                stroke="#94a3b8"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
            )}

            {/* Draw closing line if closed */}
            {isClosed && points.length > 2 && (
              <line
                x1={points[points.length - 1].x}
                y1={points[points.length - 1].y}
                x2={points[0].x}
                y2={points[0].y}
                stroke="#4f46e5"
                strokeWidth="3"
              />
            )}

            {/* Draw Angles */}
            {isClosed && angles.map((angleData, i) => {
              const { vertex, prev, next, rad, deg, isSet1 } = angleData as any;
              
              // Draw arc
              const arcRadius = 30;
              
              // Angles for the arc
              const anglePrev = Math.atan2(prev.y - vertex.y, prev.x - vertex.x);
              const angleNext = Math.atan2(next.y - vertex.y, next.x - vertex.x);
              
              const startX = vertex.x + arcRadius * Math.cos(anglePrev);
              const startY = vertex.y + arcRadius * Math.sin(anglePrev);
              const endX = vertex.x + arcRadius * Math.cos(angleNext);
              const endY = vertex.y + arcRadius * Math.sin(angleNext);
              
              // Large arc flag if angle > 180
              const largeArcFlag = deg > 180 ? 1 : 0;
              
              // Sweep flag determines direction.
              // If we used set1, the angle was calculated from prev to next (counter-clockwise in math, clockwise in SVG).
              // So sweepFlag is 1. If we used set2, it's the other way around.
              const sweepFlag = isSet1 ? 1 : 0;

              // Bisector for text
              let bisector = (anglePrev + angleNext) / 2;
              
              // We need to ensure the bisector points inside the angle we are drawing.
              // The angle from anglePrev to angleNext.
              // If we are drawing the reflex angle, we might need to add PI.
              // Let's just use the midpoint of the arc.
              let startAngle = anglePrev;
              let endAngle = angleNext;
              
              if (isSet1) {
                if (endAngle < startAngle) endAngle += 2 * Math.PI;
              } else {
                if (startAngle < endAngle) startAngle += 2 * Math.PI;
              }
              
              bisector = (startAngle + endAngle) / 2;

              const textDist = arcRadius + 20;
              const textX = vertex.x + textDist * Math.cos(bisector);
              const textY = vertex.y + textDist * Math.sin(bisector);

              return (
                <g key={`angle-${i}`}>
                  <path
                    d={`M ${startX} ${startY} A ${arcRadius} ${arcRadius} 0 ${largeArcFlag} ${sweepFlag} ${endX} ${endY}`}
                    fill="rgba(16, 185, 129, 0.2)"
                    stroke="#10b981"
                    strokeWidth="2"
                  />
                  <text
                    x={textX}
                    y={textY}
                    fontSize="12"
                    fontWeight="bold"
                    fill="#047857"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="select-none pointer-events-none"
                  >
                    {deg.toFixed(1)}°
                  </text>
                </g>
              );
            })}

            {/* Draw points */}
            {points.map((p, i) => (
              <g key={`point-${i}`}>
                {/* Highlight first point if ready to close */}
                {!isClosed && i === 0 && points.length >= 3 && (
                  <circle cx={p.x} cy={p.y} r="12" fill="rgba(16, 185, 129, 0.3)" className="animate-pulse" />
                )}
                <circle
                  cx={p.x}
                  cy={p.y}
                  r="6"
                  fill={i === 0 ? "#ef4444" : "#4f46e5"}
                  stroke="#fff"
                  strokeWidth="2"
                />
                <text
                  x={p.x + 10}
                  y={p.y - 10}
                  fontSize="14"
                  fontWeight="bold"
                  fill="#334155"
                  className="select-none pointer-events-none"
                >
                  {String.fromCharCode(65 + i)}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Info Panel */}
        <div className="w-full md:w-1/4 flex flex-col gap-4">
          <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100">
            <h3 className="text-lg font-bold text-indigo-900 mb-3">Información</h3>
            <div className="space-y-2 text-sm text-indigo-800">
              <p><strong>Vértices:</strong> {points.length}</p>
              <p><strong>Lados:</strong> {isClosed ? points.length : Math.max(0, points.length - 1)}</p>
              {isClosed && (
                <>
                  <div className="h-px bg-indigo-200 my-2"></div>
                  <p><strong>Suma de ángulos:</strong> <br/><span className="text-xl font-bold text-indigo-600">{Math.round(sumAngles)}°</span></p>
                  <p className="text-xs text-indigo-500">Teórico: {expectedSum}°</p>
                </>
              )}
            </div>
          </div>

          {isClosed && (
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex-grow overflow-y-auto">
              <h3 className="text-lg font-bold text-slate-800 mb-3">Ángulos</h3>
              <ul className="space-y-2">
                {angles.map((a, i) => (
                  <li key={i} className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-md border-b border-slate-100 last:border-0">
                    <span className="font-bold text-slate-700">∠{String.fromCharCode(65 + i)}</span>
                    <span className="text-emerald-600 font-medium">{a.deg.toFixed(2)}°</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
