const products = [
  {
    id: 1,
    name: 'Trailblazer Running Shoes',
    category: 'Footwear',
    price: '$89',
    description: 'Breathable daily trainers with impact-absorbing midsoles and all-weather grip.',
  },
  {
    id: 2,
    name: 'Momentum Smartwatch',
    category: 'Wearables',
    price: '$149',
    description: 'Track heart rate, sleep, and workouts with 7-day battery life and quick sync.',
  },
  {
    id: 3,
    name: 'Summit Travel Backpack',
    category: 'Accessories',
    price: '$69',
    description: 'Water-resistant build, laptop sleeve, and modular pockets for organized travel.',
  },
]

function ProductPage() {
  return (
    <section className="panel">
      <p className="eyebrow">Shop the latest</p>
      <h1>Product information</h1>
      <p className="panel-copy">
        Browse featured products and check key details before adding to cart.
      </p>

      <div className="product-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <p className="product-category">{product.category}</p>
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <div className="product-footer">
              <span>{product.price}</span>
              <button type="button">View Details</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ProductPage
