import CustomDrawer from '@/src/components/CustomDrawer';
import { Drawer } from "expo-router/drawer";

export default function AppLayout() {
    return (
        <Drawer drawerContent={(props) => <CustomDrawer {...props} />}>
            <Drawer.Screen name="dashboard/index" options={{ title: "Dashboard" }} />
            <Drawer.Screen name="transactions/index" options={{ title: "Transações" }} />

            <Drawer.Screen name="transactions/new" options={{ headerTitle: 'Criar/Editar Transação', drawerItemStyle: { display: "none" } }} />
            <Drawer.Screen name="transactions/[id]" options={{ headerTitle: 'Detalhes Transação', drawerItemStyle: { display: "none" } }} />
        </Drawer>
    );
}
