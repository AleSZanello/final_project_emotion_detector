let RunSentimentAnalysis = () => {
    textToAnalyze = document.getElementById("textToAnalyze").value;

    $.ajax({
        type: "GET",
        url: "/emotionDetector?textToAnalyze=" + encodeURIComponent(textToAnalyze),
        success: function (response) {
            document.getElementById("system_response").innerHTML = response;
        }
    });
};
