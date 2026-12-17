export const isPagesDemo = import.meta.env.MODE === "pages"

const prefix = "hairday:schedule:"

export function listBrowserSchedules() {
    return Object.keys(localStorage)
        .filter(key => key.startsWith(prefix))
        .map(key => JSON.parse(localStorage.getItem(key)))
        .sort((a, b) => a.when.localeCompare(b.when))
}

export function saveBrowserSchedule({ name, when }) {
    const id = when.toISOString()
    const key = prefix + id
    if (localStorage.getItem(key) !== null) {
        throw new Error("Horário já agendado")
    }
    localStorage.setItem(key, JSON.stringify({ id, name, when: id }))
}

export function removeBrowserSchedule(id) {
    localStorage.removeItem(prefix + id)
}
