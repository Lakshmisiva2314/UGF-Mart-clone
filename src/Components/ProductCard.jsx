function ProductCard({ product, onAdd }) {

  const inStock = product.stock > 0

  return (

    <article className="product-card">

      {/* Product image */}

      <div className="product-image-wrap">

        <span className="discount-badge">
          {product.discount}
        </span>

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(event) => {
            const fallback = product.images?.find((image) => image !== product.image)
            if (fallback) event.currentTarget.src = fallback
          }}
        />

        <span className={`stock-badge ${inStock ? 'in-stock' : ''}`}>
          {inStock ? `${product.stock} in stock` : 'Out of stock'}
        </span>

      </div>


      {/* Product information */}

      <div className="product-info">

        <h2 title={product.name}>
          {product.name}
        </h2>

        {product.brand && <p className="product-brand">{product.brand}</p>}

        <p className="product-description" title={product.description}>
          {product.description}
        </p>


        {/* Price */}

        <div className="price-line">

          <b>
            ₹{product.price}
          </b>

          <del>
            ₹{product.oldPrice}
          </del>

          <span>
            Save ₹{product.oldPrice - product.price}
          </span>

        </div>


        {/* Delivery and rating */}

        <div className="delivery-line">

          <i className="bi bi-clock-fill"></i>

          Today, 12 mins

          {product.rating && (
            <span className="rating">
              <i className="bi bi-star-fill"></i>
              {Number(product.rating).toFixed(1)}
            </span>
          )}

        </div>


        {/* Button */}

        <button
          className="add-button"
          onClick={onAdd}
          disabled={!inStock}
        >

          {inStock ? 'Add to cart' : 'Unavailable'}

        </button>

      </div>

    </article>

  )

}

export default ProductCard