# MQTT Configuration

## Broker
- Software: Eclipse Mosquitto
- Host: localhost
- Port: 1883
- Protocol: MQTT

## Sensor Data
- Topic: `pks/sensor/raw`
- Payload: JSON
- QoS: 1
- Publisher: Sensor Simulator
- Subscriber: Node-RED

## Virtual Actuator Control
- Pompa: `pks/control/pump`
- Conveyor: `pks/control/conveyor`
- QoS: 1
- Publisher: Node-RED Dashboard
- Subscriber: Node-RED MQTT In

## Device
- `pks_01`
- `pks_02`

Catatan: Implementasi saat ini menggunakan satu topic gabungan untuk data sensor.
