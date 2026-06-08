//Create a function: sumAll(infinite number of arguments)
function sumAll(...args){
  return args.reduce((total,val)=>total+val,0)
}

console.log(sumAll(1,2,3,4,5))
console.log(sumAll(1,2,3,4,5,6,7,8,9,10))