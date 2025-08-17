<script setup>
import { RouterLink } from 'vue-router';
import router from '../router';
import GuestLayout from '../components/GuestLayout.vue';

import { ref } from 'vue';
import axiosClient from '../axios'; 

const data = ref({
    email: '',
    password: ''
});

const login = (e) => {

    e.preventDefault(); // Prevent the default form submission behavior
    // Here you would typically handle the login, e.g., send data to an API
    
    axiosClient.get('/sanctum/csrf-cookie').then(response => {
        axiosClient.post('/login', data.value)
        .then(response => {
            // Redirect to home page or dashboard after successful login
            router.push({ name: 'Home' });
        })
        .catch(error => {
            // console.error('Login error:', error.response);
            // Handle errors, e.g., show validation messages
        });
    });
};

</script>

<template>
    <GuestLayout>
        <h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">Sign in to your account</h2>

    <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
      <form class="space-y-6" action="#" method="POST">
        <div>
          <label for="email" class="block text-sm/6 font-medium text-gray-900">Email address</label>
          <div class="mt-2">
            <input type="email" v-model="data.email" name="email" id="email" autocomplete="email" required="" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between">
            <label for="password" class="block text-sm/6 font-medium text-gray-900">Password</label>
            <div class="text-sm">
              <a href="#" class="font-semibold text-indigo-600 hover:text-indigo-500">Forgot password?</a>
            </div>
          </div>
          <div class="mt-2">
            <input type="password" v-model="data.password" name="password" id="password" autocomplete="current-password" required="" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
          </div>
        </div>

        <div>
          <button type="submit" @click="login($event)" class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Sign in</button>
        </div>
      </form>

      <p class="mt-10 text-center text-sm/6 text-gray-500">
        Not a member?
        {{ ' ' }}
        <RouterLink to="/signup" href="#" class="font-semibold text-indigo-600 hover:text-indigo-500">Create an account</RouterLink>
      </p>
    </div>
    </GuestLayout>
    
</template>

<style scoped>

</style>
