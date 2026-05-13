/* nav.js — injects shared nav and footer into every page */

document.addEventListener('DOMContentLoaded', function () {

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  /* ── NAV ── */
  const navHTML = `
  <nav>
    <div class="nav-inner">
      <div class="nav-logo">
        <a href="index.html">
          <img src="images/logo.png" alt="Vantus Web &amp; Digital Solutions"/>
        </a>
      </div>
      <ul class="nav-links">
        <li><a href="index.html#product"  ${currentPage==='index.html'?'':''}  >WhatsApp Sales Rep</a></li>
        <li><a href="index.html#services">Services</a></li>
        <li><a href="index.html#about"   >About</a></li>
        <li><a href="index.html#contact" >Contact</a></li>
      </ul>
      <a href="index.html#contact" class="btn-demo">Book a Demo</a>
    </div>
  </nav>`;

  /* ── FOOTER ── */
  const footerHTML = `
  <footer>
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="footer-logo">
            <img src="images/logo.png" alt="Vantus Digitals"/>
          </div>
          <p>Systems that grow businesses. WhatsApp automation, websites, funnels, and growth systems for coaches and businesses across West Africa.</p>
          <div class="footer-sub">
            Vantus Digitals is a brand of VC Integrated Ventures Limited<br/>
            RC No. on file &bull; Registered in the Federal Republic of Nigeria
          </div>
        </div>
        <div class="footer-col">
          <h4>Products &amp; Services</h4>
          <ul>
            <li><a href="index.html#product">WhatsApp Sales Rep</a></li>
            <li><a href="index.html#services">High-Converting Websites</a></li>
            <li><a href="index.html#services">Sales Funnels</a></li>
            <li><a href="index.html#services">AI &amp; CRM Automation</a></li>
            <li><a href="index.html#services">WhatsApp Cloud API</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Company</h4>
          <ul>
            <li><a href="index.html#about">About Vantus Digitals</a></li>
            <li><a href="index.html#contact">Book a Demo</a></li>
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="terms.html">Terms &amp; Conditions</a></li>
            <li><a href="mailto:hello@vantusdigital.me">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2025 Vantus Digitals &mdash; A brand of VC Integrated Ventures Limited. All rights reserved.</p>
        <div class="footer-links-row">
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
  </footer>`;

  /* inject */
  const navTarget    = document.getElementById('nav-placeholder');
  const footerTarget = document.getElementById('footer-placeholder');
  if (navTarget)    navTarget.outerHTML    = navHTML;
  if (footerTarget) footerTarget.outerHTML = footerHTML;

});
