import { createResponse } from "../../common/config/response.config.js";
import instance from "../../common/services/axios.js";

// 5. Lọc danh sách sản phẩm theo khoảng giá
export const getProductsByPrice = async (req, res) => {
    try {
      const { minPrice, maxPrice } = req.query;
  
      const { data: products } = await instance.get("/products");
      if (!minPrice || !maxPrice) {
        return createResponse(res, 200, "Lấy toàn bộ sản phẩm", products);
      }
      const filtered = products.filter(
        (p) => p.price >= Number(minPrice) && p.price <= Number(maxPrice)
      );
  
      if (filtered.length === 0) {
        return createResponse(res, 404, "Không tìm thấy sản phẩm trong khoảng giá này");
      }
  
      createResponse(res, 200, "Lấy sản phẩm thành công", filtered);
    } catch (err) {
      createResponse(res, 500, "Lỗi server khi lấy sản phẩm");
    }
  };

