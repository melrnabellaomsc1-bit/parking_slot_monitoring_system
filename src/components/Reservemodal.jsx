import { useState } from "react"

export default function Reservemodal({ selected_slot, on_reserve, on_close }) {
  const [driver_name, set_driver_name] = useState("")
  const [vehicle_type, set_vehicle_type] = useState("")
  const [plate_number, set_plate_number] = useState("")
  const [form_error, set_form_error] = useState("")

  const vehicle_options = ["Motor", "Tricycle"]
  const vehicle_emoji = { Motor: "🏍️", Tricycle: "🛺" }

  function handle_submit() {
    if (!driver_name.trim() || !vehicle_type || !plate_number.trim()) {
      set_form_error("Punan ang lahat ng fields bago mag-reserve.")
      return
    }
    set_form_error("")
    on_reserve({
      driver_name: driver_name.trim(),
      vehicle_type,
      plate_number: plate_number.trim().toUpperCase(),
    })
  }

  const input_style = {
    width: "100%",
    padding: "0.6rem 0.85rem",
    background: "var(--color-bg)",
    border: "2px solid var(--color-border)",
    borderRadius: "8px",
    color: "var(--color-text)",
    fontFamily: "var(--font-body)",
    fontSize: "0.9rem",
    outline: "none",
  }

  const label_style = {
    display: "block",
    fontSize: "0.75rem",
    fontWeight: 700,
    color: "var(--color-muted)",
    marginBottom: "0.35rem",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  }

  return (
    /* Backdrop */
    <div
      onClick={on_close}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        padding: "1rem",
      }}
    >
      {/* Modal box */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--color-panel)",
          border: "1px solid var(--color-border)",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "420px",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div style={{
          padding: "1.1rem 1.5rem",
          borderBottom: "1px solid var(--color-border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: "1.2rem", color: "var(--color-yellow)" }}>
              Mag-Reserve ng Slot
            </div>
            <div style={{ fontSize: "0.8rem", color: "var(--color-muted)", marginTop: "0.2rem" }}>
              Slot P-{String(selected_slot?.id).padStart(2, "0")} ay libre!
            </div>
          </div>
          <button
            onClick={on_close}
            style={{
              background: "transparent",
              border: "1px solid var(--color-border)",
              borderRadius: "6px",
              color: "var(--color-muted)",
              width: "30px",
              height: "30px",
              cursor: "pointer",
              fontSize: "0.9rem",
            }}
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={(e) => { e.preventDefault(); handle_submit() }}>
          <div style={{ padding: "1.25rem 1.5rem" }}>

            {/* error mess */}
            {form_error && (
              <div style={{
                background: "rgba(230,57,70,0.15)",
                border: "1px solid rgba(230,57,70,0.4)",
                borderRadius: "8px",
                padding: "0.6rem 1rem",
                fontSize: "0.8rem",
                color: "#ff6b7a",
                fontWeight: 600,
                marginBottom: "1rem",
              }}>
                ⚠️ {form_error}
              </div>
            )}

            {/* Driver Name */}
            <div style={{ marginBottom: "1rem" }}>
              <label style={label_style}>Drayber (Driver Name)</label>
              <input
                type="text"
                value={driver_name}
                onChange={(e) => { set_driver_name(e.target.value); set_form_error("") }}
                placeholder="ex. Juan dela Cruz"
                style={input_style}
              />
            </div>

            {/* Vehicle Type */}
            <div style={{ marginBottom: "1rem" }}>
              <label style={label_style}>Sasakyan (Vehicle Type)</label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {vehicle_options.map((v) => (
                  <button
                    type="button"
                    key={v}
                    onClick={() => { set_vehicle_type(v); set_form_error("") }}
                    style={{
                      flex: 1,
                      padding: "0.5rem",
                      borderRadius: "8px",
                      border: "2px solid",
                      borderColor: vehicle_type === v ? "var(--color-yellow)" : "var(--color-border)",
                      background: vehicle_type === v ? "rgba(245,197,24,0.15)" : "transparent",
                      color: vehicle_type === v ? "var(--color-yellow)" : "var(--color-muted)",
                      cursor: "pointer",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      textAlign: "center",
                    }}
                  >
                    <div style={{ fontSize: "1.2rem" }}>{vehicle_emoji[v]}</div>
                    {v}
                  </button>
                ))}
              </div>
            </div>

           
            <div style={{ marginBottom: "1.25rem" }}>
              <label style={label_style}>Plaka (Plate Number)</label>
              <input
                type="text"
                value={plate_number}
                onChange={(e) => { set_plate_number(e.target.value); set_form_error("") }}
                placeholder="ex. ABC-1234"
                style={{ ...input_style, textTransform: "uppercase", letterSpacing: "0.08em" }}
              />
            </div>

            <div style={{ display: "flex", gap: "0.65rem" }}>
              <button
                type="button"
                onClick={on_close}
                style={{
                  flex: 1,
                  padding: "0.7rem",
                  background: "transparent",
                  border: "2px solid var(--color-border)",
                  borderRadius: "8px",
                  color: "var(--color-muted)",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  cursor: "pointer",
                }}
              >
                Kanselahin
              </button>
              <button
                type="submit"
                style={{
                  flex: 2,
                  padding: "0.7rem",
                  background: "var(--color-yellow)",
                  border: "none",
                  borderRadius: "8px",
                  color: "#0f0e17",
                  fontWeight: 800,
                  fontSize: "0.88rem",
                  cursor: "pointer",
                }}
              >
                🚗 I-reserve ang Slot
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  )
}