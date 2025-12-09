const mongoose = require('mongoose');


const connectDB = async (uri) => {
try {
await mongoose.connect(uri, { 
useNewUrlParser: true, 
useUnifiedTopology: true 
});
console.log('✅ MongoDB Connected Successfully');
} catch (err) {
console.error('❌ MongoDB Connection Error:', err.message);
process.exit(1);
}
};


module.exports = connectDB;