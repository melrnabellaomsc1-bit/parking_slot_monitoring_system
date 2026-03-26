import Slotcard from "./slotcard.jsx"

export default function Parkinggrid({ slots, on_select_slot, on_release_slot }) {
  return (
    <section>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
        <h2 style={{ fontSize: "1.2rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Mga Slot ng Paradahan
        </h2>
        <span style={{ fontSize: "0.75rem", color: "var(--color-muted)", fontWeight: 600 }}>
          {slots.length} slot{slots.length !== 1 ? "s" : ""}
        </span>
      </div>

      {slots.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "3rem",
          color: "var(--color-muted)",
          background: "var(--color-card)",
          borderRadius: "12px",
          border: "2px dashed var(--color-border)",
        }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔍</div>
          <div style={{ fontWeight: 700 }}>Walang slot para sa filter na ito.</div>
        </div>
      ) : (
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
          gap: "1rem",
        }}>
          {slots.map((slot) => (
            <Slotcard
              key={slot.id}
              slot={slot}
              on_select={on_select_slot}
              on_release={on_release_slot}
            />
          ))}
        </div>
      )}
    </section>
  )
}