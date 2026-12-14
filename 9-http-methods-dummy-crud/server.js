const express = require("express");

const PORT = 8000;

const app = express();

//middleware
app.use(express.json())

// Temporary student data
let students = [
  {
    id: 1,
    name: "Rahul",
    course: "Node.js",
  },
  {
    id: 2,
    name: "Amit",
    course: "React.js",
  },
];

app.get('/students',(req,res)=>{
    res.status(200).json({
        success : true,
        message : "students list",
        students
    })
})

app.get('/student/:stid',(req,res)=>{
    let id = Number(req.params.stid)
    let student = students.find(s => s.id == id);
   
    if(!student){
        res.status(404).json({
            success:false,
            message : "student not found"
        })
    }

    res.status(200).json({
        success : true,
        message : "Get Single Students",
        student
    })
    
    
})

app.post('/student/create',(req,res)=>{

    let newStudent = {
        id : Date.now(),
        name : req.body.name,
        course : req.body.course
    }
    
    students.push(newStudent)

    res.status(200).json({
        success : true,
        message : "student create successfully",
        newStudent
    })

})


// app.put('/student/update/:stid',(req,res)=>{
//     const stid = Number(req.params.stid)
   
//     const index = students.findIndex(item => item.id === stid)

//    if(index === -1){
//         return res.status(404).json({
//             success : false,
//             message : "Student not found"
//         })
//    }

//    students[index] = {
//         name : req.body.name,
//         course : req.body.course
//    }

//    res.status(200).send({
//         success:true,
//         message : "Student successfully",
//         data : students[index]
//    })
    
    
// })

app.patch('/student/update/:stid',(req,res)=>{
    const id = Number(req.params.stid)
    
    let single = students.find(item => item.id === id);
    
    let upStudent=  {
        ...single,
        course : req.body.course
    }

    return res.status(200).send({
        success:true,
        message : 'students update',
        data : upStudent
    })
    
    
})


app.delete('/deletestudent/:id',(req,res)=>{
    const stid = Number(req.params.id)
  
    const index = students.find(item => item.id === stid)

    if(index === -1){
        return res.status(404).json({
             success : false,
             message : "Student not found"
         })
    }

    students.splice(index,1)

    return res.status(200).send({
        success : true,
        message : 'student delete',
        students
    })
    
})




app.listen(PORT, () => {
  console.log(`server start on port :- ${PORT}`);
});
