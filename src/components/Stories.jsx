import React from "react";

function Stories() {
  const users = [
    "ankit",
    "rahul",
    "chetan",
    "pratap",
    "rohit",
    "amit","pratap",
    "rohit",
    "amit"
  ];

  return (
    <div className="stories">
      {users.map((user, index) => (
        <div className="story" key={index}>
          <img
            src={`https://i.pravatar.cc/100?img=${index + 10}`}
            alt={user}
          />
          <span>{user}</span>
        </div>
      ))}
    </div>
  );
}

export default Stories;
