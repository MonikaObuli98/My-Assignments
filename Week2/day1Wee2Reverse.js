const string ='playwright';//initializing a const variable
let len= string.length;//finding the length
let rev= " ";//empty array to store
//for(initialization; assignment; increment /drcement)
for( let i= len-1; i>=0;i--)
{
    rev= rev+string[i]; //storing the reversed char after each loop 
}
console.log(rev);