import { BookOpen, Triangle, Square, Hexagon, CircleDashed, Ruler, Calculator } from 'lucide-react';

export default function Theory() {
  return (
    <div className="flex flex-col h-full overflow-y-auto p-8 md:p-12 bg-slate-50">
      <div className="max-w-6xl mx-auto w-full space-y-16 pb-16">
        
        {/* Intro */}
        <section className="text-center space-y-6">
          <h2 className="text-5xl md:text-6xl font-extrabold text-indigo-900 tracking-tight">
            Teoría de Polígonos
          </h2>
          <p className="text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
            Aprende los conceptos fundamentales sobre los polígonos, sus elementos y cómo calcular sus propiedades matemáticas.
          </p>
        </section>

        {/* Conceptos Básicos */}
        <section className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-blue-100 text-blue-600 rounded-xl">
              <BookOpen className="w-10 h-10" />
            </div>
            <h3 className="text-4xl font-bold text-slate-800">Conceptos Básicos</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="text-2xl font-bold text-indigo-700 mb-3">¿Qué es un Polígono?</h4>
                <p className="text-xl text-slate-700 leading-relaxed">
                  Un polígono es una figura geométrica plana, cerrada, formada por segmentos de línea recta consecutivos que no se cruzan entre sí.
                </p>
              </div>
              
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="text-2xl font-bold text-indigo-700 mb-3">Lados y Vértices</h4>
                <ul className="list-disc list-inside text-xl text-slate-700 space-y-3">
                  <li><strong>Lados:</strong> Son los segmentos de recta que forman el contorno del polígono.</li>
                  <li><strong>Vértice:</strong> Es el punto donde se unen dos lados consecutivos.</li>
                </ul>
              </div>
              
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="text-2xl font-bold text-indigo-700 mb-3">¿Qué es un Ángulo?</h4>
                <p className="text-xl text-slate-700 leading-relaxed">
                  Es la abertura formada por dos lados consecutivos que se encuentran en un vértice. Los <strong>ángulos internos</strong> están dentro del polígono.
                </p>
              </div>
            </div>
            
            <div className="flex items-center justify-center bg-indigo-50 rounded-2xl p-8 border border-indigo-100">
              <svg viewBox="0 0 200 200" className="w-full max-w-[400px]">
                <polygon points="100,20 180,80 150,170 50,170 20,80" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="4" />
                {/* Vertices */}
                <circle cx="100" cy="20" r="6" fill="#ef4444" />
                <circle cx="180" cy="80" r="6" fill="#ef4444" />
                <circle cx="150" cy="170" r="6" fill="#ef4444" />
                <circle cx="50" cy="170" r="6" fill="#ef4444" />
                <circle cx="20" cy="80" r="6" fill="#ef4444" />
                {/* Labels */}
                <text x="100" y="10" fontSize="16" fontWeight="bold" fill="#ef4444" textAnchor="middle">Vértice</text>
                <text x="175" y="130" fontSize="16" fontWeight="bold" fill="#4f46e5">Lado</text>
                {/* Angle */}
                <path d="M 40 140 A 30 30 0 0 0 75 170" fill="none" stroke="#10b981" strokeWidth="3" />
                <text x="65" y="150" fontSize="14" fontWeight="bold" fill="#10b981">Ángulo</text>
              </svg>
            </div>
          </div>
        </section>

        {/* Regular vs Irregular */}
        <section className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-emerald-100 text-emerald-600 rounded-xl">
              <Hexagon className="w-10 h-10" />
            </div>
            <h3 className="text-4xl font-bold text-slate-800">Regular vs Irregular</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-emerald-50 p-8 rounded-2xl border border-emerald-100 text-center">
              <h4 className="text-3xl font-bold text-emerald-800 mb-6">Polígono Regular</h4>
              <svg viewBox="0 0 100 100" className="w-48 h-48 mx-auto mb-6">
                <polygon points="50,10 90,38 75,85 25,85 10,38" fill="#d1fae5" stroke="#059669" strokeWidth="3" />
              </svg>
              <p className="text-xl text-emerald-900 leading-relaxed">
                Todos sus lados miden lo mismo y todos sus ángulos internos son iguales (equilátero y equiángulo).
              </p>
            </div>
            
            <div className="bg-amber-50 p-8 rounded-2xl border border-amber-100 text-center">
              <h4 className="text-3xl font-bold text-amber-800 mb-6">Polígono Irregular</h4>
              <svg viewBox="0 0 100 100" className="w-48 h-48 mx-auto mb-6">
                <polygon points="50,10 95,60 60,90 10,70 20,30" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
              </svg>
              <p className="text-xl text-amber-900 leading-relaxed">
                Sus lados tienen diferentes medidas y sus ángulos internos son distintos.
              </p>
            </div>
          </div>
        </section>

        {/* Fórmulas y Cálculos */}
        <section className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-purple-100 text-purple-600 rounded-xl">
              <Calculator className="w-10 h-10" />
            </div>
            <h3 className="text-4xl font-bold text-slate-800">Fórmulas y Cálculos</h3>
          </div>
          
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row gap-10 items-center bg-purple-50 p-8 rounded-2xl border border-purple-100">
              <div className="flex-1">
                <h4 className="text-3xl font-bold text-purple-900 mb-4">Suma de Ángulos Internos</h4>
                <p className="text-xl text-purple-800 mb-4 leading-relaxed">
                  La suma de los ángulos internos de cualquier polígono de <strong>n</strong> lados se calcula con la fórmula:
                </p>
                <div className="bg-white px-6 py-4 rounded-xl inline-block font-mono text-3xl font-bold text-purple-700 border border-purple-200 shadow-sm">
                  S = (n - 2) × 180°
                </div>
                <p className="text-xl text-purple-800 mt-6 leading-relaxed">
                  <strong>¿Por qué?</strong> Porque cualquier polígono se puede dividir en <strong>(n - 2)</strong> triángulos trazando diagonales desde un solo vértice. Como cada triángulo suma 180°, multiplicamos esa cantidad por 180°.
                </p>
              </div>
              <div className="w-64 h-64 flex-shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <polygon points="50,10 90,38 75,85 25,85 10,38" fill="#f3e8ff" stroke="#9333ea" strokeWidth="2" />
                  <line x1="50" y1="10" x2="75" y2="85" stroke="#a855f7" strokeWidth="2" strokeDasharray="4" />
                  <line x1="50" y1="10" x2="25" y2="85" stroke="#a855f7" strokeWidth="2" strokeDasharray="4" />
                  <text x="50" y="55" fontSize="12" fill="#7e22ce" textAnchor="middle">3 triángulos</text>
                  <text x="50" y="70" fontSize="10" fill="#7e22ce" textAnchor="middle">(5 lados - 2)</text>
                </svg>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <h4 className="text-2xl font-bold text-slate-800 mb-4">Diagonales desde un Vértice</h4>
                <p className="text-xl text-slate-600 mb-6 leading-relaxed">
                  Una diagonal es una línea que une dos vértices no consecutivos. Desde un solo vértice se pueden trazar:
                </p>
                <div className="bg-white px-6 py-3 rounded-xl inline-block font-mono text-2xl font-bold text-slate-700 border border-slate-200">
                  d = n - 3
                </div>
              </div>
              
              <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
                <h4 className="text-2xl font-bold text-slate-800 mb-4">Diagonales Totales</h4>
                <p className="text-xl text-slate-600 mb-6 leading-relaxed">
                  El número total de diagonales que se pueden trazar en todo el polígono es:
                </p>
                <div className="bg-white px-6 py-3 rounded-xl inline-block font-mono text-2xl font-bold text-slate-700 border border-slate-200">
                  D = n(n - 3) / 2
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Área y Perímetro */}
        <section className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-rose-100 text-rose-600 rounded-xl">
              <Ruler className="w-10 h-10" />
            </div>
            <h3 className="text-4xl font-bold text-slate-800">Área y Perímetro</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="flex flex-col items-center text-center space-y-5">
              <CircleDashed className="w-24 h-24 text-rose-500" />
              <h4 className="text-3xl font-bold text-rose-900">Perímetro</h4>
              <p className="text-xl text-slate-700 leading-relaxed">
                Es la suma de las longitudes de todos los lados del polígono. Representa la medida del contorno.
              </p>
              <div className="bg-rose-50 px-6 py-4 rounded-xl font-mono text-2xl font-bold text-rose-700 border border-rose-100 w-full">
                P = L₁ + L₂ + ... + Lₙ
              </div>
            </div>
            
            <div className="flex flex-col items-center text-center space-y-5">
              <Square className="w-24 h-24 text-rose-500" fill="#ffe4e6" />
              <h4 className="text-3xl font-bold text-rose-900">Área</h4>
              <p className="text-xl text-slate-700 leading-relaxed">
                Es la medida de la superficie o espacio interior que encierra el polígono.
              </p>
              <p className="text-lg text-slate-500 bg-slate-50 p-4 rounded-xl border border-slate-100 w-full">
                Para polígonos regulares:<br/>
                <strong className="text-xl text-slate-700 mt-2 block">Área = (Perímetro × Apotema) / 2</strong>
              </p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
