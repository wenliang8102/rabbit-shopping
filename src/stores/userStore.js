import {defineStore} from "pinia";
import {ref} from "vue";
import {loginAPI} from "@/apis/user.js";
import { useCartStore } from "./cartStore.js";
import {mergeCartAPI} from "@/apis/cart.js";

export const useUserStore= defineStore('user', ()=>{
  const cartStore=useCartStore()

  const userInfo=ref({})

  const getUserInfo=async({account,password})=>{
    const res=await loginAPI({account,password})
    userInfo.value=res.result
    await  mergeCartAPI(cartStore.cartList.map((item)=>{
      return {
        skuId:item.skuId,
        count:item.count,
        selected:item.selected
      }
    }))
    await cartStore.updateCart()
  }

  const clearUserInfo=()=>{
    userInfo.value={}
    cartStore.clearCart()
  }

  return{
    userInfo,
    getUserInfo,
    clearUserInfo
  }
}, {persist:true})
