const productModel = require("../models/productModel");

const addProduct = async (data) => {
  try {
    if (!data) {
      return null;
    }
    const productData = await productModel.create(data);
    return productData;
  } catch (error) {
    console.error("Server Error in utils/products at creating Product => Error : ", error);
    return null;
  }
};

const getAllProducts = async () => {
  try {
    const products = await productModel.find({
      isDeleted: false,
    });

    if (products.length === 0) {
      return [];
    }
    return products;
  } catch (error) {
    console.error("Server Error in utils/products at getAllProducts => Error : ",error);
    return null;
  }
};

const getOneProductById = async (id) => {
  try {
    if (!id) {
      return null;
    }
    const product = await productModel.findById(id);
    if (!product) {
      return null;
    }
    return product;
  } catch (error) {
    console.error("Server Error in utils/products at getProductById => Error : ",error);
    return null;
  }
};

const updateProduct = async (id, data) => {
  try {
    if (!id) {
      return null;
    }
    const product = await productModel.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
      useFindAndModify: false,
    });
    if (!product) {
      return null;
    }
    return product;
  }
  catch (error) {
    console.error("Server Error in utils/products at updateProduct => Error : ",error);
    return null;
  }
}

module.exports = {
  addProduct,
  getAllProducts,
  getOneProductById,
  updateProduct,
};
