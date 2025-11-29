function analyzeSentiment() {
    let text = document.getElementById("userText").value;

    if (text.trim() === "") {
        alert("Please enter some text!");
        return;
    }

    fetch("http://127.0.0.1:5000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: text })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("sentiment").innerHTML =
            "<strong>Sentiment:</strong> " + data.sentiment;

        document.getElementById("polarity").innerHTML =
            "<strong>Polarity Value:</strong> " + data.polarity;

        document.getElementById("confidence").innerHTML =
            "<strong>Confidence:</strong> " + data.confidence + "%";
    })
    .catch(() => {
        alert("Backend not running!");
    });
}
