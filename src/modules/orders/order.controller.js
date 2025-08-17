import { createResponse } from "../../common/config/response.config.js";
import instance from "../../common/services/axios.js";
import crypto from "crypto";

// 4. Lấy thông tin các đơn hàng với tổng giá trị trên 10 triệu
export const getHighValueOrders = async (req, res) => {
    try {
        const { data } = await instance.get("/orders");
        const highValueOrders = data.filter(order => order.totalPrice > 10000000);

        createResponse(res, 200, "Lấy dữ liệu đơn hàng thành công", highValueOrders);
    } catch (err) {
        createResponse(res, 500, "Lấy dữ liệu đơn hàng thất bại");
    }
};

// 7. Tạo mới đơn hàng
export const createOrder = async (req, res) => {
    try {
      const { customerId, productId, quantity } = req.body;
  
      if (!customerId || !productId || !quantity) {
        return createResponse(res, 400, "Thiếu thông tin đơn hàng!");
      }
  
      const { data: products } = await instance.get("/products");
      const product = products.find((p) => p.id === productId);
  
      if (!product) {
        return createResponse(res, 404, "Sản phẩm không tồn tại!");
      }
  
      if (quantity <= 0 || quantity > product.quantity) {
        return createResponse(res, 400, "Số lượng không hợp lệ hoặc vượt quá tồn kho!");
      }
  
  
      const totalPrice = product.price * quantity;
  

      const id = crypto.randomUUID();
      const newOrder = {
        id,
        customerId,
        productId,
        quantity,
        totalPrice,
      };
  
      const { data: created } = await instance.post("/orders", newOrder);
  
      await instance.patch(`/products/${productId}`, {
        quantity: product.quantity - quantity,
      });
  
      return createResponse(res, 201, "Tạo đơn hàng thành công!", created);
    } catch (err) {
      console.error(err);
      return createResponse(res, 500, "Lỗi server khi tạo đơn hàng");
    }
  };

// 8. PUT - Cập nhật số lượng sản phẩm trong đơn hàng
  export const updateOrder = async (req, res) => {
    try {
      const { id } = req.params;
      const { quantity } = req.body;
  
      if (!quantity || quantity <= 0) {
        return createResponse(res, 400, "Số lượng không hợp lệ!");
      }
  

      const { data: orders } = await instance.get("/orders");
      const order = orders.find((o) => o.id === id);
      if (!order) {
        return createResponse(res, 404, "Không tìm thấy đơn hàng!");
      }
  
      const { data: products } = await instance.get("/products");
      const product = products.find((p) => p.id === order.productId);
      if (!product) {
        return createResponse(res, 404, "Sản phẩm không tồn tại!");
      }

      const diff = quantity - order.quantity;
      if (diff > product.quantity) {
        return createResponse(res, 400, "Không đủ hàng trong kho để cập nhật!");
      }
  

      const updatedOrder = {
        ...order,
        quantity,
        totalPrice: product.price * quantity,
      };

      const { data } = await instance.put(`/orders/${id}`, updatedOrder);
  

      await instance.patch(`/products/${product.id}`, {
        quantity: product.quantity - diff,
      });
  
      return createResponse(res, 200, "Cập nhật đơn hàng thành công!", data);
    } catch (error) {
      console.log(error);
      return createResponse(res, 500, "Lỗi server khi cập nhật đơn hàng");
    }
  };