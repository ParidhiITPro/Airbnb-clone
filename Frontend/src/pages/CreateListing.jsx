import React, { useState } from "react";

const CreateListing = () => {
  const [form, setForm] = useState({
    title: "",
    location: "",
    category: "Apartment",
    price: "",
    image: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const categories = ["Apartment", "Villa", "Studio", "Cottage", "Private Room"];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const res = await fetch("http://localhost:5000/api/listings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to create listing");

      setForm({
        title: "",
        location: "",
        category: "Apartment",
        price: "",
        image: "",
        description: "",
      });
      setSuccess(true);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md mt-10">
      <h2 className="text-2xl font-semibold mb-4">Create a New Listing</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full border rounded p-2"
          required
        />

        <input
          type="text"
          placeholder="Location"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          className="w-full border rounded p-2"
          required
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full border rounded p-2"
        >
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Price per night"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="w-full border rounded p-2"
          required
        />

        <input
          type="url"
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="w-full border rounded p-2"
          required
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full border rounded p-2"
          rows="4"
          required
        ></textarea>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-rose-600 text-white py-2 rounded hover:bg-rose-700"
        >
          {loading ? "Creating..." : "Create Listing"}
        </button>
      </form>

      {success && (
        <p className="text-green-600 text-center mt-4">
          ✅ Listing created successfully!
        </p>
      )}
    </div>
  );
};

export default CreateListing;
