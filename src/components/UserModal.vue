<template>
    <div class="modal fade show d-block" tabindex="-1" style="background: rgba(0, 0, 0, 0.5)">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">
                        {{ form.id ? 'Edit User' : 'Add User' }}
                    </h5>
                    <button class="btn-close" type="button" @click="$emit('close')"></button>
                </div>
                <div class="modal-body">
                    <input type="text" class="form-control mb-3" v-model="form.name" placeholder="Enter name">
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" @click="$emit('close')">Cancel</button>
                    <button class="btn btn-primary" @click="save">Save</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
/* eslint-disable no-undef */
import { reactive,watch } from 'vue';

const props=defineProps({
    selectedUser:Object
});

const emit=defineEmits(['close','save']);

const form=reactive({
    id: null,
    name:''
})

watch(()=>props.selectedUser,(newVal)=>{
    if(newVal){
        form.id=newVal.id
        form.name=newVal.name
    }else{
        form.id=null
        form.name=''
    }
},{immediate:true});

function save(){
    if(form.name.trim() === '' ) return alert('Name is required')
    emit('save',{...form})
}
</script>