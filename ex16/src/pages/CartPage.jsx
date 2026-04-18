import { Link } from 'react-router-dom'
import { products } from '../data/products'

function CartPage() {
  const cartItems = products.slice(0, 2)
  const total = cartItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <section className="page">
      <h2>Your Cart</h2>
      <p>Sample cart preview with popular items.</p>
      <ul className="cart-list">
        {cartItems.map((item) => (
          <li key={item.id}>
            <span>
              {item.title} x1
            </span>
            <strong>${item.price.toFixed(2)}</strong>
          </li>
        ))}
      </ul>
      <p className="cart-total">Total: ${total.toFixed(2)}</p>
      <Link to="/catalog" className="button-link solid">
        Add More Items
      </Link>
    </section>
  )
}

export default CartPage
