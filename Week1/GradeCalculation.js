function GradeCalculation(Grade){
    switch(true){
        case (Grade >90):
            console.log("The Grade is A");
            break;
        case (Grade<90 && Grade>70):
            console.log("The Grade is B");
            break;
        case (Grade<70 && Grade>50):
            console.log("The grade is C");
            break;
        default:
            console.log("Fail");
    }
}
const Grade = 88;
GradeCalculation(Grade);