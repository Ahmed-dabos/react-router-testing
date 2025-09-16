import {createBrowserRouter,RouterProvider,createRoutesFromElements, Route } from "react-router-dom"
import { useState } from "react"
import Layout from "./components/Layout"
import Home,{loader as catsLoader} from "./pages/Home"
import About from "./pages/About"
import Shop,{loader as productsLoader} from "./pages/Shop"
import Contact from "./pages/Contact"
import Cart from "./pages/Cart"
import Login from "./pages/Login"
import Category,{loader as categoryLoader} from "./pages/Category"
import Product,{loader as productLoader} from "./pages/Product"
import "./App.css"
function App() {
  const [cart , setCart] = useState([])
  const router = createBrowserRouter(createRoutesFromElements(
             <Route element={<Layout />}>
            <Route index element={<Home />}  loader={catsLoader}/>
            <Route path="about" element={<About />} />
            <Route path="shop" element={<Shop cart={cart} setCart={setCart} />} loader={productsLoader}  />
            <Route path="contact" element={<Contact />} />
            <Route path="cart" element={<Cart cart={cart} setCart={setCart} />}  />
            <Route path="login" element={<Login />} />
            <Route path="/:category" element={<Category cart={cart} setCart={setCart} />} loader={categoryLoader} />
            <Route path=":category/product/:id" element={<Product cart={cart} setCart={setCart} />} loader={productLoader} />
          </Route>
  ))
  return(
    <RouterProvider router={router} />
  )
}
export default App