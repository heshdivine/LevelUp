import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import axios from 'axios';
import { Link, useRouter } from 'expo-router';
import { Formik } from 'formik';
import React from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import * as Yup from 'yup';
import { login } from '../../store/authSlice';

const LoginSchema = Yup.object().shape({
    identifier: Yup.string().required('Required'),
    password: Yup.string().required('Required'),
});

export default function LoginScreen() {
    const dispatch = useDispatch();
    const router = useRouter();

    return (
        <ThemedView style={styles.container}>
            <ThemedText type="title" style={styles.title}>Welcome to LevelUp</ThemedText>
            <ThemedText style={{ textAlign: 'center', marginBottom: 20, color: '#888' }}>
                Use username: 'emilys', password: 'emilyspass'
            </ThemedText>
            <Formik
                initialValues={{ identifier: '', password: '' }}
                validationSchema={LoginSchema}
                onSubmit={async (values, { setSubmitting, setErrors }) => {
                    try {
                        const response = await axios.post('https://dummyjson.com/auth/login', {
                            username: values.identifier,
                            password: values.password,
                        });
                        dispatch(login({ name: response.data.firstName + ' ' + response.data.lastName, email: response.data.email }));
                        router.replace('/(tabs)');
                    } catch (error: any) {
                        console.error('Login error:', error);
                        setErrors({ identifier: 'Invalid credentials or API error' });
                    } finally {
                        setSubmitting(false);
                    }
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                    <View style={styles.form}>
                        <TextInput
                            style={styles.input}
                            placeholder="Email or Username"
                            placeholderTextColor="#888"
                            onChangeText={handleChange('identifier')}
                            onBlur={handleBlur('identifier')}
                            value={values.identifier}
                            autoCapitalize="none"
                        />
                        {errors.identifier && touched.identifier ? (
                            <Text style={styles.error}>{errors.identifier}</Text>
                        ) : null}

                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor="#888"
                            onChangeText={handleChange('password')}
                            onBlur={handleBlur('password')}
                            value={values.password}
                            secureTextEntry
                        />
                        {errors.password && touched.password ? (
                            <Text style={styles.error}>{errors.password}</Text>
                        ) : null}

                        <TouchableOpacity style={styles.button} onPress={() => handleSubmit()}>
                            <Text style={styles.buttonText}>Login</Text>
                        </TouchableOpacity>

                        <View style={styles.footer}>
                            <Text style={styles.footerText}>Don't have an account? </Text>
                            <Link href="/(auth)/register" asChild>
                                <TouchableOpacity>
                                    <Text style={styles.link}>Register</Text>
                                </TouchableOpacity>
                            </Link>
                        </View>
                    </View>
                )}
            </Formik>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        textAlign: 'center',
        marginBottom: 40,
    },
    form: {
        gap: 16,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 15,
        borderRadius: 8,
        fontSize: 16,
        color: '#000', // Default color, might need adjustment for dark mode
        backgroundColor: '#fff',
    },
    error: {
        color: 'red',
        fontSize: 12,
    },
    button: {
        backgroundColor: '#0a7ea4',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
    },
    footerText: {
        color: '#888',
    },
    link: {
        color: '#0a7ea4',
        fontWeight: 'bold',
    }
});
