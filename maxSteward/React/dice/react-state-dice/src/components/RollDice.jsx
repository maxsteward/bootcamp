import { usestate } from "react";
import Die from "./Die";


const RollDice = () => {
const [die1, setDie1] = useState('one');
const [die2, setDie2] = useState('one');
const [die3, setDie3] = useState('one');
const [die4, setDie4] = useState('one');
const [die5, setDie5] = useState('one');
const [die6, setDie6] = useState('one');
const sides = ['one', 'two', 'three', 'four', 'five', 'six'];

const roll = () => {
    const newDie1 = sides[Math.floor(Math.random() * sides.length)];
    const newDie2 = sides[Math.floor(Math.random() * sides.length)];
    const newDie3 = sides[Math.floor(Math.random() * sides.length)];
    const newDie4 = sides[Math.floor(Math.random() * sides.length)];
    const newDie5 = sides[Math.floor(Math.random() * sides.length)];
    const newDie6 = sides[Math.floor(Math.random() * sides.length)];
    setDie1(newDie1);
    setDie1(newDie2);
    setDie1(newDie3);
    setDie1(newDie4);
    setDie1(newDie5);
    setDie1(newDie6);
}

const myStyles = {
    border: "2px solid skyblue"
}

return (
<div>
    <Die face={die1}/>
    <Die face={die2}/>
    <Die face={die3}/>
    <Die face={die4}/>
    <Die face={die5}/>
    <Die face={die6}/>
    <div>
    <button style= {myStyles} onClick={roll} > Rolle Dice!</button>
    </div>
    </div>
)
};

export default RollDice;

