import { useState } from "react";

const MAX_LIKES = 5;

function LikeButton() {
  const [likes, setLikes] = useState(0);
  const isMax = likes >= MAX_LIKES;

  return (
    <button
      className="btn-small"
      disabled={isMax}
      onClick={() => setLikes(likes + 1)}
    >
      {isMax ? `Max (${MAX_LIKES})` : `Like (${likes})`}
    </button>
  );
}

export default LikeButton;