const express = require('express');
const i18next = require('i18next');              
const i18nextMiddleware = require('i18next-http-middleware');
const Backend = require('i18next-fs-backend');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
const port = 3000;
require("dotenv").config();
const bookRouter = require('./routes/booksRoutes');

i18next.use(Backend)                             
    .use(i18nextMiddleware.LanguageDetector)
    .init({
        fallbackLng: 'en',
        supportedLngs: ['en', 'ar', 'de', 'es','it', 'ee'],
        backend: {
            loadPath: __dirname + '/locales/{{lng}}.json',  
        },
    });

app.use(i18nextMiddleware.handle(i18next)); 
app.use(cors({
    origin: [
    'http://localhost:5173',
    "https://bookvault-frontend-1.onrender.com" 
    ],
    credentials: true,
}));   
app.use(express.json());
app.use('/api/books', bookRouter);



const connectionString = process.env.CONNECTION_STRING;

mongoose.connect(connectionString)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(port, () => {
            console.log(`server is running on port ${port}`);
        });
    })                        
    .catch((error) => {         
        consoe.error('Error connecting to MongoDB:', error);
    });

