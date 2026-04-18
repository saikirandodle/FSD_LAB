function RegisterPage() {
  return (
    <section className="panel">
      <p className="eyebrow">Welcome to Northstar</p>
      <h1>Create your account</h1>
      <p className="panel-copy">
        Register to track orders, save favorite products, and get members-only discounts.
      </p>

      <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
        <label>
          Full Name
          <input type="text" placeholder="Alex Johnson" required />
        </label>
        <label>
          Email Address
          <input type="email" placeholder="alex@example.com" required />
        </label>
        <label>
          Password
          <input type="password" placeholder="Enter password" required />
        </label>
        <label>
          Confirm Password
          <input type="password" placeholder="Confirm password" required />
        </label>

        <button type="submit" className="action-button">Create Account</button>
      </form>
    </section>
  )
}

export default RegisterPage
