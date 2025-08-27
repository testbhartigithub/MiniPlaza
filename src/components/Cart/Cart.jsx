import { useCart } from "../../contexts/CartContext";
import {useNavigate} from "react-router-dom";

const Cart=()=>{
    const {cart,updateQuantity,removeFromCart,getCartTotal}=useCart()
    const navigate=useNavigate()

    if(cart.length===0){
        return(
            <div className="card-empty">
                <h2>Your Cart is Empty</h2>
                <p>Add Some Products to get Started..</p>
                <button className="continue-shopping-btn">
                    Continue Shopping
                </button>
            </div>
        )
    }
    return (
        <div className="cart">
            <h1>Mini Ecommerce Cart</h1>
            <div className="cart-content">
                <div className="cart-items">
                    {cart.map((item)=>(
                        <div className="cart-item">
                            <img src={item.image || "/placeholder.svg"} alt={item.title} className="cart-item-image" />

                            <div className="cart-item-details">
                                <h3 className="cart-item-title">
                                {item.title}
                                </h3>
                               <p className="cart-item-price">
                                ${item.price}
                               </p>
                               </div>
                               <div className="cart-item-controls">
                                <div className="quantity-controls">
                                    <label htmlFor ={`quantity-${item.id}`}>Qty:</label>
                               <select
                    id={`quantity-${item.id}`}
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id, Number.parseInt(e.target.value))}
                    className="quantity-select"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="cart-item-subtotal">${(item.price * item.quantity).toFixed(2)}</div>

                <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-line">
            <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items):</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <div className="summary-line total">
            <span>Total:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <button onClick={() => navigate("/checkout")} className="checkout-btn">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}

export default Cart
