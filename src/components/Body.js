import { useEffect, useState } from "react";
import { listMockData } from "../utilis/mockData";
import RestaurantCard from "./RestaurantCard";

const Body = () => {
  const [listOfRestaurants, setListOfRestaurants] = useState(listMockData);

  // useEffect(() => {
  //   getRestaurants();
  // }, []);

  // const getRestaurants = async () => {
  //   try {
  //     const data = await fetch("https://namastedev.com/api/v1/listRestaurants");
  //     const json = await data.json();
  //     setListOfRestaurants(json.data);
  //   } catch (error) {
  //     console.error("Error fetching restaurants:", error);
  //   }
  // };

  return (
    <div className="body">
      <div className="search">
        <button
          onClick={() => {
            const filteredList = listOfRestaurants.filter(
              (restaurant) => restaurant.rating > 4,
            );
            setListOfRestaurants(filteredList);
          }}
        >
          See high rated restaurants
        </button>
      </div>
      <div className="rest-container">
        {listOfRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.name} {...restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
