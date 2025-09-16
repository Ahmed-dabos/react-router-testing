import {Link} from "react-router-dom"
import AddToCart from "../components/AddToCart"
function Cart(props) {
    const products = props.cart
    return(
        <>
        {props.cart.length ===0 ?<h1>cart is empty</h1> :products.map(p => (
        <div  className="product" key={p.id}>
          <Link to={`product/${p.id} `} >
          <img src={p.thumbnail} alt={p.title} width="100" />
          <h4>{p.title}</h4>
          <h4>{p.price}</h4>
        </Link>
        <AddToCart product={p} setCart={props.setCart} cart={props.cart}/>
        </div>
      ))}
      </>
    )
}
export default Cart