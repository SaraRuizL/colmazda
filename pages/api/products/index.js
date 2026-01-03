import dbConnect from '../../../lib/db';
import Product from '../../../models/Product';
import Category from '../../../models/Category';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  await dbConnect();

  const { vehicleBrand, vehicleModel, vehicleYear, category, q } = req.query;

  try {
    const filters = {};
    if (vehicleBrand) {
      filters.vehicleBrand = vehicleBrand;
    }
    if (vehicleModel) {
      filters.vehicleModel = vehicleModel;
    }
    if (vehicleYear) {
      filters.vehicleYear = vehicleYear;
    }
    if (category) {
      const categoryObj = await Category.findOne({ name: category });
      if (categoryObj) {
        filters.category = categoryObj._id;
      } else {
        // Category not found, return empty result
        return res.status(200).json([]);
      }
    }
    if (q) {
      filters.$or = [
        { name: { $regex: q, $options: 'i' } },
        { code: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
      ];
    }

    const products = await Product.find(filters).populate('category');

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
