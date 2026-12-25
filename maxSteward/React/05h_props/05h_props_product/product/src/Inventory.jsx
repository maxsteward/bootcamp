import Product from "./Product";

function Inventory() {
    return (
        <div>
    <Product name="Pop Tarts" price={4} isInStock={true} />
    <Product name="Bread" price={3} isInStock={false}/>
    <Product name="Milk" price={2} isInStock={true} />
        </div>
    );
    

}

export default Inventory;