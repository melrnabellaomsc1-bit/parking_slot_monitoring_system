export default function Slotsummary({ slots }) {
  const total = slots.length
  const available = slots.filter((s) => s.status === "available").length
  const reserved = slots.filter((s) => s.status === "reserved").length
  const occupied = slots.filter((s) => s.status === "occupied").length

  const card_style = (color) => ({
    background: "var(--color-card)",
    border: "1px solid var(--color-border)",
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    textAlign: "center",
    flex: "1 1 100px",
  })

  return (
    <section style={{
      background: "var(--color-panel)",
      border: "1px solid var(--color-border)",
      borderRadius: "12px",
      padding: "1.25rem",
      marginBottom: "1.5rem",
    }}>
      <h2 style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--color-muted)", marginBottom: "1rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
        📊 Summary slot
      </h2>

      <div className="flex flex-wrap gap-3">
        <div style={card_style()}>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--color-muted)" }}>{total}</div>
          <div style={{ fontSize: "0.7rem", color: "var(--color-muted)", textTransform: "uppercase" }}>Kabuuan</div>
        </div>
        <div style={card_style()}>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--color-green)" }}>{available}</div>
          <div style={{ fontSize: "0.7rem", color: "var(--color-muted)", textTransform: "uppercase" }}>Libre</div>
        </div>
        <div style={card_style()}>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--color-yellow)" }}>{reserved}</div>
          <div style={{ fontSize: "0.7rem", color: "var(--color-muted)", textTransform: "uppercase" }}>Naireserba</div>
        </div>
        <div style={card_style()}>
          <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--color-red)" }}>{occupied}</div>
          <div style={{ fontSize: "0.7rem", color: "var(--color-muted)", textTransform: "uppercase" }}>May Sasakyan</div>
        </div>
      </div>
    </section>
  )
}