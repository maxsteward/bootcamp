import PropTypes from 'prop-types'


function Product ({name, price, isInStock }) {

    function stockStatus() {
        if (isInStock === true) {
            return 'In Stock';
        } else {
            return 'Out of Stock';
        }
    }

return (
<div>
<h1>{name}</h1>
<h1>${price}</h1>
<p>{stockStatus()}</p>
      </div>
);
}

Product.propTypes = {
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    isInStock: PropTypes.bool.isRequired

};



export default Product;