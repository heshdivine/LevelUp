import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';
import { Button, StyleSheet, Switch, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { logout } from '../../store/authSlice';
import { setTheme } from '../../store/themeSlice';

export default function ProfileScreen() {
    const { user } = useSelector((state: RootState) => state.auth);
    const { mode } = useSelector((state: RootState) => state.theme);
    const dispatch = useDispatch();
    const router = useRouter();

    const handleLogout = () => {
        dispatch(logout());
    };

    const toggleTheme = (value: boolean) => {
        dispatch(setTheme(value ? 'dark' : 'light'));
    };

    return (
        <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.title}>Profile</ThemedText>
            <ThemedView style={styles.infoContainer}>
                <ThemedText type="subtitle">Name: {user?.name}</ThemedText>
                <ThemedText>Email: {user?.email}</ThemedText>
            </ThemedView>

            <View style={styles.setting}>
                <ThemedText>Dark Mode</ThemedText>
                <Switch
                    value={mode === 'dark'}
                    onValueChange={toggleTheme}
                />
            </View>

            <Button title="Logout" onPress={handleLogout} color="#d9534f" />
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        marginBottom: 40,
        textAlign: 'center',
    },
    infoContainer: {
        marginBottom: 40,
        gap: 10,
    },
    setting: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 40,
    },
});
