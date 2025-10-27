<script>
import {api} from "@/services/api.js";

export default {
    data() {
        return {
            title: ""
        }
    },
    async mounted() {
        const response = await api.getHello()
        this.title = response.data
    }
}
</script>

<template>
    <p>{{ title }}</p>
</template>

<style scoped></style>
