function Footer() {

  return (

    <footer className="site-footer">

      <div className="footer-brand">

        UGF<span>Mart</span>

      </div>

      <p>
        Fresh groceries delivered to your doorstep.
      </p>


      <div className="footer-links">

        <a href="#top">About us</a>

        <a href="#top">Privacy policy</a>

        <a href="#top">Terms & conditions</a>

        <a href="tel:7997555581">
          Contact: 7997555581
        </a>

      </div>


      <small>
        © {new Date().getFullYear()} UGF Mart.
        All rights reserved.
      </small>

    </footer>

  )

}

export default Footer