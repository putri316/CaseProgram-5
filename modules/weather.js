function getTemperature(city) {
  const suhu = {
    Sukabumi: 27,
    Bogor: 33,
    Bandung: 24,
  };
  return suhu[city] || "Data tidak tersedia";
}

function getCondition(temp) {
  if (temp >= 30) return "Panas";
  if (temp >= 25) return "Hangat";
  return "Sejuk";
}

module.exports = { getTemperature, getCondition };
