import { defineStore } from 'pinia'
import axiosClient from '../axios'

export const useCurrentUser = defineStore('currentUser', {
    state: () => ({
        user: null
    }),
    actions: {
        async fetchUser() {
            try {
                const response = await axiosClient.get('/user')
                this.user = response.data
                return this.user
            } catch (error) {
                this.user = null
                throw error // <-- Important! Propagate error to caller
            }
        }
    }
})
