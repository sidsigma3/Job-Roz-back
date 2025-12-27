exports.normalizeJob = ({
  title,
  company,
  location,
  url,
  source,
  type = "Not specified",
  description = "",
  requirements = [],
  eligibility = ""
}) => ({
  title,
  company,
  location,
  type,
  source,
  description,
  requirements,
  eligibility,
  applyUrl: url
});
