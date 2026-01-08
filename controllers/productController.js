const ProductModel = require("../models/productModel");
const { addProduct, getAllProducts , getOneProductById } = require("../utils/productUtils");

const createProduct = async (req, res) => {
  try {
    const  data  = req.body;
    console.log('data: ', data);
    if (!data) {
      return res.status(400).json({
        success: false,
        message: "Please send data in the request.",
      });
    }
    const product = await addProduct(data);
    if (product) {
      res.status(201).json({
        success: true,
        message: "Product created successfully",
        product,
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Please send name in the request.",
      });
    }
  } catch (error) {
    console.error("Error creating Product", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getProduct = async (req, res) => {
  try {
    const product = await getAllProducts();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      product,
    });
  } catch (error) {
    console.error("Error fetching Product", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await getOneProductById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      product,
    });
  } catch (error) {
    console.error("Error fetching Product", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const product = await ProductModel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
        useFindAndModify: false,
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Error updating Product", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await ProductModel.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true, deletedAt: Date.now() },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      product,
    });
  } catch (error) {
    console.error("Error deleting Product", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = {
  createProduct,
  getProduct,
  getProductById,
  updateProduct,
  deleteProduct,
};
