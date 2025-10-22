import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const ListingDetails = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/listings/${id}`);
        if (!res.ok) throw new Error("Failed to fetch listing");
        const data = await res.json();
        setListing(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id]);

  if (loading)
    return <p className="text-center mt-10 text-gray-500">Loading listing...</p>;

  if (error)
    return (
      <div className="text-center mt-10">
        <p className="text-red-500">{error}</p>
        <Link
          to="/"
          className="mt-4 inline-block bg-rose-600 text-white px-4 py-2 rounded-md"
        >
          Back to Home
        </Link>
      </div>
    );

  if (!listing)
    return (
      <div className="text-center mt-10">
        <p>Listing not found.</p>
        <Link
          to="/"
          className="mt-4 inline-block bg-rose-600 text-white px-4 py-2 rounded-md"
        >
          Back to Home
        </Link>
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-4">
      <img
        src={listing.image}
        alt={listing.title}
        className="w-full h-96 object-cover rounded-xl shadow-md"
      />
      <h1 className="text-3xl font-bold mt-4">{listing.title}</h1>
      <p className="text-gray-600 mt-1">{listing.location}</p>
      <p className="mt-3 text-lg">{listing.description}</p>
      <div className="mt-4 text-xl font-semibold text-rose-600">
        ₹{listing.price} / night
      </div>
      <Link
        to="/"
        className="mt-6 inline-block bg-gray-800 text-white px-4 py-2 rounded-md"
      >
        Back to Listings
      </Link>
    </div>
  );
};

export default ListingDetails;
