import React from "react";

const dummyLeaderboard = [
  { username: "Minji", stampsCount: 8, city: "Seoul" },
  { username: "Jisoo", stampsCount: 7, city: "Jeonju" },
  { username: "Hyun", stampsCount: 6, city: "Taebaek" },
  { username: "Sora", stampsCount: 5, city: "Busan" },
  { username: "Jun", stampsCount: 4, city: "Suncheon" }
];

const cityChapters = [
  "Seoul",
  "Jeonju",
  "Taebaek",
  "Busan",
  "Suncheon",
  "Gyeongju",
  "Jeju"
];

function Profile({ user }) {
  const currentCity =
    cityChapters[
      Math.min(user.stamps.length, cityChapters.length - 1)
    ] || "Seoul";

  return (
    <>
      <section className="profile-info" aria-label="User Information">
        <h1 tabIndex={0}>Hello, {user.username}!</h1>
        <p tabIndex={0}>
          Current City: <strong>{currentCity}</strong>
        </p>
      </section>

      <section className="stamp-list" aria-label="Stamp Collection">
        <h2 tabIndex={0}>Your Stamp Collection</h2>
        {user.stamps.length === 0 ? (
          <p tabIndex={0}>You have not collected any stamps yet.</p>
        ) : (
          <div className="stamp-grid">
            {user.stamps.map((stamp) => (
              <div
                key={stamp.id}
                className="stamp-item"
                tabIndex={0}
                aria-label={`Stamp for ${stamp.title}`}
              >
                {stamp.title}
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="leaderboard" aria-label="Leaderboard">
        <h2 tabIndex={0}>Leaderboard</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Username</th>
              <th scope="col">Stamps</th>
              <th scope="col">Current City</th>
            </tr>
          </thead>
          <tbody>
            {dummyLeaderboard.map(({ username, stampsCount, city }) => (
              <tr key={username}>
                <td tabIndex={0}>{username}</td>
                <td tabIndex={0}>{stampsCount}</td>
                <td tabIndex={0}>{city}</td>
              </tr>
            ))}
            <tr>
              <td tabIndex={0} style={{ fontWeight: "700" }}>
                {user.username} (You)
              </td>
              <td tabIndex={0} style={{ fontWeight: "700" }}>
                {user.stamps.length}
              </td>
              <td tabIndex={0} style={{ fontWeight: "700" }}>
                {currentCity}
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  );
}

export default Profile;
