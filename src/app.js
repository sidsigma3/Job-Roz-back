const express = require("express");
const cors = require("cors");
const jobsRoute = require("./routes/jobs.route");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/jobs", jobsRoute);

app.get("/", (_, res) => {
  res.send("Job Aggregator API is running");
});

module.exports = app;
