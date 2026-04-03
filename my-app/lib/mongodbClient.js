import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const options = {};

let client = global._mongoClient;
if (!client) {
  client = new MongoClient(uri, options);
  global._mongoClient = client;
}

export default client.connect();
