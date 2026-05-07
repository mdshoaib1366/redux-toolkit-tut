import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productSlice";
import { addItem, removeItem } from "../redux/slice";

const Product = () => {

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const productSelector = useSelector((state) => state.products.items);
  // console.log(productSelector);
  const cartSelector = useSelector((state) => state.cart.items);

  return (
    <div className="grid">
      {
        productSelector.length && productSelector.map((item) => (
          <div key={item.id} className="card">
            <img src={item.thumbnail} alt="image" />
            <div className="content">
              <div className="title">{item.title}</div>
              <div className="brand">{item.brand}</div>
              <div className="price">${item.price}</div>
              <div className="rating">{item.rating}/5</div>

              {
                cartSelector.find(cartItem => cartItem.id === item.id) ?
                  <button onClick={() => dispatch(removeItem(item))} className="btn remove-button">Remove from cart</button>
                  :
                  <button onClick={() => dispatch(addItem(item))} className="btn">Add To Cart</button>
              }

            </div>
          </div>
        ))

      }

    </div>
  );
}

export default Product
