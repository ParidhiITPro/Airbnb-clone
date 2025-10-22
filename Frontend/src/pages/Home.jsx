import React from "react";
import ListingCard from "../components/ListingCard";

const Home = ({ listings }) => {
  if (listings.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        No results found. Try another search.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
      {listings.map((item) => (
        <ListingCard key={item.id} listing={item} />
      ))}
    </div>
  );
};

export default Home;
