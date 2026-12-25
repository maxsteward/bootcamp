import PropTypes from 'prop-types'


const Greeting = ({name}) => {

return <h1>Well hello, {name}!</h1>;
};

Greeting.propTypes = {
    name: PropTypes.string.isRequired 

};

export default Greeting;
