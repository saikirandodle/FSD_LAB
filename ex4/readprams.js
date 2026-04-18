const http = require("http");
const url = require("url");

http.createServer(function (req, res) {
    // Parse the URL and extract query parameters
    const q = url.parse(req.url, true).query;

    // Prepare HTML output
    res.writeHead(200, { "Content-Type": "text/html" });

    res.write("<h2>Form Data Received</h2>");

    if (Object.keys(q).length === 0) {
        res.write("<p>No query string data found!</p>");
    } else {
        res.write("<ul>");
        for (let key in q) {
            res.write(`<li><strong>${key}</strong>: ${q[key]}</li>`);
        }
        res.write("</ul>");
    }

    res.end();
}).listen(3000);

console.log("Server running at http://localhost:3000/");
