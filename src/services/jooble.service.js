const axios = require("axios");
const { normalizeJob } = require("../utils/normalize");

const key = '0fd5a3f5-4b98-4674-b354-7458e2081bb9'

exports.getJoobleJobs = async (query, location) => {
  try {
    const res = await axios.post(
      `https://jooble.org/api/${key}`,
      {
        keywords: query || "developer",
        location: location || "India"
      }
    );

   return (res.data.jobs || []).map(job =>
   normalizeJob({
        title: job.title,
        company: job.company || "Unknown",
        location: job.location || "India",
        url: job.link,
        source: "Jooble",
        type: job.type || "Not specified",

        // 🆕 NEW
        description: job.snippet || job.description || "",
        requirements: job.type ? [job.type] : [],
        eligibility: job.salary
        ? `Salary: ${job.salary}`
        : "Eligibility details not specified"
    })
    );

  } catch (err) {
    console.error("Jooble error:", err.message);
    return [];
  }
};
