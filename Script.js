const url =
    `https://api.open-meteo.com/v1/forecast?` +
    `latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m` +
    `&timezone=auto`;

const response = await fetch(url);

const data = await response.json();

if (!response.ok || !data.current) {
    throw new Error("Data cuaca tidak tersedia");
}

const suhu = data.current.temperature_2m;
const lembap = data.current.relative_humidity_2m;
const angin = data.current.wind_speed_10m;
