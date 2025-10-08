<template>
    <div>
        <h2>Fruit List</h2>
        <ul>
            <li v-for="fruit in store.fruits" :key="fruit.id">
                {{ fruit.name }} - {{ fruit.price }} Ks
                <p>Quantity: {{ fruit.quantity }}</p>
                <button @click="store.increaseQuantity(fruit.id)">+</button>
                <button @click="store.decreaseQuantity(fruit.id)">-</button>
                <button @click="store.selectFruit(fruit)">Edit</button>
                <button @click="store.deleteFruit(fruit.id)">Delete</button>
                <br><br><br>
            </li>
        </ul>
    </div>
</template>

<script>
    import {store} from '../store.js'

    export default{
        name:'FruitList',
        setup(){
            return {store}
        }
    }
</script>

<style scoped>
button{
    margin-left: 5px;
    padding: 2px 6px;
}
</style>
