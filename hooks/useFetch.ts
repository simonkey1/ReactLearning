import { useState, useEffect } from 'react';

type Data<T> = T | null; 
type ErrorState = Error | null;

interface Params<T> {
   data : T | null;
   loading : boolean;
   error : ErrorState;
}

export const useFetch = <T>(url : string) : Params<T> => {
    const [data, setData] = useState<Data<T>>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<ErrorState>(null);
    useEffect(() => {
        let controller = new AbortController();
        setLoading(true)
        
        const fetchData = async () => {
            try {
                const response = await fetch(url, controller);
                if (!response.ok) {
                    throw new Error("Error en la petición")
                }

                const jsonData : T = await response.json();
                setData(jsonData)
                setError(null);
            } catch (err){  
                setError(err as Error)
            }
            finally{
                setLoading(false)
            }
        }

        fetchData();

        return () => {
            controller.abort();
        }
     } , []);

     return { data, loading, error} 
}