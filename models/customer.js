
const mongoose = require('mongoose');

const addressSchema= new mongoose.Schema({
     addressLine1:{
       require:true,
         type:String
     },
     city:{
        require:true,
       type:String
  },
  place:{
    require:true,
    type:String
  },
   pinCode:{
        require:true,
       type:Number
     }
 })


const customerSchema = new mongoose.Schema({
  name: { 
    type: String,
     required: true 
    },
  
  address: addressSchema,
  phone: { 
    type: String 
  },
 
});
const Customer = mongoose.model('Customer', customerSchema);
module.exports = Customer ;
