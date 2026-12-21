# PKS IoT Sensor Simulator

Simulator ini mengirim data JSON dari dua perangkat (`pks_01` dan `pks_02`)
ke broker MQTT pada topic `pks/sensor/raw`. Struktur payload disesuaikan
dengan alur Node-RED yang menggunakan field `device_id`, `timestamp`,
`sterilizer`, `motor`, dan `tank`.

## Prasyarat
- Node.js dan npm
- Mosquitto aktif pada `localhost:1883` (atau URL broker lain)

## Menjalankan
Di folder yang berisi `package.json` dan `simulator.js`:

```bash
npm install
npm start
```

Tekan `Ctrl+C` untuk menghentikan simulator.

## Konfigurasi opsional
Default:
- MQTT_URL: `mqtt://localhost:1883`
- MQTT_TOPIC: `pks/sensor/raw`
- INTERVAL_MS: `5000`

Contoh PowerShell untuk broker lain:

```powershell
$env:MQTT_URL="mqtt://192.168.1.10:1883"
$env:INTERVAL_MS="5000"
npm start
```

Jangan jalankan simulator ini bersamaan dengan Inject simulator Node-RED,
agar data tidak terkirim dua kali.
