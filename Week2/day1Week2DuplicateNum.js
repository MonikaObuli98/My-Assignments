
let num=[56,78,90,23,90,76,43,56];//initialize array with numbers
//wanted to check the duplicate number
for(let i=0;i<num.length;i++)
{
    for(let j=i+1;j<num.length;j++)
    {
if(num[i]===num[j])//comparing with the initial i value and updated j value after every loop
    {
    console.log(num[i]);//if number same print the i value which is compared
    
}
    }
}

