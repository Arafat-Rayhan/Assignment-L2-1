
const multiplyValue =(a:number,b:number=2):number=>{
    return a * b
}

console.log(multiplyValue (0,0));




const processInput =(a:string|number|boolean):string|number=>{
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




const formatCoordinate =(a:readonly [lat:number,long:number,location:string]):string=>{
    return `"Location:${a[2]} (${a[0]}, ${a[1]})"`
}



const concatenateArrays=<T>(...a:T[][]):T[]=>{
    return a.flat()
}



 
interface Course {
    title:string,
    students:number,
    isPublished :boolean;
}

const getPopularCourses =(courses:Course[],minStudents:number):Course[]=>{
     return courses.filter((course)=> course.isPublished && course.students>minStudents)
}

 