import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          src="https://www.logodesign.net/logo/smoking-burger-with-lettuce-3624ld.png"
          alt="logo"
          className="logo"
        />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};

const RestaurantCard = (props) => {
  const { name, cuisines, rating, distance, time } = props;
  return (
    <div className="res-card">
      <img
        alt="res-logo"
        className="res-logo"
        src="https://www.logodesign.net/logo/smoking-burger-with-lettuce-3624ld.png"
      />
      <h3>{name}</h3>
      <h4>{cuisines}</h4>
      <h4>{rating}</h4>
      <h4>{distance}</h4>
      <h4>{time}</h4>
    </div>
  );
};

const Body = () => {
  return (
    <div className="body">
      <div className="search">
        <input type="text" placeholder="Search" />
        <button>Search</button>
      </div>
      <div className="rest-container">
        <RestaurantCard
          name="Restaurant 1"
          cuisines="Cuisines 1"
          rating="4.5"
          distance="10km"
          time="30min"
        />
        <RestaurantCard
          name="Restaurant 2"
          cuisines="Cuisines 2"
          rating="4.0"
          distance="5km"
          time="20min"
        />
        <RestaurantCard
          name="Restaurant 3"
          cuisines="Cuisines 3"
          rating="3.5"
          distance="8km"
          time="40min"
        />
        <RestaurantCard
          name="Restaurant 4"
          cuisines="Cuisines 4"
          rating="4.2"
          distance="12km"
          time="50min"
        />
        <RestaurantCard
          name="Restaurant 5"
          cuisines="Cuisines 5"
          rating="4.7"
          distance="15km"
          time="60min"
        />
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <div>
      <h1>Footer</h1>
    </div>
  );
};
const AppLayout = () => {
  return (
    <div>
      <Header />
      <Body />
      <Footer />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout />);
