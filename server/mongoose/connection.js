import mongoose from 'mongoose';
const mongoURI = 'mongodb://localhost:27017';

const connectToMongo = async () => {
  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(mongoURI+'/taskify');
    console.log('Mongo connected');
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default connectToMongo;