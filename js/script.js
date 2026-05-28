

// ================= NAVIGATION =================
function goTo(page) {
    window.location.href = page;
}

// ================= DASHBOARD =================
if (document.getElementById("devices")) {

    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
        console.log(data);
        // Base API data
        document.getElementById("devices").innerText = data.length;

        // RANDOMIZED VALUES (dynamic feel)
        document.getElementById("connections").innerText = Math.floor(Math.random() * 100);
        document.getElementById("anomalies").innerText = Math.floor(Math.random() * 10);

        let statusList = ["Stable", "Warning", "Critical"];
        document.getElementById("status").innerText =
            statusList[Math.floor(Math.random() * statusList.length)];

        // RANDOM ALERTS
        let alertsData = [
            "High traffic spike detected",
            "Unauthorized login attempt",
            "Suspicious IP activity",
            "Packet loss detected",
            "Unknown device connected"
        ];

        let alerts = document.getElementById("alertsList");
        alerts.innerHTML = "";

        for (let i = 0; i < 3; i++) {
            let random = alertsData[Math.floor(Math.random() * alertsData.length)];
            alerts.innerHTML += `<li>⚠ ${random}</li>`;
        }
    })
    .catch(err => console.log(err));
}

// ================= ANOMALY TABLE =================
if (document.getElementById("anomalyTable")) {

    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {
        console.log(data);
        let table = document.getElementById("anomalyTable");
        table.innerHTML = "";

        let issues = [
            "High Traffic Spike",
            "Unauthorized Access",
            "Packet Loss",
            "Unknown Device Activity",
            "Suspicious Login"
        ];

        data.slice(0, 5).forEach((user, index) => {

            let status = Math.random() > 0.5 ? "Critical" : "Warning";

            let row = `
                <tr>
                    <td>10:${index}0 AM</td>
                    <td>Device-${index + 1}</td>
                    <td>${issues[Math.floor(Math.random() * issues.length)]}</td>
                    <td class="${status === 'Critical' ? 'critical' : 'warning'}">
                        ${status}
                    </td>
                </tr>
            `;

            table.innerHTML += row;
        });
    })
    .catch(err => console.log(err));
}

// ================= DOWNLOAD CSV =================
const csvBtn = document.getElementById("downloadCSV");

if (csvBtn) {
    csvBtn.addEventListener("click", () => {

        let data = [
            ["Time", "Device", "Issue", "Status"],
            ["10:30 AM", "Device-1", "High Traffic Spike", "Critical"],
            ["11:10 AM", "Device-2", "Unauthorized Access", "Critical"],
            ["12:00 PM", "Device-3", "Packet Loss", "Warning"]
        ];

        let csvContent = "data:text/csv;charset=utf-8," +
            data.map(e => e.join(",")).join("\n");

        let link = document.createElement("a");
        link.href = encodeURI(csvContent);
        link.download = "network_report.csv";

        document.body.appendChild(link);
        link.click();
    });
}

// ================= DOWNLOAD PDF (REAL) =================
const pdfBtn = document.getElementById("downloadPDF");

if (pdfBtn) {
    pdfBtn.addEventListener("click", () => {

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.text("Network Monitoring Report", 20, 20);

        doc.text("Time        Device        Issue        Status", 20, 40);

        doc.text("10:30 AM    Device-1      Traffic Spike     Critical", 20, 50);
        doc.text("11:10 AM    Device-2      Unauthorized      Critical", 20, 60);
        doc.text("12:00 PM    Device-3      Packet Loss       Warning", 20, 70);

        doc.save("network_report.pdf");
    });
}

// ================= NETWORK TRAFFIC GRAPH =================
if (document.getElementById("trafficChart")) {

    const ctx1 = document.getElementById("trafficChart");

    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: ["1", "2", "3", "4", "5", "6"],
            datasets: [{
                label: "Traffic",
                data: Array.from({length: 6}, () => Math.floor(Math.random() * 100)),
                borderWidth: 2
            }]
        },
        options: {
            responsive: true
        }
    });
}

// ================= BANDWIDTH GRAPH =================
if (document.getElementById("bandwidthChart")) {

    const ctx2 = document.getElementById("bandwidthChart");

    new Chart(ctx2, {
        type: 'bar',
        data: {
            labels: ["A", "B", "C", "D", "E"],
            datasets: [{
                label: "Bandwidth Usage",
                data: Array.from({length: 5}, () => Math.floor(Math.random() * 100)),
                borderWidth: 1
            }]
        },
        options: {
            responsive: true
        }
    });
}
// ================= LIVE TRAFFIC =================
if (document.getElementById("liveTrafficChart")) {

    const ctx = document.getElementById("liveTrafficChart");

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ["1", "2", "3", "4", "5", "6"],
            datasets: [{
                label: "Live Traffic",
                data: Array.from({length: 6}, () => Math.floor(Math.random() * 100)),
                borderWidth: 2
            }]
        }
    });
}

// ================= LIVE BANDWIDTH =================
if (document.getElementById("liveBandwidthChart")) {

    const ctx = document.getElementById("liveBandwidthChart");

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ["D1", "D2", "D3", "D4"],
            datasets: [{
                label: "Bandwidth Usage",
                data: Array.from({length: 4}, () => Math.floor(Math.random() * 100)),
                borderWidth: 1
            }]
        }
    });
}

// ================= SETTINGS PAGE =================
if (document.getElementById("saveBtn")) {

    const trafficSlider = document.getElementById("trafficSlider");
    const sensitivitySlider = document.getElementById("sensitivitySlider");

    const trafficValue = document.getElementById("trafficValue");
    const sensitivityValue = document.getElementById("sensitivityValue");

    // Show live values
    trafficSlider.oninput = () => {
        trafficValue.innerText = trafficSlider.value;
    };

    sensitivitySlider.oninput = () => {
        sensitivityValue.innerText = sensitivitySlider.value;
    };

    // Save button
    document.getElementById("saveBtn").addEventListener("click", () => {

        const settings = {
            traffic: trafficSlider.value,
            sensitivity: sensitivitySlider.value,
            refresh: document.getElementById("refreshRate").value,
            devices: document.getElementById("maxDevices").value,
            alerts: document.getElementById("alertsToggle").checked,
            ai: document.getElementById("aiToggle").checked
        };

        console.log("Saved Settings:", settings);

        alert("✅ Settings Saved Successfully!");
    });
}