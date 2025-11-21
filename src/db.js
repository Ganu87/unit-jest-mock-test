const mongoose = require('mongoose');

async function connectDB() {
    mongoose.connection.on("connected", () => {
        console.log("CONNECTED TO →", mongoose.connection.host, mongoose.connection.port, mongoose.connection.name);
        console.log("CONNECTED TO →", {
        host: mongoose.connection.host,
        port: mongoose.connection.port,
        db: mongoose.connection.name,
        uri: mongoose.connection._connectionString,
    });
    });

    return mongoose.connect("mongodb://localhost:27017/mock-db?directConnection=true");
}

module.exports = connectDB;