function average(numbers) {
  const total = numbers.reduce((a, b) => a + b, 0);
  return total / numbers.length;
}

function max(numbers) {
  return Math.max(...numbers);
}

module.exports = { average, max };
