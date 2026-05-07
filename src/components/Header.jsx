import { useDispatch } from "react-redux";
import { clearAllItems } from "../redux/slice";
import AddToCart from "./AddToCart";
import { Link } from "react-router-dom";

const Header = () => {
    const dispatch = useDispatch();
    return (
        <header>

            <div className="logo">MyShop</div>
            <nav>
                <ul>
                    <li><Link to='/'>Home</Link></li>
                </ul>
            </nav>
            <button onClick={() => dispatch(clearAllItems())} className="btn">Remove all</button>
            <AddToCart />

        </header>
    );
}

export default Header;