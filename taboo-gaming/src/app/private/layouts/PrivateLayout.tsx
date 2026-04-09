import { Outlet } from "react-router-dom";

export function PrivateLayout() {
    return (
        <div className="private-layout">
            <aside>Private Sidebar</aside>
            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default PrivateLayout;
