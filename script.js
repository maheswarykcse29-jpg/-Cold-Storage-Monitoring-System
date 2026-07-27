let temperature = 4;
let readings = [];
let chartData = [];
let average = 0;
let chart = new Chart(
    document.getElementById("tempChart"),
    {
        type: "line",
        data: {
            labels: [],
            datasets: [{
                label: "Temperature °C",
                data: [],
                borderWidth: 3
            }]
        },
        options: {
            responsive: true
        }
    }
);
function startMonitoring() {
    temperature = Math.floor(Math.random() * 35) - 10;
    if (temperature < 0 || temperature > 15) {
        document.getElementById("temperature").innerHTML = "Sensor Fault";
        document.getElementById("door").innerHTML = "--";
        document.getElementById("alarm").innerHTML = "⚠ Sensor Fault";
        document.getElementById("alert").innerHTML =
            "Impossible Reading Detected";

        return;
    }
    let doorStatus;
    if (Math.random() > 0.7) {
        doorStatus = "Open";
    }
    else {
        doorStatus = "Closed";
    }

    let alarm;

    if (temperature > 8 || doorStatus == "Open") {
        alarm = "YES";
    }
    else {
        alarm = "NO";
    }
    document.getElementById("temperature").innerHTML =
        temperature + "°C";
    document.getElementById("door").innerHTML =
        doorStatus;
    if (alarm == "YES") {
        document.getElementById("alarm").innerHTML =
            "⚠ ALARM";
        document.getElementById("alert").innerHTML =
            "High Temperature / Door Open Alert";
    }
    else {

        document.getElementById("alarm").innerHTML =
            "No Alarm";

        document.getElementById("alert").innerHTML =
            "";
    }
    let height = (temperature * 8);
    document.getElementById("level").style.height =
        height + "%";
    let time = new Date().toLocaleTimeString();
    readings.push({
        id: readings.length + 1,
        chamber: "CH001",
        temperature: temperature,
        door: doorStatus,
        alarm: alarm,
        time: time
    });
    updateTable();
    calculateAverage();
    chart.data.labels.push(time);
    chart.data.datasets[0].data.push(temperature);
    chart.update();
}
function updateTable() {
    let table = "";
    readings.forEach(data => {
        table += `
<tr>
<td>${data.id}</td>
<td>${data.chamber}</td>
<td>${data.temperature}°C</td>
<td>${data.door}</td>
<td>${data.alarm}</td>
<td>${data.time}</td>
</tr>
`;
    });
    document.getElementById("tableData").innerHTML = table;
}
function calculateAverage() {
    let sum = 0;
    readings.forEach(data => {
        sum += data.temperature;
    });
    average = sum / readings.length;
    document.getElementById("average").innerHTML =
        average.toFixed(2) + " °C";
}
setInterval(() => {
    let now = new Date();

    document.getElementById("time").innerHTML =
        "Live Time : " + now.toLocaleString();

}, 1000);
