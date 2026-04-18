import { hoursLoad } from "../form/hours-load.js";
import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";
import { scheduleShow } from "../schedules/show.js"

const selectedDate =document.getElementById("date")

export  async function schedulesDay(){
 //renderiza as horas disponiveis.
//obtem a data do input
const date = selectedDate.value

const dailySchedules = await scheduleFetchByDay({date})

//exibi os agendamentos
scheduleShow({dailySchedules})


hoursLoad({date,dailySchedules})
}