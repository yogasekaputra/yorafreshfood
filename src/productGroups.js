export const categories = [
  "Udang",
  "Ikan Fillet & Potong",
  "Ikan Utuh",
  "Cumi & Gurita",
  "Kerang & Kepiting",
  "Ayam",
];
export function productGroup({ category, title }) {
  switch (category) {
    case "Salmon":
      return "Ikan Fillet & Potong";
    case "Ikan":
      return /fillet|potong|kepala|telur/i.test(title)
        ? "Ikan Fillet & Potong"
        : "Ikan Utuh";
    case "Cumi & gurita":
      return "Cumi & Gurita";
    case "Kerang & kepiting":
      return "Kerang & Kepiting";
    case "Ayam & sapi":
      return /ayam/i.test(title) ? "Ayam" : "Daging Sapi";
    default:
      return category;
  }
}
