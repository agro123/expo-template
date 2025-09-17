import { Provider as AntDProvider } from '@ant-design/react-native';
import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { store } from "../config/redux/store";

export default function Layout() {
  return (
    <AntDProvider
      theme={{
        brand_primary: '#63ff52ff',   // Color global para botones, switches, etc.
        color_link: '#ff2cdcff',      // Color de enlaces
      }}
    >
      <Provider store={store}>
        <Stack screenOptions={{ headerShown: false }}/>
      </Provider>
    </AntDProvider>
  );
}
