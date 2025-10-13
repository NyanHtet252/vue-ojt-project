<template>
  <div class="container">
    <h1>User Management App</h1>

    <div class="form">
      <input type="text" v-model="newUser.name" placeholder="Enter name">
      <span v-if="errors.name" class="error">{{ errors.name }}</span>
      <input type="email" v-model="newUser.email" placeholder="Enter email">
      <span class="error" v-if="errors.email">{{ errors.email }}</span>
      <button @click="addUser">Add User</button>
    </div>
    <hr>
    <div class="user-list">
      <UserCard v-for="user in users" :key="user.id" :user="user" @delete-user="deleteUser"/>
    </div>
  </div>
</template>

<script>
import UserCard from './components/UserCard.vue'

export default{
  name:'App',
  components:{UserCard},
  data(){
    return {
      users:[
        {id:1,name:'Aung Aung',email:'aung@example.com'},
        {id:2,name:'Su Su',email:'su@example.com'},
        {id:3,name:'Aye Aye',email:'aye@example.com'}
      ],
      newUser:{
        name:'',
        email:''
      },
      errors:{
        name:'',
        email:''
      }
    }
  },
  methods:{
    validateForm(){
      this.errors.name=''
      this.errors.email=''
      
      let valid =true;

      if(!this.newUser.name.trim()){
        this.errors.name='Name is required'
        valid=false
      }

      if(!this.newUser.email.trim()){
        this.errors.email='Email is required'
        valid=false
      }else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.newUser.email)){
        this.errors.email='Invalid email format'
        valid=false
      }

      return valid

    },
    addUser(){
      if(this.validateForm()){
        const newId=this.users.length + 1
        this.users.push({id:newId,...this.newUser})
        // alert('User added successfully!')
        this.newUser.name=''
        this.newUser.email=''
      }else{
        // alert('Please fill out all fields')
      }
    },
    deleteUser(id){
      if(confirm('Are you sure you want to delete this user?'))
      this.users=this.users.filter(user=>user.id !== id);
      // alert('User deleted successfully!');
    }
  }
}
</script>

<style>
.container{
  width: 500px;
  margin:30px auto;
}
.form{
  margin-bottom:20px;
}
.form input{
  padding:5px;
  margin-right:5px;
}
button{
  padding:6px 10px;
  border:none;
  background-color: #42b883;
  color:white;
  border-radius: 5px;
}
.user-list{
  display:flex;
  flex-direction: column;
  gap:10px;
}
.error {
  color: red;
  font-size: 13px;
}
</style>