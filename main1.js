require('./demoModules/locations');
require('./fileSystem');
require("./bufferStream.js")
const os = require("os");
// default GLOBAL object

console.log(__dirname);
console.log(__filename);

// default modules
console.log(os.platform());


