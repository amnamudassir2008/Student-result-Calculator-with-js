function result() {
    var name = document.getElementById("name").value;
    // String Methods
    name = name.trim();
    name = name.toUpperCase();
    // Number Method
    var marks = parseInt(document.getElementById("marks").value);
    var percentage = (marks / 100) * 100;
    // Number Method
    percentage = percentage.toFixed(2);

    var grade;
    if (marks >= 80) {
        grade = "A";
    } else if (marks >= 60) {
        grade = "B";
    } else if (marks >= 40) {
        grade = "C";
    } else {
        grade = "Fail";
    }
    document.getElementById("output").innerHTML =
        "Name: " + name +
        "<br>Percentage: " + percentage + "%" +
        "<br>Grade: " + grade;
}