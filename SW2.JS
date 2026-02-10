//SW2 - 20% of a number
function percent20() {
    let num1 = document.getElementById("num1").value;
    let percentage = num1 * 0.80;

    percentage = Math.round(percentage);

    document.getElementById("result").innerHTML =
        "You will get "+ percentage + "%.";
}
