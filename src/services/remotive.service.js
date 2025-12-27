const axios = require("axios");
const { normalizeJob } = require("../utils/normalize");
const isIndiaJob = require("../utils/isIndiaJob");

exports.getRemotiveJobs = async () => {
  try {
    const res = await axios.get(
      "https://remotive.com/api/remote-jobs"
    );

    return res.data.jobs
  .filter(job =>
    isIndiaJob(job.candidate_required_location || "")
  )
  .map(job =>
    normalizeJob({
      title: job.title,
      company: job.company_name,
      location: job.candidate_required_location,
      url: job.url,
      type: job.job_type,
      source: "Remotive",

      // 🆕 NEW
      description: job.description || "",
      requirements: job.tags || [],
      eligibility: job.candidate_required_location
    })
  );

  } catch (err) {
    console.error("Remotive error:", err.message);
    return [];
  }
};
