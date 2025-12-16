import mongoose from 'mongoose';
const MONGODB_URI = process.env.URL; 
const connectDB = async () => {
  if (!MONGODB_URI) {
    console.error("ERROR: Database URL is not set in environment variables.");
    process.exit(1); 
  }
  try {
    const options = {
      serverSelectionTimeoutMS: 5000, 
      socketTimeoutMS: 45000,
    };
    await mongoose.connect(MONGODB_URI, options);
    console.log("Database connected successfully.");
  } catch (err) {
    console.error(`Initial database connection error: ${err.message}`);
    process.exit(1); 
  }
};
mongoose.connection.on('disconnected', () => {
  console.log('⚠️ Mongoose connection disconnected.');
});

mongoose.connection.on('error', (err) => {
  console.error(`🔥 Mongoose runtime connection error: ${err.message}`);
});


export default connectDB;