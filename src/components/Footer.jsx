function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer>
      <p>
        &copy; {currentYear} Chiranthan Built with React
      </p>

      <nav id="footer">
        <a
          href="https://github.com/chiranthan-gh"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </nav>
    </footer>
  )
}

export default Footer