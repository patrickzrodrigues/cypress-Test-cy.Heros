import CyheroPage from '../Pages/HomePage'
import ModalLoginPage from '../Pages/modalLoginPage'
import userData from '../fixtures/userData.json'

const modalLogin = new ModalLoginPage()
const cyheroPage = new CyheroPage()

describe('Listagem de Heróis', () => {
  it('Deve exibir a lista de heróis após login', () => {
    cyheroPage.AccessPage()
    modalLogin.loginWithAnyUser(userData.validUser.username, userData.validUser.password);
    cyheroPage.CheckCards()
  })
})
