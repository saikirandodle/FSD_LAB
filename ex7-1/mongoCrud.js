const { MongoClient } = require("mongodb");

// MongoDB URL
const url = "mongodb://facultyUser:faculty123@localhost:27017/collegeDB";
const client = new MongoClient(url);

// Database and Collection
const dbName = "collegeDB";
const collectionName = "csestudents";

async function crudOperations() {
  try {
    console.log("Connecting to MongoDB...");
    await client.connect();
    console.log("Connected successfully to MongoDB");

    const db = client.db(dbName);
    const students = db.collection(collectionName);

    // CREATE OPERATION
    console.log("\nCREATE OPERATION");
    const insertResult = await students.insertOne({
      rollNo: 105,
      name: "Vamsi",
      branch: "CSE",
      year: 2,
      cgpa: 8.0
    });
    console.log("Student inserted with ID:", insertResult.insertedId);

    // READ OPERATION
    console.log("\nREAD OPERATION");
    const allStudents = await students.find().toArray();
    console.log("Students List:");
    console.log(allStudents);

    // UPDATE OPERATION
    console.log("\nUPDATE OPERATION");
    const updateResult = await students.updateOne(
      { rollNo: 105 },
      { $set: { cgpa: 8.4 } }
    );
    console.log("Number of documents modified:", updateResult.modifiedCount);

    const updatedStudent = await students.findOne({ rollNo: 105 });
    console.log("Updated Student Record:");
    console.log(updatedStudent);

    // DELETE OPERATION
    console.log("\nDELETE OPERATION");
    const deleteResult = await students.deleteOne({ rollNo: 105 });
    console.log("Number of documents deleted:", deleteResult.deletedCount);

    // FINAL VERIFICATION
    console.log("\nFINAL DATA IN COLLECTION");
    const finalData = await students.find().toArray();
    console.log(finalData);

  } catch (error) {
    console.log("Error occurred:", error);
  } finally {
    console.log("\nClosing MongoDB connection");
    await client.close();
  }
}

// Function Call
crudOperations();
