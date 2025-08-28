import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  // Fetch users from Flask API
  useEffect(() => {
    fetch("http://localhost:5000/users") // Flask backend
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 to-gray-700 text-white flex flex-col items-center p-8">
      <h1 className="text-4xl font-bold mb-8">👥 User Directory</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {users.map((user, idx) => (
          <div
            key={idx}
            className="bg-gray-800 shadow-lg rounded-2xl p-6 hover:scale-105 transform transition"
          >
            <h2 className="text-xl font-semibold">{user.name}</h2>
            <p className="text-gray-300">{user.email}</p>
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <p className="mt-10 text-gray-400">Loading users...</p>
      )}
    </div>
  );
}

export default App;

