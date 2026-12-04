const express= require('express');
const app= express();
const cookieParser = require('cookie-parser');
const userrouter= require('./routes/userRoute');
const postrouter= require('./routes/postRoute');


const cors = require('cors');
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));


 app.use(express.json());

 app.use(cookieParser());

 app.use('/api/v1/users',userrouter);
 app.use('/api/v1/posts',postrouter);

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: err.status || 'error',
    message: err.message || 'Something went wrong'
  });
});

app.use((req, res) => {
  res.status(404).json({
    status: 'fail',
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

module.exports =app;