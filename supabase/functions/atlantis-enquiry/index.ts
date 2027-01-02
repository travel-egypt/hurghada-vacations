import postgres from "npm:postgres@3.4.7";
import { createHandler } from "./handler.js";
import { intakeConfig, createIntakeStore } from "./rpc.js";
const env=(name:string)=>Deno.env.get(name);
let storeEnquiry=null;
try { storeEnquiry=createIntakeStore({config:intakeConfig(env),postgres}); } catch { /* fail closed; never log DSN or credentials */ }
Deno.serve(createHandler({env,storeEnquiry}));
