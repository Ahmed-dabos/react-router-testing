import { useLoaderData } from "react-router-dom"
import AddToCart from "../components/AddToCart";

export async function loader({params}) {
    const res = await fetch(`https://dummyjson.com/products/${params.id}`)
    const data = await res.json()
    return data
}
function Product(props) {
    const product = useLoaderData()
    return(
        <main className="product-page">
            <div>
                <img src={product.images[0]} alt="" />
                <p>{product.title}</p>
                <p className="desc">description:{product.description}</p>
                <p className="price">price:{product.price}</p>
                <AddToCart product={product} setCart={props.setCart} cart={props.cart}/>
            </div>
        </main>
    )
}
export default Product