function Cart({ items, onClose, onIncrease, onDecrease, onRemove }) {

  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)

  return (

    <div className="cart-overlay" onMouseDown={onClose}>

      <aside
        className="cart-drawer"
        onMouseDown={(event) => event.stopPropagation()}
        aria-label="Shopping cart"
      >

        <div className="cart-header">

          <div>
            <span>Your cart</span>
            <b>{items.length} {items.length === 1 ? 'item' : 'items'}</b>
          </div>

          <button type="button" onClick={onClose} aria-label="Close cart">
            <i className="bi bi-x-lg"></i>
          </button>

        </div>

        {items.length === 0 ? (

          <div className="cart-empty">

            <i className="bi bi-cart3"></i>
            <h2>Your cart is empty</h2>
            <p>Add fresh groceries to get started.</p>

            <button type="button" onClick={onClose}>
              Continue shopping
            </button>

          </div>

        ) : (

          <>

            <div className="cart-items">

              {items.map((item) => (

                <article className="cart-item" key={item.id || item.name}>

                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">

                    <h3>{item.name}</h3>
                    {item.brand && <small>{item.brand}</small>}

                    <b>₹{item.price}</b>

                    <div className="cart-item-actions">

                      <div className="quantity-control">

                        <button
                          type="button"
                          onClick={() => onDecrease(item)}
                          aria-label={`Decrease ${item.name}`}
                        >
                          −
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() => onIncrease(item)}
                          aria-label={`Increase ${item.name}`}
                        >
                          +
                        </button>

                      </div>

                      <button
                        type="button"
                        className="remove-button"
                        onClick={() => onRemove(item)}
                      >
                        Remove
                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </div>

            <div className="cart-summary">

              <div>
                <span>Subtotal</span>
                <b>₹{subtotal}</b>
              </div>

              <p>Delivery charges calculated at checkout</p>

              <button type="button" className="checkout-button">
                Proceed to checkout
              </button>

            </div>

          </>

        )}

      </aside>

    </div>

  )

}

export default Cart

