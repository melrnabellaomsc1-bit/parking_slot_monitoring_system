import { useState, useEffect } from "react"
import Navbar from "./components/Navbar.jsx"
import Parkinggrid from "./components/Parkinggrid.jsx"
import Reservemodal from "./components/Reservemodal.jsx"
import Slotsummary from "./components/Slotsummary.jsx"
import Notification from "./components/Notification.jsx"

const initial_slots = [
  { id: 1, status: "available", driver_name: "", vehicle_type: "", plate_number: "" },
  { id: 2, status: "reserved", driver_name: "Juan dela Cruz", vehicle_type: "Motor", plate_number: "ABC-1234" },
  { id: 3, status: "occupied", driver_name: "Maria Santos", vehicle_type: "Tricycle", plate_number: "TRC-5678" },
  { id: 4, status: "available", driver_name: "", vehicle_type: "", plate_number: "" },
  { id: 5, status: "reserved", driver_name: "Pedro Reyes", vehicle_type: "Motor", plate_number: "MNL-9090" },
  { id: 6, status: "occupied", driver_name: "Ana Gomez", vehicle_type: "Tricycle", plate_number: "TRC-4321" },
  { id: 7, status: "available", driver_name: "", vehicle_type: "", plate_number: "" },
  { id: 8, status: "reserved", driver_name: "Ligaya Cruz", vehicle_type: "Motor", plate_number: "QZN-1111" },
]

export default function App() {
  const [slots, set_slots] = useState(initial_slots)
  const [selected_slot, set_selected_slot] = useState(null)
  const [show_modal, set_show_modal] = useState(false)
  const [notification_msg, set_notification_msg] = useState("")
  const [show_notification, set_show_notification] = useState(false)
  const [filter_type, set_filter_type] = useState("all")

  useEffect(() => {
    if (show_notification) {
      const timer = setTimeout(() => set_show_notification(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [show_notification, notification_msg])

  function trigger_notification(msg) {
    set_notification_msg(msg)
    set_show_notification(false)
    setTimeout(() => set_show_notification(true), 10)
  }

  function handle_select_slot(slot) {
    set_selected_slot(slot)
    set_show_modal(true)
  }

  function handle_reserve(form_data) {
    set_slots((prev) =>
      prev.map((s) =>
        s.id === selected_slot.id
          ? { ...s, status: "reserved", ...form_data }
          : s
      )
    )
    trigger_notification(`Slot P-${String(selected_slot.id).padStart(2, "0")} na-reserve para kay ${form_data.driver_name}.`)
    set_show_modal(false)
    set_selected_slot(null)
  }

  function handle_release_slot(slot_id) {
    set_slots((prev) =>
      prev.map((s) =>
        s.id === slot_id
          ? { ...s, status: "available", driver_name: "", vehicle_type: "", plate_number: "" }
          : s
      )
    )
    trigger_notification(`Slot P-${String(slot_id).padStart(2, "0")} ay na-release na.`)
  }

  function handle_close_modal() {
    set_show_modal(false)
    set_selected_slot(null)
  }

  const filtered_slots = filter_type === "all"
    ? slots
    : slots.filter((s) => s.vehicle_type === filter_type || s.status === "available")

  const available_slots = slots.filter((s) => s.status === "available").length
  const occupied_slots = slots.filter((s) => s.status !== "available").length

  return (
    <div className="min-h-screen" style={{ fontFamily: "var(--font-body)" }}>

      <Navbar
        total_slots={slots.length}
        available_slots={available_slots}
        occupied_slots={occupied_slots}
        filter_type={filter_type}
        on_filter_change={set_filter_type}
      />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "1.75rem 1.25rem 4rem" }}>

        
        <div style={{ marginBottom: "1.5rem" }}>
          <h1 style={{ fontSize: "2.5rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Paradahan
          </h1>
          <p style={{ fontSize: "0.82rem", color: "var(--color-muted)", fontWeight: 600, marginTop: "0.3rem" }}>
            🚦 Parking Slot Monitoring System
          </p>
        </div>

        <Slotsummary slots={slots} />

        <Parkinggrid
          slots={filtered_slots}
          on_select_slot={handle_select_slot}
          on_release_slot={handle_release_slot}
        />

      </main>

      {show_modal && selected_slot && (
        <Reservemodal
          selected_slot={selected_slot}
          on_reserve={handle_reserve}
          on_close={handle_close_modal}
        />
      )}

      <Notification
        message={notification_msg}
        show_notification={show_notification}
      />

    </div>
  )
}