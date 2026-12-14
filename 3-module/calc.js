function sum(a,b){
    return `sum :- ${a+b}`
}

function sub(a,b){
    return `sub :- ${a-b}`
}

let arr = ["apple","orange","kiwi"]

let obj = {
    id : 1,
    name : 'hardik',
    age : 22
}


module.exports={
    sum,
    sub,
    arr,
    obj
}