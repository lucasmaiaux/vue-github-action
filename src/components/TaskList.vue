<script>
import { api } from '@/services/api.js'

export default {
    data() {
        return {
            description: "",
            tasks: []
        }
    },
    methods: {
        async createTask() {
            await api.createTask(this.description)
            const response = await api.getAllTasks()
            this.tasks = response.data
        },
        async deleteTask(id) {
            await api.deleteTask(id)
            const response = await api.getAllTasks()
            this.tasks = response.data
        },
        async completeTask(id) {
            await api.completeTask(id)
            const response = await api.getAllTasks()
            this.tasks = response.data
        }
    },
    async mounted() {
        const response = await api.getAllTasks()
        this.tasks = response.data
    }
}
</script>

<template>
    <div>
        <h2>Ajouter une tâche</h2>
        <input id="task-description" v-model="description" placeholder="Description"/>
        <button id="task-add-btn" data-testid="add-task-btn" @click="createTask">Ajouter</button>
    </div>
    <br>
    <h2>Liste des tâches</h2>
    <div>
        <table>
            <tr>
                <th class="header-item">ID</th>
                <th class="header-item">Description</th>
                <th class="header-item">Etat</th>
                <th class="header-item">Actions</th>
            </tr>
            <tr v-for="task in tasks" :key="task.id" class="table-rows" :data-testid="`task-row-${task.id}`">
                <td>{{ task.id }}</td>
                <td :data-testid="`description-${task.id}`">{{ task.description }}</td>
                <td :data-testid="`completed-${task.id}`">{{ task.completed === true ? "Terminée" : "En cours" }}</td>
                <td>
                    <button :data-testid="`complete-btn-${task.id}`" @click="completeTask(task.id)" >Terminer</button>
                    <button :data-testid="`delete-btn-${task.id}`" @click="deleteTask(task.id)">Supprimer</button>
                </td>
            </tr>
        </table>
    </div>
</template>

<style scoped>

table {
    border-collapse: collapse;
    width: 100%;
    table-layout: auto !important;
    word-wrap: break-word;
}

td {
    padding: 24px;
    text-align: center;
    border-bottom: 1px solid rgb(224, 242, 237);
}

.header-item {
    padding: 30px 20px;
    font-size: 12px;
    background-color: rgb(224, 242, 237);
    text-transform: uppercase;
}

.table-rows:nth-child(odd) {
    background-color: rgb(250, 250, 250);
}

.table-rows:nth-child(n):hover {
    background-color: rgb(244, 246, 245);
}

div {
    text-align: center;
}

h2 {
    text-align: center;
}

</style>
