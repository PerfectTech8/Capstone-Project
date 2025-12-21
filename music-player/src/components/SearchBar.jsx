import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query);
    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex mb-4">
      <input
        type="text"
        placeholder="Search for a song, artist, or album"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 p-2 border rounded-l-md focus:outline-none"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 rounded-r-md hover:cursor-pointer hover:bg-red-500">
        Search
      </button>
    </form>
  );
};

export default SearchBar;