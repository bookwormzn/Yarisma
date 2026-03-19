export interface Answer {
  text: string;
  points: number;
  aliases?: string[];
}

export interface Question {
  id: number;
  question: string;
  answers: Answer[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Dünyayı Değiştiren En Önemli İcat",
    answers: [
      { text: "Telefon", points: 52, aliases: ["telefon"] },
      { text: "Yazı", points: 12, aliases: ["yazi", "yazı"] },
      { text: "Bilgisayar", points: 16, aliases: ["bilgisayar", "pc", "komputer", "computer"] },
      { text: "İnternet", points: 30, aliases: ["internet", "internete"] }
    ]
  },
  {
    id: 2,
    question: "Tanıdığınız Bilim İnsanlarından Birinin Adını Söyleyin",
    answers: [
      { text: "Albert Einstein", points: 70, aliases: ["einstein", "albert einstein"] },
      { text: "Tesla", points: 20, aliases: ["tesla", "nikola tesla"] },
      { text: "Farabi", points: 6, aliases: ["farabi", "el farabi", "alfarabi"] },
      { text: "Marie Curie", points: 4, aliases: ["marie curie", "curie"] }
    ]
  },
  {
    id: 3,
    question: "Fosil Yakıtlardan Birini Söyleyiniz",
    answers: [
      { text: "Kömür", points: 45, aliases: ["komur", "kömür"] },
      { text: "Petrol", points: 15, aliases: ["petrol"] },
      { text: "Doğal Gaz", points: 22, aliases: ["doğalgaz", "dogalgaz", "doğal gaz", "dogal gaz"] },
      { text: "Benzin", points: 18, aliases: ["benzin"] }
    ]
  }
];