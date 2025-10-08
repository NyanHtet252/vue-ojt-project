<template>
  <div class="container">
    <h1>My Fruit Shop</h1>
    <AddFruitForm v-if="!store.selectedFruit"/>
    <EditFruitForm v-else/>

    <FruitList/>
    <FruitCart/>
    <TotalPrice/>
  </div>
</template>

<script>
import {store} from './store.js'
import AddFruitForm from './components/AddFruitForm.vue';
import EditFruitForm from './components/EditFruitForm.vue';
import FruitList from './components/FruitList.vue';
import FruitCart from './components/FruitCart.vue';
import TotalPrice from './components/TotalPrice.vue';

export default{
  name:'App',
  components:{
    AddFruitForm,EditFruitForm,FruitCart,FruitList,TotalPrice
  },
  setup(){
    return {store}
  }
}
</script>

<style>
.container {
  font-family: Arial;
  padding: 20px;
  max-width: 550px;
  margin: auto;
}
</style>