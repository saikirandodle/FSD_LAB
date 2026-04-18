import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'

function ProductDetailsPage() {
  const { productId } = useParams()
  const product = products.find((item) => item.id === productId)

  if (!product) {
    return (
      <section className="page">
        <h2>Product not found</h2>
        <p>The product you requested does not exist.</p>
        <Link to="/catalog" className="button-link solid">
          Back to Catalog
        </Link>
      </section>
    )
  }

  return (
    <section className="page product-details">
      <img src={product.image} alt={product.title} className="detail-image" />
      <div>
        <p className="product-category">{product.category}</p>
        <h2>{product.title}</h2>
        <p className="product-artist">by {product.artist}</p>
        <p>{product.description}</p>
        <p className="detail-price">${product.price.toFixed(2)}</p>
        <p>In stock: {product.stock}</p>
        <div className="detail-actions">
          <button type="button" className="button-link solid">
            Add to Cart
          </button>
          <Link to="/catalog" className="button-link">
            Continue Shopping
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProductDetailsPage
