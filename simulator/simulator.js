const mqtt = require("mqtt");

// Konfigurasi dapat diubah melalui environment variable.
// Default ini cocok jika Mosquitto berjalan di komputer yang sama.
const MQTT_URL = process.env.MQTT_URL || "mqtt://localhost:1883";
const MQTT_TOPIC = process.env.MQTT_TOPIC || "pks/sensor/raw";
const INTERVAL_MS = Number(process.env.INTERVAL_MS || 5000);

const DEVICES = ["pks_01", "pks_02"];

function random(min, max) {
    return Number((Math.random() * (max - min) + min).toFixed(2));
}

function createSensorMessage(deviceId) {
    return {
        device_id: deviceId,
        timestamp: new Date().toISOString(),
        sterilizer: {
            temperature: random(120, 135),
            pressure: random(2.0, 3.5)
        },
        motor: {
            vibration: random(1.0, 7.0),
            conveyor_speed: random(60, 100)
        },
        tank: {
            level: random(20, 100)
        }
    };
}

if (!Number.isFinite(INTERVAL_MS) || INTERVAL_MS < 1000) {
    console.error("INTERVAL_MS harus berupa angka minimal 1000 milidetik.");
    process.exit(1);
}

console.log("Memulai simulator sensor PKS...");
console.log(`MQTT broker : ${MQTT_URL}`);
console.log(`MQTT topic  : ${MQTT_TOPIC}`);
console.log(`Interval    : ${INTERVAL_MS} ms`);
console.log(`Perangkat   : ${DEVICES.join(", ")}`);

const client = mqtt.connect(MQTT_URL, {
    clientId: `pks_simulator_${Math.random().toString(16).slice(2, 10)}`,
    clean: true,
    connectTimeout: 10000,
    reconnectPeriod: 3000
});

let publishTimer = null;

function publishSensorData() {
    for (const deviceId of DEVICES) {
        const data = createSensorMessage(deviceId);
        const payload = JSON.stringify(data);

        client.publish(
            MQTT_TOPIC,
            payload,
            { qos: 1, retain: false },
            (error) => {
                if (error) {
                    console.error(`[${deviceId}] Gagal publish: ${error.message}`);
                } else {
                    console.log(
                        `[${new Date().toISOString()}] Terkirim ${deviceId}: ` +
                        `temperature=${data.sterilizer.temperature}, ` +
                        `pressure=${data.sterilizer.pressure}, ` +
                        `vibration=${data.motor.vibration}, ` +
                        `conveyor_speed=${data.motor.conveyor_speed}, ` +
                        `tank_level=${data.tank.level}`
                    );
                }
            }
        );
    }
}

client.on("connect", () => {
    console.log("Berhasil terhubung ke broker MQTT.");

    // Mulai satu timer saja; tidak membuat timer ganda saat reconnect.
    if (publishTimer === null) {
        publishSensorData(); // Kirim data langsung saat tersambung.
        publishTimer = setInterval(publishSensorData, INTERVAL_MS);
    }
});

client.on("reconnect", () => {
    console.log("Koneksi MQTT terputus. Mencoba menghubungkan kembali...");
});

client.on("offline", () => {
    console.warn("Client MQTT sedang offline.");
    if (publishTimer !== null) {
        clearInterval(publishTimer);
        publishTimer = null;
    }
});

client.on("error", (error) => {
    console.error("MQTT error:", error.message);
});

function shutdown() {
    console.log("\nMenghentikan simulator...");

    if (publishTimer !== null) {
        clearInterval(publishTimer);
        publishTimer = null;
    }

    client.end(false, {}, () => {
        console.log("Koneksi MQTT ditutup. Simulator berhenti.");
        process.exit(0);
    });

    // Pengaman jika broker tidak merespons proses penutupan.
    setTimeout(() => process.exit(0), 2000).unref();
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
