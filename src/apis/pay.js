import httpInstance from "@/untils/http.js";

export const getOrderAPI=(orderId)=>{
  return httpInstance({
    url:`/member/order/${orderId}`
  })
}
