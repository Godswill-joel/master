import express from "express";

const app = express();
const port = process.env.PORT || 5000;


app.get('/', (req, res) => {
    console.log("Server is up and active");
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})