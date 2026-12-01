import PageHeader from "../../components/PageHeader";
import ProfileView from "../../../components/ProfileView";

export default function RestaurantOwnerProfilePage() {
    return (
        <div>
            <PageHeader
                eyebrow="Account"
                title="My Profile"
                description="Manage your personal information and contact details."
            />

            <ProfileView embedded />
        </div>
    );
}
