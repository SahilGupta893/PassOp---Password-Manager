import express from "express";
import dotenv from "dotenv";
import { MongoClient } from "mongodb";
import bodyParser from "body-parser";
import cors from "cors";

dotenv.config();
const app = express();

// Connection URL
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

// Database Name
const dbName = "Passop";

const port = 3000;
app.use(bodyParser.json());
app.use(cors());

// Connect once
async function main() {
  await client.connect();
  console.log("Connected successfully to MongoDB");

  const db = client.db(dbName);
  const collection = db.collection("passwords");

  // GET all passwords
  app.get("/", async (req, res) => {
    try {
      const findResult = await collection.find({}).toArray();
      console.log("Retrieved passwords:", findResult);
      res.json(findResult);
    } catch (error) {
      console.error("Error retrieving passwords:", error);
      res.status(500).json({ message: "Error retrieving passwords", error: error.message });
    }
  });

  // POST a new password
  app.post("/", async (req, res) => {
    try {
      const data = req.body;
      console.log("Received data to insert:", data);
      const result = await collection.insertOne(data);
      console.log("Insert result:", result);
      res.json({ message: "Data inserted", result });
    } catch (error) {
      console.error("Error inserting data:", error);
      res.status(500).json({ message: "Error inserting data", error: error.message });
    }
  });

  // PUT to update a password
  app.put("/", async (req, res) => {
    try {
      const data = req.body;
      console.log("Received data to update:", data);
      const { id, ...updateData } = data;
      const result = await collection.updateOne(
        { id: id },
        { $set: updateData }
      );
      console.log("Update result:", result);
      if (result.matchedCount === 0) {
        return res.status(404).json({ message: "Password not found" });
      }
      res.json({ message: "Data updated", result });
    } catch (error) {
      console.error("Error updating data:", error);
      res.status(500).json({ message: "Error updating data", error: error.message });
    }
  });

  // Delete a password
  app.delete("/", async (req, res) => {
  try {
    const data = req.body;
    const result = await collection.deleteOne(data);

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "No document found to delete" });
    }

    res.json({ message: "Data deleted successfully", result });
  } catch (err) {
    res.status(500).json({ message: "Error deleting data", error: err.message });
  }
});


  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
}

main().catch(console.error);
