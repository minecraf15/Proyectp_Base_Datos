import {createPool} from "mysql2/promise";

export const pool=createPool({
    host:"localhost", //localhost 
    port:3306,
    database:"testeobdsan",
    user:"root",
    password:""    
})
