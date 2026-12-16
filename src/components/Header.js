import { Card, Text } from '@mantine/core';
import React from 'react';
import { auth } from '../firebaseConfig';

function Header() {
    const name = auth.currentUser?.displayName || auth.currentUser?.email;
    return (
        <div>
            <Card
                shadow='md'
                p={20}
                withBorder
            >
                <div className='flex justify-between'>
                    <Text
                        size={'xl'}
                        color="yellow"
                        variant='text'
                        weight={'bold'}
                    >
                        EXPENSE TRACKER
                    </Text>
                    <Text>
                        {name}
                    </Text>
                </div>
            </Card>
        </div>
    );
}

export default Header