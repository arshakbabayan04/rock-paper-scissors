export type TypeSetState<T> = React.Dispatch<React.SetStateAction<T>>;

export interface IMove {
  id: string;
  playerMove: string;
}

export type TGameResult = 'win' | 'lose' | 'draw';