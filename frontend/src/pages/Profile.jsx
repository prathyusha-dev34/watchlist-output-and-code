import React from "react";

function Profile() {

  const user = {
    name: "John Doe",
    email: "john@example.com",
  };

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/login";

  };

  return (
    <div className="page">

      <h1>Profile</h1>

      <div className="profile-card">

        <img
          src="https://i.pravatar.cc/120"
          alt="profile"
        />

        <h2>{user.name}</h2>

        <p>{user.email}</p>

        <button onClick={logout}>
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;