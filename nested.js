let arr= [0,1,2,3,4,5,6]
let sum=[]
let found=false

for(let i=0;i<arr.length;i++){

    for(let j=1;j<arr.length;j++){
        if(found==false){
        if(arr[i]+arr[j]==11){
        sum.push(arr[i])
        sum.push(arr[j])
        found=true
        }
        }
        else{
            break
        }
    }
}
console.log(sum.toString());
