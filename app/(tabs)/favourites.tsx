import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useRouter } from 'expo-router';
import { FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { Book } from '../../store/favouritesSlice';

export default function FavouritesScreen() {
    const favourites = useSelector((state: RootState) => state.favourites.items);
    const router = useRouter();

    const cardBackgroundColor = useThemeColor({}, 'background');
    const iconColor = useThemeColor({}, 'icon');

    const renderItem = ({ item }: { item: Book }) => (
        <TouchableOpacity
            style={[styles.card, { backgroundColor: cardBackgroundColor, borderColor: iconColor, borderWidth: 0.5 }]}
            onPress={() => router.push(`/details/${item.key.replace('/works/', '')}`)}
        >
            {item.cover_i ? (
                <Image
                    source={{ uri: `https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg` }}
                    style={styles.cover}
                />
            ) : (
                <View style={[styles.cover, styles.placeholderCover, { backgroundColor: iconColor }]}>
                    <ThemedText>No Image</ThemedText>
                </View>
            )}
            <View style={styles.info}>
                <ThemedText type="defaultSemiBold" style={styles.title}>{item.title}</ThemedText>
                <ThemedText style={styles.author}>
                    {item.author_name ? item.author_name.join(', ') : 'Unknown Author'}
                </ThemedText>
            </View>
        </TouchableOpacity>
    );

    return (
        <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.title}>Favourites</ThemedText>
            {favourites.length === 0 ? (
                <ThemedText style={styles.emptyText}>No favourites yet.</ThemedText>
            ) : (
                <FlatList
                    data={favourites}
                    keyExtractor={(item) => item.key}
                    renderItem={renderItem}
                    contentContainerStyle={styles.list}
                />
            )}
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50, // Add padding for status bar if needed or use SafeAreaView
    },
    title: {
        marginBottom: 20,
        paddingHorizontal: 16,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 50,
    },
    list: {
        padding: 16,
    },
    card: {
        flexDirection: 'row',
        marginBottom: 16,
        borderRadius: 8,
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cover: {
        width: 60,
        height: 90,
        resizeMode: 'cover',
    },
    placeholderCover: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    info: {
        flex: 1,
        padding: 12,
        justifyContent: 'center',
    },
    author: {
        fontSize: 14,
        marginBottom: 4,
    },
});
