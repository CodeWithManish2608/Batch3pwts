interface Student{
    name: string
    age: number
    email: string
    phone?: string
}

let student: Student = {
    name: "John Doe",
    age: 20,
    email: "john@test.com"
}


console.log(student.name)
console.log(student.age)
console.log(student.email)
