

let userId = "gi7p7"
let password= "mypassword"; 
let reenteredPassword="mypassp9word";

validateUserId(userId);
validatePassword(password,password)
Discount();


function validateUserId(p1){
    const l = p1.split("");
    if(l.length < 8) {
        console.log(`enter at least 8 characters for userId, you entered ${l.length} characters`);
        return false;
    }
    return true;
}

function validatePassword (p1,p2) 
{
    if(p1!==p2){ 
        console.log("Passwords don't match");
        return false;
    }  
    
    return true;
}

function Discount(){
    let purchases= [
        12.5,
        10,
        10.99,
        19.99]
        ; 
    let totalPurchase = 0;
    
    for (let index = 0; index < purchases.length; index++) {
        totalPurchase = totalPurchase + purchases[index];
        console.log(`subtotal is ${totalPurchase}`);
    }
    console.log(`Total is ${totalPurchase}`);

    if(totalPurchase > 50){
        console.log('you get 30% off girl');
    } else {
        console.log('you don\'t get 30% off girl');
    }

}



