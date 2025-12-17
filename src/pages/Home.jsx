import React from "react";

function Home({ user }) {
  return (
    <>
      <section aria-label="User statistics" className="card-container">
        <div className="card" tabIndex={0}>
          <h2>Day Streak</h2>
          <p>{user.dayStreak}</p>
        </div>
        <div className="card" tabIndex={0}>
          <h2>Number of Stamps</h2>
          <p>{user.stamps.length}</p>
        </div>
        <div className="card" tabIndex={0}>
          <h2>Conversations</h2>
          <p>{user.conversationsCount}</p>
        </div>
      </section>

      <section aria-label="Daily challenge" className="card-container">
        <div className="card" tabIndex={0}>
          <h2>Daily Challenge</h2>
          <p>
            Practice a conversation at the <strong>Cafe</strong> today!
          </p>
        </div>
        <div className="card" tabIndex={0}>
          <h2>Stamp Collection</h2>
          <p>
            Collect stamps by completing conversations at different places in{" "}
            <strong>Seoul</strong>.
          </p>
        </div>
      </section>
    </>
  );
}

export default Home;
