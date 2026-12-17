
function tesSuara() {
    if (!("speechSynthesis" in window)) {
        alert("Browser tidak mendukung fitur suara");
        return;
    }

    window.speechSynthesis.cancel();

    const ucapan = new SpeechSynthesisUtterance(
        "Halo, suara aplikasi suhu sudah berfungsi."
    );

    ucapan.lang = "id-ID";
    ucapan.rate = 0.9;
    ucapan.volume = 1;

    window.speechSynthesis.speak(ucapan);
}


function bicara(teks) {

    if (!("speechSynthesis" in window)) {
        alert("Fitur suara tidak didukung browser");
        return;
    }

    window.speechSynthesis.cancel();

    const ucapan = new SpeechSynthesisUtterance(teks);

    ucapan.lang = "id-ID";
    ucapan.rate = 0.9;
    ucapan.pitch = 1;
    ucapan.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    const suaraIndonesia = voices.find(
        v => v.lang.toLowerCase() === "id-id"
    );

    if (suaraIndonesia) {
        ucapan.voice = suaraIndonesia;
    }

    window.speechSynthesis.speak(ucapan);
}


function cekSuhu() {

    const status = document.getElementById("status");

    if (!navigator.geolocation) {
        status.innerText = "GPS tidak didukung browser";
        return;
    }

    // Memulai suara langsung dari klik pengguna
    bicara("Mohon tunggu, sedang memeriksa suhu.");

    status.innerText = "Mengambil lokasi...";

    navigator.geolocation.getCurrentPosition(

        async function(position) {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            try {

                const url =
                    `https://api.open-meteo.com/v1/forecast?` +
                    `latitude=${lat}&longitude=${lon}` +
                    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m` +
                    `&timezone=auto`;

                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error("Gagal mengambil data cuaca");
                }

                const data = await response.json();

                if (!data.current) {
                    throw new Error("Data suhu tidak tersedia");
                }

                const suhu = data.current.temperature_2m;
                const lembap = data.current.relative_humidity_2m;
                const angin = data.current.wind_speed_10m;

                document.getElementById("suhu").innerText =
                    suhu + "°C";

                document.getElementById("lembap").innerText =
                    lembap + "%";

                document.getElementById("angin").innerText =
                    angin + " km/jam";

                document.getElementById("lokasi").innerText =
                    "Koordinat: " +
                    lat.toFixed(4) + ", " + lon.toFixed(4);

                let kondisi;

                if (suhu >= 33) {
                    kondisi = "Cuaca terasa panas";
                } else if (suhu >= 27) {
                    kondisi = "Cuaca cukup hangat";
                } else if (suhu >= 20) {
                    kondisi = "Cuaca sejuk";
                } else {
                    kondisi = "Cuaca dingin";
                }

                document.getElementById("kondisi").innerText =
                    kondisi;

                status.innerText = "Data suhu berhasil diperoleh.";

                const kalimat =
                    `Suhu di sekitar Anda saat ini adalah ${suhu} derajat Celsius. ` +
                    `${kondisi}. Kelembapan udara ${lembap} persen. ` +
                    `Kecepatan angin ${angin} kilometer per jam.`;

                bicara(kalimat);

            } catch (error) {

                status.innerText = error.message;

                bicara("Maaf, data suhu gagal diperoleh.");

            }

        },

        function(error) {

            status.innerText =
                "GPS gagal diakses. Izinkan lokasi pada browser.";

            bicara("Lokasi belum dapat ditemukan.");

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 60000
        }
    );
}


function stopSuara() {
    window.speechSynthesis.cancel();

    document.getElementById("status").innerText =
        "Suara dihentikan.";
}
