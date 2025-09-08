import {useState, useEffect} from "react"
import { Link } from "react-router-dom"
function Home() {
    const [ categories, setCategories] = useState([])
    const [images, setImages] = useState([])
    useEffect(() => {
        fetch("https://dummyjson.com/products/category-list")
            .then(res => res.json())
            .then(data => setCategories(data))
        },[])
    useEffect(() => {
        async function getImg(category) {
            const response = await fetch(`https://dummyjson.com/products/category/${category}`)
            const data = await response.json()
            return data.products[0].images[0]
        }
        const data = categories.map(cat => getImg(cat))
        Promise.all(data).then(data => setImages(data))
    },[categories])
    const fullData = categories.map((cat, index) => ({name: cat, img: images[index]}))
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