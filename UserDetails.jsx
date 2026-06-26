import React, {
  useEffect,
  useState,
} from "react";

function UserDetails() {
  const [users, setUsers] =
    useState([]);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const response =
        await fetch(
          "https://fakestoreapi.com/users"
        );

      const data =
        await response.json();

      setUsers(data);
    } catch {
      setError(
        "Unable to Load Users"
      );
    }
  };

  return (
    <div className="users-section">
      <h2 className="section-title">
        Happy Customers
      </h2>

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <div className="users-grid">
        {users
          .slice(0, 4)
          .map((user) => (
            <div
              key={user.id}
              className="user-card"
            >
              <div className="avatar">
                {
                  user.name
                    .firstname[0]
                }
              </div>

              <h3>
                {
                  user.name
                    .firstname
                }{" "}
                {
                  user.name
                    .lastname
                }
              </h3>

              <p>
                {user.email}
              </p>

              <p>
                📞 {user.phone}
              </p>
            </div>
          ))}
      </div>
    </div>
  );
}

export default UserDetails;