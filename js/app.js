/*
=========================================================
TCT Walking Prediction Calculator
Model 1
Author: ChatGPT
=========================================================

Probability of independent walking at Week 12

P = exp(-1.68 + 0.05*TCT) /
    (1 + exp(-1.68 + 0.05*TCT))

=========================================================
*/

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.getElementById("tctSlider");
    const input = document.getElementById("tctInput");
    const button = document.getElementById("btnCalculate");

    const probabilityText = document.getElementById("probability");
    const interpretation = document.getElementById("interpretation");


    //-----------------------------------------------------
    // Synchronize slider and textbox
    //-----------------------------------------------------

    slider.addEventListener("input", function () {
        input.value = slider.value;
    });

    input.addEventListener("input", function () {

        let value = parseFloat(input.value);

        if (isNaN(value))
            value = 0;

        if (value < 0)
            value = 0;

        if (value > 100)
            value = 100;

        input.value = value;
        slider.value = value;

    });


    //-----------------------------------------------------
    // Logistic model
    //-----------------------------------------------------

    function calculateProbability(tct) {

        let logit = -1.68 + (0.05 * tct);

        let probability =
            Math.exp(logit) /
            (1 + Math.exp(logit));

        return probability;

    }


    //-----------------------------------------------------
    // Interpretation
    //-----------------------------------------------------

    function interpretationText(probability, tct) {

        let percent = (probability * 100).toFixed(1);

        let message = "";

        if (probability < 0.20) {

            message =
                "Very low probability of achieving independent walking after 12 weeks. Khả năng đạt được mức đi độc lập sau 12 tuần rất thấp";

        }

        else if (probability < 0.40) {

            message =
                "Low probability of achieving independent walking after 12 weeks. Khả năng đạt được mức đi độc lập sau 12 tuần thấp.";

        }

        else if (probability < 0.60) {

            message =
                "Moderate probability of achieving independent walking after 12 weeks. Khả năng đạt được mức đi độc lập sau 12 tuần ở mức trung bình.";

        }

        else if (probability < 0.80) {

            message =
                "High probability of achieving independent walking after 12 weeks. Khả năng đạt được mức đi độc lập sau 12 tuần cao.";

        }

        else {

            message =
                "Very high probability of achieving independent walking after 12 weeks. Khả năng đạt được mức đi độc lập sau 12 tuần rất cao.";

        }


        return `
        <b>TCT score:</b> ${tct}<br><br>

        <b>Predicted probability:</b> ${percent}%<br><br>

        ${message}
        `;

    }


    //-----------------------------------------------------
    // Calculate button
    //-----------------------------------------------------

    button.addEventListener("click", function () {

        let tct = parseFloat(input.value);

        if (isNaN(tct)) {

            alert("Please enter a valid TCT score.");

            return;

        }

        let probability = calculateProbability(tct);

        let percent = (probability * 100).toFixed(1);

        probabilityText.innerHTML = percent + "%";

        interpretation.innerHTML =
            interpretationText(probability, tct);

    });


    //-----------------------------------------------------
    // Initial calculation
    //-----------------------------------------------------

    button.click();

});