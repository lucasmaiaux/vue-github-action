import { describe, it, expect, vi } from 'vitest'

import { mount, flushPromises } from '@vue/test-utils'
import HelloWorld from '../HelloWorld.vue'
import {api} from "@/services/api.js";
import TaskList from "@/components/TaskList.vue";

vi.mock('@/services/api.js', () => ({
    api: {
        getHello: vi.fn(),
        getAllTasks: vi.fn()
    }
}))

describe('HelloWorld', () => {
    it('renders properly', async () => {
        const welcomeMessage = "Welcome to the Task Manager API!"
        api.getHello.mockResolvedValue({data: welcomeMessage})

        const wrapper = mount(HelloWorld)
        await flushPromises()
        expect(wrapper.text()).toContain(welcomeMessage)
    })
    it('renders properly with real API', async () => {
        const welcomeMessage = "Welcome to the Task Manager API!"

        const wrapper = mount(HelloWorld)
        await flushPromises()
        expect(wrapper.text()).toContain(welcomeMessage)
    })
})

describe('TaskList', () => {
    it('show tasks (mock)', async () => {
        api.getAllTasks.mockResolvedValue({
            data: [
                {
                    "description": "TestMock1",
                    "id": "1d68d37d-0e4d-4bcd-b5e0-e8374659af82",
                    "completed": true
                },
                {
                    "description": "TestMock2",
                    "id": "1d68d37d-0e4d-4bcd-b5e0-e8374659af82",
                    "completed": false
                },
            ]
        })

        const wrapper = mount(TaskList)
        await flushPromises()
        expect(wrapper.text()).toContain('TestMock1')
        expect(wrapper.text()).toContain('TestMock2')
    })
    // it('create a new task', async () => {
    //     const wrapper = mount(TaskList)
    //     await flushPromises()
    //
    //     // Ajouter une tâche
    //     await wrapper.find('input').setValue('Vraie tâche')
    //     await wrapper.find('[data-testid="add-task-btn"]').trigger('click')
    //     await flushPromises()
    //
    //     // Vérifier qu'elle apparaît
    //     expect(wrapper.text()).toContain('Vraie tâche')
    // });
})

