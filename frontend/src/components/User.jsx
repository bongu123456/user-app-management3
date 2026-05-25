import { useEffect, useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import { apiUrl } from "../lib/api";

function User() {

  let {state} = useLocation();
  const { id } = useParams();
  const [user, setUser] = useState(state);
  const [loading, setLoading] = useState(!state && Boolean(id));
  const [error, setError] = useState(null);

  useEffect(() => {
    if (state || !id) return;

    const fetchUser = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(apiUrl(`/user-api/users/${id}`));

        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(data?.message || `Failed to fetch user (${res.status})`);
        }

        const data = await res.json();
        setUser(data.payload);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, state]);

  if(loading){
    return <h2 className="text-center text-2xl text-orange-600">Loading user...</h2>
  }

  if(error){
    return (
      <div className="text-center mt-10">
        <p className="text-red-600 mb-4">{error}</p>
        <Link to="/users-list" className="text-blue-600 underline">Back to users</Link>
      </div>
    )
  }

  if(!user){
    return <h2 className="text-center">No user selected</h2>
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 shadow-lg rounded">

      <h1 className="text-3xl mb-6 text-center">User Details</h1>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Date Of Birth:</b> {new Date(user.dateOfBirth).toLocaleDateString()}</p>
      <p><b>Mobile:</b> {user.mobileNumber}</p>
      <Link to="/users-list" className="inline-block mt-6 text-blue-600 underline">Back to users</Link>

    </div>
  )
}

export default User
