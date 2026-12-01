// Sign up test data (wdio demo app: valid email, password needs at least 8 characters, passwords must match).
// Passwords must not start with an uppercase letter: on this simulator a leading capital
// gets typed differently in the two password fields, so they never match
export const signupData = {
    valid: {
        email: 'new.user@example.com',
        password: 'passWord123',
        repeatPassword: 'passWord123',
    },

    passwordsDoNotMatch: {
        email: 'new.user@example.com',
        password: 'passWord123',
        repeatPassword: 'passWord999',
    },

    invalidEmail: {
        email: 'new.user.example.com',
        password: 'passWord123',
        repeatPassword: 'passWord123',
    },

    shortPassword: {
        email: 'new.user@example.com',
        password: 'pass1',
        repeatPassword: 'pass1',
    },
};

// Validation and alert messages
export const signupMessages = {
    invalidEmail: 'Please enter a valid email address',
    shortPassword: 'Please enter at least 8 characters',
    passwordsDoNotMatch: 'Please enter the same password',
    success: 'You successfully signed up!',
};
