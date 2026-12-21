# InfluxDB Configuration

## Database
- Version: InfluxDB 1.8.10
- Database: `pks_monitoring`

## Measurements

| Measurement | Fields |
|---|---|
| sterilizer | temperature, pressure |
| motor | vibration, conveyor_speed |
| tank | level |
| alert_events | message, value |

Tag utama:
- `device_id`
- `sensor` (alert_events)
- `status` (alert_events)

## Retention Policy dan Downsampling

Konfigurasi yang ditargetkan:
- Raw data: `pks_raw_7d`, durasi 7 hari.
- Downsampled data: `pks_downsampled_90d`, durasi 90 hari.
- Continuous Query: `cq_sterilizer_1m`.
- Interval agregasi: 1 menit.
- Fungsi agregasi: MEAN.

Catatan: Nama dan konfigurasi retention policy harus sesuai dengan hasil pemeriksaan pada InfluxDB yang digunakan.
