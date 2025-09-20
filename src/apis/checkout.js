import httpInstance from "@/untils/http.js";

export const getCheckoutInfoAPI=()=> {
  return httpInstance({
    url:'/member/order/pre'
  })
}

export const createOrderAPI=(data)=>{
  return httpInstance({
    url:'/member/order',
    method:'POST',
    data
  })
}
