import { useState } from "react";
import "./lottery.css"
import { gentickets,sum } from "./healper";
import Ticket from "./Ticket";

export default function Lottery({n=2,win}){
 let[tickets,settickets]=useState(gentickets(n))
 
 let iswinning =win(tickets)

 function Generate(){
    settickets(gentickets(n))
 }

    return(<>
     <h1>Lottery number</h1>
      <div className="tickets">
       <Ticket tickets={tickets}/> 
      </div><br />
      <button className="btn" onClick={Generate}>Generate ticket</button>
       <h3>{iswinning && "Congrats you own!"}</h3>
       <br/> <br/>
    </>)
}