import dayjs from "dayjs"
import {scheduleNew} from "../../services/schedule-new.js"
import {schedulesDay} from "../schedules/load.js"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date")
const clientName = document.getElementById("client")
//data atual para o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

//carrega a data atual
selectedDate.value = inputToday
//definindo data minima como a atual
selectedDate.min = inputToday

form.onsubmit = async (event) =>{
  event.preventDefault()

  try {
    //recuperando o nome do cliente
    const name = clientName.value.trim()
    if(!name){
      return alert ("Informe o nome do cliente")
    }

    const hourSelected = document.querySelector(".hour-selected")

    if(!hourSelected){
      return alert("Selecione um Horário")
    }

    const [hour] = hourSelected.innerText.split(":")

    

    const when = dayjs(selectedDate.value).add(hour, "hour")

   //removi algo aqui const id = new Date().getTime()

     await scheduleNew({
     // id,
      name,
      when,
    })
    
    await schedulesDay()
    clientName.value = ""

  } catch (error) {
    alert("Não foi possível realizar o Agendamento.")
    console.log(error)
  }
}