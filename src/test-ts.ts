import { User } from "@element-plus/icons-vue"

let age: number=18
let userName:string='ytt'
let isAdmin:boolean=true

function add(a:number,b:number):number{
    return a+b
}

add(1,2)

interface User{
    id:number;
    name:string;
    age:number;
    role:string;
    status:string;
}

const user1:User={
    id:1,
    name:'张三',
    age:20,
    role:'管理员',
    status:'正常'
}
console.log(user1.name)