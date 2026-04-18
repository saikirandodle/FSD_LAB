import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

function CatalogPage() {
  return (
    <section className="page">
      <div className="section-head">
        <h2>Music Catalog</h2>
        <p>{products.length} products available</p>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default CatalogPage
