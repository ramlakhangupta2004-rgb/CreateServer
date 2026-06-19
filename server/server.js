http = require("http");

 server = http.createServer((req, res) => {

    if (req.url === "/home") {
        res.end("Home Page");
    } 
    else if (req.url === "/header") {
        res.end("Header Page");
    } 
    else {
        res.end("Statement");
    }

});

server.listen(3000, () => {
    console.log("Server is running on port 3000");
});