import React, {useEffect,useState} from "react";

function Comments() {
  const [comments, setComments] =
    useState([]);

  useEffect(() => {
    fetch(
      "https://jsonplaceholder.typicode.com/comments"
    )
      .then((res) => res.json())
      .then((data) =>
        setComments(
          data.slice(0, 6)
        )
      );
  }, []);

  return (
    <div className="comments-section">
      <h2 className="section-title">
        Customer Reviews
      </h2>

      {comments.map(
        (comment) => (
          <div
            key={comment.id}
            className="review-card"
          >
            <div className="review-stars">
              ⭐⭐⭐
            </div>

            <h4>
              {comment.name}
            </h4>

            <p>
              {comment.body}
            </p>
          </div>
        )
      )}
    </div>
  );
}

export default Comments;