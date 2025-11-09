
import validator from 'validator'
import bcrypt from "bcrypt"
import userModel from '../models/userModel.js'
import jwt from 'jsonwebtoken'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js'
import appointmentModel from '../models/appointmentModel.js'
import Stripe from "stripe";



const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

//Api to register user 
const registerUser= async(req,res)=>{
    try {
        const {name,email,password}=req.body
        if(!name || !password || !email){
            return res.json({
                success:false,
                message:"Missing Details"
            })
        }
        //validating email format
        if(!validator.isEmail(email)){
            return res.json({
                success:false,
                message:"Enter a valid email"
            })


        }
        //validating strong password
        if(password.length < 8){
            return res.json({
                success:false,
                message:"Enter a strong password"
            })

        }
        //hashing user password
        const salt =await bcrypt.genSalt(10)
        const hashedPassword=await bcrypt.hash(password,salt)
        const userData={
            name,email,password:hashedPassword
        }
      const newUser=new userModel(userData)
      const user=await newUser.save()
      const token=jwt.sign({id:user._id},process.env.JWT_SECRET)
      res.json({success:true,
        token})
      



        
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:error.message
        })
        
    }
}

//API for user login
const loginUser= async (req,res)=>{
    try {
        const {email,password}=req.body
        const user= await userModel.findOne({email})
        if(!user){
           return res.json({
                sucess:false,message:"User does not exist"
            })
        }
        const isMatch=await bcrypt.compare(password,user.password)
        if(isMatch){
            const token =jwt.sign({id:user._id},process.env.JWT_SECRET)
            res.json({
                success:true,token
            })
        }else{
            res.json({
                success:false,
                message:"Invalid Credentials"
            })
        }
        
    } catch (error) {
        console.log(error)
        res.json({
            success:false,
            message:error.message
        })
        
    }
}
//API to get user profile data
 const getProfile = async (req, res) => {
  try {
    const userData = await userModel.findById(req.user.id).select("-password");
    if (!userData) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    const parsedUserData = {
      ...userData._doc,
      address:
        typeof userData.address === "string"
          ? JSON.parse(userData.address)
          : userData.address,
    };

    res.json({
      success: true,
      userData:parsedUserData,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};
//API to update user profile


const updateProfile = async (req, res) => {
  try {
    const { name, phone, address, dob, gender } = req.body;
    const imageFile = req.file; 

    if (!name || !phone || !dob || !gender) {
      return res.json({
        success: false,
        message: "Data Missing",
      });
    }

    
    const userId = req.user.id;

    // Address string parse
    const parsedAddress =
      typeof address === "string" ? JSON.parse(address) : address;

    // Update basic details
    await userModel.findByIdAndUpdate(userId, {
      name,
      phone,
      address: parsedAddress,
      dob,
      gender,
    });

    if (imageFile) {
      const imageUpload = await cloudinary.uploader.upload(imageFile.path, {
        resource_type: "image",
      });
      const imageURL = imageUpload.secure_url;

      await userModel.findByIdAndUpdate(userId, { image: imageURL });
    }

    res.json({
      success: true,
      message: "Profile Updated Successfully",
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
  }
};

// API to book apppointment
const bookAppointment=async(req,res)=>{
  try {
     const userId = req.user.id;
    const {docId,slotDate,slotTime}=req.body
    const docData=await doctorModel.findById(docId).select('-password')
    if(!docData.available){
       return res.json({
        success:false,
        message:"Doctor Not Available"
      })
    }
    let slots_booked=docData.slots_booked
    //checking for slots availability
    if(slots_booked[slotDate]){
      if(slots_booked[slotDate].includes(slotTime)){
         return res.json({
        success:false,
        message:"Slot Not Available"
      })
      }else{
        slots_booked[slotDate].push(slotTime)
      }

    }else{
      slots_booked[slotDate]=[]
      slots_booked[slotDate].push(slotTime)
    }

   const userData=await userModel.findById(userId).select('-password')
   delete docData.slots_booked
   const appointmentData={
    userId,docId,
    userData,
    docData,
    amount:docData.fees,
    slotTime,
    slotDate,
    date:Date.now()

   }
 const newAppointment=new appointmentModel(appointmentData)
 await newAppointment.save()
 //Save new slots data in doctors data
  await doctorModel.findByIdAndUpdate(docId,{slots_booked})
 res.json({
  success:true,
  message:"Appointment Booked Successfully"
 })
    
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
    
  }

}
// API TO GET USER APPOINTMENT FOR FRONTEND MY_APPOINTMENT PAGE
const listAppointment=async(req,res)=>{
  try {
      const userId = req.user.id;
      const appointments=await appointmentModel.find({
        userId
      })
      res.json({
        success:true,
        appointments
      })
   
    
  } catch (error) {
    
     console.log(error);
    res.json({
      success: false,
      message: error.message,
    });
     
  }
}
//API for cancel Appointment
const cancelAppointment=async(req,res)=>{
  try {

   const userId = req.user.id; 
   const {appointmentId}=req.body 
   const appointmentData=await appointmentModel.findById(appointmentId) 
   //Verify appointment user
   if(appointmentData.userId!==userId) {
    return res.json({
      success:false,
      message:'Unauthorized action '
    })
   }
   await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})
   //Removing doctor slots
   const {docId,slotDate,slotTime}=appointmentData
   const doctorData= await doctorModel.findById(docId)
   let slots_booked=doctorData.slots_booked
   slots_booked[slotDate]=slots_booked[slotDate].filter(e => e !== slotTime)
  await doctorModel.findByIdAndUpdate(docId,{slots_booked})
  res.json({success:true, message:"Appointment Cancelled"})
    
  } catch (error) {
    console.log(error)
    res.json({
      success:false,message:error.message
    })
  }
}

// API to create Stripe Payment Intent
const makePayment = async (req, res) => {
  try {
    const userId = req.user.id;
    const { appointmentId } = req.body;

    // Find appointment
    const appointment = await appointmentModel.findById(appointmentId);
    if (!appointment) {
      return res.json({
        success: false,
        message: "Appointment not found",
      });
    }

    const amount = appointment.amount; // doctor fees

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount * 100,
      currency: "usd",
      metadata: { appointmentId, userId },
      automatic_payment_methods: { enabled: true },
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret,
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};
// API to confirm payment
const confirmPayment = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    await appointmentModel.findByIdAndUpdate(appointmentId, {
      payment: true,
      paymentDate: Date.now(),
    });

    res.json({
      success: true,
      message: "Payment Successful",
    });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};







export {registerUser,loginUser,getProfile,updateProfile,bookAppointment,listAppointment,cancelAppointment,makePayment,confirmPayment}