const mongoose = require('mongoose');


const connectDB = async () => {
    await mongoose.connect(
        'mongodb+srv://dummy_user:user4574@cluster0.ixfnc.mongodb.net/DevBuddy'
    )
}


module.exports = connectDB;