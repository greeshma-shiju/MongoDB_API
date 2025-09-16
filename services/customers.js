
const orderRepository = require('../repositories/orders');
async function createOrder(orderData) {
  let totalAmount = 0;

  orderData.orderLineItems.forEach(item => {
    totalAmount += item.quantity * item.unitPrice;
  });

  
  const orderToSave = {
    customer: orderData.customer,
    orderLineItems: orderData.orderLineItems,
    totalAmount,
    date: new Date()
  };

 
  return await orderRepository.createOrder(orderToSave);
}

module.exports = {
  createOrder
};
