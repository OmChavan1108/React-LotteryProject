import './App.css'
import Lottery from './Lottery'
import { sum } from './healper'

function App() {

  function win(tickets){
    return tickets.every((num)=>num===tickets[0])   //same num ala tr win 111,222
  }
  return (
    <>
      <Lottery n={2} win={win}/>
    </>
  )
}

export default App
