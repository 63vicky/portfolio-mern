import mongoose from 'mongoose';

const dbConnection = () => {
  const mongoUri = process.env.MONGODB_URI?.trim();
  if (!mongoUri) {
    console.error('Database connection error: MONGODB_URI is not set');
    return;
  }

  return mongoose
    .connect(mongoUri, {
      dbName: 'PORTFOLIO-MERN',
    })
    .then(() => {
      console.log('Connected to the database');
    })
    .catch((error) => {
      console.log('Database connection error:', error);
    });
};
export default dbConnection;
