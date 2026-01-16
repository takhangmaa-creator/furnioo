import React, { useState } from 'react';
// import './App.css';
import './ecommerce.css';

import cart from '../assets/cart.svg';
import heart from '../assets/heart.svg';
import search from '../assets/search.svg';
import user from '../assets/user.svg';
import logo from '../assets/logo.svg';
import first from '../assets/first.png';
import second from '../assets/second.png';
import third from '../assets/third.png';
import vector1 from '../assets/Vector.svg';
import vector2 from '../assets/Vector-1.svg';
import vector3 from '../assets/Vector-2.svg';
import furniture from '../assets/furnitures.jpg';
import slider1 from '../assets/slider1.jpg';
import slider2 from '../assets/slider2.jpg';
import slider3 from '../assets/slider3.jpg';


function App() {

  const SLIDER_IMAGES = [
    {
      id: 1,
      src: slider1,
      title: "Inner Peace",
      subtitle: "01 Bed Room"
    },

    {
      id: 2,
      src: slider2,
      title: "Inner Peace",
      subtitle: "01 Bed Room"
    },

    {
      id: 3,
      src: slider3,
      title: "Inner Peace",
      subtitle: "01 Bed Room"
    }
  ]

  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <React.Fragment>

      <div className='wrapper'>
        <nav>
          <div className='nav'>
            <div className='logo'>
              <img src={logo} alt="logo" className='logo-icon' />
              <h1 className='logo-text'>Furniro</h1>
            </div>
            <ul className='nav-links'>
              <li>
                Home
              </li>
              <li>
                Shop
              </li>
              <li>
                About
              </li>
              <li>
                Contact
              </li>
            </ul>
            <ul className='links'>
              <li>
                <img src={user} alt="user" />
              </li>
              <li>
                <img src={search} alt="search" />
              </li>
              <li>
                <img src={heart} alt="heart" />
              </li>
              <li>
                <img src={cart} alt="cart" />
              </li>
            </ul>

          </div>
        </nav>

        <section className='hero'>
          <div className='hero-content'>
            <h3>
              New Arrival
            </h3>
            <h1>
              Discover Our New Collection
            </h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
            </p>
            <button className='hero-btn'>
              buy now
            </button>
          </div>
        </section>

        <section className='contents'>
          <div className='content-top'>
            <h2>Browse The Range</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
          <div className='content-bottom'>
            <div>
              <img src={first} alt="dining" />
              <h3>Dining</h3>
            </div>
            <div>
              <img src={second} alt="living" />
              <h3>Living</h3>
            </div>
            <div>
              <img src={third} alt="bedroom" />
              <h3>Bedroom</h3>
            </div>
          </div>
        </section>

        <section className='products'>
          <div className='product-title'>
            Our Products
          </div>
          <div className='product-wrapper'>
            <div className='product-card'>
              <span className='product-image img1'>
                <div className='product-status'>
                  -30%
                </div>
              </span>
              <div className='product-content'>
                <h2>Syltherine</h2>
                <p>Stylish cafe chair</p>
                <div className='product-price'>
                  <h3>Rp 2.500.000</h3>
                  <h2>Rp 3.500.000</h2>
                </div>
              </div>
              <div className='product-overlay'>
                <div className='product-overlay-btn'>
                  Add to cart
                </div>
                <div className='product-overlay-socials'>
                  <div className='product-overlay-item'>
                    <img src={vector1} alt="share" />
                    <p>Share</p>
                  </div>
                  <div className='product-overlay-item'>
                    <img src={vector2} alt="compare" />
                    <p>Compare</p>
                  </div>
                  <div className='product-overlay-item'>
                    <img src={vector3} alt="like" />
                    <p>Like</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='product-card'>
              <span className='product-image img2'>
                <div className='product-status'>
                  -30%
                </div>
              </span>
              <div className='product-content'>
                <h2>Syltherine</h2>
                <p>Stylish cafe chair</p>
                <div className='product-price'>
                  <h3>Rp 2.500.000</h3>
                  <h2>Rp 3.500.000</h2>
                </div>
              </div>
              <div className='product-overlay'>
                <div className='product-overlay-btn'>
                  Add to cart
                </div>
                <div className='product-overlay-socials'>
                  <div className='product-overlay-item'>
                    <img src={vector1} alt="share" />
                    <p>Share</p>
                  </div>
                  <div className='product-overlay-item'>
                    <img src={vector2} alt="compare" />
                    <p>Compare</p>
                  </div>
                  <div className='product-overlay-item'>
                    <img src={vector3} alt="like" />
                    <p>Like</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='product-card'>
              <span className='product-image img3'>
                <div className='product-status'>
                  -30%
                </div>
              </span>
              <div className='product-content'>
                <h2>Lolito</h2>
                <p>Luxury big sofa</p>
                <div className='product-price'>
                  <h3>Rp 7.000.000</h3>
                  <h2>Rp 14.000.000</h2>
                </div>
              </div>
              <div className='product-overlay'>
                <div className='product-overlay-btn'>
                  Add to cart
                </div>
                <div className='product-overlay-socials'>
                  <div className='product-overlay-item'>
                    <img src={vector1} alt="share" />
                    <p>Share</p>
                  </div>
                  <div className='product-overlay-item'>
                    <img src={vector2} alt="compare" />
                    <p>Compare</p>
                  </div>
                  <div className='product-overlay-item'>
                    <img src={vector3} alt="like" />
                    <p>Like</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='product-card'>
              <span className='product-image img4'>
                <div className='product-status green-tag'>
                  New
                </div>
              </span>
              <div className='product-content'>
                <h2>Respira</h2>
                <p>Outdoor bar table and stool</p>
                <div className='product-price'>
                  <h3>Rp 500.000</h3>
                </div>
              </div>
              <div className='product-overlay'>
                <div className='product-overlay-btn'>
                  Add to cart
                </div>
                <div className='product-overlay-socials'>
                  <div className='product-overlay-item'>
                    <img src={vector1} alt="share" />
                    <p>Share</p>
                  </div>
                  <div className='product-overlay-item'>
                    <img src={vector2} alt="compare" />
                    <p>Compare</p>
                  </div>
                  <div className='product-overlay-item'>
                    <img src={vector3} alt="like" />
                    <p>Like</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className='slider'>
          <div className='slider-contents'>
            <h2>
              50+ Beautiful rooms
              inspiration
            </h2>
            <p>Our designer already made a lot of beautiful prototipe of rooms that inspire you</p>
            <button>Explore More</button>
          </div>
          <div className='slider-images'>
            <img
              src={SLIDER_IMAGES[activeIndex].src}
              alt={SLIDER_IMAGES[activeIndex].title}
            />
            <div className='slider-image-content'>
              <p>{SLIDER_IMAGES[activeIndex].subtitle}</p>
              <h2>{SLIDER_IMAGES[activeIndex].title}</h2>
            </div>
          </div>

          <div className='slider-sub-images'>
            <img src={SLIDER_IMAGES[activeIndex < SLIDER_IMAGES.length - 1 ? activeIndex + 1 : 0].src} alt="slider" />
            <div className='slider-buttons'>
              {SLIDER_IMAGES.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={activeIndex === index ? 'slider-button active' : 'slider-button'}
                >
                </button>
              ))}
            </div>
          </div>


        </section>

        <section className='furnitures'>
          <div className='furnitures-title'>
            <p>Share your setup with</p>
            <h3>#FuniroFurniture</h3>
          </div>
          <img src={furniture} alt="furniture" />
        </section>
        <footer className='footer'>
          <div className='footer-wrapper'>
            <div className='footer-funiro'>
              <h3>Funiro.</h3>
              <p>400 University Drive Suite 200 Coral Gables, <br />
                FL 33134 USA</p>
            </div>
            <ul className='footer-links'>
              <li>
                Links
              </li>
              <li>
                Home
              </li>
              <li>
                Shop
              </li>
              <li>
                About
              </li>
              <li>
                Contact
              </li>
            </ul>
            <ul className='footer-help'>
              <li>
                Help
              </li>
              <li>
                Payment Options
              </li>
              <li>
                Returns
              </li>
              <li>
                Privacy Policies
              </li>
            </ul>
            <div className='footer-newsletter'>
              <p>Newsletter</p>
              <div className='footer-email'>
                <input name="email" id="email" placeholder='Enter Your Email Address'></input>
                <button className='footer-btn'>SUBSCRIBE</button>
              </div>
            </div>
          </div>
          <div className='footer-bottom'>
            2026 furino. All rights reverved
          </div>
        </footer>
      </div>
    </React.Fragment>
  );
}

export default App;
