const http = require("http");
const port = 3000;

const server = http.createServer((req, res) => {
    // res.writeHead(200, {
    //     "content-type": "text/html",
    //     "x-powered-by": "Node.js",
    //     "x-custom-header": "salamey"
    // });
    if (req.url === "/") {
        res.statusCode=200;
        res.write("<h1>Home Page</h1>");
        res.end();
    } else if (req.url === "/about") {
        res.statusCode=200;
        res.write("Hello, World!");
        res.end();
    } else {
        res.setHeader("Location","/about");
        res.statusCode = 302;
        res.end();
    }
});

server.listen(port, "localhost", () => {
    console.log(`Server running at http://localhost:${port}/`);
})