export interface Impianto {
  id: number;
  nomeParco: string;
  latitudine: number;
  longitudine: number;
  capacitaMaxKw: number;
}

export interface Produzione {
  id: number;
  idImpianto: number;
  data: string;
  kwhProdotti: number;
  oreFunzionamento: number;
}

export interface ImpiantoWithProduzioni extends Impianto {
  produzioni: Produzione[];
}
