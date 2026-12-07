import React from 'react';

/**
 * Componente: GrainBackground (§7 — Atmosfera Visual Tátil)
 * ---------------------------------------------------------
 * - Ruído de filme PNG Base64 (128px × 128px, repetido, mix-blend-multiply)
 *   animado via @keyframes noise em 2s steps(4) infinite (zero SVG feTurbulence).
 * - Iluminação volumétrica sutil: 2 orbes gigantes (55vw) nos cantos opostos
 *   pulsando lentamente em 8s e 10s.
 */
const GrainBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 z-[-1] pointer-events-none w-full h-full overflow-hidden bg-paper"
      aria-hidden="true"
    >
      {/* Orbe volumétrico superior esquerdo (pulso de 8s) */}
      <div
        className="absolute -top-[18vw] -left-[15vw] w-[55vw] h-[55vw] rounded-full blur-[120px] md:blur-[180px] bg-black opacity-[0.045] animate-orb-8s"
      />

      {/* Orbe volumétrico inferior direito (pulso de 10s) */}
      <div
        className="absolute -bottom-[20vw] -right-[15vw] w-[58vw] h-[58vw] rounded-full blur-[120px] md:blur-[180px] bg-black opacity-[0.05] animate-orb-10s"
      />

      {/* Grão de película (PNG Base64 128x128 com steps(4) infinite) */}
      <div
        className="absolute -inset-[10%] w-[120%] h-[120%] opacity-[0.045] mix-blend-multiply animate-film-grain"
        style={{
          backgroundImage: `url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAGFBMVEUAAAA5OTkAAABMTExERERmZmYzMzMyMjJ4VX6iAAAACHRSTlMAM8xr/gAAAAlwSFlzAAALEwAACxMBAJqcGAAAAWRJREFUOMuVlDtuhDYQhW9QJkJtlzgVqLxAFmClQXaVnjvglmtwnwOYm7WJc1T56f4zGu8L2/hH4wF+8z0e7zLg6/WfPv14/3f78fd+2x/7w7Xf9qfr4/35+Pz+6/P7r/X5/vD8ej8fD9Xg8HI/Hw/FwPBwPx8PxcDwcD8fD8XA8HA/Hw/FwPBwPx8PxcDwcD8fD8XA8HA/Hw/FwPBwPx8PxcDwcD8fD8XA8HI/Hw/FwPBwPx8PxcDwcD8fD8XA8HA/Hw/FwPBwPx8PxcDwcD8fD8XA8HI/Hw/FwPBwPx8PxcDwcD8fD8XA8HI/Hw/FwPBwPx8PxcDwcD8fD8XA8HI/Hw/FwPBwPx8PxcDwcD8fD8XA8HI/Hw/FwPBwPx8PxcDwcD8fD8XA8HI/Hw/FwPBwPx8PxcDwcD8fD8XA8HI/Hw/FwPBwPx8PxcDwcD8fD8XA8HI/Hw/FwPBwPx8PxcDwcj/8BvV8j83d06X8AAAAASUVORK5CYII=")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px 128px',
        }}
      />
    </div>
  );
};

export default GrainBackground;