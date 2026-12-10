import { useState } from 'react'

function Login({ onClose, onLogin }) {

  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')

  const getUsers = () => JSON.parse(localStorage.getItem('ugfmart-users') || '[]')

  const submitForm = (event) => {

    event.preventDefault()

    const cleanUsername = username.trim()

    if (!cleanUsername || !password) {
      setMessage('Please enter username and password.')
      return
    }

    if (mode === 'signup') {

      if (password !== confirmPassword) {
        setMessage('Passwords do not match.')
        return
      }

      const users = getUsers()

      if (users.some((user) => user.username === cleanUsername)) {
        setMessage('This username already exists.')
        return
      }

      const updatedUsers = [...users, { username: cleanUsername, password }]
      localStorage.setItem('ugfmart-users', JSON.stringify(updatedUsers))

      setMessage('Account created successfully.')
      setMode('login')
      setPassword('')
      setConfirmPassword('')
      return

    }

    const user = getUsers().find((item) =>
      item.username === cleanUsername && item.password === password
    )

    if (!user) {
      setMessage('Invalid username or password.')
      return
    }

    onLogin(cleanUsername)

  }

  return (

    <div className="login-overlay" onMouseDown={onClose}>

      <div
        className="login-modal"
        onMouseDown={(event) => event.stopPropagation()}
      >

        <button
          type="button"
          className="login-close"
          onClick={onClose}
          aria-label="Close login"
        >

          <i className="bi bi-x-lg"></i>

        </button>

        <div className="login-heading">

          <span>UGF<span>Mart</span></span>
          <h2>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>

        </div>

        <form className="login-form" onSubmit={submitForm}>

          <label>
            Username
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter username"
              autoComplete="username"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
          </label>

          {mode === 'signup' && (

            <label>
              Confirm Password
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Re-enter password"
                autoComplete="new-password"
              />
            </label>

          )}

          {message && <p className="login-message">{message}</p>}

          <button type="submit" className="login-submit">
            {mode === 'login' ? 'Login' : 'Sign Up'}
          </button>

        </form>

        <button
          type="button"
          className="login-switch"
          onClick={() => {
            setMode(mode === 'login' ? 'signup' : 'login')
            setMessage('')
          }}
        >

          {mode === 'login'
            ? 'New user? Create an account'
            : 'Already have an account? Login'}

        </button>

      </div>

    </div>

  )

}

export default Login