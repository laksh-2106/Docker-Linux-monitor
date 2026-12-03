
import os
import time
from datetime import datetime, timezone

from flask import Flask, jsonify
import psutil

app = Flask(__name__)

# Read Linux host information through Docker bind mounts
HOST_ROOT = os.getenv("HOST_ROOT", "/host")
HOST_PROC = os.getenv("HOST_PROC", "/host/proc")

psutil.PROCFS_PATH = HOST_PROC

@app.route("/api/health")
def health():
    return jsonify({
        "status": "healthy",
        "service": "monitor-api"
    })

@app.route("/api/metrics")
def metrics():
    try:
        cpu = psutil.cpu_percent(interval=0.35)

        memory = psutil.virtual_memory()

        disk = psutil.disk_usage(HOST_ROOT)

        try:
            with open(
                os.path.join(HOST_PROC, "uptime"),
                "r"
            ) as file:
                uptime = float(file.read().split()[0])
        except (OSError, ValueError, IndexError):
            uptime = max(0, time.time() - psutil.boot_time())

        return jsonify({
            "cpu_percent": round(cpu, 1),

            "memory": {
                "total_gb": round(
                    memory.total / (1024 ** 3), 2
                ),
                "used_gb": round(
                    memory.used / (1024 ** 3), 2
                ),
                "percent": round(memory.percent, 1)
            },

            "disk": {
                "total_gb": round(
                    disk.total / (1024 ** 3), 2
                ),
                "used_gb": round(
                    disk.used / (1024 ** 3), 2
                ),
                "percent": round(disk.percent, 1)
            },

            "uptime_seconds": int(uptime),

            "hostname": os.uname().nodename,

            "timestamp": datetime.now(
                timezone.utc
            ).isoformat()
        })

    except Exception as error:
        app.logger.exception("Metrics collection failed")
        return jsonify({"error": str(error)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
