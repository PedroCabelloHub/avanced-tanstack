import axios from "axios"
import './App.css'
import {useQuery} from "@tanstack/react-query" 
import { ErrorBoundary } from "react-error-boundary"


const getPost = async() =>{
  const response = await axios.get("https://jsonplaceholder.typicode.com/posts/1")
  return response.data
}

function App() {

  const {data, error, isLoading, isError} = useQuery({
    queryKey: ["posts"],
    queryFn: getPost,
    retry:1
  })

  if(isLoading){
    return <p>Loading...</p>
  }

  if(isError){
    return <p>{error.message}</p>
  }

  const ErrorFallback = ({error} : {error: Error}) => {
    return (
      <div>
        <p>Something went wrong</p>
        <pre>{error.message}</pre>
      </div>
    )
  }
  return (
    <div>
     <h1>Post view</h1>
     <ErrorBoundary FallbackComponent={ErrorFallback}>
      {JSON.stringify(data)}
     </ErrorBoundary>
    </div>
  )
}

export default App
