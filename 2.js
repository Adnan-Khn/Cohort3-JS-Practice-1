//Calculate the average marks of all students.

let marks= [80,90,70,85,95];

let avg = marks.reduce((total,mark)=>total+mark,0)/marks.length;

console.log(avg);