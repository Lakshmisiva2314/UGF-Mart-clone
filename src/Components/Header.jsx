function Header({ cartCount, search, onSearch, onLogin, username, onCart }) {

  return (

    <header className="main-header">

      {/* Logo */}

      <a className="brand" href="/">

        <span className="brand-main">
          UGF<span>Mart</span>
        </span>

        <span className="brand-tag">
          FAST DELIVERY
        </span>

      </a>


      {/* Location */}

      <button className="location-box">

        <span className="round-icon">
          <i className="bi bi-geo-alt-fill"></i>
        </span>

        <span className="location-copy">

          <small>
            Delivery in <b>12 min</b>
          </small>

          <strong>
            Hyderabad, Tel...
            <i className="bi bi-chevron-down"></i>
          </strong>

        </span>

      </button>


      {/* Search */}

      <form
        className="search-box"
        onSubmit={(e) => e.preventDefault()}
      >

        <input
          type="text"
          placeholder="Search for fresh leafy vegetables, fruits, dairy..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />

        <i className="bi bi-mic-fill mic-icon"></i>

        <button type="submit">
          <i className="bi bi-search"></i>
        </button>

      </form>


      {/* Login */}

      <button className="account-box" type="button" onClick={onLogin}>

        <span className="round-icon">
          <i className="bi bi-person-fill"></i>
        </span>

        <span>

          <b>{username || 'Guest'}</b>

          <small>
            {username ? 'Account' : 'Login'}
            <i className="bi bi-chevron-down"></i>
          </small>

        </span>

      </button>


      {/* Cart */}

      <button className="cart-box" type="button" onClick={onCart}>

        <span className="cart-icon-wrap">

          <i className="bi bi-cart-fill"></i>

          {cartCount > 0 && <em>{cartCount}</em>}

        </span>

        <small>Cart</small>

      </button>

    </header>

  )

}

export default Header