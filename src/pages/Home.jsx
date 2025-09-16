import { Link, useLoaderData } from "react-router-dom"

export async function loader() {
      const res =  await fetch("https://dummyjson.com/products/category-list")
      const data = await res.json()
       async function getImg(category) {
            const response = await fetch(`https://dummyjson.com/products/category/${category}`)
            const data = await response.json()
            return data.products[0].images[0]
        }
  const images = await Promise.all(data.map(cat => getImg(cat)))

  
  const fullData = data.map((cat, index) => ({
    name: cat,
    img: images[index]
  }))

  return fullData
}
function Home() {
    const fullData = useLoaderData()
    return(
        <main>
            <section className="hero">
                <h1>Zay eCommerce</h1>
                <p>Tiny and Perfect eCommerce Template</p>
            </section>
            <section className="categories">
                <h2>Categories</h2>
                <div className="categories-container">
                {fullData.map((cat,index) => {
                  return <Link key={index} to={`/${cat.name}`}>
                     <div  className="category">
                        <img src={cat.img} width="150" />
                        <p>{cat.name}</p>
                    </div>
                        </Link>
                })}
                </div>
            </section>
        </main>
    )
}
export default Home