let myForm = document.getElementById("careerForm");


if (myForm) {
    myForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let interest = document.querySelector(
            'input[name="interest"]:checked'
        );

        let skill = document.querySelector(
            'input[name="skill"]:checked'
        );

        let learning = document.querySelector(
            'input[name="learning"]:checked'
        );

        let goal = document.querySelector(
            'input[name="goal"]:checked'
        );

        // Check whether all questions are answered
        if (!interest || !skill || !learning || !goal) {
            alert("Please answer all questions!");
            return;
        }

        let career = "";
        let description = "";
        let roadmap = "";

        // Career recommendation
        if (interest.value === "coding") {
            career = "Web Development";
            description = "Learn to create websites and interactive web applications.";
            roadmap = "HTML → CSS → JavaScript → React → Projects";
        }
        else if (interest.value === "data") {
            career = "Data Analytics";
            description = "Learn to study data, find patterns and make informed decisions.";
            roadmap = "Excel → Statistics → SQL → Python → Projects";
        }
        else if (interest.value === "ai") {
            career = "Artificial Intelligence";
            description = "Explore intelligent technologies and how machines learn.";
            roadmap = "Python → Mathematics → Data Basics → Machine Learning → Projects";
        }
        else if (interest.value === "design") {
            career = "Graphic Designing";
            description = "Learn to communicate ideas through creative visual designs.";
            roadmap = "Design Principles → Colour Theory → Typography → Canva → Portfolio";
        }

        // Display the result
        let result = document.getElementById("result");

        if (result) {
            result.innerHTML =
                "<h2>Your Career Recommendation</h2>" +
                "<h3>" + career + "</h3>" +
                "<p>" + description + "</p>" +
                "<h3>Your Learning Roadmap</h3>" +
                "<p>" + roadmap + "</p>";
        }
    });
}
