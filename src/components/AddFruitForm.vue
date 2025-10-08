<template>
    <div class="form-box">
        <h2>Add New Fruit</h2>
        <form @submit.prevent="addNewFruit">
            <div>
                <label>Name:</label>
                <input v-model="newFruit.name" type="text">
            </div><br>
            <div>
                <label>Price:</label>
                <input v-model.number="newFruit.price" type="number">
            </div><br>
            <div>
                <label>Quantity:</label>
                <input v-model.number="newFruit.quantity" type="number" min="1">
            </div><br>
            <button type="submit">Add Fruit</button>
        </form>
    </div>
</template>

<script>
import {reactive} from 'vue'
import {store} from '../store.js'

export default{
    name:'AddFruitForm',
    setup(){
        const newFruit=reactive({
            name:'',
            price:null,
            quantity:1
        })

        const addNewFruit=()=>{
            if(newFruit.name && newFruit.price){
                store.addFruit({...newFruit})
                newFruit.name=''
                newFruit.price=null
                newFruit.quantity=1
            }
        }

        return {newFruit,addNewFruit}
    }
}
</script>

<style scoped>
.form-box{
    background:#f8f9fa;
    padding:15px;
    border-radius:10px;
    margin-bottom: 20px;
}
form div{
    margin-bottom: 10px;
}

button{
    background-color: black;
    color:white;
    border:none;
    padding:8px 12px;
    border-radius: 6px;
}
</style>