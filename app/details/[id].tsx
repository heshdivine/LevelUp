import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';
import axios from 'axios';
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, Image, ScrollView, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { addFavourite, Book, removeFavourite } from '../../store/favouritesSlice';

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const [book, setBook] = useState<Book | null>(null);
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();
    const favourites = useSelector((state: RootState) => state.favourites.items);
    const isFavourite = favourites.some((item) => item.key === `/works/${id}`);

    const iconColor = useThemeColor({}, 'icon');

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const response = await axios.get(`https://openlibrary.org/works/${id}.json`);
                const data = response.data;
                // Normalize data to match Book interface
                const bookData: Book = {
                    key: data.key,
                    title: data.title,
                    description: typeof data.description === 'string' ? data.description : data.description?.value,
                    cover_i: data.covers ? data.covers[0] : undefined,
                };
                setBook(bookData);
            } catch (error) {
                console.error('Error fetching details:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchDetails();
        }
    }, [id]);

    const toggleFavourite = () => {
        if (!book) return;
        if (isFavourite) {
            dispatch(removeFavourite(book.key));
        } else {
            dispatch(addFavourite(book));
        }
    };

    if (loading) {
        return (
            <ThemedView style={styles.center}>
                <ActivityIndicator size="large" color={iconColor} />
            </ThemedView>
        );
    }

    if (!book) {
        return (
            <ThemedView style={styles.center}>
                <ThemedText>Book not found.</ThemedText>
            </ThemedView>
        );
    }

    return (
        <>
            <Stack.Screen options={{ title: book.title }} />
            <ThemedView style={styles.container}>
                <ScrollView>
                    {book.cover_i ? (
                        <Image
                            source={{ uri: `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg` }}
                            style={styles.cover}
                        />
                    ) : (
                        <View style={[styles.cover, styles.placeholderCover, { backgroundColor: iconColor }]}>
                            <ThemedText>No Image</ThemedText>
                        </View>
                    )}
                    <View style={styles.content}>
                        <ThemedText type="title" style={styles.title}>{book.title}</ThemedText>
                        {book.description && (
                            <ThemedText style={styles.description}>{book.description}</ThemedText>
                        )}
                        <View style={styles.buttonContainer}>
                            <Button
                                title={isFavourite ? "Remove from Favourites" : "Add to Favourites"}
                                onPress={toggleFavourite}
                                color={isFavourite ? "#d9534f" : "#0a7ea4"}
                            />
                        </View>
                    </View>
                </ScrollView>
            </ThemedView>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cover: {
        width: '100%',
        height: 300,
        resizeMode: 'contain',
        backgroundColor: '#f0f0f0', // This might need theming too if transparent images
    },
    placeholderCover: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: 20,
    },
    title: {
        marginBottom: 10,
        textAlign: 'center',
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 20,
    },
    buttonContainer: {
        marginTop: 20,
    }
});
