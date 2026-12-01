"use client";

import useSWR from "swr";

import { useSession } from "../../../lib/auth-client";
import { fetcher } from "./useCollection";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function useProfile() {
    const { data: session } = useSession();
    const user = session?.user;

    const { data } = useSWR(
        user?.id
            ? `${API_URL}/user-profile/${encodeURIComponent(user.id)}`
            : null,
        fetcher
    );

    return { user, profile: data ?? null };
}
