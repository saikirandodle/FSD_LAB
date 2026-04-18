function LoginPage() {
  return (
    <section className="panel">
      <p className="eyebrow">Great to see you again</p>
      <h1>Login to your account</h1>
      <p className="panel-copy">
        Sign in to access your cart, manage your profile, and complete checkout faster.
      </p>

      <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
        <label>
          Email Address
          <input type="email" placeholder="alex@example.com" required />
        </label>
        <label>
          Password
          <input type="password" placeholder="Enter password" required />
        </label>

        <button type="submit" className="action-button">Login</button>
      </form>
    </section>
  )
}

export default LoginPage
