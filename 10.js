//Function return only users whose age is 18 or above.
let users= [
{ name:"Ritik", age:20 },
{ name:"Aman", age:16 },
{ name:"Priya", age:25 }
];

function isAdult(users){
  const adults = users.filter((user)=>user.age>18)
  return adults
}


console.log(isAdult(users))