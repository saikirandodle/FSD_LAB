import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-body">
        <p className="product-category">{product.category}</p>
        <h3>{product.title}</h3>
        <p className="product-artist">by {product.artist}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-row">
          <strong>${product.price.toFixed(2)}</strong>
          <Link to={`/catalog/${product.id}`} className="button-link">
            View
          </Link>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
