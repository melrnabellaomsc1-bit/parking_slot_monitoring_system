export default function Slotcard({ slot, on_select, on_release }) {
  const is_available = slot.status === "available"
  const is_reserved = slot.status === "reserved"
  const is_occupied = slot.status === "occupied"

  const vehicle_emoji = { Motor: "🏍️", Tricycle: "🛺" }

  const status_color = {
    available: { border: "var(--color-green)", label: "LIBRE", label_color: "var(--color-green)" },
    reserved:  { border: "var(--color-yellow)", label: "NAIRESERBA", label_color: "var(--color-yellow)" },
    occupied:  { border: "var(--color-red)", label: "MAY SASAKYAN", label_color: "var(--color-red)" },
  }

  const s = status_color[slot.status]

  return (
    <div
      onClick={() => { if (is_available) on_select(slot) }}
      style={{
        border: `2px solid ${s.border}`,
        borderRadius: "12px",
        padding: "1rem",
        cursor: is_available ? "pointer" : "default",
        background: "var(--color-card)",
        transition: "transform 0.15s ease",
      }}
      onMouseEnter={(e) => { if (is_available) e.currentTarget.style.transform = "translateY(-2px)" }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)" }}
    >
      {/* Slot number + status */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
        <span style={{ fontWeight: 800, fontSize: "1rem" }}>
          P-{String(slot.id).padStart(2, "0")}
        </span>
        <span style={{ fontSize: "0.65rem", fontWeight: 700, color: s.label_color, textTransform: "uppercase" }}>
          {s.label}
        </span>
      </div>

      {/* Vehicle emoji */}
      <div style={{ fontSize: "2rem", textAlign: "center", marginBottom: "0.5rem" }}>
        {slot.vehicle_type ? vehicle_emoji[slot.vehicle_type] : (
          <span style={{ fontSize: "0.85rem", color: "var(--color-muted)" }}>+ Mag-reserve</span>
        )}
      </div>

      {/* Vehicle type */}
      {slot.vehicle_type && (
        <div style={{ fontSize: "0.75rem", fontWeight: 600, textAlign: "center", color: "var(--color-muted)", marginBottom: "0.5rem" }}>
          {slot.vehicle_type}
        </div>
      )}

      {/* Driver info */}
      {slot.driver_name && (
        <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "0.5rem", fontSize: "0.75rem" }}>
          <div>👤 {slot.driver_name}</div>
          <div style={{ color: "var(--color-muted)" }}>🪪 {slot.plate_number}</div>
        </div>
      )}

      {/* Release button */}
      {(is_reserved || is_occupied) && (
        <button
          onClick={(e) => { e.stopPropagation(); on_release(slot.id) }}
          style={{
            marginTop: "0.65rem",
            width: "100%",
            padding: "0.4rem",
            background: "transparent",
            border: "1px solid var(--color-red)",
            borderRadius: "6px",
            color: "var(--color-red)",
            fontWeight: 700,
            fontSize: "0.75rem",
            cursor: "pointer",
          }}
        >
          🔓 I-release ang Slot
        </button>
      )}
    </div>
  )
}