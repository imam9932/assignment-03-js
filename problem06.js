  /** Problem 06 :  (Current Salary )  */
var experience = 40;
var startingSalary = 30000;
//write your code here

 var presentSalary= startingSalary;

 for(i=1;i<=experience;i++){
  presentSalary+=presentSalary*(5/100) ;

 }
 presentSalary=presentSalary.toFixed(2);

 console.log(presentSalary);