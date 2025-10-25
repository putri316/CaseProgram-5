const greet = require('./modules/greeting');
const loc = require('./modules/location');
const weather = require('./modules/weather');
const calc = require('./modules/calculator');

console.log("=== Aplikasi Informasi Cuaca & Lokasi ===");

const nama = "Putri";
console.log(greet.sayHello(nama));

const city = loc.getCity();
console.log(`Lokasi kamu: ${city}, ${loc.getCountry()}`);

const suhu = weather.getTemperature(city);
console.log(`Suhu di ${city}: ${suhu}°C (${weather.getCondition(suhu)})`);

const dataSuhu = [27, 29, 28, 30, 26];
console.log(`Rata-rata suhu minggu ini: ${calc.average(dataSuhu).toFixed(1)}°C`);
console.log(`Suhu tertinggi minggu ini: ${calc.max(dataSuhu)}°C`);
