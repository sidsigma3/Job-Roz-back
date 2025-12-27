const express = require("express");
const { getAdzunaJobs } = require("../services/adzuna.service");
const { getJoobleJobs } = require("../services/jooble.service");

const router = express.Router();

router.get("/", async (req, res) => {
  const { query = "developer", location = "india" } = req.query;

  const [adzuna, jooble] = await Promise.all([
    getAdzunaJobs(query, location),
    getJoobleJobs(query, location)
  ]);

  const jobs = [...adzuna, ...jooble];

  res.json({
    count: jobs.length,
    jobs
  });
});

module.exports = router;
