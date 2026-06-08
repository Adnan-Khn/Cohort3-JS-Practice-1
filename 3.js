//Find the number that appears the most.
let numbers= [1,2,3,2,4,2,5,1,1,1];

const mostFreqNum = numbers.reduce((curr,val)=>{
  curr[val] = curr[val] + 1 || 1;
  return curr;
},{});

console.log(mostFreqNum);
const max = Math.max(...Object.values(mostFreqNum));

console.log(Object.keys(mostFreqNum).find(key => mostFreqNum[key] === max));

