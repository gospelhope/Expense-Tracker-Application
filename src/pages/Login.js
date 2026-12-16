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
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { showNotification } from '@mantine/notifications';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { HideLoading, ShowLoading } from '../redux/alertsSlice';

function authErrorTitle(error) {
  switch (error?.code) {
    case "auth/invalid-credential":
    case "auth/invalid-login-credentials":
    case "auth/user-not-found":
    case "auth/wrong-password":
      return "invalid credentials";
    case "auth/invalid-email":
      return "invalid email";
    case "auth/operation-not-allowed":
      return "email/password sign-in is not enabled";
    default:
      return "something went wrong";
  }
}


function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loginForm = useForm({
    initialValues: {
      email: '',
      password: '',
    },
  });
  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      dispatch(ShowLoading())
      await signInWithEmailAndPassword(
        auth,
        loginForm.values.email,
        loginForm.values.password
      );
      showNotification({
        title: "login successfull",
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
  };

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
          Login
        </Title>
        <Divider
          variant='dotted'
          color={'gray'}
        />
        <form action="" onSubmit={onSubmit}>
          <Stack mt={5} >
            <TextInput
              label='Email'
              placeholder='Enter your email'
              name='email'
              {...loginForm.getInputProps('email')}
            />
            <TextInput
              label='Password'
              placeholder='Enter your password'
              type="password"
              name='password'
              {...loginForm.getInputProps('password')}
            />
            <Button
              type="submit"
              color='yellow'
            >
              Login
            </Button>

            <Anchor href="/register">
              Don't have an account? Register
            </Anchor>
          </Stack>
        </form>
      </Card>
    </div>
  )
}

export default Login;