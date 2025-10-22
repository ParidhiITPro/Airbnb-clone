import { Link } from "react-router-dom";

const ListingCard = ({ listing }) => (
  <Link to={`/listing/${listing._id}`}>
    <div className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg cursor-pointer flex flex-col h-[300px]">
      <img src={listing.image} alt={listing.title} className="h-48 w-full object-cover" />
      <div className="p-4 flex flex-col justify-between flex-1">
        <h2 className="font-semibold">{listing.title}</h2>
        <p className="text-gray-500">{listing.location}</p>
        <p className="text-rose-600 font-bold">${listing.price}/day</p>
      </div>
    </div>
  </Link>
);

export default ListingCard