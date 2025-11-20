export default function CaminoMenu({ onStart }) {
  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        background: "#000",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "2rem" }}>
        CAMINO DE DISEÑO WEB DE IKER SANCHEZ
      </h1>

      <button
        onClick={onStart}
        style={{
          padding: "15px 40px",
          fontSize: "1.5rem",
          background: "cyan",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        START
      </button>
    </div>
  );
}
