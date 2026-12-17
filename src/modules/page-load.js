import { isPagesDemo } from "../services/browser-schedules.js"
import { schedulesDay } from "./schedules/load.js"

document.addEventListener("DOMContentLoaded", function(){
    if (isPagesDemo) {
        const note = document.createElement("p")
        note.textContent = "Nesta demonstração, seus agendamentos ficam salvos neste navegador."
        document.querySelector(".form header").append(note)
    }
    schedulesDay()
})