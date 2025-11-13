import React from "react";

function MemeCard({ name, url }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-transform hover:scale-105 duration-200 overflow-hidden border border-black">
      <img src={url} alt={name} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h2 className="text-md font-semibold text-gray-800">{name}</h2>
      </div>
    </div>
  );
}

export default MemeCard;
