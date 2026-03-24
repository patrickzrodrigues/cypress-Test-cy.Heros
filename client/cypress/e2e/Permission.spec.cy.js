import CyHeroPage from '../Pages/HomePage'
import ModalLoginPage from '../Pages/modalLoginPage'
import userData from '../fixtures/userData.json'

const modalLogin = new ModalLoginPage()
const cyheroPage = new CyHeroPage()

describe('Login cypress Hero test', () => {
  it('Login Success', () => {
    cyheroPage.AccessPage()
    modalLogin.loginWithAnyUser(userData.usertest.username, userData.usertest.password);
    cyheroPage.CheckButtonEditHero()
    cyheroPage.CheckButtonDeleteHero()
    cyheroPage.CheckButtonCreateHero()
  })

  })
