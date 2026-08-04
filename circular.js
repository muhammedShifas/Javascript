let arr=[4, 8, 1, 9] 
let dis=0
let maxDis=0


for(let i=0;i<arr.length;i++){
   
         if(i==arr.length-1){
            dis = Math.abs(arr[i] - arr[0])
         }
         else{   
            dis = Math.abs(arr[i] - arr[i+1])
             }
        if(dis>maxDis){
            maxDis=dis
    }
}
console.log("Maximum difference =",maxDis);