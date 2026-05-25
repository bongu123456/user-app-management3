import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
import { apiUrl } from "../lib/api";

function UserList() {

  const [users, setUsers] = useState([])
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  let navigate = useNavigate();

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);

    try {
      let res = await fetch(apiUrl("/user-api/users"), { method: "GET" });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || `Failed to fetch users (${res.status})`);
      }

      const data = await res.json();
      setUsers(data.payload || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, [])

  //go to user
  const gotoUser=(userObj)=>{
    navigate(`/users/${userObj._id}`, { state: userObj })
  }

  const deleteUser = async (event, userObj) => {
    event.stopPropagation();
    setError(null);

    try {
      const res = await fetch(apiUrl(`/user-api/users/${userObj._id}`), {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || `Failed to delete user (${res.status})`);
      }

      setUsers((currentUsers) => currentUsers.filter((user) => user._id !== userObj._id));
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }

  

  if (loading) {
    return <p className="text-center text-2xl text-orange-600">Loading users...</p>
  }

  return (
    <div>
      <h1 className="text-3xl text-amber-400 mb-6">List of Users</h1>
      {error && (
        <div className="mb-4">
          <p className="text-center text-red-600 mb-2">{error}</p>
          <div className="flex justify-center">
            <button
              type="button"
              onClick={fetchUsers}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Retry
            </button>
          </div>
        </div>
      )}
      {!error && users.length === 0 && (
        <p className="text-center text-slate-600">No users found. Add a user to get started.</p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {
          users.map(userObj => <div key={userObj._id || userObj.email} onClick={() => gotoUser(userObj)} className="p-6 shadow-2xl cursor-pointer rounded bg-white">
            <p className="text-2xl break-words">{userObj.name}</p>
            <p className="text-lg break-words text-slate-700">{userObj.email}</p>
            <button
              type="button"
              onClick={(event) => deleteUser(event, userObj)}
              className="mt-4 bg-red-500 text-white px-3 py-2 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>)
        }
      </div>
    </div>
  )
}

export default UserList
