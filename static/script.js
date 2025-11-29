function predict() {
    const input = document.getElementById("numInput").value.trim();
    const result = document.getElementById("result");
    const loading = document.getElementById("loading");
    const predictedValue = document.getElementById("predictedValue");

    if (input === "") {
        alert("Please enter some numbers!");
        return;
    }

    result.classList.add("hidden");
    loading.classList.remove("hidden");

    fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ numbers: input })
    })
        .then(res => res.json())
        .then(data => {
            loading.classList.add("hidden");

            if (data.error) {
                alert(data.error);
                return;
            }

            predictedValue.textContent = data.predicted;
            result.classList.remove("hidden");
        })
        .catch(() => {
            loading.classList.add("hidden");
            alert("Server error. Check if app.py is running!");
        });
}
