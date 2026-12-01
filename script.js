
const inputContainer = document.getElementById("temperatureInputs");

for (let i = 1; i <= 7; i++) {
    inputContainer.innerHTML += `
        <div class="input-group">
            <label>Day ${i} Temperature (°C)</label>
            <input
                type="number"
                id="day${i}"
                placeholder="Enter temperature"
                step="0.1"
                required
            >
        </div>
    `;
}

async function predictTemperature() {
    const temperatures = [];

    for (let i = 1; i <= 7; i++) {
        const value = document.getElementById(`day${i}`).value;

        if (value === "" || !Number.isFinite(Number(value))) {
            document.getElementById("result").textContent =
                "Please enter all 7 temperatures.";
            return;
        }

        temperatures.push(Number(value));
    }

    document.getElementById("result").textContent =
        "Prediction backend is not connected yet. Please wait for the next setup step.";
}
