<script setup>
import { computed } from 'vue'

const props = defineProps({
    title: {
        type: String,
        required: true
    },
    color: {
        type: String,
        default: 'green'

    }
})

const bgColor = computed(() => {
    return props.color;
});
</script>

<template>
    <header :style='`background-color: ${bgColor};`'>
        <h1>{{  props.title }}</h1>
    </header>
</template>