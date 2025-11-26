import { useColorScheme as useSystemColorScheme } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

export function useColorScheme() {
    const systemColorScheme = useSystemColorScheme();
    // Try-catch or optional chaining to handle cases where Redux might not be ready (though unlikely in this structure)
    // However, hooks cannot be conditional.
    // We assume this hook is always used inside the Provider.
    const themeState = useSelector((state: RootState) => state.theme);

    // Fallback if state is undefined (e.g. during initialization if not persisted yet, though initialState handles this)
    const mode = themeState?.mode ?? 'system';

    if (mode === 'system') {
        return systemColorScheme;
    }
    return mode;
}
