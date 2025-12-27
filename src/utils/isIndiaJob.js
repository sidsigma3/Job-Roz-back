const indiaLocations = require("./indiaLocations");

module.exports = function isIndiaJob(location = "") {
  const loc = location.toLowerCase();

  return indiaLocations.some(keyword =>
    loc.includes(keyword)
  );
};
