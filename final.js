/** Problem -01 ( Divide the Asset ) */
var area = 2060;
//write your code here
var rahimAndKarimAladaKorePabe=area/2;
 
console.log(rahimAndKarimAladaKorePabe);




/** Problem -02 ( Cycle or Laptop ) */
var money = 1000;
//write your code here
if(money>=25000){
  console.log('Laptop')
}
else if(money>=10000){
  console.log('Cycle')
}
else{
  console.log('Chocolate')
}



/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for(i=1;i<=lastDay;i++){
  if(i%3===0){
console.log(i+' - medicine'  );
  }
  else{
    console.log( i+' - rest'  );
  }
}

 

/** Problem 04 - (Delete / Store) */
var fileName= "result.pdf";
//write your code here
if(
  fileName.startsWith('#')||
  fileName.endsWith('.pdf')||
  fileName.endsWith('.docx') )
  {
  console.log('Store');
   }
   
else{
  console.log('Delete');
}




/** Problem 05 - ( PH Email Generator )  */
var student=
 { 
  name: "monu" ,
   roll: 99 ,
   department: "eee" };
//write your code here
var email=
`${student.name}${student.roll}${'.'}${student.department}@ph.ac.bd`;

console.log(email);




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