<template>
    <div class="form-box edit">
        <h2>Edit Fruit</h2>
        <form @submit.prevent="updateFruit">
            <div>
                <label>Name:</label>
                <input type="text" v-model="store.selectedFruit.name">
            </div>
            <div>
                <label>Price:</label>
                <input type="number" v-model.number="store.selectedFruit.price">
            </div>
            <div>
                <label>Quantity:</label>
                <input type="number" v-model.number="store.selectedFruit.quantity" min="1">
            </div>
            <button type="submit">Update</button>
            <button type="button" @click="store.cancelEdit()">Cancel</button>
        </form>
    </div>
</template>

<script>
import {store} from '../store.js'

export default{
    name:'EditFruitForm',
    setup(){
        const updateFruit=()=>{
            store.editFruit(store.selectedFruit)
        }
        return {store,updateFruit}
    }
}
</script>

<style scoped>
.form-box.edit{
    background: #fff8e1;
    border:1px solid #ffb300;
    padding:15px;
    border-radius: 10px;
    margin-bottom:20px;
}
button{
    margin-right:8px;
    padding:6px 10px;
    border-radius: 6px;
    border:none;
}
button:first-of-type{
    background-color: #ffb300;
    color:#000;
}
button:last-of-type{
    background-color: #ccc;
}
</style>