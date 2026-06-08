// Print:
// Name:Ritik
// Age:20
// City:Bhopal
// using a loop.

let user= {
name:"Ritik",
age:20,
city:"Bhopal"
};

for( let [key,val] of Object.entries(user)){
  console.log(`${key}: ${val}`);
}