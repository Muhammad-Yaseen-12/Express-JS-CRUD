import express from 'express'
const app = express()
const port = 3000
app.use(express.json())


let users = []

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/user', (req, res) => {
    res.send(users)
})


app.post('/user', (req, res) => {
    console.log(req.body);
    let postData = req.body.map((val) => {
        val.rollNo = Math.round(Math.random() * 999999)
        return val
    })
    users.push(...postData)
    res.send("student add")

})


app.delete('/user/:id', (req, res) => {
    let id = Number(req.params.id)
    // let {id} =req.params
    console.log(id);
    users = users.filter((e) => {
        return e.rollNo != id
    })
    res.send("Student Delete")

})


app.patch('/user/:id', (req, res) => {
    let id = Number(req.params.id)
    // let {id} =req.params
    console.log(id);
    let editData = req.body

    let editStd = users.find((e) => {
        return e.rollNo == id
    })
    Object.assign(editStd, editData)
    res.send("Student edit")

})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
