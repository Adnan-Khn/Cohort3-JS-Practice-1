//Find the employee with the highest salary.
let employees= {
aman:25000,
ritik:50000,
priya:45000
};

const highestPaid = Object.entries(employees).reduce((curr,emp)=>{
  //console.log(curr,emp)

  if(emp[1]>curr[1])
  {
    return emp
  }
  return curr
})

console.log(highestPaid[0])