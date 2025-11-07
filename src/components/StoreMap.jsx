import React from "react";

const StoreMap = ({ storeName, coordinates }) => {
  // Construct the Google Maps embed URL from the coordinates
  const mapSrc = `https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=15&output=embed`;

  return (
    <div className="rounded-lg shadow-md overflow-hidden border border-neutral-200/80">
      <iframe
        title={`Location of ${storeName}`}
        src={mapSrc}
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
};

export default StoreMap;
