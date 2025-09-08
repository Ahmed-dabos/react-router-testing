import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
function Product() {
    const params = useParams()
    const [product, setProduct] = useState(null)
    useEffect(() => {
        fetch(`https://dummyjson.com/products/${params.id}`)
            .then(res => res.json())
            .then(data => setProduct(data))
    }, [params.id])
    return(
        <main className="product-page">
            {product ? <div>
                <img src={product.images[0]} alt="" />
                <p>{product.title}</p>
                <p className="desc">description:{product.description}</p>
                <p className="price">price:{product.price}</p>
            </div> : <h2>loading...</h2>}
        </main>
    )
}
export default Product