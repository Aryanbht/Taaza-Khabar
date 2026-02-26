import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

const App = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState("en");
  const [topic, setTopic] = useState("General Knowledge");
  const [searchInput, setSearchInput] = useState("");

  useEffect(() => {
    getData();
  }, [language, topic]);

  const getData = async () => {
    setLoading(true);

    const response = await axios.get(
      `https://gnews.io/api/v4/search?q=${topic}&lang=${language}&max=9&apikey=0fa41429cc314e63e48751d3c1c6debd`
    );

    setData(response.data.articles);
    setLoading(false);
  };

  const handleSearch = () => {
    if (searchInput.trim() !== "") {
      setTopic(searchInput);
      setSearchInput("");
    }
  };

  const printData = data.map((e, i) => {
    return (
      <div
        key={i}
        className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
      >
        <img
          src={e.image}
          alt=""
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h2 className="text-lg font-bold mb-2">{e.title}</h2>
          <p className="text-gray-600 text-sm mb-3">
            {e.description}
          </p>
          <a
            href={e.url}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 font-semibold hover:underline"
          >
            Read More →
          </a>
        </div>
      </div>
    );
  });

  const trendingTopics = [
    "Bollywood",
    "Cricket",
    "Technology",
    "Politics",
    "Startups",
  ];

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-red-600 text-white py-4 shadow-md">
        <h1 className="text-3xl font-bold text-center">
          📰 Taaza Khabar
        </h1>
      </div>

      <div className="max-w-6xl mx-auto p-4">

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-lg shadow mb-6 flex gap-3">
          <input
            type="text"
            placeholder="Search news topic..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
          />
          <button
            onClick={handleSearch}
            className="bg-red-600 text-white px-5 rounded-lg hover:bg-red-700 transition"
          >
            Search
          </button>
        </div>

        {/* Language + Trending */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">

          {/* Language */}
          <div className="bg-white p-4 rounded-lg shadow w-full md:w-1/3">
            <label className="block text-gray-700 font-semibold mb-2">
              Select Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>
          </div>

          {/* Trending */}
          <div className="bg-white p-4 rounded-lg shadow w-full md:w-2/3">
            <h2 className="font-semibold text-gray-700 mb-3">
              🔥 Trending Topics
            </h2>
            <div className="flex flex-wrap gap-3">
              {trendingTopics.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setTopic(item)}
                  className={`px-3 py-1 rounded-full transition ${
                    topic === item
                      ? "bg-red-600 text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* News Section */}
        {loading ? (
          <div className="text-center mt-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-red-500 mx-auto"></div>
            <p className="mt-4 text-gray-600 text-lg">
              Loading Latest News...
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {printData}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;