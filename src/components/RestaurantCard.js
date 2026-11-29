import { MENU_LOGO } from "../utilis/constants";

const RestaurantCard = (props) => {
  const { name, cuisines, rating, distance, time } = props;
  return (
    <div className="res-card">
      <img alt="res-logo" className="res-logo" src={MENU_LOGO} />
      <h3>{name}</h3>
      <h4>{cuisines}</h4>
      <h4>{rating}</h4>
      <h4>{distance}</h4>
      <h4>{time}</h4>
    </div>
  );
};

export default RestaurantCard;
