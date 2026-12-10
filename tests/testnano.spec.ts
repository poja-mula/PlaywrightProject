import { test } from '@playwright/test';

test.describe('LoginTest', () => {

    test('valid credentials', async ({ page }) => {
        console.log('Valid Login Test');
    });

    test('invalid credentials', async ({ page }) => {
        console.log('Invalid Login Test');
    });

});

