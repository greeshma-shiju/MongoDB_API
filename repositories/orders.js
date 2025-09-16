
const  Order  = require('../models/order');

async function getAllOrders() {
    return await Order.find()
        .populate('customer')
        .populate('orderLineItems.product', 'title category brand');
}

async function getOrderById(id) {
    return await Order.findById(id)
        .populate('customer')
        .populate('orderLineItems.product', 'title category brand');
}

async function createOrder(orderData) {
    const order = new Order(orderData);
    return await order.save();
}

async function updateOrder(id, data) {
    await Order.findByIdAndUpdate(id, data);
    return await Order.findById(id)
        .populate('customer')
        .populate('orderLineItems.product');
}

async function deleteOrder(id) {
    return await Order.findByIdAndDelete(id);
}

module.exports = {
    getAllOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder,
};
