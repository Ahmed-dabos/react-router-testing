import { useParams, Link } from "react-router-dom";
import {useState, useEffect} from "react"
function Category() {
    const params = useParams()
    const [products, setProducts] = useState([])
    useEffect(() => {
        fetch(`https://dummyjson.com/products/category/${params.category}`)
            .then(res => res.json())
            .then(data => setProducts(data.products))
    } ,[params])
    return(
        <main className="cat">
            <h1>{params.category}</h1>
            <div className="products">
                {products.map((product, index )=> {
                    return <Link to={`/product/${product.id}`} key={index}>
                    <div className="product-card" >
                        <img src={product.images[0]} width="150" />
                        <p>{product.title}</p>
                        <p>{product.price}</p>
                    </div>
                    </Link>
                })}
            </div>
        </main>
    )
}
export default Category