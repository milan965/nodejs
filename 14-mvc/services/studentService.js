let students = [
    {
        id: 1,
        name: "Rahul",
        course: "Node.js"
    },
    {
        id: 2,
        name: "Amit",
        course: "React.js"
    }
];


exports.addStudents = (user) => {
    let newStudent = {
        id : Date.now(),
        name : user.name,
        course : user.course,
        city : user.city
    }

    students.push(newStudent)
    return  newStudent

    
}

exports.getAllStudents = () => {
    return students;
};

exports.getStudentById = (id) => {
    return students.find(student => student.id ===  Number(id));
};