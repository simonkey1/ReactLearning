import { useFetch } from '../hooks';
import './App.css'

const url = 'https://jsonplaceholder.typicode.com/posts';


function App() {
  const { data, error, loading} = useFetch(url)

  if (loading) {
    return <div>Loading...</div>
  }
  
  if (error) {
    return <div>Error: {error.message}</div>
  }

  return (
    <>
    {JSON.stringify(data)}
    </>
  )
}

export default App

