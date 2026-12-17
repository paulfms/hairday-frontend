import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day";
import {schedulesShow} from "../schedules/show.js"
import { hoursLoad } from "../form/hours-load";



// Seleciona o input de data.
const selectedDate = document.getElementById("date")

export async function schedulesDay() {
    // Obtém a data do input
    const date = selectedDate.value

    // Busca na API os agendamentos
    const dailySchedules = await scheduleFetchByDay({ date })

    if (!dailySchedules) return

    // Exibe os agendamentos
    schedulesShow({ dailySchedules })

    // Renderiza as horas disponíveis.
    hoursLoad({ date, dailySchedules })
}