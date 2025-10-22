import React, { useState, useEffect, useContext } from "react";
import Header from "./components/Header";
import CategoryChips from "./components/CategoryChips";
import Home from "./pages/Home";
import { AuthContext } from "./context/AuthContext";
import Auth from "./pages/Auth";
import CreateListing from "./pages/CreateListing";
import { Routes, Route } from "react-router-dom";
import ListingDetails from "./pages/ListingDetails";

function App() {
  const { user } = useContext(AuthContext);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [listings, setListings] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Apartment", "Villa", "Studio", "Cottage", "Private Room"];

  
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/listings");
        const data = await res.json();
        setListings(data);
        setFiltered(data);
      } catch (err) {
        console.error("Error fetching listings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  // 🔹 Handle category filter
  useEffect(() => {
    if (selectedCategory === "All") {
      setFiltered(listings);
    } else {
      setFiltered(listings.filter((item) => item.category === selectedCategory));
    }
  }, [selectedCategory, listings]);

  // 🔹 Handle search
  const handleSearch = () => {
    const results = listings.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.location.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
    setFiltered(results);
  };

  if (!user) return <Auth />;

  return (
    <div className="min-h-screen bg-slate-50">
      <Header query={query} setQuery={setQuery} onSearchClick={handleSearch} />
      <CategoryChips
        categories={categories}
        selected={selectedCategory}
        setSelected={setSelectedCategory}
      />
      <main className="max-w-6xl mx-auto p-4">
        <h1 className="text-2xl font-semibold mt-4">Explore Stays</h1>
        {loading ? (
          <p className="text-center mt-10 text-gray-600">Loading listings...</p>
        ) : (
          <Routes>
            <Route path="/" element={<Home listings={filtered} />} />
            <Route path="/listing/:id" element={<ListingDetails />} />
            <Route path="/create" element={<CreateListing />} />
          </Routes>
        )}
      </main>

      <footer className="bg-white border-t text-center text-sm text-slate-600 py-4">
        © {new Date().getFullYear()} air-clone — Built with React & Tailwind
      </footer>
    </div>
  );
}

export default App;
