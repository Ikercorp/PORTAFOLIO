import { useState } from "react";
import CaminoCarretera from "./components/CaminoCarretera";
import TicTacToe from "./components/TicTacToe/TicTacToe";
import SecretMenu from "./components/SecretMenu"; // <-- importamos

export default function App() {
  const [pantalla, setPantalla] = useState("menu");
  const [mostrarSecreto, setMostrarSecreto] = useState(false); // <-- estado para menú secreto

  const abrirVentanaPublic = (ruta) => {
    window.location.href = ruta;
  };

  return (
    <div style={{ width: "100%", minHeight: "100vh" }}>

      {/* ========================
            MENÚ INICIAL
      ========================== */}
      {pantalla === "menu" && (
        <div style={menuStyle}>
          <h1 style={{ fontSize: "3rem", color: "cyan", textShadow: "0 0 15px cyan" }}>
            CAMINO DE DISEÑO WEB
          </h1>

          <button
            style={btnStart}
            onClick={() => setPantalla("carretera")}
          >
            Entrar al Camino
          </button>
        </div>
      )}

      {/* ========================
            CARRETERA
      ========================== */}
      {pantalla === "carretera" && (
        <CaminoCarretera
          onSelect={(key) => {
            if (key === "tictactoe") setPantalla("tictactoe");
            if (key === "escapa") abrirVentanaPublic("/escapa/index.html");
            if (key === "pagina") abrirVentanaPublic("/pagina-salon/index.html");

            if (key === "menu") setPantalla("menu"); 
            if (key === "secreto") setMostrarSecreto(true); // <-- aquí se abre el menú secreto
          }}
        />
      )}

      {/* ========================
            TICTACTOE
      ========================== */}
      {pantalla === "tictactoe" && (
        <div>
          <button onClick={() => setPantalla("carretera")} style={btnBack}>
            Volver
          </button>
          <TicTacToe />
        </div>
      )}

      {/* ========================
            MENÚ SECRETO
      ========================== */}
      {mostrarSecreto && (
        <SecretMenu onClose={() => setMostrarSecreto(false)} />
      )}
    </div>
  );
}

const btnBack = {
  padding: "10px 20px",
  margin: "20px",
  border: "2px solid cyan",
  background: "transparent",
  color: "cyan",
  cursor: "pointer",
  fontSize: "1.2rem",
};

const menuStyle = {
  width: "100%",
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  background: "black",
};

const btnStart = {
  marginTop: "40px",
  padding: "15px 40px",
  fontSize: "1.6rem",
  color: "cyan",
  border: "2px solid cyan",
  background: "transparent",
  cursor: "pointer",
  borderRadius: "10px",
  textShadow: "0 0 10px cyan",
};
