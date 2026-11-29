
const multiplyValue =(a:number,b:number=2):number=>{
    return a * b
}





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



const pluckValues =<R,A extends keyof R>(items:R[],key:A):R[A][]=>{
    return items.map((item)=> item[key]);
}
 
 


class Employee {
    constructor(public name:string, protected baseSalary:number ){}
    getDetails(){
        return `"Employee: ${this.name}, Base Salary: ${this.baseSalary}"`
    }
}

class Manager extends Employee{
    constructor(name:string,baseSalary:number,private department:string){
        super(name,baseSalary)
    }
    getRoleInfo(){
        return `"Manager of ${this.department}: ${this.name}"`
    }
}


const validateAgeAsync =(age:number):Promise<string>=>{
    return new Promise((success,fail)=>{
        if(age>=18){
            setTimeout(() => {
            success("Access Granted")
            },1000);
        }else{
            fail(new Error("Access Denied: Must be 18 or older"))
        }
    })
}







async function main(){
    try{
        const now =await validateAgeAsync(15);
        console.log(now);

    }
    catch (error){
        if(error instanceof Error){
            console.log(error.message);
        }

    }
}
main()