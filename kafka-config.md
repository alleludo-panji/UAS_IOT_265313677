# Kafka Configuration

## Broker
- Host: localhost
- Port: 9092
- Mode: KRaft

## Topic
- Name: `pks.sensor.raw`
- Partitions: 3
- Replication Factor: 1
- Message Key: `device_id`

## Components
- Producer: Node-RED KafkaJS Producer
- Consumer: Node-RED KafkaJS Consumer

## Data Flow
MQTT → Kafka Producer → Kafka Topic → Kafka Consumer → InfluxDB

Catatan: Replication factor 1 digunakan pada lingkungan pengembangan satu broker.
