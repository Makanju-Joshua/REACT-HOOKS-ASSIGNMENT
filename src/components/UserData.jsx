import { useEffect, useState } from "react";
import "./UserData.css";

const UserData = () => {
	  const [user, setUser] = useState(null);
	  const [loading, setLoading] = useState(true);

	  useEffect(() => {
		      fetch("https://jsonplaceholder.typicode.com/users/1")
		        .then((res) => res.json())
		        .then((data) => {
				        setUser(data);
				        setLoading(false);
				      })
		        .catch((error) => {
				        console.error(error);
				        setLoading(false);
				      });
		    }, []);

	  if (loading) {
		      return <p className="loading">Loading...</p>;
		    }

	  return (
		      <div className="user-container">
		        <h2>User Data</h2>
		        <p><strong>Name:</strong> Joshua Onyedikachi</p>
		        <p><strong>Email:</strong> joshmakanju1@gmail.com</p>
		        <p><strong>City:</strong> Minna, Niger State, Niger</p>
		      </div>
		    );
};

export default UserData;
