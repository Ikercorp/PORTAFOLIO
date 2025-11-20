import { useEffect } from "react";

export default function CaminoCarretera({ onSelect }) {
  // Animación estilo Matrix
  useEffect(() => {
    const canvas = document.getElementById("matrixCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const letters = "01";
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    function draw() {
      ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#00ff41";
      ctx.font = `${fontSize}px monospace`;

      drops.forEach((y, i) => {
        const char = letters[Math.floor(Math.random() * letters.length)];
        ctx.fillText(char, i * fontSize, y * fontSize);

        if (y * fontSize > canvas.height && Math.random() > 0.975)
          drops[i] = 0;

        drops[i]++;
      });
    }

    const interval = setInterval(draw, 40);

    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="carretera-container">
      <canvas id="matrixCanvas" className="matrix-bg"></canvas>

      {/* CAMINO */}
      <div className="carretera-linea"></div>

      {/* CARTEL 1 - IZQUIERDA */}
      <div className="cartel cartel-left" style={{ top: "500px" }}
        onClick={() => onSelect("tictactoe")}>
        TicTacToe
      </div>

      {/* CARTEL 2 - DERECHA */}
      <div className="cartel cartel-right" style={{ top: "1200px" }}
        onClick={() => onSelect("escapa")}>
        Escapa
      </div>

      {/* CARTEL 3 - IZQUIERDA */}
      <div className="cartel cartel-left" style={{ top: "1900px" }}
        onClick={() => onSelect("pagina")}>
        Página Salón
      </div>

      {/* EASTER EGG MUY LEJOS */}
      <div className="easter-egg" style={{ top: "2800px" }}
        onClick={() => onSelect("secreto")}>
        ?
      </div>

      {/* === ESTILOS INTERNOS (TODO EN EL MISMO ARCHIVO) === */}
      <style>{`
        .matrix-bg {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -2;
          background: black;
        }

        .carretera-container {
          width: 100%;
          height: 3200px;
          position: relative;
          overflow-x: hidden;
        }

        .carretera-linea {
          position: absolute;
          left: 50%;
          width: 10px;
          height: 3200px;
          background: repeating-linear-gradient(
            to bottom,
            #00ff41 0px,
            #00ff41 40px,
            transparent 40px,
            transparent 80px
          );
          transform: translateX(-50%);
          box-shadow: 0 0 12px #00ff41;
        }

        .cartel {
          position: absolute;
          width: 220px;
          padding: 20px;
          background: rgba(0, 50, 0, 0.8);
          border: 2px solid #00ff41;
          color: #00ff41;
          font-family: monospace;
          font-size: 1.4rem;
          text-align: center;
          cursor: pointer;
          border-radius: 10px;
          transition: 0.3s;
        }

        .cartel:hover {
          background: rgba(0, 100, 0, 0.9);
          transform: scale(1.15);
          box-shadow: 0 0 20px #00ff41;
        }

        .cartel-left { left: 10%; }
        .cartel-right { right: 10%; }

        .easter-egg {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          font-size: 3.5rem;
          color: #8c00ffff;
          cursor: pointer;
          text-shadow: 0 0 15px #00ff41;
          transition: 0.3s;
        }

        .easter-egg:hover {
          transform: translateX(-50%) scale(1.5);
        }
      `}</style>
    </div>
  );
}
