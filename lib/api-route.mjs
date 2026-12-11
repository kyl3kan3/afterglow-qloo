import {createApi} from './http.mjs';
const handler=createApi();
export default path=>(req,res)=>handler(req,res,path);