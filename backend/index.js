import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './db/connectDB.js';
import authRoutes from './routes/auth.js';

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); //allow parsing of JSON bodies

app.get('/', (req, res) => {
  res.send('Hello World yash!');
});

app.use("/api/auth",authRoutes);

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
});

//kWtKd54ad9RFlMhI

//mongodb+srv://singhalysll:kWtKd54ad9RFlMhI@cluster0.bohu9pd.mongodb.net/