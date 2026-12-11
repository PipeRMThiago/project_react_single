import { useState, useEffect } from "react";
import { fetchCountries } from "../services/apiCountries";

function useCountries() {
    const [countries, setCountries] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [offset, setOffset] = useState(0);
    const [limit, setLimit] = useState(100);


    useEffect(() => {
        const controller = new AbortController();

        async function getCountries() {
            try {
                const data = await fetchCountries(controller.signal, offset, limit);
                if (data.error) {
                    throw data.error;
                }
                setCountries(data.data.objects);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }
        getCountries();

        return () => {
            controller.abort()
        }
    }, [offset]);

    function nextPage() {
        if (offset < 250) {
            setOffset(old => old + limit)
        }
    }

    function prevPage() {
        if (offset > 0) {
            setOffset(old => old - limit)
        }
    }

    return { countries, error, loading, nextPage, prevPage};

}

export default useCountries;
