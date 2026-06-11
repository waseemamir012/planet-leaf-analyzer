const mongoose = require('../backend/node_modules/mongoose');

const uri1 = 'mongodb://amirshafik14_db_user:f1sI8TqpgOPyJF6F@ac-dm2gwz4-shard-00-00.6chxape.mongodb.net:27017,ac-dm2gwz4-shard-00-01.6chxape.mongodb.net:27017,ac-dm2gwz4-shard-00-02.6chxape.mongodb.net:27017/plant-analyzer?ssl=true&replicaSet=atlas-dm2gwz4-shard-0&authSource=admin&retryWrites=true&w=majority';
const uri2 = 'mongodb://amirshafik14_db_user:f1sI8TqpgOPyJF6F@ac-dm2gwz4-shard-00-00.6chxape.mongodb.net:27017/plant-analyzer?ssl=true&authSource=admin';

async function test() {
  try {
    console.log('Trying uri1...');
    await mongoose.connect(uri1, { serverSelectionTimeoutMS: 5000 });
    console.log('uri1 SUCCESS');
    process.exit(0);
  } catch (err) {
    console.error('uri1 failed:', err.message);
    try {
      console.log('Trying uri2...');
      await mongoose.connect(uri2, { serverSelectionTimeoutMS: 5000 });
      console.log('uri2 SUCCESS');
      process.exit(0);
    } catch (err2) {
      console.error('uri2 failed:', err2.message);
      process.exit(1);
    }
  }
}
test();
