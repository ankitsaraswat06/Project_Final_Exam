import React, { useState } from "react";
import MemeCard from "./components/MemeCard";
import useMemes from "./api/useMemes";

function App() {
  const { memes, loading, error } = useMemes();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMemes = memes.filter((meme) =>
    meme.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-4xl font-bold text-center mb-8">
        Meme Template Viewer
      </h1>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Search memes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {loading && <p className="text-center text-gray-600">Loading memes...</p>}
      {error && <p className="text-center text-red-500">Error: {error}</p>}

      {filteredMemes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
          {filteredMemes.map((meme) => (
            <MemeCard key={meme.id} name={meme.name} url={meme.url} />
          ))}
        </div>
      ) : (
        !loading && (
          <p className="text-center text-gray-600 text-lg mt-10">
            No memes found 😢
          </p>
        )
      )}
    </div>
  );
}

export default App;
