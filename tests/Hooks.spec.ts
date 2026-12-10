import {test} from '@playwright/test'

test("test 1",async()=>{
    console.log("add user"); 
})

test("test 2",async()=>{
    console.log("edit user");
})

test("test 3",async()=>{
    console.log("delete user");  
})

test.beforeAll(async()=>{
    console.log("connect to Database");
    
})
test.afterAll(async()=>{
    console.log("disconnect to database");
    
})
test.beforeEach(async()=>{
    console.log("Launch url and login");
    
})
test.afterEach(async()=>{
    console.log("logout and close the browser");
    
})