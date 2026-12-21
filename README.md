# Sistem Monitoring dan Kontrol Virtual Pabrik Kelapa Sawit

## 1. Deskripsi Proyek

Proyek ini mengimplementasikan sistem Internet of Things (IoT) untuk monitoring dan kontrol virtual proses pabrik kelapa sawit. Sistem menggunakan simulasi sensor dari dua perangkat (`pks_01` dan `pks_02`) untuk memantau kondisi sterilizer, motor conveyor, dan tangki.

Data sensor dikirim melalui MQTT, diproses menggunakan Apache Kafka, disimpan pada InfluxDB, dan divisualisasikan melalui Node-RED Dashboard. Sistem juga memiliki mekanisme peringatan serta dua aktuator virtual dengan mode manual dan otomatis.

## 2. Arsitektur Sistem

Alur pemrosesan data:

1. Simulator menghasilkan data sensor dari dua perangkat.
2. Mosquitto MQTT menerima data sensor.
3. Node-RED meneruskan data ke Kafka Producer.
4. Kafka menyimpan dan mendistribusikan data melalui topic `pks.sensor.raw`.
5. Kafka Consumer membaca data dan mengirimkannya ke InfluxDB.
6. Node-RED mengambil data untuk dashboard, deteksi peringatan, dan simulasi aktuator.

## 3. Teknologi

- Node.js dan Node-RED
- Mosquitto MQTT
- Apache Kafka
- InfluxDB 1.8.10
- Node-RED Dashboard 2.0

## 4. Monitoring Sensor

Sistem memantau lima variabel sensor:

- Suhu sterilizer (°C)
- Tekanan sterilizer (bar)
- Getaran motor (mm/s)
- Kecepatan conveyor
- Level tangki (%)

Data disimulasikan dari dua perangkat dengan ID `pks_01` dan `pks_02`.

## 5. Alert dan Virtual Actuator

Sistem menerapkan aturan peringatan berdasarkan ambang batas sensor, antara lain:

- Suhu sterilizer lebih dari 130 °C.
- Tekanan sterilizer lebih dari 3,2 bar.
- Getaran motor lebih dari 5 mm/s.
- Kecepatan conveyor kurang dari 65.
- Level tangki kurang dari 30%.

Peringatan ditampilkan pada dashboard dan disimpan pada InfluxDB.

Dua aktuator virtual yang tersedia:

- Pompa tangki.
- Motor conveyor.

Keduanya mendukung mode MANUAL (ON/OFF) dan AUTO berdasarkan kondisi sensor.

## 6. Penyimpanan Data

InfluxDB digunakan untuk menyimpan data sensor dan peristiwa peringatan. Data sensor disimpan berdasarkan measurement dan tag `device_id`. Sistem juga menerapkan retention policy dan continuous query untuk downsampling data.

## 7. Cara Menjalankan

Pastikan Node.js, Node-RED, Mosquitto, Apache Kafka, dan InfluxDB sudah terinstal.

1. Jalankan layanan Mosquitto dan InfluxDB.
2. Jalankan Apache Kafka dan pastikan broker aktif.
3. Jalankan Node-RED.
4. Import `flows.json` melalui menu Import Node-RED dan deploy flow.
5. Buka dashboard melalui `http://localhost:1880/dashboard`.

Pastikan konfigurasi broker MQTT, Kafka, dan InfluxDB sesuai dengan lingkungan komputer yang digunakan.

## 8. Struktur Repository

```text
pks-iot-monitoring/
├── flows.json
├── simulator.js
├── config/
│   └── configuration.md
└── README.md
```

## 9. Keterbatasan dan Pengembangan

Sistem masih menggunakan data simulasi dan aktuator virtual. Pengembangan berikutnya dapat mencakup integrasi sensor fisik, pengamanan komunikasi, autentikasi perangkat, pemantauan kesehatan broker, dan pengujian pada lingkungan operasional sebenarnya.
