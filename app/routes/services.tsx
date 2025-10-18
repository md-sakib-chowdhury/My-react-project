import { useEffect, useState } from "react";

export default function Services() {
    const [services, setServices] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/comments")
            .then((res) => res.json())
            .then((data) => setServices(data.slice(0, 9)))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-3xl mb-4">Services ({services.length})</h1>

            <div className="grid grid-cols-3 gap-4">
                {services.map((service, i) => (
                    <div key={i} className="border p-4 rounded shadow bg-green-400">
                        <h2 className="font-bold underline text-center text-white">
                            {service.name}
                        </h2>
                        <p>Email: {service.email}</p>
                        <p>Details: {service.body}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
