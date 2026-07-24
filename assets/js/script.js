"use strict";

// Use a function to avoid polluting the global namespace
(function () {

    const sentences =
    {
        "easy": [
            "The cat sat on the mat.",
            "I like to read books every day.",
            "A small bird sang in the tree.",
            "We went to the park after lunch.",
            "The sun is bright and warm.",
            "She drinks tea in the morning.",
            "My dog runs fast in the yard.",
            "The clock is on the wall.",
            "He opened the door for me.",
            "They ate apples and oranges.",
            "The baby smiled at her mother.",
            "I can type with both hands.",
            "The rain fell softly tonight.",
            "We watched a movie together.",
            "The red car moved slowly.",
            "She wore a blue hat.",
            "The river flows beside the town.",
            "I wrote a short note to my friend.",
            "The phone rang twice yesterday.",
            "A clean room feels calm.",
            "We planted flowers in the garden.",
            "The school bell rang at noon.",
            "A warm loaf of bread smelled good.",
            "He carried a heavy backpack.",
            "The kite flew high above us."
        ],
        "medium": [
            "The engineer carefully checked the old machine before testing it again.",
            "A quiet afternoon can be a good time to plan your week ahead.",
            "The students shared ideas during the group discussion and made progress.",
            "We visited the library to find useful information for the project.",
            "The baker prepared fresh bread while the customers waited patiently.",
            "The manager explained the schedule and asked everyone to arrive on time.",
            "A sudden storm changed the route and delayed our arrival at the station.",
            "The teacher asked us to compare two different opinions in our essay.",
            "The musician practiced each section slowly until the rhythm felt natural.",
            "A reliable note on the board helped the team remember the task.",
            "The patient waited calmly while the doctor reviewed the results.",
            "The hikers followed the trail carefully through the forest after sunrise.",
            "Our neighbor offered helpful advice about the garden after the rain.",
            "The author revised several paragraphs and improved the flow of the story.",
            "The workplace became busier when the new clients arrived unexpectedly.",
            "The volunteer packed boxes for the community event before sunset.",
            "The mechanic inspected the engine and noticed a loose wire near the battery.",
            "We discussed the benefits of exercise and the importance of rest.",
            "The artist painted the scene with soft colors and careful detail.",
            "The courier delivered the package before the office closed for the day.",
            "A simple plan can reduce stress when the schedule becomes complicated.",
            "The presenter spoke clearly and used a few examples to support the point.",
            "The notebook contained several reminders about deadlines and meetings.",
            "The meeting ended later than expected because of the final discussion.",
            "The students finished the experiment and recorded the results in order."
        ],
        "hard": [
            "Despite the unexpected interruption, the committee completed the final review before the deadline.",
            "The architect carefully balanced aesthetic design with practical requirements for the new building.",
            "Because the procedure had several complex steps, the laboratory team worked with extraordinary precision.",
            "Throughout the evening, the participants debated the implications of the policy with remarkable focus.",
            "Although the forecast predicted strong winds, the crew persisted with the rescue mission until dawn.",
            "The documentary explored the historical significance of the region and its long-term cultural impact.",
            "During the negotiation, each delegate emphasized different priorities, which made the agreement difficult to finalize.",
            "The instructor assigned a challenging reading passage that required close attention to detail and vocabulary.",
            "Even after the software update failed, the technician continued troubleshooting without losing composure.",
            "The journalist examined multiple sources before presenting the argument in a balanced and credible way.",
            "The conservation team documented every change in the ecosystem to support their long-term restoration plan.",
            "The symposium brought together specialists from several disciplines, which created a demanding but productive exchange.",
            "As the deadline drew near, the volunteers coordinated their schedule and revised the project timeline.",
            "The research paper addressed subtle distinctions in the evidence, which made the conclusion more difficult to support.",
            "The physician described the symptoms carefully, then outlined a treatment strategy adapted to the patient's condition.",
            "Because the bridge had structural weaknesses, the engineers recommended an immediate and extensive inspection.",
            "The legal team reviewed every clause in the contract, questioning ambiguous language before signing.",
            "The candidate answered the interview questions with unusual confidence, though the discussion grew more technical by the minute.",
            "The historian reconstructed the sequence of events from fragmented documents and contradictory references.",
            "In the final analysis, the financial report revealed a pattern of recurring expenses that had been overlooked for months.",
            "The researchers compared the experimental results with the original hypothesis and identified several inconsistencies.",
            "The committee chair reminded everyone that the schedule would be revised only after all concerns were fully considered.",
            "The entrepreneur described a complicated expansion strategy that depended on timing, regulation, and market demand.",
            "After reviewing the evidence, the auditors concluded that the irregularities were substantial and required immediate action.",
            "The novelist used layered imagery and precise syntax to convey a mood that felt both distant and intimate."
        ]
    }

    let startButton,
        stopButton,
        retryButton,
        difficultySelect,
        challenge,
        response,
        startTime;

    document.addEventListener("DOMContentLoaded", function () {
        startButton = document.getElementById("start-test");
        stopButton = document.getElementById("stop-test");
        retryButton = document.getElementById("retry-test");
        difficultySelect = document.getElementById("difficulty");
        challenge = document.getElementById("challenge");
        response = document.getElementById("response");

        difficultySelect.addEventListener("input", chooseSentence);
        startButton.addEventListener("click", startTest);
        stopButton.addEventListener("click", stopTest);
        retryButton.addEventListener("click", retryTest);
        response.addEventListener("keydown", function (e) {
            if (!e.shiftKey && !e.ctrlKey && !e.altKey && e.key === "Enter") {
                stopTest();
            }
        });
        response.addEventListener("input", responseChanged);

        chooseSentence();
    });

    function currentDifficulty() {
        return difficultySelect.value;
    }

    function chooseSentence() {
        const difficulty = currentDifficulty();
        const ss = sentences[difficulty];
        const index = Math.floor(Math.random() * ss.length);
        challenge.innerText = ss[index];
    }

    function enableControls(testing) {
        startButton.disabled = testing;
        stopButton.disabled = !testing;
        retryButton.disabled = testing;
        difficultySelect.disabled = testing;
        response.disabled = !testing;
    }

    function startTest() {
        enableControls(true);
        response.value = "";
        response.focus();
        startTime = Date.now();
    }

    function stopTest() {
        const elapsedSeconds = (Date.now() - startTime) / 1000;
        const elapsedMinutes = elapsedSeconds / 60;

        const segmenter = new Intl.Segmenter("en", { granularity: "word" });
        const words = Array.from(segmenter.segment(challenge.innerText)).filter((item) => item.isWordLike);
        const wordCount = words.length;
        const wpm = wordCount / elapsedMinutes;

        document.getElementById("results-level").innerText = currentDifficulty();
        document.getElementById("results-time").innerText = elapsedSeconds.toFixed(2) + "s";
        document.getElementById("results-wpm").innerText = wpm.toFixed(2);

        enableControls(false);
    }

    function retryTest() {
        chooseSentence();
    }

    function responseChanged() {
        challenge.innerHTML = highlightSentence(challenge.textContent, response.value);
    }

    // Created by copilot with this prompt:
    /* Don't look at the project.  Write a js function that takes two strings.
       The first is an example sentence.  The second is a user's attempt to
       type that sentence. The result is a string containing html.  It has the
       example sentence with each word marked up to indicate if it was typed
       correctly or incorrectly.  Words that haven't been typed yet should be
       included but should not be marked up.
    */
   // I renamed the html classes.
    function highlightSentence(example, attempt) {
        const exampleWords = example.split(/\s+/);
        const attemptWords = attempt.split(/\s+/);

        return exampleWords
            .map((word, index) => {
                const typedWord = attemptWords[index];

                if (typedWord === undefined) {
                    return word;
                }

                const isCorrect = typedWord === word;

                return isCorrect
                    ? `<span class="word-right">${word}</span>`
                    : `<span class="word-wrong">${word}</span>`;
            })
            .join(" ");
    }
})();
