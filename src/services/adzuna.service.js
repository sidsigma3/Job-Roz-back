const axios = require("axios");
const { normalizeJob } = require("../utils/normalize");

const APP_ID = "0464fd80";
const APP_KEY = "c6ea4b2f71e7d9b28629a003bf5f5da6";

exports.getAdzunaJobs = async (query, location) => {
  try {
    const res = await axios.get(
      "https://api.adzuna.com/v1/api/jobs/in/search/1",
      {
        headers: {
          "User-Agent": "Mozilla/5.0",
          "Accept": "application/json"
        },
        params: {
          app_id: APP_ID,
          app_key: APP_KEY,
          what: query || "developer",
          where: location || "bangalore",
          results_per_page: 50
        }
      }
    );

    if (!res.data?.results) return [];

    return res.data.results.map(job =>
    normalizeJob({
        title: job.title,
        company: job.company?.display_name || "Unknown",
        location: job.location?.display_name || "India",
        url: job.redirect_url,
        source: "Adzuna",
        type: job.contract_time || "Not specified",

        // 🆕 NEW
        description: job.description || "",
        requirements: job.category?.label
        ? [job.category.label]
        : [],
        eligibility: job.contract_time
        ? `Contract: ${job.contract_time}`
        : "Eligibility details not specified"
    })
    );

  } catch (err) {
    console.error(
      "Adzuna error:",
      err.response?.data || err.message
    );
    return [];
  }
};
