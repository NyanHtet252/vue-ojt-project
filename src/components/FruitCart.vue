<template>
    <div>
        <h2>My Cart</h2>
        <ul>
            <li v-for="fruit in store.fruits" :key="fruit.id">
                {{ fruit.name }} x {{ fruit.quantity }} = {{ fruit.price * fruit.quantity }} Ks
            </li>
        </ul>
    </div>
</template>

<script>
import {store} from '../store.js'

export default{
    name:'FruitCart',
    setup(){
        return {store}
    }
}
</script>