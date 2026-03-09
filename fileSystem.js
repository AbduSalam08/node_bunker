const fs = require("fs");

// check if file exists
if (fs.existsSync("demoDir")) {
  console.log("folder exist")
  // delete file
  // fs.rmdir("demoDir", { recursive: true }, (err) => {
  //   if (err) {
  //     console.log("Error deleting directory: ", err);
  //   }
  //   console.log("Directory deleted successfully");
  // });
  //   fs.unlink("demoDir/demo.txt", (err) => {
  //       if (err) {
  //           console.log("Error deleting file: ", err);
  //       }
  //       console.log("File deleted successfully");
  //   });
} else {
  fs.mkdir("demoDir", (err) => {
    if (err) {
      console.log("Error creating directory: ", err);
    }
    console.log("Directory created successfully");
  });
  // write file
  fs.writeFile("demoDir/demo.txt", "Hello, this is a demo file.", (err) => {
    if (err) {
      console.log("Error writing file: ", err);
    }
    console.log("File written successfully");
  });

  // read file
  fs.readFile("demoDir/demo.txt", "utf-8", (err, data) => {
    if (err) {
      console.log("Error reading file: ", err);
    }
    console.log("File content: ", data);
  });
}
