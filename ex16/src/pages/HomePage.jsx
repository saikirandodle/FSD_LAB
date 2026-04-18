import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'

function HomePage() {
  const featuredProducts = products.slice(0, 2)

  return (
    <section className="page">
      <div className="hero">
        <p className="hero-tag">Premium sound for every room</p>
        <h2>Find records, instruments, and studio gear in one place.</h2>
        <p>
          Explore our handpicked collection built for music lovers, creators,
          and performers.
        </p>
        <Link to="/catalog" className="button-link solid">
          Browse Catalog
        </Link>
      </div>

      <div className="section-head">
        <h2>Featured Picks</h2>
        <Link to="/catalog" className="text-link">
          See all items
        </Link>
      </div>
      <div className="product-grid">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default HomePage
