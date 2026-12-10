import ProductCard from './ProductCard'

function ProductSection({ products, onAddToCart }) {

  return (

    <section className="product-section">

      {/* Section heading */}

      <div className="section-heading">

        <h1>

          <span className="heading-bar"></span>

          <span className="heading-emoji">
            🥬
          </span>

          Fresh Vegetables & Fruits

        </h1>

        <span className="product-count">

          <i></i>

          {products.length} products

        </span>

      </div>


      {/* Product cards */}

      {products.length > 0 ? (

        <div className="product-track">

          {products.map((product) => (

            <ProductCard
              key={product.id || product.name}
              product={product}
              onAdd={() => onAddToCart(product)}
            />

          ))}

        </div>

      ) : (

        <p className="empty-state">
          No products found. Try another search.
        </p>

      )}

    </section>

  )

}

export default ProductSection