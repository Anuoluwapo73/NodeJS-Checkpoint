//Task 1
let welcomeText = "HELLO WORLD";

console.log(welcomeText);

//Task 2
const http = require("http");
const port = 3000;

http
  .createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain" });
    res.end("Hello Node!!!");
  })
  .listen(port);

//Task 3 -(i)
const fs = require("fs");

fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
});

//Task 3 -(ii)
fs.readFile("welcome.txt", (err, data) => {
  if (err) console.log(err);
  console.log(data.toString());
});
