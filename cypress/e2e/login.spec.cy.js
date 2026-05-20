import CyHeroPage from '../Pages/HomePage'
import ModalLoginPage from '../Pages/modalLoginPage'
import userData from '../fixtures/userData.json'

const modalLogin = new ModalLoginPage()
const cyheroPage = new CyHeroPage()

describe('Login cypress Hero test', () => {
  it('Login Success', () => {
    cyheroPage.AccessPage()
    modalLogin.loginWithAnyUser(userData.validUser.username, userData.validUser.password);
    modalLogin.CheckLoginSuccess();
  })
   it('Login Fail Email', () => {
    cyheroPage.AccessPage()
    modalLogin.loginWithAnyUser(userData.invalidEmail.username, userData.invalidEmail.password);
    modalLogin.CheckAccessInvalidEMAIL()
  })
    it('Login Fail User', () => {
    cyheroPage.AccessPage()
    modalLogin.loginWithAnyUser(userData.invalidUser.username, userData.invalidUser.password);
    modalLogin.CheckAccessInvalidUSER()
  })
})
