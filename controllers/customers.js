
const customerRepository= require('../repositories/customers')

         async function getAllCustomers(req,res){
        const customers=await customerRepository.getAllCustomers();
            
               res.status(200).json(customers); 
           }
           async function getCustomerById(req,res)
           {
                const id= req.params.id;
                
                const customer = await customerRepository.getCustomerById(id);
                res.status(200).json(customer);
               }
      
      async function createCustomer(req, res) {
    try {
        const saveData = await customerRepository.createCustomer({
            name: req.body.name,
                
            address: req.body.address,
            phone: req.body.phone
        });
        res.status(201).json(saveData);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}


async function updateCustomer(req,res) {
    const id=req.params.id;
        const data=req.body;
        try{
           const updatedCustomer=await customerRepository.updateCustomer(id,data)
            res.status(200).json(updatedCustomer);
        }
        catch(error){
            res.status(500).json({message:error.message});
        }
    
}
async function deleteCustomer(req,res)
{
    const id=req.params.id;
        try{
           await customerRepository.deleteCustomer(id);
            res.status(200).json({message:"Deleted Succesfully"})
        }
        catch (error){
            res.status(500).json({message:error.message})
        }
}
module.exports={
            getAllCustomers,
            getCustomerById,
            createCustomer,
            updateCustomer,
            deleteCustomer,
            
           }