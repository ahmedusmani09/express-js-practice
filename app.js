// console.log(123);
import express from 'express';

const app = express()

// app.get("/users", (req,res) => {
//     res.json(
//         {
//             name : "ahmed",
//             religion : "islam"
//         }
//     )
// })

// app.post("/users", (req,res) => {
//     res.json(
//         {
//             status : true,
//             message : "user is here!!"
//         }
//     )
// })

// app.put("/users", (req,res) => {
//     res.json(
//         {
//             status : true,
//             message : "updated!!"
//         }
//     )
// })

// app.use(express.json())

// app.post("/users", (req,res) => {
//     console.log(req.body);
//     res.json(
//         {
//             status : true,
//             message : "data agaya bhaii!!"
//         }
//     )
// })

app.listen(5000, () => {
    console.log("server running");
    
})