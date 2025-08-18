import httpInstance from "@/untils/http.js";

export  function getBannerAPI(){
  return httpInstance({
    url:'/home/banner',
    method:'GET'
  })
}

