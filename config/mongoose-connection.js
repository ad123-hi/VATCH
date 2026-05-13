const mongoose = require('mongoose');

const dbgr=require("debug")("development:mongoose")
//mongoose is connection kis file se aane wala hai


const config = require("config");

mongoose.connect(`${config.get("MONGODB_URI")}/vatch`)
.then(() => dbgr("MongoDB connected successfully"))
.catch(err => dbgr('MongoDB connection error:', err))   ;

module.exports = mongoose.connection;