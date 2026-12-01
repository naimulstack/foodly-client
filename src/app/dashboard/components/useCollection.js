"use client";

import useSWR from "swr";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const fetcher = (url) => fetch(url).then((response) => response.json());

export default function useCollection(path) {
    const { data } = useSWR(`${API_URL}${path}`, fetcher);

    return {
        items: Array.isArray(data) ? data : [],
        loading: !data,
    };
}
