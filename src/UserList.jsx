import React, { useState, useEffect } from "react";
import axios from "axios";

const UserList = () => {
  
  const [listOfUser, setListOfUser] = useState([]);

 
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setListOfUser(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container">
      <h1>Liste des utilisateurs</h1>
      <div className="user-grid">
        {listOfUser.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-avatar">
              {user.name.charAt(0)}
            </div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.phone}</p>
            <span className="badge">{user.company.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
export default UserList;