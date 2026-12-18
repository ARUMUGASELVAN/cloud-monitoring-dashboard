const cpu = 65;
const memory = 72;
const disk = 48;

document.getElementById("cpu").textContent = cpu + "%";
document.getElementById("memory").textContent = memory + "%";
document.getElementById("disk").textContent = disk + "%";

const status = document.getElementById("status");

if (cpu > 80 || memory > 85 || disk > 90) {
    status.textContent = "Warning";
    status.style.color = "#ef4444";
} else {
    status.textContent = "Healthy";
    status.style.color = "#22c55e";
}