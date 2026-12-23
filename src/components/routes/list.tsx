import GameSettings from '../pages/game-settings/GameSettings'
import Game from '../pages/game/Game'
import Menu from '../pages/menu/Menu'

export const routes = [
  {
    index: true,
    element: <Menu />
  },
  {
    path: 'game-settings',
    element: <GameSettings />
  },
  {
    path: 'game',
    element: <Game />
  }
]