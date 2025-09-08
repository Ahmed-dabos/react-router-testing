import { useEffect, useState } from "react";
import {Link} from "react-router-dom"
function Shop() {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);       
  const [page, setPage] = useState(1);         
  const limit = 10;                           

  useEffect(() => {
    const skip = (page - 1) * limit;

    fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`)
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setTotal(data.total); 
      });
  }, [page]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="shop-page">
      <h2>Shop</h2>
      <main className="products">
      {products.map(p => (
        <Link to={`/product/${p.id} `} key={p.id}>
        <div  className="product">
          <img src={p.thumbnail} alt={p.title} width="100" />
          <h4>{p.title}</h4>
          <h4>{p.price}</h4>
        </div>
        </Link>
      ))}
      </main>
      <div style={{ marginTop: "20px" }}>
        <button 
          disabled={page === 1} 
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span> Page {page} of {totalPages} </span>

        <button 
          disabled={page === totalPages} 
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Shop;
