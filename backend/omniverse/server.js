import express from "express";
import morgan from "morgan";
import axios from "axios";

const app = express();
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/benten", (req, res)=>{
    axios.get("http://benten-service/").then((response)=>{
        res.status(200).json({message: "Hello World from omniverse and benten says " + response.data.message});
    })
    .catch((error)=>{
        res.status(500).json({message: "Error fetching data from benten-service", error: error.message});
    })


})


app.listen(8080, ()=>{
    console.log("Server is running on port 8080");
})