import './Die.css'

const Die = (props) => {
        const { face } = props
        return(
            <i className={`fas fa-dice-${face}`}/>
        )
    }

export default Die;
