//question 1

// var x=prompt("enter value");
// console.log(x);

//question 2

// var x=prompt("enter value");
// if(x%3==0 && x%4==0)
// {
//     console.log("yes");
// }
// else
// {
//     console.log("no");
// }

//question 3

// var x=prompt("value1");
// var y=prompt("value2");
// if(x>y)
// {
//     console.log(x);
// }
// else
// {
//     console.log(y)
// }

//question 4

// var x=prompt("enter number");
// if(x>0)
// {
//     console.log("positive");
// }
// else
// {
//     console.log("negative")
// }

//question 5

// var x=prompt("enter number1");
// var y=prompt("enter number2");
// var z=prompt("enter number3");
// var max;
// var min;
// if(x>y && x>z)
// {
//     max=x;
//     if(y>z)
//     {
//         min=z;
//     }
//     else
//     {
//         min=y;
//     }
// }
// if(y>x && y>z)
// {
//     max=y;
//     if(x>z)
//     {
//         min=z;
//     }
//     else
//     {
//         min=x;
//     }
// }
// if(z>y && z>x)
// {
//     max=z;
//     if(y>x)
//     {
//         min=x;
//     }
//     else
//     {
//         min=y;
//     }
// }
// console.log("max:",max)
// console.log("min:",min)

//question 6

// var x=prompt("enter number");
// if(x%2==0)
// {
//     console.log("even")
// }
// else
// {
//     console.log("odd")
// }

//question 7 or 8 

// var x =prompt("enter character");
// if(x=="a" || x=="e" ||x=="i" || x=="o" || x=="u")
// {
//     console.log("vowel")
// }
// else{
//     console.log("Consonant")
// }

//question 9

// var x= parseInt(prompt("enter number"));
// for(var i=1;i<x+1;i++)
// {
//     console.log(i);
// }


//question 10

// var x= parseInt(prompt("enter number"));
// for(var i=1;i<=12;i++)
// {
//     console.log(i*x);
// }

//question 11

// var x= parseInt(prompt("enter number"));
// for(var i=1;i<=x+1;i++)
// {
//     if(i%2==0)
//     {
//         console.log(i);
//     }
    
// }

//question 12

// var x= parseInt(prompt("enter number1"));
// var y= parseInt(prompt("enter number2"));
// var result=1;
// for(var i=1;i<=y;i++)
// {
//      result=result*x;
   
    
// }
//  console.log(result);

//question 13

// var x= parseInt(prompt("enter number1"));
// var y= parseInt(prompt("enter number2"));
// var result=1;
// for(var i=1;i<=y;i++)
// {
//      result=result*x;
   
    
// }
//  console.log(result);

//question 14

// var x= parseInt(prompt("enter number1"));
// var y= parseInt(prompt("enter number2"));
// var z= parseInt(prompt("enter number3"));
// var a= parseInt(prompt("enter number4"));
// var t= parseInt(prompt("enter number5"));

// var total= x+y+z+a+t;
// var avarage=total/5;
// var percentage =(total/500)*100;
// console.log("total marks=",total);
// console.log("Average Marks=",avarage);
// console.log("Percentage=",percentage);

//question 15

// var month = parseInt(prompt("Enter month number"));
// var days;
// if (month ==1 || month ==3 || month ==5 || month ==7 || month ==8 || month ==10 || month ==12) 
//     {
//     days = 31;
//     } 
// else if (month ==4 || month ==6 || month ==9 || month ==11)
//      {
//     days = 30;
//      } 
// else if (month ==2) 
//     {
//     days = 28; 
//     }
// console.log("Days in Month: " , days);


//question 16

// var physics = parseInt(prompt("Enter Physics mark:"));
// var chemistry = parseInt(prompt("Enter Chemistry mark:"));
// var biology = parseInt(prompt("Enter Biology mark:"));
// var math = parseInt(prompt("Enter Mathematics mark:"));
// var computer = parseInt(prompt("Enter Computer mark:"));

// var total = physics + chemistry + biology + math + computer;
// var percentage = total / 5;
// var gradePhysics;
// if (physics >= 90) gradePhysics = "A";
// else if (physics >= 80) gradePhysics = "B";
// else if (physics >= 70) gradePhysics = "C";
// else if (physics >= 60) gradePhysics = "D";
// else if (physics >= 40) gradePhysics = "E";
// else gradePhysics = "F";

// var gradeChemistry;
// if (chemistry >= 90) gradeChemistry = "A";
// else if (chemistry >= 80) gradeChemistry = "B";
// else if (chemistry >= 70) gradeChemistry = "C";
// else if (chemistry >= 60) gradeChemistry = "D";
// else if (chemistry >= 40) gradeChemistry = "E";
// else gradeChemistry = "F";

// var gradeBiology;
// if (biology >= 90) gradeBiology = "A";
// else if (biology >= 80) gradeBiology = "B";
// else if (biology >= 70) gradeBiology = "C";
// else if (biology >= 60) gradeBiology = "D";
// else if (biology >= 40) gradeBiology = "E";
// else gradeBiology = "F";

// var gradeMath;
// if (math >= 90) gradeMath = "A";
// else if (math >= 80) gradeMath = "B";
// else if (math >= 70) gradeMath = "C";
// else if (math >= 60) gradeMath = "D";
// else if (math >= 40) gradeMath = "E";
// else gradeMath = "F";

// var gradeComputer;
// if (computer >= 90) gradeComputer = "A";
// else if (computer >= 80) gradeComputer = "B";
// else if (computer >= 70) gradeComputer = "C";
// else if (computer >= 60) gradeComputer = "D";
// else if (computer >= 40) gradeComputer = "E";
// else gradeComputer = "F";

// console.log("Physics:", physics, "% Grade:", gradePhysics);
// console.log("Chemistry:", chemistry, "% Grade:", gradeChemistry);
// console.log("Biology:", biology, "% Grade:", gradeBiology);
// console.log("Mathematics:", math, "% Grade:", gradeMath);
// console.log("Computer:", computer, "% Grade:", gradeComputer);

//switch 1

// var month = parseInt(prompt("Enter month number:"));
// switch (month) 
// {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//         console.log("31 days");
//         break;
//     case 4: case 6: case 9: case 11:
//         console.log("30 days");
//         break;
//     case 2:
//         console.log("28 or 29 days");
//         break;
// }


//switch 2

// var chararcter = prompt("Enter charcter:");
// switch (chararcter) {
//     case "a":
//     case "A":
//     case "e":
//     case "E":
//     case "i":
//     case "I":
//     case "o":
//     case "O":
//     case "u":
//     case "U":
//         console.log(chararcter, "is a vowel");
//         break;
//     default:
//         console.log(chararcter, "is a consonant");
// }


//switch 3

// var x = parseInt(prompt("Enter number1:"));
// var y = parseInt(prompt("Enter number2:"));

// switch (true) {
//     case (x > y):
//         console.log(x, "is maximum");
//         break;
//     case (y > x):
//         console.log(y, "is maximum");
//         break;
// }



//switch 4
// var x = parseInt(prompt("Enter number:"));

// switch (x % 2) {
//     case 0:
//         console.log("is Even");
//         break;
//     default:
//         console.log("is Odd");
//         break;
// }





//switch 5

// var x = parseInt(prompt("Enter a number:"));

// switch (true) {
//     case (x > 0):
//         console.log(x,"is Positive");
//         break;
//     case (x < 0):
//         console.log(x,"is Negative");
//         break;
//     default:
//         console.log("is Zero");
// }


//switch 6
// var x = parseFloat(prompt("Enter number1:"));
// var operator = prompt("Enter operator :");
// var y = parseFloat(prompt("Enter number2:"));

// switch (operator) {
//     case "+":
//         console.log(x + y);
//         break;
//     case "-":
//         console.log( x - y);
//         break;
//     case "*":
//         console.log( x * y);
//         break;
//     case "/":
//         console.log(x / y);
// }


