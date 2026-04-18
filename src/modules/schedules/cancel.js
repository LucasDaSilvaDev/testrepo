import { scheduleCancel } from "../../services/schedule-cancel"
import { schedulesDay } from "./load.js"

document.addEventListener("click", async (event) => {
  if (event.target.classList.contains("cancel-icon")) {
    const item = event.target.closest("li")
    const { id } = item.dataset

    console.log("ID clicado:", id)

    if (id) {
      const isConfirm = confirm("Deseja cancelar o agendamento?")

      if (isConfirm) {
       const { id } = item.dataset
        await scheduleCancel({ id: +id })
        await schedulesDay()
      }
    }
  }
})