export default function Home() {
  const bookingUrl = "https://outlook.office.com/book/NoahLonerganwithNewYorkLife@nylagy.onmicrosoft.com/?ismsaljsauthenabled";
  return (
    <div className="container">
      <header>
        <div className="wrap">
          <div>
            <p className="eyebrow">Financial Planning for</p>
            <h1>
              MEDICAL DOCTORS
            </h1>
            <p className="sub">
              Personal financial planning for overloaded and overworked medical doctors.
            </p>
          </div>
          <div>
            <img src="/headshot.jpg" alt="Noah Lonergan headshot" className="heroImg" />
          </div>
        </div>
      </header>

      <main>
        <div className="twoCol">
          <section className="bullets">
            <h2>DOCTOR YOUR FINANCES (BEFORE YOU CRASH)</h2>
            <ul>
              <li><span className="dot" /> <div><strong>Managing debt</strong> and student loans</div></li>
              <li><span className="dot" /> <div><strong>Protecting your income</strong> and family</div></li>
              <li><span className="dot" /> <div><strong>Planning your retirement</strong> and saving for your child’s college</div></li>
            </ul>
          </section>
          <aside>
            <div className="card">
              <h3>Book a free consultation today</h3>
              <input className="field" placeholder="Full name" aria-label="Full name" />
              <input className="field" placeholder="Email" aria-label="Email" />
              <input className="field" placeholder="Phone number" aria-label="Phone number" />
              <a className="cta" href={bookingUrl} target="_blank" rel="noopener noreferrer">
                Schedule a Meeting
              </a>
            </div>
          </aside>
        </div>
      </main>

      <footer>
        <div className="footRow">
          <div className="contact">
            <span>📞 <a href="tel:+17743491305">(774) 349-1305</a></span>
            <span>✉️ <a href="mailto:nlonergan@ft.newyorklife.com">nlonergan@ft.newyorklife.com</a></span>
          </div>
          <div className="fineprint">
            New York Life Insurance Company — Serving Boston, Cape Cod, and the Islands.
          </div>
        </div>
      </footer>
    </div>
  );
}
