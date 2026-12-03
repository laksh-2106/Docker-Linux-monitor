# 🚀 PulseOps – Dockerized Linux Server Monitoring Platform

A modern, containerized Linux server monitoring platform built to monitor system resources, visualize infrastructure metrics, and observe Docker container performance through a web-based dashboard.

PulseOps combines React.js, Python Flask, Docker, Prometheus, Grafana, Node Exporter, and cAdvisor to provide infrastructure monitoring in one environment.

## 📸 Project Overview

PulseOps provides a centralized monitoring dashboard with real-time Linux server metrics, resource utilization, system uptime, and infrastructure health information.


## 📸 Project Screenshots

### PulseOps Dashboard
![PulseOps Dashboard](screenshots/pulseops-dashboard.png.jfif)

### Dashboard Features

- Live CPU utilization monitoring
- RAM and memory utilization
- Disk space monitoring
- Linux server uptime
- Automatic dashboard refresh
- Performance analytics charts
- Server health indicators
- Responsive dark-themed dashboard

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend dashboard |
| Python Flask | Backend API |
| Nginx | Web server and reverse proxy |
| Docker | Application containerization |
| Docker Compose | Multi-container orchestration |
| Prometheus | Metrics collection and monitoring |
| Grafana | Metrics visualization |
| Node Exporter | Linux host monitoring |
| cAdvisor | Docker container monitoring |
| Amazon EC2 | Cloud deployment environment |
| Linux (Amazon Linux) | Operating system |

## 🏗️ Architecture

```text
                  USER / BROWSER
                        |
                        |
                 PulseOps Dashboard
                     React.js
                        |
                       Nginx
                        |
                   Flask API
                        |
             Linux System Metrics
                        |
          ---------------------------
          |                         |
     Docker Engine              Linux Host
          |                         |
       cAdvisor               Node Exporter
          |                         |
          ---------------------------
                        |
                    Prometheus
                        |
                     Grafana
                        |
               Monitoring Dashboard
```

## ✨ Key Features

### 1. Linux Server Monitoring
- Monitor CPU utilization.
- Track RAM consumption.
- Monitor disk utilization.
- Display system uptime.
- Monitor server health.

### 2. Docker Containerization
- Containerized frontend and backend applications.
- Docker Compose-based deployment.
- Separate services for application and monitoring components.
- Persistent storage for monitoring data.

### 3. Prometheus Integration
- Collect infrastructure metrics.
- Monitor Prometheus targets.
- Scrape Linux server metrics through Node Exporter.
- Collect Docker container metrics through cAdvisor.
- Store time-series monitoring data.

### 4. Grafana Integration
- Configure Prometheus as a Grafana data source.
- Create visualization panels.
- Display CPU, memory, disk, and container metrics.
- Build infrastructure monitoring dashboards.

### 5. Cloud Deployment
- Deployed on an Amazon EC2 Linux instance.
- Remote server administration through SSH.
- Docker-based application deployment.
- AWS Security Group configuration.

## 📁 Project Structure

```text
docker-linux-monitor/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── style.css
│   ├── package.json
│   └── Dockerfile
│
├── monitoring/
│   └── prometheus.yml
│
├── docker-compose.yml
├── .env
├── .gitignore
└── README.md
```

*The structure above is illustrative. Adjust filenames to match your actual repository.*

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- Linux server or Amazon EC2 instance
- Docker Engine
- Docker Compose plugin
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/docker-linux-monitor.git

cd docker-linux-monitor
```

### Step 2: Configure Environment Variables

Create the environment file:

```bash
nano .env
```

Add:

```env
WEB_PORT=8080
GRAFANA_ADMIN_PASSWORD=YourStrongPassword
```

Use a unique password and never commit your `.env` file to GitHub.

### Step 3: Configure Prometheus

Create the monitoring directory:

```bash
mkdir -p monitoring
```

Configure Prometheus targets in:

```text
monitoring/prometheus.yml
```

Example:

```yaml
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: prometheus
    static_configs:
      - targets: ['prometheus:9090']

  - job_name: linux-server
    static_configs:
      - targets: ['host.docker.internal:9100']

  - job_name: docker-containers
    static_configs:
      - targets: ['cadvisor:8080']
```

### Step 4: Build and Start Containers

```bash
docker compose build
```

Start all services:

```bash
docker compose up -d
```

### Step 5: Verify Containers

```bash
docker compose ps
```

View container logs:

```bash
docker compose logs -f
```

### Step 6: Access Applications

| Application | URL |
|---|---|
| PulseOps Dashboard | http://YOUR_EC2_PUBLIC_IP:8080 |
| Prometheus | http://YOUR_EC2_PUBLIC_IP:9090 |
| Grafana | http://YOUR_EC2_PUBLIC_IP:3000 |

Grafana login:

```text
Username: admin
Password: Value configured in .env
```

Configure Prometheus as the Grafana data source using:

```text
http://prometheus:9090
```

## 📊 Prometheus Monitoring Queries

### CPU Usage

```promql
100 * (1 - avg by(instance) (rate(node_cpu_seconds_total{mode="idle"}[5m])))
```

### Memory Usage

```promql
100 * (1 - node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes)
```

### Disk Usage

```promql
100 * (1 - node_filesystem_avail_bytes{mountpoint="/",fstype!~"tmpfs|overlay"} / node_filesystem_size_bytes{mountpoint="/",fstype!~"tmpfs|overlay"})
```

### Docker Container CPU

```promql
rate(container_cpu_usage_seconds_total{name!=""}[5m]) * 100
```

## 🔒 Security Considerations

- Protect Grafana with a strong administrator password.
- Never commit environment files or credentials.
- Restrict monitoring ports through AWS Security Groups.
- Avoid publicly exposing Prometheus and exporter endpoints.
- Use SSH key-based authentication for EC2 access.
- Apply least-privilege principles wherever possible.

## 🎯 Learning Outcomes

Through this project, I gained practical experience with:

- Linux server administration.
- Docker image building and container management.
- Multi-container application deployment.
- Docker Compose networking and volumes.
- Prometheus monitoring and metrics collection.
- Grafana dashboard configuration.
- Linux resource monitoring.
- AWS EC2 deployment.
- Troubleshooting containerized applications.

## 🚀 Future Enhancements

- Alertmanager integration for automated alerts.
- Email notifications for critical resource thresholds.
- Jenkins CI/CD pipeline.
- Docker Hub image publishing.
- Multi-server monitoring.
- Advanced infrastructure dashboards.

## 👨‍💻 Author

**Lakshay Attri**

Cloud Engineer | Linux | AWS | Docker | DevOps

- GitHub: https://github.com/laksh-2106
- LinkedIn: https://linkedin.com/in/lakshay-attri-a6286a258/

---

⭐ If you find this project useful, consider giving the repository a star!

**Built as a hands-on Linux, Cloud, and DevOps engineering project.**
