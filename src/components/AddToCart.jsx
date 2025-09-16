function AddToCart(props) {
    function handleAdd() {
        if(props.cart.find(p => p.id === props.product.id)) {
            props.setCart(prev => prev.filter(p => p.id !== props.product.id))
        }
        else{

            props.setCart(prev =>([...prev, props.product]))
        }
    }
    return(
        <button onClick={handleAdd}>{props.cart.find(p => p.id === props.product.id) ? "remove from cart": "Add to Cart"}</button>
    )
}
export default AddToCart