function convertAcuGrade() {
    const raw = document.getElementById("markInput").value;
    const mark = parseInt(raw, 10);

    if (isNaN(mark) || mark < 0 || mark > 100) {
        document.getElementById("gradeOutput").innerText =
            "Please enter a valid mark between 0 and 100.";
        return;
    }

    let grade;
    if (mark >= 85) grade = "A";
    else if (mark >= 75) grade = "B";
    else if (mark >= 65) grade = "C";
    else if (mark >= 50) grade = "D";
    else grade = "E";

    document.getElementById("gradeOutput").innerText = `Result: ${grade}`;
}

function clearAcuGrade() {
    document.getElementById("gradeOutput").innerText = "";
    document.getElementById("markInput").value = "";
}
