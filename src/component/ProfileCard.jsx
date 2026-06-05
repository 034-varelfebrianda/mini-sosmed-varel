import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

function ProfileCard() {
  const user = useContext(UserContext);

  const [followed, setFollowed] =
    useState(false);

  return (
    <div className="profile-card">
      <img
        src={user.profile}
        alt={`${user.nickname || user.name} avatar`}
      />

      <h2>{user.nickname || user.name}</h2>
      <p className="username">{user.username}</p>

      <div className="stats">
        <span>
          {user.followers}
          <br />
          Followers
        </span>

        <span>
          {user.following}
          <br />
          Following
        </span>
      </div>

      <button
        onClick={() =>
          setFollowed(!followed)
        }
      >
        {followed
          ? "Following"
          : "Follow"}
      </button>
    </div>
  );
}

export default ProfileCard;