import {Link, useLoaderData ,useSearchParams} from "react-router-dom"
import AddToCart from "../components/AddToCart";

export async function loader({ request }) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page")) || 1;
  const limit = 10;
  const skip = (page - 1) * limit;
  const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
  const data = await res.json();

  return {
    products: data.products,
    total: data.total,
    page,
    limit
  };
}
function Shop(props) {
const [params, setParams] = useSearchParams()
const {products ,total, page , limit} =useLoaderData()
const totalPages = Math.ceil(total / limit)
  return (
    <div className="shop-page">
      <h2>Shop</h2>
      <main className="products">
      {products.map(p => (
        <div  className="product" key={p.id}>
          <Link to={`product/${p.id} `} >
          <img src={p.thumbnail} alt={p.title} width="100" />
          <h4>{p.title}</h4>
          <h4>{p.price}</h4>
        </Link>
        <AddToCart product={p} setCart={props.setCart} cart={props.cart}/>
        </div>
      ))}
      </main>
      <div style={{ marginTop: "20px" }}>
        <button 
          disabled={page === 1} 
          onClick={() => setParams({page: page - 1})}
        >
          Prev
        </button>

        <span> Page {page} of {totalPages} </span>

        <button 
          disabled={page === totalPages} 
          onClick={() => setParams({page: page + 1})}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Shop;
