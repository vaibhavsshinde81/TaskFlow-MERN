import express from 'express';
import mongoose from 'mongoose';
import {validate} from './validation.js';
const app=express(); app.use(express.json({limit:'32kb'}));
const Task=mongoose.model('Task',new mongoose.Schema({title:{type:String,required:true,maxlength:120},description:{type:String,maxlength:1000},priority:{type:String,enum:['Low','Medium','High']},status:{type:String,enum:['Todo','Doing','Done']}},{timestamps:true}));
const wrap=fn=>(req,res,next)=>Promise.resolve(fn(req,res)).catch(next);
app.param('id',(req,res,next,id)=>mongoose.isValidObjectId(id)?next():res.status(400).json({error:'Invalid task ID'}));
const data=(req,res,next)=>{try{req.task=validate(req.body);next()}catch(e){res.status(400).json({error:e.message})}};
app.get('/api/tasks',wrap(async(req,res)=>res.json(await Task.find().sort({createdAt:-1}))));
app.post('/api/tasks',data,wrap(async(req,res)=>res.status(201).json(await Task.create(req.task))));
app.put('/api/tasks/:id',data,wrap(async(req,res)=>{const t=await Task.findByIdAndUpdate(req.params.id,req.task,{new:true,runValidators:true});return t?res.json(t):res.status(404).json({error:'Task not found'})}));
app.delete('/api/tasks/:id',wrap(async(req,res)=>{const t=await Task.findByIdAndDelete(req.params.id);return t?res.status(204).end():res.status(404).json({error:'Task not found'})}));
app.use('/api',(req,res)=>res.status(404).json({error:'Endpoint not found'}));
app.use((err,req,res,next)=>{console.error(err.message);res.status(err.status===400?400:500).json({error:err.status===400?'Invalid JSON':'Server error'})});
try{await mongoose.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/taskflow');app.listen(process.env.PORT||5000,()=>console.log('API ready'))}catch(e){console.error('Database connection failed:',e.message);process.exit(1)}
