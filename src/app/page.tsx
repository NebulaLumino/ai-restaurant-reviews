"use client";
import { useState } from "react";

function Page() {
  const [restaurant, setRestaurant] = useState("");
  const [location, setLocation] = useState("");
  const [cuisine, setCuisine] = useState("Any");
  const [priceRange, setPriceRange] = useState("$$");
  const accent = "teal";
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!restaurant.trim()) { setError("Please enter a restaurant name."); return; }
    setLoading(true); setError(""); setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ restaurant, location, cuisine, priceRange }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) { setError(err.message); }
    finally { setLoading(false); }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className={`text-4xl font-bold mb-3 bg-gradient-to-r from-${accent}-400 to-${accent}-600 bg-clip-text text-transparent`}>AI Restaurant Review Generator</h1>
        <p className="text-gray-400 text-sm">Generate detailed, authentic restaurant reviews for any establishment</p>
      </div>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Restaurant Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Restaurant Name *</label>
            <input value={restaurant} onChange={e => setRestaurant(e.target.value)} placeholder="e.g., The French Laundry, Noma, Momofuku" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-teal-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Location</label>
            <input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g., San Francisco, Copenhagen" className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-teal-500" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Cuisine</label>
            <select value={cuisine} onChange={e => setCuisine(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-teal-500">
              <option>Any</option><option>French</option><option>Italian</option><option>Japanese</option><option>American</option><option>Mexican</option><option>Chinese</option><option>Korean</option><option>Indian</option><option>Mediterranean</option><option>Nordic</option><option>Peruvian</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Price Range</label>
            <select value={priceRange} onChange={e => setPriceRange(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-teal-500">
              <option>$</option><option>$$</option><option>$$$</option><option>$$$$</option>
            </select>
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-6">
        <button onClick={handleGenerate} disabled={loading} className={`px-8 py-3 rounded-lg font-semibold text-white ${loading ? 'bg-teal-700 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-500 transition-all'}`}>
          {loading ? "Writing Review..." : "Generate Review"}
        </button>
      </div>
      {error && <div className="bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300 text-sm mb-6">{error}</div>}
      {output && (
        <div className="bg-gray-800/70 border border-gray-700 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4 text-gray-200">Restaurant Review</h2>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{output}</pre>
        </div>
      )}
    </main>
  );
}
export default Page;
