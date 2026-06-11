let weight = 58
let height = 1.72
let BMI = weight / ( height * height )
function BMIcalculator() {
    if (BMI >= 25) {
        return "overweight"
    }
    else if (BMI <= 17) {
        return "Underweight"
    }
    else {
        return "Healthy"
    }
}
console.log("Your BMI is " + BMI + " and you are " + BMIcalculator());
