import CyheroPage from '../Pages/HomePage'
import ModalLoginPage from '../Pages/modalLoginPage'
import userData from '../fixtures/userData.json'
import heroData from '../fixtures/HeroData.json'
import CyHeroPage from '../Pages/CreateHeroPage'
import 'cypress-file-upload';


const modalLogin = new ModalLoginPage()
const cyheroPage = new CyheroPage()
const createHeroPage = new CyHeroPage()

describe('Deve Criar um novo Card de Héroi', () => {
    it.only('Cria um novo Card de Heroi', () => {
    cyheroPage.AccessPage()
    modalLogin.loginWithAnyUser(userData.validUser.username, userData.validUser.password);
    cyheroPage.CheckCards()
    createHeroPage.CreateNewHero(heroData.Hero.HeroName, heroData.Hero.Price, heroData.Hero.Fans, heroData.Hero.Saves, heroData.Hero.Power)
     createHeroPage.CheckCards()
  })

  it.only('Deve Editar o card criado e dar like', () => {
    cyheroPage.AccessPage()
    modalLogin.loginWithAnyUser(userData.validUser.username, userData.validUser.password);
    createHeroPage.likeHero()
  })
  it('Deve deletar o card criado ', () => {
    
  })
})
