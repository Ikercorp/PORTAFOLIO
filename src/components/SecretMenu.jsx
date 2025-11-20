// src/components/SecretMenu.jsx
import React, { useState } from "react";

export default function SecretMenu({ onClose }) {
  const [screen, setScreen] = useState("menu"); // "menu" | "about" | "projects" | {projectId}
  const [projectDetail, setProjectDetail] = useState(null);

  const projects = [
    {
      id: "pagina",
      title: "Página de mi salón",
      desc:
        "Página de administración y presentación del proyecto escolar. Fue creada para gestionar personas y mostrar un panel con estilo oscuro y controles.",
      path: "/pagina-salon/index.html",
    },
    {
      id: "escapa",
      title: "Escapa del Payaso",
      desc:
        "Juego de escape/evitación. Controlas al jugador y debes evitar enemigos — diseñado para practicar movimiento, colisiones y lógica de juego.",
      path: "/escapa/index.html",
    },
    {
      id: "tictactoe",
      title: "Tic Tac Toe",
      desc:
        "Versión personalizable del clásico Tic Tac Toe desarrollado por IKER SÁNCHEZ. Permite cambiar tamaño del tablero y tiene un easter-egg en el centro.",
      path: "/tictactoe/index.html",
    },
  ];

  return (
    <div style={styles.overlay}>
      <div style={styles.panel}>
        <div style={styles.header}>
          <h2 style={{ margin: 0 }}>SECRETO — MENÚ</h2>
          <button style={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        {screen === "menu" && (
          <div style={styles.menu}>
            <p style={{ color: "#9fdfff" }}>Selecciona una opción</p>
            <div style={styles.menuButtons}>
              <button style={styles.mainBtn} onClick={() => setScreen("about")}>
                ABOUT ME
              </button>
              <button
                style={styles.mainBtn}
                onClick={() => setScreen("projects")}
              >
                PROJECTS
              </button>
            </div>
          </div>
        )}

        {screen === "about" && (
          <div style={styles.content}>
            <button style={styles.back} onClick={() => setScreen("menu")}>
              ← Volver
            </button>

            <div style={styles.aboutWrap}>
              <div style={styles.photoWrap}>
                <img
                  src="/foto_reki.jpeg"
                  alt="Iker"
                  style={{ width: 180, height: 240, objectFit: "cover", borderRadius: 12, border: "2px solid #0ff" }}
                />
              </div>

              <div style={styles.info}>
                <h3 style={{ marginTop: 0 }}>IKER EMANUEL SANCHEZ GALLEGO</h3>
                <p style={{ margin: "6px 0" }}>Edad: 21</p>
                <p style={{ margin: "6px 0" }}>
                  Carrera: Ingeniería de Tecnología de Software
                </p>
                <p style={{ marginTop: 12, fontWeight: 700, color: "#9fdfff" }}>
                  Proyecto: Portafolio
                </p>
                <p style={{ marginTop: 10, color: "#cde" }}>
                  "Optimicen el presente; diseñen lo imposible. El rigor de su código forjará el mañana."
                </p>
              </div>
            </div>
          </div>
        )}

        {screen === "projects" && (
          <div style={styles.content}>
            <button style={styles.back} onClick={() => setScreen("menu")}>
              ← Volver
            </button>

            <h3>Proyectos creados por IKER</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
              {projects.map((p) => (
                <div key={p.id} style={styles.projectCard}>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: 16 }}>{p.title}</strong>
                    <p style={{ margin: "6px 0", color: "#cfe" }}>{p.desc}</p>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <button
                      style={styles.smallBtn}
                      onClick={() => {
                        setProjectDetail(p);
                        setScreen("projectDetail");
                      }}
                    >
                      Ver
                    </button>

                    <a
                      href={p.path}
                      target="_blank"
                      rel="noreferrer"
                      style={{ textDecoration: "none" }}
                    >
                      <button style={styles.smallBtn}>Abrir</button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {screen === "projectDetail" && projectDetail && (
          <div style={styles.content}>
            <button style={styles.back} onClick={() => setScreen("projects")}>
              ← Volver
            </button>

            <h3>{projectDetail.title}</h3>
            <p style={{ color: "#cfe" }}>{projectDetail.desc}</p>
            <div style={{ marginTop: 12 }}>
              <a href={projectDetail.path} target="_blank" rel="noreferrer">
                <button style={styles.mainBtn}>Abrir proyecto</button>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(2,6,23,0.75)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
    padding: 20,
  },
  panel: {
    width: "min(920px, 96%)",
    maxHeight: "92vh",
    overflow: "auto",
    background: "linear-gradient(180deg,#02131a,#001827)",
    borderRadius: 14,
    border: "2px solid rgba(0,200,255,0.12)",
    padding: 20,
    color: "#e6f9ff",
    boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
    position: "relative",
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  closeBtn: {
    background: "transparent",
    border: "1px solid #0ff",
    color: "#0ff",
    padding: "6px 10px",
    borderRadius: 8,
    cursor: "pointer",
  },
  menu: { paddingTop: 20, textAlign: "center" },
  menuButtons: { display: "flex", gap: 18, justifyContent: "center", marginTop: 14 },
  mainBtn: {
    background: "#007ea7",
    border: "1px solid #00d4ff",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: 10,
    fontWeight: 700,
    cursor: "pointer",
  },
  content: { marginTop: 14 },
  back: {
    background: "transparent",
    border: "none",
    color: "#9fdfff",
    cursor: "pointer",
    marginBottom: 8,
    fontSize: 14,
  },
  aboutWrap: { display: "flex", gap: 20, alignItems: "center", marginTop: 12 },
  photoWrap: {},
  info: { flex: 1, textAlign: "left" },
  projectCard: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    padding: 12,
    background: "rgba(255,255,255,0.03)",
    borderRadius: 10,
    border: "1px solid rgba(0,200,255,0.06)",
  },
  smallBtn: {
    background: "transparent",
    border: "1px solid #00d4ff",
    color: "#00d4ff",
    padding: "8px 10px",
    borderRadius: 8,
    cursor: "pointer",
  },
};
