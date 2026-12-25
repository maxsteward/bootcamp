import PropTypes from 'prop-types'


function Header ({ title }) {

return (
<div>
<Header title="This just in: Bees!"/>
      </div>
);
}

Product.propTypes = {
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired

};



export default Header;