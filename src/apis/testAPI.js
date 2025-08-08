import httpInstance from "@/untils/http.js";

export function getCategory(){
  return httpInstance({
    url:'/home/category/head',
    method:'GET'
  })
}
