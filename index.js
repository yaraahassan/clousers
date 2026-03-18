//clousers
function outer(){
    var x =10; // y=50

    function inner(){
        console.log(x); //10,50
    }
     x=50;
    return inner;
}

let Result=outer();
Result();