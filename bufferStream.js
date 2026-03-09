const fs = require('fs');

// create a stream 
const readStream = fs.createReadStream("demoDir/demo.txt", "utf-8");
const writeStream = fs.createWriteStream("DemoFileCopy.txt");

// read data from stream
readStream.on("data", (chunk) => {
    console.log("Chunk received: ", chunk);
    //write directlt to write stream
writeStream.write(chunk);
});