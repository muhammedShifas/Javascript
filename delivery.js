let drivers = [10,20,40];
let orders = [20,25,5,50];
let pending=0
let driverSorted=[]


let count=0
let diff=0
for(let i=0;i<orders.length;i++){
     if(drivers.length==0){
                console.log("Order "+orders[i]+" -> "+"Pending");
            }
        
   for(let j=0;j<drivers.length;j++){
     
        if(orders[i]<=drivers[j]){
            driverSorted.push(drivers[j])           
            drivers[j]=-1    
            break
        }  
    
        else if(j==drivers.length-1 && orders[i]>drivers[drivers.length-1]){
            driverSorted.push(0) 
 
        }  
        
      } 
   }  
for(let i=0;i<orders.length;i++){
        for(let j=0;j<driverSorted.length;j++){
            if(i==j){
                if(driverSorted[j]==0 ){
                   console.log("Order "+orders[i]+" -> "+"Pending");
                   count++ 
             }
            else{    
         console.log("Order "+orders[i]+" -> "+"Driver "+driverSorted[j]);
         }
         } 
        }   
}
diff=driverSorted.length-count
if(drivers.length!=diff){
    console.log("\n"+"Unused drivers: ");
    
for(let i=0;i<drivers.length;i++){

    if(drivers[i]>-1){
        console.log("Driver "+drivers[i]);
    }

}}
else{
    console.log("\n"+"Unused drivers: none");
    
}



