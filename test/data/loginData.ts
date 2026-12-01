// Тестові дані для логіну (wdio demo app: email має бути валідним, пароль — мінімум 8 символів)
export const loginData = {
    valid: {
        email: 'test.user@example.com',
        password: 'Password123',
    },

    invalidEmail: {
        email: 'test.user.example.com',
        password: 'Password123',
    },

    shortPassword: {
        email: 'test.user@example.com',
        password: 'Pass1',
    },

    emptyFields: {
        email: '',
        password: '',
    },

    emailWithSpaces: {
        email: '  test.user@example.com  ',
        password: 'Password123',
    },

    passwordExactly8: {
        email: 'test.user@example.com',
        password: 'Pass1234',
    },

    passwordSpecialChars: {
        email: 'test.user@example.com',
        password: 'P@$$w0rd!#%',
    },
};

// Тексти повідомлень валідації
export const loginMessages = {
    invalidEmail: 'Please enter a valid email address',
    shortPassword: 'Please enter at least 8 characters',
    success: 'You are logged in!',
};

