export default function Notification({ message, show_notification }) {
  const is_error = message?.toLowerCase().includes("punan")
  const is_release = message?.toLowerCase().includes("na-release")

  const color = is_error ? "var(--color-red)"
    : is_release ? "var(--color-green)"
    : "var(--color-yellow)"

  const icon = is_error ? "⚠️" : is_release ? "🔓" : "✅"
  const label = is_error ? "Babala" : is_release ? "Na-release" : "Na-reserve"

  if (!show_notification) return null

  return (
    <div
      className="notif_in"
      style={{
        position: "fixed",
        bottom: "1.5rem",
        right: "1.5rem",
        zIndex: 100,
        maxWidth: "360px",
        width: "calc(100vw - 2rem)",
        background: "var(--color-panel)",
        border: `2px solid ${color}`,
        borderRadius: "12px",
        padding: "0.85rem 1.1rem",
        display: "flex",
        alignItems: "flex-start",
        gap: "0.75rem",
        boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
      }}
    >
      <span style={{ fontSize: "1.2rem" }}>{icon}</span>
      <div>
        <div style={{ fontSize: "0.65rem", fontWeight: 800, color, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "0.2rem" }}>
          {label}
        </div>
        <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--color-text)" }}>
          {message}
        </div>
      </div>
    </div>
  )
}