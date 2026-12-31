// Local-only photo ranking. No API endpoint receives the photo.
import { pipeline, env } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js';
env.allowLocalModels=false;
env.backends.onnx.wasm.numThreads=1;
let classifier;
self.onmessage=async ({data})=>{
 const {id,file,labels}=data;
 try {
  classifier ||= pipeline('zero-shot-image-classification','Xenova/clip-vit-base-patch32',{device:'wasm',dtype:'q8',revision:'07f731b0c5a8788359c7d34d35f248f341159dbb',progress_callback:x=>self.postMessage({id,progress:x.status})});
  const run=await classifier;
  const url=URL.createObjectURL(file);
  try{const results=await run(url,labels,{hypothesis_template:'A close-up photograph of {}.'});self.postMessage({id,results});}
  finally{URL.revokeObjectURL(url)}
 }catch(e){classifier=null;self.postMessage({id,error:'Görsel model yüklenemedi veya cihazda çalışmadı.'})}
};
