import express, { Request, Response } from "express";

const app = express();

app.get("/health", (_req: Request, res: Response) => {
    console.log("Health check");
    res.send("OK");
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
