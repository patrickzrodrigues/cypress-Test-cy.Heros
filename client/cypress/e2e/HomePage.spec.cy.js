import CyheroPage from '../Pages/HomePage'
import ModalLoginPage from '../Pages/modalLoginPage'
import userData from '../fixtures/userData.json'

const modalLogin = new ModalLoginPage()
const cyheroPage = new CyheroPage()

describe('Deve Criar um novo Card de Héroi', () => {
  it('Varifica Cards', () => {
    cyheroPage.AccessPage()
    modalLogin.loginWithAnyUser(userData.validUser.username, userData.validUser.password);
    cyheroPage.CheckCards()
  })
})
