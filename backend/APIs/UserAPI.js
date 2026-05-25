// Create min-express app
import exp from 'express'
import { UserModel } from '../models/UserModel.js'
export const UserApp=exp.Router()

const asyncHandler = (handler) => (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
}

// USER API ROUTES

// Create User
UserApp.post('/users',asyncHandler(async(req,res)=>{
    //get new user
    const newUser=req.body
    //create user document
    const newUserDocument=new UserModel(newUser)
    //save new user 
    let user=await newUserDocument.save()
    //save res
    res.status(201).json({message:"User Created",payload: user})
}))


// Read all Users 
UserApp.get("/users",asyncHandler(async(req,res)=>{
    //read all users
    let usersList=await UserModel.find({status:true})
    //send res
    res.status(200).json({message:"Users" , payload: usersList})
}))


// Read a User by ID 
UserApp.get("/users/:id",asyncHandler(async(req,res)=>{
    //get user if from url
    let uid=req.params.id;
    //find user by ID
    let user=await UserModel.findOne({_id:uid,status:true})
    //check user
    if(!user){
        return res.status(404).json({message:"user not found"})
    }
    //send res
    res.status(200).json({message:"User found",payload:user}) 
}))


// Delete a User by ID 
UserApp.delete("/users/:id",asyncHandler(async(req,res)=>{
    //get user if from url
    let uid=req.params.id;
    //find user and change status to false
    let user=await UserModel.findByIdAndUpdate(uid,{$set:{status:false}})
    //check user
    if(!user){
        return res.status(404).json({message:"user not found"})
    }
    //send res
    res.status(200).json({message:"User removed"}) 
}))  


// Activate User(change status to true)
UserApp.patch("/users/:id/activate",asyncHandler(async(req,res)=>{
    //get user if from url
    let uid=req.params.id;
    //find user and change status to true
    let user=await UserModel.findByIdAndUpdate(uid,{$set:{status:true}},{new:true})
    if(!user){
        return res.status(404).json({message:"user not found"})
    }
    //send res
    res.status(200).json({message:"User activated", payload:user}) 
}))

// Update a user by ID (partial update)
// Allowed fields: name, email, dateOfBirth, mobileNumber
UserApp.patch("/users/:id", asyncHandler(async (req, res) => {
    const uid = req.params.id;
    const { name, email, dateOfBirth, mobileNumber } = req.body || {};

    const update = {};
    if (name !== undefined) update.name = name;
    if (email !== undefined) update.email = email;
    if (dateOfBirth !== undefined) update.dateOfBirth = dateOfBirth;
    if (mobileNumber !== undefined) update.mobileNumber = mobileNumber;

    if (Object.keys(update).length === 0) {
        return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    const user = await UserModel.findOneAndUpdate(
        { _id: uid, status: true },
        { $set: update },
        { new: true, runValidators: true }
    );

    if (!user) {
        return res.status(404).json({ message: 'user not found' });
    }

    return res.status(200).json({ message: 'User updated', payload: user });
}));
