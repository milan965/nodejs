

const fisrt = (callback) => {
    console.log("1st task");

    callback(function(callback2){
        console.log("2nd task");
        callback2();
        
    })
    
}



fisrt(function(next){

    next(function(){
        console.log("Third Task");
        
    })

})