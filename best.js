let prices = [20,5,90,1,50]
let buy=0
let sell=0
let buyday=0
let sellday=0
let found=false
let profit=0
let tempPrice= prices[0]
let tempDay=0

for(let i=0;i<prices.length;i++){
    if(prices[i]-tempPrice>profit){
        profit=prices[i]-tempPrice
        buy=tempPrice
        buyday=tempDay
        sell=prices[i]  
        sellday=i  
    }
    if(prices[i]<tempPrice){
        tempPrice=prices[i]
        tempDay=i
    }
}

 if(prices.length<1){
    console.log("There is no product to buy or sell");  
 }
else if(profit==0){
     console.log("No profitable transaction possible");
     
 }
 else{
    console.log("Buy price: ",buy);
    console.log("Buy day: ",buyday);
    console.log("Sell price: ",sell);
    console.log("Sell day: ",sellday);
    console.log("Maximum profit: ",profit);
    
 }






