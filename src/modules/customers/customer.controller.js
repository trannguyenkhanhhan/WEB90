import { createResponse } from "../../common/config/response.config.js";
import instance from "../../common/services/axios.js";
import crypto from "crypto";


// 1. Viết API để lấy toàn bộ danh sách khách hàng.
export const getAllCustomer = async (req, res) => {
  try {
    const { data } = await instance.get("/customers");
    createResponse(res, 200, "Lấy danh sách khách hàng thành công", data);
  } catch (error) {
    console.error(error);
    createResponse(res, 500, "Lỗi khi lấy danh sách khách hàng");
  }
};

// 2. Lấy thông tin chi tiết của một khách hàng
export const getCustomerById = async (req, res) => {
	try {
		const { data } = await instance.get(`/customers/${req.params.id}`);
		createResponse(res, 200, "Lấy thông tin khách hàng thanh cong!", data);
	} catch (error) {
		console.log(error);
	}
};

// 3. Lấy danh sách đơn hàng của một khách hàng cụ thể
export const getOrderByCustomerId = async (req, res) => {
	try {
		const { id } = req.params;

		const { data: customers } = await instance.get(`/customers?id=${id}`);
		const customer = customers[0];

		if (!customer) {
			return createResponse(res, 404, "Không tìm thấy khách hàng!");
		}

		const { data: orders } = await instance.get(`/orders?customerId=${id}`);

		if (!orders || orders.length === 0) {
			return createResponse(res, 200, "Khách hàng này chưa có đơn hàng nào!", []);
		}

		createResponse(res, 200, "Lấy đơn hàng theo khách hàng thành công!", orders);
	} catch (error) {
		console.error(error);
		createResponse(res, 500, "Lỗi server khi lấy đơn hàng");
	}
};

// 6. Thêm mới khách hàng
export const createCustomer = async (req, res) => {
	try {
        const { name, email, age } = req.body;
        if (!name || !email || !age) {
          return createResponse(res, 400, "Thiếu thông tin khách hàng!");
        }
        const { data: customers } = await instance.get("/customers");

        const emailExists = customers.find((c) => c.email === email);
        if (emailExists) {
          return createResponse(res, 400, "Email đã tồn tại!");
        }
        const id = crypto.randomUUID();

        const newCustomer = { id, name, email, age };
    
        const { data: created } = await instance.post("/customers", newCustomer);
    
        createResponse(res, 201, "Thêm khách hàng thành công!", created);
      } catch (err) {
        console.error(err);
        createResponse(res, 500, "Lỗi server khi thêm khách hàng", err.message);
      }
};

// 9. DELETE - Xóa khách hàng
export const deleteCustomer = async (req, res) => {
    try {
      const { id } = req.params;

      const { data: customers } = await instance.get("/customers");
      const customer = customers.find((c) => c.id === id);
  
      if (!customer) {
        return createResponse(res, 404, "Không tìm thấy khách hàng!");
      }

      await instance.delete(`/customers/${id}`);
  
      return createResponse(res, 200, "Xóa khách hàng thành công!", customer);
    } catch (error) {
      console.error(error);
      return createResponse(res, 500, "Lỗi server khi xóa khách hàng", error.message);
    }
  };