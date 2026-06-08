//Create a function:generateReport(students)
// Return:
// [
//   {
//     name:"Ritik",
//     average:85,
//     grade:"A"
//   },
//   {
//     name:"Aman",
//     average:50,
//     grade:"C"
//   }
// ]

let students = [
  {
    name: "Ritik",
    marks: [80, 90, 85],
  },
  {
    name: "Aman",
    marks: [50, 40, 60],
  },
];


let result = students.map((student)=>{
  const total = student.marks.reduce((total,mark)=>total+mark,0)
  const avg = total/student.marks.length
  
  let grade;

  if(avg>=80){
    grade = "A"
  }
  else if(avg>=60){
    grade = "B"
  }
  else if(avg>=40){
    grade = "C"
  }
  else{
    grade = "F"
  }

  return {
    name : student.name,
    average: avg,
    grade
  }
})

console.log(result)
