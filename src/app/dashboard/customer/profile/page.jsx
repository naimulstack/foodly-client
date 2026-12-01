import PageHeader from "../../components/PageHeader";
import ProfileView from "../../../components/ProfileView";

export default function CustomerProfilePage() {
    return (
        <div>
            <PageHeader
                eyebrow="Account"
                title="My Profile"
                description="Manage your personal information and delivery address."
            />

            <ProfileView embedded />
        </div>
    );
}
