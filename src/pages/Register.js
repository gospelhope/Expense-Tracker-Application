import React from 'react';
import { useForm } from '@mantine/form';
import {
    Card,
    Divider,
    Stack,
    TextInput,
    Button,
    Title,
    Anchor
} from "@mantine/core";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from '../firebaseConfig';
import { showNotification } from '@mantine/notifications';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { HideLoading, ShowLoading } from '../redux/alertsSlice';

function authErrorTitle(error) {
    switch (error?.code) {
        case "auth/email-already-in-use":
            return "user already exist";
        case "auth/invalid-email":
            return "invalid email";
        case "auth/weak-password":
            return "password should be at least 6 characters";
        case "auth/operation-not-allowed":
            return "email/password sign-in is not enabled";
        default:
            return "something went wrong";
    }
}


function Register() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const registerForm = useForm({
        initialValues: {
            name: '',
            email: '',
            password: '',
        }
    })

    const onSubmit = async (event) => {
        event.preventDefault();
        try {
            dispatch(ShowLoading())
            const credential = await createUserWithEmailAndPassword(
                auth,
                registerForm.values.email,
                registerForm.values.password
            );
            await updateProfile(credential.user, {
                displayName: registerForm.values.name,
            });
            showNotification({
                title: "user created successfully",
                color: "green",
            })
            navigate("/");
        } catch (error) {
            showNotification({
                title: authErrorTitle(error),
                color: "red",
            })
        } finally {
            dispatch(HideLoading())
        }
    }
    return (
        <div className='flex h-screen justify-center items-center'>
            <Card sx={{
                width: 500,
                padding: "sm",
            }}
                shadow="1g"
                withBorder
            >
                <Title order={2} mb={5}>
                    Register
                </Title>
                <Divider
                    variant='dotted'
                    color={'gray'}
                />
                <form action="" onSubmit={onSubmit}>
                    <Stack mt={5} >
                        <TextInput
                            label='Name'
                            placeholder='Enter your name'
                            name='name'
                            {...registerForm.getInputProps('name')}
                        />
                        <TextInput
                            label='Email'
                            placeholder='Enter your email'
                            name='email'
                            {...registerForm.getInputProps('email')}
                        />
                        <TextInput
                            label='Password'
                            placeholder='Enter your password'
                            name='password'
                            type="password"
                            {...registerForm.getInputProps('password')}
                        />
                        <Button
                            type="submit"
                            color='yellow'
                        >
                            Register
                        </Button>
                        <Anchor href="/login">
                            Already have an account? Login
                        </Anchor>

                    </Stack>
                </form>
            </Card>
        </div>
    )
}

export default Register;