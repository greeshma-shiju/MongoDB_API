
const mongoose = require('mongoose');


const orderLineItemSchema = new  mongoose.Schema({
  product: { 
    type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true 
  },
  quantity: {
            type: Number, 
             required: true 
            },
  unitPrice: { 
              type: Number, 
              required: true 
            }
});


const orderSchema = new  mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  date: { 
         type: Date,
         default: Date.now },
  totalAmount: { 
              type: Number, 
              default: 0 },
              orderLineItems: [orderLineItemSchema]
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
