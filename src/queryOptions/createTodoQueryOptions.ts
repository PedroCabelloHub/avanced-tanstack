import {queryOptions} from "@tanstack/react-query"
import type { User } from "../types"
import axios from "axios"

const getUser = async(): Promise<User[]> =>{
    const response = await axios.get("https://jsonplaceholder.typicode.com/users/")
    return response.data
}

const getSinglePost = async(id:number) => {
    const response = await axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`)
    return response.data
}
export const createUserQueryOptions = () =>{
    return queryOptions({
        queryKey:["users"],
        queryFn: getUser
    })
}

export const createSinglePostQueryOptions = (postId: number) => {
    return queryOptions({
        queryKey: ["posts", postId],
        queryFn: () => getSinglePost(postId)
    })
}

