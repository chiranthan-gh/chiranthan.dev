function Contact() {
  function handleSubmit(event) {
    event.preventDefault()

    alert("Thank you! Your message has been submitted.")
  }

  return (
    <section
      id="contact"
      className="contact-section"
    >
      <h2>Get In Touch</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">
            Name
          </label>

          <input
            type="text"
            name="Name"
            id="name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Email
          </label>

          <input
            type="email"
            name="Email"
            id="email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">
            Message
          </label>

          <textarea
            name="Message"
            id="message"
            cols="30"
            rows="10"
            required
          />
        </div>

        <button
          className="sub"
          type="submit"
        >
          Send Message
        </button>
      </form>
    </section>
  )
}

export default Contact