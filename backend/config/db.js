const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://test:test@ac-osscb1w-shard-00-00.keaklxh.mongodb.net:27017,ac-osscb1w-shard-00-01.keaklxh.mongodb.net:27017,ac-osscb1w-shard-00-02.keaklxh.mongodb.net:27017/?ssl=true&replicaSet=atlas-3kflbe-shard-0&authSource=admin&appName=Cluster0"

    );

        console.log("MongoDB Connected");
    } catch (err) {
        console.log("Database Connection Error:", err.message);
        process.exit(1);
    }
};

module.exports = connectDB;