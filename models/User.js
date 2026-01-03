import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name.'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email.'],
    unique: true,
    match: [/.+\@.+\..+/, 'Please fill a valid email address'],
  },
  phone: {
    type: String,
    required: [true, 'Please provide a phone number.'],
  },
  password: {
    type: String,
    required: [true, 'Please provide a password.'],
  },
  userType: {
    type: String,
    enum: ['client', 'taller'],
    required: [true, 'Please provide a user type.'],
  },
  consultedParts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  savedParts: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product'
  }],
  requestHistory: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Inquiry'
  }],
}, { timestamps: true });

export default mongoose.models.User || mongoose.model('User', UserSchema);
