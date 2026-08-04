let arr = [-10, -5, 2, 4, 3];
let found=false
let closest=0
let sum=0
let num1=0
let num2=0
let num3=0

for(let i=0;i<arr.length-2;i++){
    
    for(let j=i+1;j<arr.length-1;j++){
    for(let k=j+1;k<arr.length;k++){
    if(found==false){   
    sum=arr[i]+arr[j]+arr[k]
    closest=sum
    num1=arr[i]
    num2=arr[j]
    num3=arr[k]
    found=true
    }
    else{
        sum=arr[i]+arr[j]+arr[k]
        if(Math.abs(sum)<Math.abs(closest)){
            closest=sum
            num1=arr[i]
            num2=arr[j]
            num3=arr[k]
        }
    }
    
}
}
}
if (arr.length < 3) {
    console.log("Array must contain atleast 3 numbers");
    
}
else{
console.log("Numbers =",num1+","+num2+","+num3);
console.log("Sum =",closest);
}
