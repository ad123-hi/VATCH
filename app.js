const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const indexRouter = require('./routes/index');
const productsRouter = require('./routes/productsRouter');
const usersRouter = require('./routes/usersRouter');
const ownersRouter = require('./routes/ownersRouter');
const adminRouter = require('./routes/adminRouter');
const db = require('./config/mongoose-connection');
const app = express();
const expressSession = require('express-session');
const cookieParser = require('cookie-parser');
const flash = require('connect-flash');
require('dotenv').config();



// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());
const sessionSecret = process.env.EXPRESS_SESSION_SECRET || 'default_session_secret_change_this';
if (!process.env.EXPRESS_SESSION_SECRET) {
  console.warn('WARNING: EXPRESS_SESSION_SECRET is not set; using fallback secret. Set EXPRESS_SESSION_SECRET in .env for production.');
}
app.use(expressSession({
    resave: false,
    saveUninitialized: false,
    secret: sessionSecret
}));
app.use(flash());

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


//routers
app.use('/', indexRouter);
app.use('/products', productsRouter);
app.use('/users', usersRouter);
app.use('/owners', ownersRouter);
app.use('/admin', adminRouter);


// Start the server
const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Close the existing server or set PORT to a different value.`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});