import dayjs from "dayjs"
import { apiConfig } from "./api-config"

import { isPagesDemo, listBrowserSchedules } from "./browser-schedules.js"

export async function scheduleFetchByDay({date}){
    try {

        const data = isPagesDemo
            ? listBrowserSchedules()
            : await fetch(`${apiConfig.baseURL}/schedules`).then(response => response.json())

        return data.filter(schedule => dayjs(date).isSame(schedule.when, "day"))
    } catch (error) {
        console.log(error)
        alert("Não foi possível buscar os agendamentos do dia selecionado.")
    }
}
