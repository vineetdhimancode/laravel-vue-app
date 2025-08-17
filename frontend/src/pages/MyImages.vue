
<script setup>
const images = [
    {
        id: 1,
        src: 'https://via.placeholder.com/150',
        alt: 'Image 1',
        description: 'Description of image 1.'
    },
    {
        id: 2,
        src: 'https://via.placeholder.com/150',
        alt: 'Image 2',
        description: 'Description of image 2.'
    }
];
</script>

<template>
    <div class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            
            <div v-for="image in images" :key="image.id" class="bg-white p-6 rounded-lg shadow">
                <img :src="image.src" :alt="image.alt" class="w-full h-48 object-cover rounded-md">
                <p class="mt-2 text-gray-600">{{ image.description }}</p>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>