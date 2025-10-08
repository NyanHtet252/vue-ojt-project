import {reactive,computed} from 'vue'

export const store = reactive({
    fruits:[
        {id:1,name:'Apple',price:1000,quantity:1},
        {id:2,name:'Orange',price:800,quantity:2},
        {id:3,name:'Mango',price:600,quantity:3},
    ],

    selectedFruit:null,

    increaseQuantity(id){
        const fruit=this.fruits.find(f=>f.id === id)
        if(fruit) fruit.quantity++
    },

    decreaseQuantity(id){
        const fruit = this.fruits.find(f=>f.id===id)
        if(fruit && fruit.quantity>1) fruit.quantity--
    },

    addFruit(newFruit){
        const id=this.fruits.length + 1
        this.fruits.push({id,...newFruit})
    },

    deleteFruit(id){
        this.fruits= this.fruits.filter(f=>f.id !== id)
    },

    editFruit(updated){
        const index=this.fruits.findIndex(f=>f.id === updated.id)
        if(index !== -1) this.fruits[index] = {... updated}
        this.selectedFruit = null
    },

    selectFruit(fruit){
        this.selectedFruit = {...fruit}
    },

    cancelEdit(){
        this.selectedFruit=null
    },

    totalPrice: computed(()=>{
        return store.fruits.reduce((sum,f)=>sum + f.price * f.quantity, 0)
    })
})