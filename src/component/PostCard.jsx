import {
  useState,
  useEffect
} from "react";

function PostCard({
  image,
  caption
}) {
  const [likes, setLikes] =
    useState(0);

  useEffect(() => {
    document.title =
      `${likes} Likes`;
  }, [likes]);

  return (
    <div className="post-card">
      <img
        src={image}
        alt=""
      />

      <div className="post-content">
        <p>{caption}</p>

        <button
          onClick={() =>
            setLikes(likes + 1)
          }
        >
          ❤️ {likes}
        </button>
      </div>
    </div>
  );
}

export default PostCard;