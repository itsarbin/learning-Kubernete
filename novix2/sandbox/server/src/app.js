import express from "express";
import morgan from "morgan";
import { v7 as uuid } from "uuid";

import { createPod } from "./kubernetes/pod.js";
import { createService } from "./kubernetes/service.js";

const app = express();
app.use(morgan("dev"));



app.get("/api/sandbox/healthz",(req,res)=>{
    res.status(200).json({status:"ok",message:"Sandbox server is healthy!"})
})

app.get("/api/sandbox/readyz",(req,res)=>{
    res.status(200).json({status:"ok",message:"Sandbox server is ready!"})
})

app.get("/api/sandbox/hello",(req,res)=>{
    res.status(200).json({message:"Hello from the sandbox server!"})
})

app.post("/api/sandbox/start",async (req,res)=>{
    const sandboxId = uuid();

    await Promise.all([
        createPod(sandboxId),
        createService(sandboxId)
    ]);

    return res.status(201).json({
        message: "Sandbox environment created successfully!",
        sandboxId: sandboxId,
        previewUrl: `${sandboxId}.preview.localhost`
    })
})

export default app;