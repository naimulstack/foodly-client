import Navbar from "../components/navbar";
import ProfileView from "../components/ProfileView";

export default function ProfilePage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC] px-4 sm:px-6 lg:px-8">
            <Navbar />
            <ProfileView />
        </main>
    );
}
