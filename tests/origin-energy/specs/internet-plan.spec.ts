import { test, expect } from '../../../src/core/base/BaseTest';
import { OperationMethod } from '../../../src/enums/OperationMethod';
import { HomePage } from '../pages/HomePage';

import { SignupWorkflows } from '../workflows/SignupWorkflows';

test.describe('Login Tests', () => {
  

  test('Signup with internet plan', async ({ webDriver }) => {

    // Arrange
    const personalInfoData = {
      firstName: `Test_${Date.now()}`,
      surname: 'User',
      dateOfBirth: '01/01/1990',
      email: `test_${Date.now()}@example.com`,
      phone: '0422192345'
    };    
    const homePage = new HomePage(webDriver.getPage());  

    await homePage.navigate(); 
    await homePage.clickInternetPlans();

    const signup = new SignupWorkflows(webDriver.getPage());
    const result = await signup.signupInternetPlan(personalInfoData, OperationMethod.UI);    

    expect(result).toBeTruthy();    
  });  
});





