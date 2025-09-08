import { Link } from "react-router-dom"
import { FaShoppingCart } from 'react-icons/fa';
import { FiLogIn } from 'react-icons/fi';
function Header() {
    return(
        <header>
            <Link to="/" className="logo">Zay</Link>
            <nav>
                <Link to=".">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/shop">Shop</Link>
                <Link to="/contact">contact</Link>
                <Link to="/cart"><FaShoppingCart /></Link>
                <Link to="/login"><FiLogIn /></Link>
            </nav>
        </header>
    )
}
export default Header