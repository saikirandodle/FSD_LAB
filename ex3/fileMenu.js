const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Function to show menu
function showMenu() {
    console.log("\n===== FILE OPERATIONS MENU =====");
    console.log("1. Write/Create File");
    console.log("2. Read File");
    console.log("3. Append to File");
    console.log("4. Rename File");
    console.log("5. Delete File");
    console.log("6. Exit");

    rl.question("Enter your choice (1-6): ", handleChoice);
}

// Function to handle user choice
function handleChoice(choice) {
    switch (choice) {

        case '1': // WRITE FILE
            rl.question("Enter filename: ", (file) => {
                rl.question("Enter content to write: ", (content) => {
                    fs.writeFile(file, content, (err) => {
                        if (err) console.log("Error:", err);
                        else console.log("File created and written successfully!");
                        showMenu();
                    });
                });
            });
            break;

        case '2': // READ FILE
            rl.question("Enter filename to read: ", (file) => {
                fs.readFile(file, "utf8", (err, data) => {
                    if (err) console.log("Error:", err);
                    else console.log("\nFile content:\n" + data);
                    showMenu();
                });
            });
            break;

        case '3': // APPEND FILE
            rl.question("Enter filename: ", (file) => {
               


                rl.question("Enter content to append: ", (content) => {
                    fs.appendFile(file, content, (err) => {
                        if (err) console.log("Error:", err);
                        else console.log("Content appended successfully!");
                        showMenu();
                    });
                });
            });
            break;

        case '4': // RENAME FILE
            rl.question("Enter old filename: ", (oldName) => {
                rl.question("Enter new filename: ", (newName) => {
                    fs.rename(oldName, newName, (err) => {
                        if (err) console.log("Error:", err);
                        else console.log("File renamed successfully!");
                        showMenu();
                    });
                });
            });
            break;

        case '5': // DELETE FILE
            rl.question("Enter filename to delete: ", (file) => {
                fs.unlink(file, (err) => {
                    if (err) console.log("Error:", err);
                    else console.log("File deleted successfully!");
                    showMenu();
                });
            });
            break;

        case '6': // EXIT
            console.log("Exiting program...");
            rl.close();
            break;

        default:
            console.log("Invalid choice! Please try again.");
            showMenu();
    }
}

// Start menu
showMenu();
