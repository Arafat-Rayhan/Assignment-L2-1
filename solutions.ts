
const multiplyValue =(a:number,b:number=2):number=>{
    return a * b
}

console.log(multiplyValue (0,0));



// 22

const processInput =(a:string|number|boolean)=>{
    if( typeof a==='string'){
        return a.trim().toLocaleLowerCase()
    }
    else if( typeof a==='number'){
        return a * 10
    }
    else if(typeof a ==='boolean' && a===true){
        return 'Active'
    }else{
        return 'Inactive'
    }
}

console.log(processInput(false));