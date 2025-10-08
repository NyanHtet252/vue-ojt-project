<template>
    <div>
        <h2>Total Price:{{ store.totalPrice }} Ks</h2>
    </div>
</template>

<script>
import {store} from '../store.js'

export default{
    name:'TotalPrice',
    setup(){
        return {store}
    }
}
</script>