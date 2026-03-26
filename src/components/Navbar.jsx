export default function Navbar({ total_slots, available_slots, occupied_slots, filter_type, on_filter_change }) {
  const filter_options = ["all", "Motor", "Tricycle"]

  const filter_labels = {
    all: "Lahat",
    Motor: "Motor",
    Tricycle: "Tricycle",
  }

  return (
    <nav style={{
      background: "var(--color-panel)",
      borderBottom: "1px solid var(--color-border)",
      padding: "0.85rem 1.25rem",
    }}>
      <div style={{
        maxWidth: "1280px",
        margin: "0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "0.75rem",
      }}>
    
        <div style={{ fontWeight: 800, fontSize: "1.3rem", color: "var(--color-yellow)" }}>
          🚌 PARADAHAN
        </div>

        <div style={{ display: "flex", gap: "1rem", fontSize: "0.85rem", fontWeight: 600 }}>
          <span>Total: <strong>{total_slots}</strong></span>
          <span style={{ color: "var(--color-green)" }}>Libre: <strong>{available_slots}</strong></span>
          <span style={{ color: "var(--color-red)" }}>May Sasakyan: <strong>{occupied_slots}</strong></span>
        </div>

        <div style={{ display: "flex", gap: "0.4rem" }}>
          {filter_options.map((opt) => (
            <button
              key={opt}
              onClick={() => on_filter_change(opt)}
              style={{
                padding: "0.3rem 0.8rem",
                borderRadius: "6px",
                border: "2px solid",
                borderColor: filter_type === opt ? "var(--color-yellow)" : "var(--color-border)",
                background: filter_type === opt ? "rgba(245,197,24,0.15)" : "transparent",
                color: filter_type === opt ? "var(--color-yellow)" : "var(--color-muted)",
                fontWeight: 700,
                fontSize: "0.8rem",
                cursor: "pointer",
              }}
            >
              {filter_labels[opt]}
            </button>
          ))}
        </div>

      </div>
    </nav>
  )
}