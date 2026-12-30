const express = require('express');
const app = express();
const logger = require('./middleware/logger');

app.use(express.json());
app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next();
});
app.use(logger);

//database
let students=[
    {id:1,name:"John", course:"web development"},  
    {id:2,name:"Jane", course:"MERN"}
];
let nextId=3;
function checkId(req, res, next) {

const id = Number(req.params.id);

if (Number.isNaN(id)) {

return res.status(400).json({ error: "id must be a number" });

}

req.studentId = id; // pass data along to the handler

next();

}
app.get('/students',(req,res)=>{
    res.json(students);
});
///
function validateStudent(req, res, next) {

const { name, course } = req.body || {};

if (!name || !course) {

return res.status(400).json({ error: "name and course are required" });

}

next();

}
app.get('/students/:id',checkId,(req,res)=>{
    const Id=Number(req.params.id);
    const student=students.find(s=>s.id===Id);
    if(!student){
        return res.status(404).json({error:"Student not found"});
    }
    res.json(student);
});
//post request to add a new student
app.post('/students',validateStudent,(req,res)=>{
    const {name,course}=req.body;
    const student={id:nextId++,name,course};
    students.push(student);
    res.status(201).json(student);
});
//put request to update a student
app.put('/students/:id', validateStudent, checkId, (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({ error: "Student not found" });
    }
    
    student.name=req.body.name;
    student.course=req.body.course;
    res.json(student);
});
//delete request to delete a student
app.delete("/students/:id",checkId, (req, res) => {

const id = Number(req.params.id);

const exists = students.some(s => s.id === id);

if (!exists) {

return res.status(404).json({ error: "Not found" });

}

students = students.filter(s => s.id !== id);

res.status(204).send();

});


// 404: no route matched (place after all routes)

app.use((req, res) => {

res.status(404).json({ error: "Route not found" });

});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});