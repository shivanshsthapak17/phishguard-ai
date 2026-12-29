import { useState } from "react";

export default function useScanner(scanFunction) {

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const scan = async (payload) => {

        try {

            setLoading(true);
            setError(null);

            const response = await scanFunction(payload);

            setResult(response.data);

        }

        catch (err) {

            console.error(err);

            setError(
                err.response?.data?.detail ||
                "Something went wrong."
            );

        }

        finally {

            setLoading(false);

        }

    };

    return {

        loading,
        result,
        error,
        scan

    };

}