<script setup>
import { RouterLink } from 'vue-router';
import GuestLayout from '../components/GuestLayout.vue';
import { ref } from 'vue';
import axiosClient from '../axios'; // Adjust the import path as necessary

const data = ref({
        username: 'vineet',
        email: 'vineet@sb.com',
        password: 'Hello@123',
        password_confirmation: 'Hello@123'
});

const submit = (e) => {

    e.preventDefault(); // Prevent the default form submission behavior
    // Here you would typically handle the form submission, e.g., send data to an API
    console.log('Form submitted:', data.value);
    // Reset the form after submission
    

    axiosClient.get('/sanctum/csrf-cookie').then(response => {
        axiosClient.post('/register', data.value)
        .then(response => {
            console.log('Registration successful:', response.data);
            // Redirect to login or home page after successful registration
            // router.push({ name: 'Login' });
        })
        .catch(error => {
            console.error('Registration error:', error.response.data);
            // Handle errors, e.g., show validation messages
        });
    });
    
};
</script>

<template>
    <GuestLayout>
        <h2 class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-gray-900">Create new account</h2>

        <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        <form class="space-y-6" action="#" method="POST">
            <div>
                <div>{{data}}</div>
            <label for="username" class="block text-sm/6 font-medium text-gray-900">Username</label>
            <div class="mt-2">
                <input type="text" name="username" v-model="data.username" id="username" autocomplete="username" required="" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
            </div>
            </div>
            <div>
            <label for="email" class="block text-sm/6 font-medium text-gray-900">Email address</label>
            <div class="mt-2">
                <input type="email" name="email" v-model="data.email" id="email" autocomplete="email" required="" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
            </div>
            </div>

            <div>
            <div class="flex items-center justify-between">
                <label for="password" class="block text-sm/6 font-medium text-gray-900">Password</label>
            </div>
            <div class="mt-2">
                <input type="password" name="password" v-model="data.password" id="password" autocomplete="current-password" required="" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
            </div>
            </div>
            <div>
            <div class="flex items-center justify-between">
                <label for="comfirm-password" class="block text-sm/6 font-medium text-gray-900">Confirm Password</label>
            </div>
            <div class="mt-2">
                <input type="password" name="comfirm-password" v-model="data.password_confirmation" id="comfirm-password" required="true" class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6" />
            </div>
            </div>

            <div>
            <button @click="submit($event)" class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">Sign up</button>
            </div>
        </form>

        <p class="mt-10 text-center text-sm/6 text-gray-500">
            Already have an account?
            {{ ' ' }}
            <RouterLink :to="{name: 'Login'}" class="font-semibold text-indigo-600 hover:text-indigo-500">Login</RouterLink>
        </p>
        </div>
    </GuestLayout>
</template>

<style scoped>

</style>