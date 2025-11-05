import express from "express";
import authRouter from "./routes/auth.ts";
import taskRouter from "./routes/task.ts";

const app = express();

app.use(express.json());
app.use("/auth", authRouter);
app.use("/tasks", taskRouter);

app.get("/", (req, res) => {
    res.send("Welcome to my app!!!!!");
});

app.listen(8000, () => {
    console.log("Port started on server 8000");
});

