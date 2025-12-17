import React, { useMemo, useState, useCallback } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import ConversationModal from "../components/ConversationModal";

const seoulCenter = [37.5665, 126.978]; // Seoul lat lng

const challenges = [
  { id: 1, title: "Cafe", description: "Order coffee and chat." },
  { id: 2, title: "Bakery", description: "Buy bread and greet the owner." },
  { id: 3, title: "Subway Station", description: "Ask for directions." },
  { id: 4, title: "Palace", description: "Learn about Korean history." },
  { id: 5, title: "Shopping Mall", description: "Shop and ask for help." },
  { id: 6, title: "Traditional Market", description: "Bargain and buy local goods." },
  { id: 7, title: "Restaurant", description: "Order food and compliment." },
  { id: 8, title: "Bookstore", description: "Ask for book recommendations." },
  { id: 9, title: "Post Office", description: "Send a letter and ask about services." },
  { id: 10, title: "Train Station", description: "Buy ticket and ask schedule." }
];

// Custom icon for pins
const pinIcon = new L.Icon({
  iconUrl:
    "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [30, 40],
  iconAnchor: [15, 40],
  popupAnchor: [0, -40],
  shadowUrl: null,
  shadowSize: null,
  shadowAnchor: null
});

// Utility to generate random coordinates near Seoul center within bounds
function generateRandomPositions(count) {
  const bounds = {
    latMin: 37.54,
    latMax: 37.59,
    lngMin: 126.95,
    lngMax: 127.02
  };

  const positions = [];
  const offset = 0.002; // minimal distance between pins

  function isFarEnough(lat, lng) {
    return positions.every(
      ([pl, plng]) =>
        Math.abs(pl - lat) > offset && Math.abs(plng - lng) > offset
    );
  }

  while (positions.length < count) {
    const lat =
      Math.random() * (bounds.latMax - bounds.latMin) + bounds.latMin;
    const lng =
      Math.random() * (bounds.lngMax - bounds.lngMin) + bounds.lngMin;

    if (isFarEnough(lat, lng)) {
      positions.push([lat, lng]);
    }
  }
  return positions;
}

function MapPage({ user, addStamp }) {
  // Generate random positions once
  const positions = useMemo(() => generateRandomPositions(challenges.length), []);

  // Modal state
  const [activeChallenge, setActiveChallenge] = useState(null);

  // Close modal
  const closeModal = useCallback(() => setActiveChallenge(null), []);

  // When conversation completes, add stamp and close modal
  const onConversationComplete = useCallback(
    (challenge) => {
      addStamp({ id: challenge.id, title: challenge.title });
      closeModal();
    },
    [addStamp, closeModal]
  );

  return (
    <>
      <MapContainer
        center={seoulCenter}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "60vh", width: "100%", borderRadius: 12 }}
        aria-label="Map of Seoul with conversation challenges"
      >
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {challenges.map((challenge, idx) => (
          <Marker
            key={challenge.id}
            position={positions[idx]}
            icon={pinIcon}
            eventHandlers={{
              click: () => setActiveChallenge(challenge)
            }}
            keyboard={true}
            title={challenge.title}
          >
            <Popup>
              <strong>{challenge.title}</strong>
              <br />
              {challenge.description}
              <br />
              <button
                type="button"
                onClick={() => setActiveChallenge(challenge)}
                style={{
                  marginTop: "0.5rem",
                  padding: "0.3rem 0.6rem",
                  borderRadius: "6px",
                  backgroundColor: "#3367D6",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer"
                }}
                aria-label={`Start conversation challenge: ${challenge.title}`}
              >
                Start Conversation
              </button>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      <ConversationModal
        challenge={activeChallenge}
        onClose={closeModal}
        onComplete={() => onConversationComplete(activeChallenge)}
      />
    </>
  );
}

export default MapPage;
