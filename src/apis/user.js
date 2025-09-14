import httpInstance from "@/untils/http.js";
export const loginAPI=({account,password})=>{
  return httpInstance({
    url:'/login',
    method:'POST',
    data:{
      account,
      password
    }
  })
}
