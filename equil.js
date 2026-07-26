let arr= [2,9,3, 5, 2, 1,8,1,1,1]
let index=0
let leftsum=0
let rightsum=0
let found=false

for(i=0;i<arr.length;i++){
    for(j=i-1;j>=0;j--){
        leftsum=leftsum+arr[j]
        
        
    }
    for(k=i+1;k<arr.length;k++){
        rightsum=rightsum+arr[k]
       
    }
   
    if(leftsum==rightsum){
        console.log("Equilibrium index: ",i);
        console.log("Left sum: ",leftsum);
        console.log("Right sum: ",rightsum);
        found= true 
        break  
        
    }
    else{
        rightsum=0
        leftsum=0
    }

    
}
if(found==false){
    console.log("No Equillibrium Index Found");
    
}