
const orderRepository = require('../repositories/orders');
const customersService = require('../services/customers')

async function getAllOrders(req, res) {
    try {
        const orders = await orderRepository.getAllOrders();
        res.status(200).json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function getOrderById(req, res) {
    try {
        const order = await orderRepository.getOrderById(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });
        res.status(200).json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function createOrder(req, res) {
    try {
        const order = await customersService.createOrder(req.body);
        res.status(201).json(order);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

async function updateOrder(req, res) {
    try {
        const updatedOrder = await orderRepository.updateOrder(req.params.id, req.body);
        res.status(200).json(updatedOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

async function deleteOrder(req, res) {
    try {
        await orderRepository.deleteOrder(req.params.id);
        res.status(200).json({ message: "Order deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllOrders,
    getOrderById,
    createOrder,
    updateOrder,
    deleteOrder
};
