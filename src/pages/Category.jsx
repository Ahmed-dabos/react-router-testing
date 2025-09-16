import {  Link, useLoaderData } from "react-router-dom";
import AddToCart from "../components/AddToCart";
export async function loader({params}) {
    const res = await  fetch(`https://dummyjson.com/products/category/${params.category}`)
    const data = await res.json()
    return {data, params }
}
function Category(props) {
    const {data , params} = useLoaderData()
    const products = data.products
    return(
        <main className="cat">
            <h1>{params.category}</h1>
            <div className="products">
                {products.map((product, index )=> {
                    return <Link to={`product/${product.id}`} key={index}>
                    <div className="product-card" >
                        <img src={product.images[0]} width="150" />
                        <p>{product.title}</p>
                        <p>{product.price}</p>
                        <AddToCart setCart={props.setCart} product={product} cart={props.cart}/>
                    </div>
                    </Link>
                })}
            </div>
        </main>
    )
}
export default Category