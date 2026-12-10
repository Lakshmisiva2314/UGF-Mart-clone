import { useEffect, useMemo, useState } from 'react'

import TopStrip from './Components/TopStrip'
import Header from './Components/Header'
import Hero from './Components/Hero'
import ProductSection from './Components/ProductSection'
import Footer from './Components/Footer'
import Login from './Components/Login'
import Cart from './Components/Cart'

function App() {

  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showLogin, setShowLogin] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [username, setUsername] = useState(localStorage.getItem('ugfmart-current-user') || '')

  useEffect(() => {

    fetch('https://dummyjson.com/products/category/groceries?limit=0')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load groceries')
        return response.json()
      })
      .then((data) => {

        const groceries = data.products.map((product) => {

          const price = Math.round(product.price * 83)
          const oldPrice = Math.round(price / (1 - product.discountPercentage / 100))

          return {
            id: product.id,
            name: product.title,
            description: product.description,
            brand: product.brand,
            rating: product.rating,
            stock: product.stock,
            price,
            oldPrice,
            discount: `${Math.round(product.discountPercentage)}% OFF`,
            image: product.thumbnail || product.images?.[0],
            images: product.images || []
          }

        })

        setProducts(groceries)
        setLoading(false)

      })
      .catch((fetchError) => {
        setError(fetchError.message)
        setLoading(false)
      })

  }, [])

  // Filter products based on search
  const filteredProducts = useMemo(() => {

    return products.filter((product) =>
      `${product.name} ${product.description} ${product.brand || ''}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )

  }, [products, search])

  // Add product to cart
  const addToCart = (product) => {

    setCart((current) => {
      const existing = current.find((item) => item.id === product.id || item.name === product.name)

      if (existing) {
        return current.map((item) =>
          item.id === product.id || item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...current, { ...product, quantity: 1 }]
    })

  }

  const increaseCartItem = (product) => {
    setCart((current) => current.map((item) =>
      item.id === product.id || item.name === product.name
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ))
  }

  const decreaseCartItem = (product) => {
    setCart((current) => current
      .map((item) =>
        item.id === product.id || item.name === product.name
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
      .filter((item) => item.quantity > 0)
    )
  }

  const removeCartItem = (product) => {
    setCart((current) => current.filter((item) =>
      item.id !== product.id && item.name !== product.name
    ))
  }

  const handleLogin = (loggedInUsername) => {
    setUsername(loggedInUsername)
    localStorage.setItem('ugfmart-current-user', loggedInUsername)
    setShowLogin(false)
  }

  if (loading) {
    return <div className="empty-state">Loading groceries...</div>
  }

  if (error) {
    return <div className="empty-state">{error}</div>
  }

  return (
    <>
      <TopStrip />

      <Header
        cartCount={cart.reduce((total, item) => total + item.quantity, 0)}
        search={search}
        onSearch={setSearch}
        username={username}
        onLogin={() => setShowLogin(true)}
        onCart={() => setShowCart(true)}
      />

      <main>

        <Hero />

        <ProductSection
          products={filteredProducts}
          onAddToCart={addToCart}
        />

      </main>

      <Footer />

      <button
        type="button"
        className="cart-toast"
        onClick={() => setShowCart(true)}
      >
        <i className="bi bi-bag-check-fill"></i>

        {cart.reduce((total, item) => total + item.quantity, 0)} items in cart
      </button>

      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
          onLogin={handleLogin}
        />
      )}

      {showCart && (
        <Cart
          items={cart}
          onClose={() => setShowCart(false)}
          onIncrease={increaseCartItem}
          onDecrease={decreaseCartItem}
          onRemove={removeCartItem}
        />
      )}

    </>
  )
}

export default App