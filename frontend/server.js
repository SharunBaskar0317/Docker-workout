const express = require("express");

const app = express();
const PORT = 3000;

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Full Stack Docker Application</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f4f4f4;
                    padding: 40px;
                }

                .container {
                    max-width: 500px;
                    margin: auto;
                    background: white;
                    padding: 25px;
                    border-radius: 10px;
                }

                input, textarea, button {
                    width: 100%;
                    padding: 10px;
                    margin-top: 10px;
                    margin-bottom: 15px;
                    box-sizing: border-box;
                }

                button {
                    background: #007bff;
                    color: white;
                    border: none;
                    cursor: pointer;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h2>Full Stack Docker Application</h2>

                <form action="/submit" method="POST">
                    <label>Name:</label>
                    <input type="text" name="name" required>

                    <label>Email:</label>
                    <input type="email" name="email" required>

                    <label>Message:</label>
                    <textarea name="message" required></textarea>

                    <button type="submit">Submit</button>
                </form>
            </div>
        </body>
        </html>
    `);
});

app.post("/submit", async (req, res) => {
    try {
        const response = await fetch(`${BACKEND_URL}/submit`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(req.body)
        });

        const result = await response.json();

        res.send(`
            <h2>Backend Response</h2>
            <p>${result.message}</p>
            <a href="/">Go Back</a>
        `);
    } catch (error) {
        console.error(error);

        res.status(500).send(`
            <h2>Error connecting to Flask backend</h2>
            <p>${error.message}</p>
            <a href="/">Go Back</a>
        `);
    }
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Frontend server running on port ${PORT}`);
});