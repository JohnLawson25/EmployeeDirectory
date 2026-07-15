import express from "express"
import employees from "#db/employees";

const app = express();

app.get("/", (req, res, next) => {
    res.send("Hello employees!")
})

app.get("/employees", (req, res, next) => {
    res.send(employees)
})

app.get("/employees/random", (req, res, next) => {
    const numb = Math.floor(Math.random() * employees.length)
    const employee = employees.find((employ) => {
        return employ.id === numb;
    })
        res.send(employee);
})


app.get("/employees/:id", (req, res, next) => {
    const {id} = req.params;
    //console.log(data)
    const employee = employees.find((employ) => {
        return employ.id === +id;
    })
    if(!employee){
        res.status(404).send("No employee with that id")
    }
    res.send(employee);
})


const init = () => {
    const PORT =3000;
    app.listen(PORT, () => {
        console.log(`listening on port ${PORT}`);
    })
}

init()