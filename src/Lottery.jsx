import { useState } from "react";
import { genTicket, sum } from './helper.js';
import Ticket from "./Ticket.jsx";

export default function Lottery({n, winningSum}) {
    let [ticket, setTicket] = useState(genTicket(3));
    let isWin = sum(ticket) === winningSum;

    return(
        <div>
            <h1>Lottery Game Begins...</h1>
            <Ticket ticket={ticket} />
            <h3>{isWin && "Congratulations, you won!"}</h3>
            <button onClick={() => setTicket(genTicket(n))}>Generate New Ticket</button>
        </div>
    );     
}