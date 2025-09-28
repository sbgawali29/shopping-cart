import '../styles/Footer.scss';

const Footer = () => (
  <footer className="footer">
    <p>&copy; {new Date().getFullYear()} Equal Expert. All rights reserved.</p>
    <div className="links">
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
    </div>
  </footer>
);

export default Footer;