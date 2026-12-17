import { apiConfig } from "./api-config";

import { isPagesDemo, saveBrowserSchedule } from "./browser-schedules.js";

export async function scheduleNew({ id, name, when }) {
    try {
        if (isPagesDemo) {
            saveBrowserSchedule({ name, when })
        } else {
            const response = await fetch(`${apiConfig.baseURL}/schedules`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id, name, when })
            })
            if (!response.ok) throw new Error(`HTTP ${response.status}`)
        }
        // Exibe mensagem de agendamento realizado
        alert("Agendamento realizado com sucesso!")
        return true
    } catch (error) {
        console.log(error)
        alert("Não foi possivel agendar. Tente novamente mais tarde.")
        return false
    }
}
