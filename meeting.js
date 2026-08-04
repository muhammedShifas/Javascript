let arr=[1, 3, 6]
let total=0
let dis=0
let sum=0
let found=false
let tempPoint=0
let meetPoint=0

for(let i=0;i<arr.length;i++){
    tempPoint=arr[i]
    sum=0
    for(let j=0;j<arr.length;j++){
        if(arr[j]>arr[i]){
            dis=arr[j]-arr[i]
            }
        else{
            dis=arr[i]-arr[j]
        }
        sum=sum+dis
        if(j==arr.length-1 && found==false){
            total=sum
            meetPoint=tempPoint
            found=true
        }
        else if(j==arr.length-1 && sum<total){
        total=sum
        meetPoint=tempPoint
        }
        
        
}
}
console.log("Meeting point = "+meetPoint);
console.log("Minimum total distance = "+total);

