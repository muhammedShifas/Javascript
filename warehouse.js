let stock= [45, 8, 0, 65, 12, 3, 0, 90, 18]
let replacement=0
let indexOfreplacement=[]
let restock=0
let low=0
let normal=0
let sum=0
let avgCount=0
let average=0
let high=0
let lowest
let found= false

for(let i=0;i<stock.length;i++){
    if(stock[i]>0){
        if(found == false){
            lowest=stock[i]
            found=true
        }
        else if(stock[i]<lowest){
            lowest=stock[i]
        }
    }

    if(stock[i]==0){
        replacement++
        indexOfreplacement.push(i)

    }
    else if(stock[i]>0 && stock[i]<=10 ){
        
        sum=sum+stock[i]
        restock++
      
    }
    else if(stock[i]>10 && stock[i]<=20){
        low++
        sum=sum+stock[i]
      
    }
    else{
        normal++
        sum=sum+stock[i]
    }

    if(stock[i]>0){
        if(stock[i]>high){
            high=stock[i]
        }
    }
    
  
}
 avgCount= stock.length-replacement
 average= sum/avgCount


console.log("Replacement products: ",replacement);
console.log("Urgent restocks: ",restock);
console.log("Low stock products: ",low);
console.log("Normal Stock  products: ",normal);
console.log("Replacement Indexes: ",indexOfreplacement.toString());
console.log("Average Stock (excluding zeros):",average);
console.log("Highest Stock: ",high);
console.log("Lowest non-zero Stock: ",lowest);

