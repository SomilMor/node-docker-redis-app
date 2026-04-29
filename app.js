const http = require("http");
const { createClient } = require("redis");

const client = createClient({
    url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`
});

async function startServer () {
    if (!client.isOpen) {
    await client.connect();
    }

const PORT = process.env.PORT || 3000;

http.createServer(async (req, res) => {
    console.log(req.url);
    
try {
    if (req.url === "/") {
        await client.set("message", "hello from redis!");
        const value = await client.get("message");
        res.end(value);
    } else {
        res.statusCode = 404;
        res.end("other route");
    }

} catch (err) {
    console.error("error in req:", err);

    res.statusCode = 500;
    res.end("internal server error");
}

}).listen(PORT);

console.log(`Server is running on port ${PORT}`)
}

startServer();