import {useEffect, useState} from "react";
import axios from "axios";
import add from "../test.ts";


export default function MainPage() {
    const [data, setData] = useState(null as number | null);
    const [result,setResult] = useState(null as number | null);


    useEffect(() => {
        axios.get<number>("/api/get").then((res => setData(res.data)));
    }, []);

    useEffect(() => {
        if(data){
            setResult(add(data));
        }
    }, [data]);

    return (
        <p>{result}</p>
    );
}