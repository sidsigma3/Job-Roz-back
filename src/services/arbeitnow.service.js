const axios = require("axios");
const { normalizeJob } = require("../utils/normalize");
const isIndiaJob = require("../utils/isIndiaJob");

exports.getArbeitnowJobs = async () => {
  try {
    const res = await axios.get(
      "https://arbeitnow.com/api/job-board-api"
    );

    return res.data.data
      .filter(job => isIndiaJob(job.location))
      .map(job =>
        normalizeJob({
          title: job.title,
          company: job.company_name,
          location: job.location,
          url: job.url,
          source: "Arbeitnow"
        })
      );
  } catch (err) {
    console.error("Arbeitnow error:", err.message);
    return [];
  }
};
