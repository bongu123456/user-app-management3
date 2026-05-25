import { useState } from "react";
import {useForm} from "react-hook-form"
import { useNavigate } from "react-router-dom";
import { apiUrl } from "../lib/api";
 
function AddUser() {

  const { register, handleSubmit, formState:{errors} } = useForm();
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState(null);

  const navigate = useNavigate();

  const onUserCreate = async(newUser)=>{
    setLoading(true);
    setError(null);

    try{
      let res = await fetch(apiUrl("/user-api/users"),{
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
      })

      if(res.status===201){
        navigate("/users-list")
        return;
      }

      let data = await res.json().catch(()=>null);
      throw new Error(data?.message || "Failed to create user")

    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <p className="text-center text-2xl text-orange-600">Loading...</p>
  }

  return (
    <div className="max-w-md mx-auto mt-10">

      <h1 className="text-4xl text-center mb-8">Add New User</h1>
      {error && <p className="text-center text-red-600 mb-4">{error}</p>}
      <form onSubmit={handleSubmit(onUserCreate)} className="flex flex-col gap-4">

        <input type="text" placeholder="Name" {...register("name",{required:"Name required"})} className="border p-2 rounded" />
        <p className="text-red-500">{errors.name?.message}</p>

        <input type="email" placeholder="Email" {...register("email",{required:"Email required"})} className="border p-2 rounded" />
        <p className="text-red-500">{errors.email?.message}</p>

        <input type="date" {...register("dateOfBirth",{required:"Date required"})} className="border p-2 rounded" />
        <p className="text-red-500">{errors.dateOfBirth?.message}</p>

        <input type="number" placeholder="Mobile Number" {...register("mobileNumber",{required:"Mobile required"})} className="border p-2 rounded" />
        <p className="text-red-500">{errors.mobileNumber?.message}</p>

        <button className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Add User
        </button>

      </form>

    </div>
  )
}

export default AddUser
