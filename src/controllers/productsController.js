import createHttpError from 'http-errors';
import { Product } from '../models/product.js';

export const getAllProducts = async (req, res) => {
  const userId = req.user._id;
  const products = await Product.find({ userId });

  res.status(200).json(products);
};

export const getProductById = async (req, res) => {
  const { productId } = req.params;
  const userId = req.user._id;

  const product = await Product.findOne({ _id: productId, userId });

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};

export const createProduct = async (req, res) => {
  const userId = req.user._id;
  const product = await Product.create({ ...req.body, userId });

  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const { productId } = req.params;
  const userId = req.user._id;

  const product = await Product.findOneAndUpdate(
    { _id: productId, userId },
    req.body,
    {
      returnDocument: 'after',
    },
  );

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};

export const deleteProduct = async (req, res) => {
  const { productId } = req.params;
  const userId = req.user._id;

  const product = await Product.findOneAndDelete({ _id: productId, userId });

  if (!product) {
    throw createHttpError(404, 'Product not found');
  }

  res.status(200).json(product);
};
