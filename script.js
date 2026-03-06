
function calculateResult() {
    // Sabhi variables ko 'let' ke saath banaya gaya hai
    let name = document.getElementById('name').value;
    let s1 = parseFloat(document.getElementById('sub1').value) || 0;
    let s2 = parseFloat(document.getElementById('sub2').value) || 0;
    let s3 = parseFloat(document.getElementById('sub3').value) || 0;

  
    let total = s1 + s2 + s3;

    let nameDisplay = document.getElementById('displayName');
    let s1Display = document.getElementById('displayS1');
    let s2Display = document.getElementById('displayS2');
    let s3Display = document.getElementById('displayS3');
    let totalDisplay = document.getElementById('displayTotal');
    let resultCard = document.getElementById('resultCard');

   
    nameDisplay.innerText = name;
    s1Display.innerText = s1;
    s2Display.innerText = s2;
    s3Display.innerText = s3;
    totalDisplay.innerText = total;

   
    resultCard.style.display = 'block';
}
function calculateResult() {
    
    let name = document.getElementById('name').value;
    let s1 = parseFloat(document.getElementById('sub1').value) || 0;
    let s2 = parseFloat(document.getElementById('sub2').value) || 0;
    let s3 = parseFloat(document.getElementById('sub3').value) || 0;

    let total = s1 + s2 + s3;
    let percentage = (total / 300) * 100;
    let grade = "";

    
    if (percentage >= 80) {
        grade = "A+ (Excellent)";
    } else if (percentage >= 60) {
        grade = "A (Very Good)";
    } else if (percentage >= 45) {
        grade = "B (Good)";
    } else if (percentage >= 33) {
        grade = "C (Pass)";
    } else {
        grade = "F (Fail)";
    }

    document.getElementById('displayName').innerText = name;
    document.getElementById('displayS1').innerText = s1;
    document.getElementById('displayS2').innerText = s2;
    document.getElementById('displayS3').innerText = s3;
    document.getElementById('displayTotal').innerText = total;
    
    
    let gradeElement = document.getElementById('displayGrade');
    gradeElement.innerText = grade;

    

    document.getElementById('resultCard').style.display = 'block';
}