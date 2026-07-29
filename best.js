let prices = [20,5,90,1,50]
let buy=0
let sell=0
let buyday=0
let sellday=0
let found=false
let profit=0
let tempPrice= prices[0]
let tempDay=0







    {
 if(found==false){
    if(prices[i]<prices[i+1]){
        buy=prices[i]
        buyday=i
        sell=prices[i+1]
        sellday=i+1
        profit=sell-buy
        
        
    }
    else{
        buy=prices[i+1]
        sell=buy
        sellday=i+1
        buyday=i+1
    }
    found=true
 }
 else {
    if(prices[i]<=buy){
        buy=prices[i]
        buyday=i
        
    }
    if(prices[i+1]-buy >= profit){
        
        sell=prices[i+1]
        sellday=i+1
        profit=prices[i+1]-buy
    }
   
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






