import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name for the product.'],
  },
  code: {
    type: String,
    required: [true, 'Please provide a code for the product.'],
    unique: true,
  },
  compatibility: {
    type: String,
    required: [true, 'Please provide compatibility information.'],
  },
  status: {
    type: String,
    enum: ['disponible', 'bajo pedido'],
    required: [true, 'Please provide a status.'],
  },
  image: {
    type: String,
    required: [true, 'Please provide an image URL.'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description.'],
  },
  specifications: {
    type: String,
    required: [true, 'Please provide specifications.'],
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true,
  },
  vehicleBrand: {
    type: String,
    required: true,
  },
  vehicleModel: {
    type: String,
    required: true,
  },
  vehicleYear: {
    type: Number,
    required: true,
  },
}, { timestamps: true });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
