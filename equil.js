let arr= [1, 0, 1]
let index=0
let leftsum=0
let rightsum=0
let total=0
let found=false


for(i=0;i<arr.length;i++){
    total=total+arr[i]
}
// console.log(total);

for(i=0;i<arr.length;i++){
    rightsum=total-leftsum-arr[i]
    // console.log(rightsum);
    
    if(leftsum==rightsum){
        console.log("Equilibrium index: ",i);
        console.log("Left sum: ",leftsum);
        console.log("Right sum: ",rightsum);
        found= true 
        break  
        
    }

    else{
        leftsum=leftsum+arr[i]
        // console.log(leftsum);
        
    }

   
}
if(found==false){
    console.log("No Equillibrium Index Found");
    
}












