async function predictNumber() {
    const input = document.getElementById("numbers").value;

    const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ numbers: input })
    });

    const data = await response.json();
    document.getElementById("result").innerHTML = 
        "Predicted Number: <b>" + data.prediction + "</b>";
}
