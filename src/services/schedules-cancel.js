import { apiConfig } from "./api-config.js";

import { isPagesDemo, removeBrowserSchedule } from "./browser-schedules.js";

export async function scheduleCancel({ id }) {
    try {
        if (isPagesDemo) {
            removeBrowserSchedule(id)
        } else {
            const response = await fetch(`${apiConfig.baseURL}/schedules/${id}`, { method: "DELETE" })
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
        }

        alert("Agendamento cancelado com sucesso!")
    } catch (error) {
        console.log(error)
        alert("Não foi possível cancelar o agendamento")
    }
}
