import{defineStore} from "pinia";
import{useUserStore} from "@/stores/userStore.js";
import {ref,computed} from "vue";
import {insertCartAPI,findNewCartListAPI,delCartAPI} from "@/apis/cart.js";

export const useCartStore= defineStore('cart',()=>{
  const userStore= useUserStore()
  const isLogin=computed(()=>userStore.userInfo.token)

  const cartList=ref([])

  const isAll=computed(()=>cartList.value.every((item)=>item.selected))

  const allCheck=(selected)=>{
    cartList.value.forEach((item)=>item.selected=selected)
  }

  const addCart=async(goods)=>{
    if(isLogin.value){
      const {skuId,count}=goods
      await insertCartAPI({skuId,count})
      await updateCart()
    }else{
      const item =cartList.value.find((item)=>item.skuId===goods.skuId)
      if(item){
        item.count++
      }else{
        cartList.value.push(goods)
      }
    }
  }

  const delCart=async(skuId)=> {
    if (isLogin.value) {
      await delCartAPI([skuId])
      await updateCart()
    } else {
      const idx = cartList.value.findIndex((item) => item.skuId === skuId)
      cartList.value.splice(idx, 1)
    }
  }

  const clearCart=()=>{
    cartList.value=[]
  }

  const singleCheck=(skuId,selected)=>{
    const item=cartList.value.find((item)=>item.skuId===skuId)
    item.selected=selected
  }

  const updateCart=async()=>{
    if(isLogin.value){
      const res=await findNewCartListAPI()
      cartList.value=res.result
    }
  }

  const allCount=computed(()=>cartList.value.reduce((a,c)=>a+c.count,0))
  const allPrice=computed(()=>cartList.value.reduce((a,c)=>a+c.count*c.price,0))

  const selectedCount=computed(()=>cartList.value.filter((item)=>item.selected).reduce((a,c)=>a+c.count,0))
  const selectedPrice=computed(()=>cartList.value.filter((item)=>item.selected).reduce((a,c)=>a+c.count*c.price,0))

  return{
    cartList,
    addCart,
    delCart,
    allCount,
    allPrice,
    singleCheck,
    isAll,
    allCheck,
    selectedCount,
    selectedPrice,
    clearCart,
    updateCart
  }
},{persist:true})
