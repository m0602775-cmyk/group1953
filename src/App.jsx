import "./App.css";
import next from "./assets/logo2.png";
import bro from "./assets/brot.png";
import bro1 from "./assets/logo3.png";
import bro2 from "./assets/client2.png";
import bro3 from "./assets/jackson.png";
import bro4 from "./assets/jackson2.png";
import bro5 from "./assets/jackson3.png";
import bro6 from "./assets/client3.png";
import bro7 from "./assets/client4.png";
import bro8 from "./assets/icon.png";
function App() {
  return (
    <>
      <div className="container">
        <div className="nav">
          <img src={next} alt="" />
          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>Community</li>
            <li>Blog</li>
            <li>Pricing</li>
            <button className="user">Register Now →</button>
          </ul>
        </div>
      </div>
      <main>
        <div className="container">
          <section>
            <div className="name">
              <h1>
                Lessons and insights <br /> <span>from 8 years</span>
              </h1>
              <p>
                Where to grow your business as a photographer: site or social
                media?
              </p>
              <button className="wrap">Register</button>
            </div>
            <img src={bro} alt="" />
          </section>
          <section className="select">
            <h1 className="volume">Our Clients</h1>
            <p className="column">
              We have been working with some Fortune 500+ clients
            </p>
            <div className="call">
              <img className="lorem" src={bro1} alt="" />
              <img className="lorem" src={bro2} alt="" />
              <img className="lorem" src={bro3} alt="" />
              <img className="lorem" src={bro4} alt="" />
              <img className="lorem" src={bro5} alt="" />
              <img className="lorem" src={bro6} alt="" />
              <img className="lorem" src={bro7} alt="" />
            </div>
          </section>
          <section className="deal">
            <h1 className="mortis">
              Manage your entire community <br /> in a single system
            </h1>
          </section>
          <section>
            <div className="cards">
              <div className="card">
                <img src={bro8} alt="" />
                <h3>Membership <br /> Organisations</h3>
                <p className="del">
                  Our membership management software provides full automation of
                  membership renewals and payments
                </p>
              </div>
              <div className="card">
              <img src={bro8} alt="" />
                <h3>National <br /> Associations</h3>
                <p className="del">
                  Our membership management software provides full automation of
                  membership renewals and payments
                </p>
              </div>
              <div className="card">
              <img src={bro8} alt="" />
                <h3>Membership <br /> Organisations</h3>
                <p className="del">
                  Our membership management software provides full automation of
                  membership renewals and payments
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
