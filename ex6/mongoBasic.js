const { MongoClient } = require("mongodb");

// MongoDB URL
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

// Database Name
const dbName = "collegeDB";

async function run() {
  try {
    // Connect to MongoDB
    await client.connect();
    console.log("Connected successfully to MongoDB");

    // Create / Switch Database
    const db = client.db(dbName);

    // Create Collection
    const students = db.collection("students");

    // INSERT ONE
    await students.insertOne({
      rollNo: 1,
      name: "Ravi",
      branch: "CSE",
      marks: 85
    });
    console.log("One student inserted");

    // INSERT MANY
    await students.insertMany([
      { rollNo: 2, name: "Sita", branch: "IT", marks: 78 },
      { rollNo: 3, name: "Kiran", branch: "CSE", marks: 90 },
      { rollNo: 4, name: "Anu", branch: "ECE", marks: 72 }
    ]);
    console.log("Multiple students inserted");

    // READ DATA
    const allStudents = await students.find().toArray();
    console.log("Student Records:");
    console.log(allStudents);

    // UPDATE ONE
    await students.updateOne(
      { rollNo: 1 },
      { $set: { marks: 88 } }
    );
    console.log("One student updated");

    // DELETE ONE
    await students.deleteOne({ rollNo: 4 });
    console.log("One student deleted");

  } catch (err) {
    console.error(err);
  } finally {
    // Close connection
    await client.close();
  }
}

// Call function
run();
