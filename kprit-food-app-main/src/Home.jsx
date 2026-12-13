
import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="home-hero">
        <div className="hero-content">

          <h1 className="hero-logo">zomato</h1>

          <h2>
            Discover the best food & drinks in
            <span> Hyderabad</span>
          </h2>

          <p>
            From your favourite biryani to delicious desserts,
            discover amazing food and order it right to your doorstep.
          </p>

          <div className="home-search">
            <span className="location-icon">📍</span>
            <input
              type="text"
              placeholder="Hyderabad, Telangana"
            />
            <span className="search-divider"></span>
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for restaurants, dishes..."
            />
          </div>

          <div className="hero-buttons">
            <button className="explore-btn">Explore Food</button>
            <button className="about-btn">Discover More</button>
          </div>

        </div>
      </section>

      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="welcome-content">
          <span className="section-tag">WELCOME TO ZOMATO</span>
          <h2>
            Good Food. Great Mood.
            <span> Delivered Fresh.</span>
          </h2>
          <p>
            Zomato makes discovering and ordering food simple.
            Explore nearby restaurants, browse delicious menus,
            check customer ratings and enjoy your favourite meals
            from the comfort of your home.
          </p>
        </div>

        <div className="welcome-image">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554"
            alt="Delicious food"
          />
          <div className="image-label">
            <span>❤️</span>
            <div>
              <h4>Made for food lovers</h4>
              <p>Discover something delicious</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="section-heading">
          <span className="section-tag">OUR SERVICES</span>
          <h2>Everything You Need, In One Place</h2>
          <p>Discover a better way to enjoy your favourite food.</p>
        </div>

        <div className="service-container">

          <div className="service-card">
            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1513104890138-7c749659a591"
                alt="Online food ordering"
              />
            </div>
            <div className="service-details">
              <span className="service-number">01</span>
              <h3>Online Food Ordering</h3>
              <p>
                Explore a wide variety of dishes and order
                your favourite meals online with ease.
              </p>
            </div>
          </div>

          <div className="service-card">
            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
                alt="Restaurant discovery"
              />
            </div>
            <div className="service-details">
              <span className="service-number">02</span>
              <h3>Restaurant Discovery</h3>
              <p>
                Find popular restaurants, explore their menus
                and discover exciting food experiences.
              </p>
            </div>
          </div>

          <div className="service-card">
            <div className="service-image">
              <img
                src="https://images.unsplash.com/photo-1526367790999-0150786686a2"
                alt="Food delivery"
              />
            </div>
            <div className="service-details">
              <span className="service-number">03</span>
              <h3>Doorstep Delivery</h3>
              <p>
                Enjoy convenient food delivery and get
                delicious meals delivered to your home.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <div className="section-heading">
          <span className="section-tag">WHY ZOMATO?</span>
          <h2>Why Food Lovers Choose Us</h2>
          <p>Everything that makes your food experience special.</p>
        </div>

        <div className="why-container">

          <div className="why-card">
            <div className="why-icon">🍔</div>
            <h3>Endless Choices</h3>
            <p>Explore different cuisines, dishes and flavours.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">⭐</div>
            <h3>Ratings & Reviews</h3>
            <p>Discover restaurants through customer feedback.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">🚴</div>
            <h3>Easy Delivery</h3>
            <p>Enjoy convenient food ordering from your home.</p>
          </div>

          <div className="why-card">
            <div className="why-icon">🎁</div>
            <h3>Exciting Offers</h3>
            <p>Find special deals and offers on your favourite food.</p>
          </div>

        </div>
      </section>

      {/* Call To Action */}
      <section className="home-cta">
        <div>
          <span>YOUR NEXT MEAL IS WAITING</span>
          <h2>Good food is always a good idea!</h2>
          <p>Explore delicious dishes and make every meal special.</p>
          <button>Discover Delicious Food</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-main">
          <h2>zomato<span>.</span></h2>
          <p>
            Discover great food. Explore restaurants.
            Enjoy every bite.
          </p>
        </div>

        <div className="footer-bottom">
          <p>© 2026 Zomato Food Ordering Demo. All rights reserved.</p>
          <p>Made with ❤️ for food lovers</p>
        </div>
      </footer>

    </div>
  );
}

export default Home;
