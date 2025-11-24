function result() {
    let PIS = parseInt(document.getElementById('m1').value) || 0;
    let ADD = parseInt(document.getElementById('m2').value) || 0;
    let CLA = parseInt(document.getElementById('m3').value) || 0;
    let PSC = parseInt(document.getElementById('m4').value) || 0;
    let TE = parseInt(document.getElementById('m5').value) || 0;

    let total = PIS + ADD + CLA + PSC + TE;
    let average = total / 5;

    let grade;

    if (average >= 90) {
        grade = "A";
    } else if (average >= 80) {
        grade = "B";
    } else if (average >= 70) {
        grade = "C";
    } else if (average >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Output elements
    let averageElement = document.getElementById('average');
    let gradeElement = document.getElementById('grade');

    averageElement.textContent = "Average: " + average.toFixed(2);
    gradeElement.textContent = "Grade: " + grade;

    // Clean classes
    gradeElement.classList.remove('grade-a', 'grade-b', 'grade-c', 'grade-d', 'grade-f');

    // Add correct grade class
    gradeElement.classList.add('grade-' + grade.toLowerCase());
}
