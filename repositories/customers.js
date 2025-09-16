 
  const  Customer  = require('../models/customer');
  //get
  async function getAllCustomers(){
         const customers=await Customer.find();
         return customers;
           }
   //get by id        
async function getCustomerById(id){
  const customer=await Customer.findById(id);
   return customer;
}
//post
async function createCustomer(data) {
    const newCustomer = new Customer(data);
    const saveData=await newCustomer.save();
    return saveData
    }
//patch
async function updateCustomer(id,data)
{
 const result=await Customer.findByIdAndUpdate(id,data);
 const updateData=await Customer.findById(id)
 return updateData
}

//delete
async function deleteCustomer(id){
 const result=await Customer.findByIdAndDelete(id);
 return result;
}


module.exports={
    getAllCustomers,
    getCustomerById,
    createCustomer,
    updateCustomer,
    deleteCustomer,

    
}