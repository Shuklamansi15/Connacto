import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const THEME_COLOR = "#1999d5";

// Mock search data — replace with API results later
const MOCK_RESULTS = [
  {
    id: 1,
    name: "Aarav Sharma",
    niche: "Fitness Influencer",
    followers: "120K",
    image: assets.profile_pic,
  },
  {
    id: 2,
    name: "Ishita Verma",
    niche: "Travel & Lifestyle",
    followers: "250K",
    image: assets.profile_pic,
  },
  {
    id: 3,
    name: "Rohan Gupta",
    niche: "Tech Reviews",
    followers: "98K",
    image: assets.profile_pic,
  },
];

const Search = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Get search query from location state (from Navbar)
  const [searchQuery, setSearchQuery] = useState(location.state?.searchQuery || "");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  // Search function (simulates filtering or API call)
  const performSearch = (query) => {
    setLoading(true);
    setTimeout(() => {
      const filtered = MOCK_RESULTS.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.niche.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
      setLoading(false);
    }, 800); // simulate network delay
  };

  useEffect(() => {
    if (searchQuery) performSearch(searchQuery);
  }, [searchQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      performSearch(searchQuery);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-6">
      {/* Search Header */}
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">
        Find the <span className="text-[#1999d5]">Right Influencer</span>
      </h1>

      {/* Search Bar */}
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl relative flex items-center mb-10"
      >
        <input
          type="text"
          placeholder="Search for Influencers, Niche, or Services..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full border border-gray-300 bg-white rounded-full py-3 px-5 pr-12 focus:outline-none focus:ring-2 focus:ring-[#1999d5]/50 text-gray-700"
        />
        <button
          type="submit"
          className="absolute right-2 bg-[#1999d5] text-white p-2 rounded-full hover:bg-[#1580b0] transition-colors"
        >
          <img src={assets.search_icon} alt="Search" className="w-5 h-5" />
        </button>
      </form>

      {/* Results Section */}
      {loading ? (
        <div className="text-gray-600 text-lg">Searching...</div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
          {results.map((influencer) => (
            <div
              key={influencer.id}
              className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition-all duration-300 border border-gray-100 cursor-pointer"
              onClick={() => navigate(`/influencer/${influencer.id}`)}
            >
              <img
                src={influencer.image}
                alt={influencer.name}
                className="w-24 h-24 object-cover rounded-full mx-auto mb-4"
              />
              <h2 className="text-lg font-semibold text-gray-800 text-center">
                {influencer.name}
              </h2>
              <p className="text-sm text-gray-500 text-center">{influencer.niche}</p>
              <p className="text-sm text-gray-600 text-center mt-2 font-medium">
                {influencer.followers} Followers
              </p>
              <div className="flex justify-center mt-3">
                <button className="text-white px-4 py-2 rounded-full text-sm font-semibold transition-colors"
                  style={{ backgroundColor: THEME_COLOR }}
                >
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-gray-500 text-lg mt-10">
          No results found for "<span className="font-semibold">{searchQuery}</span>"
        </div>
      )}
    </div>
  );
};

export default Search;
