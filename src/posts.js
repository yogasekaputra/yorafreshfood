import categories from "./data/blogCategories.json" with { type: "json" };
const recipes = [
  {
    title: "Udang mentega jeruk nipis",
    ingredient: "Udang Vaname",
    icon: "ChefHat",
    time: 20,
    ingredients: [
      "300 g udang kupas",
      "2 sdm mentega dan 3 siung bawang putih cincang",
      "1 sdm kecap manis, 1 sdm air jeruk nipis, dan ¼ sdt lada",
    ],
    steps: [
      "Keringkan udang dengan tisu dapur. Lelehkan mentega di wajan dengan api sedang.",
      "Tumis bawang putih hingga harum. Masukkan udang dan ratakan agar tidak bertumpuk.",
      "Balik udang, tambahkan kecap dan lada. Aduk sampai daging udang matang dan bagian tengahnya buram. Matikan api lalu peras jeruk nipis di atasnya.",
    ],
  },
  {
    title: "Dori kukus jahe dan daun bawang",
    ingredient: "Dori",
    icon: "Fish",
    time: 25,
    ingredients: [
      "300 g fillet dori, potong dua",
      "3 cm jahe iris tipis dan 2 batang daun bawang iris panjang",
      "1 sdm kecap asin, 1 sdt minyak wijen, dan 2 sdm air",
    ],
    steps: [
      "Panaskan kukusan. Tata separuh jahe dan daun bawang di atas piring tahan panas, lalu letakkan ikan di atasnya.",
      "Campur kecap asin, minyak wijen, dan air. Siramkan pada ikan lalu taburi sisa jahe.",
      "Kukus sekitar 10–15 menit hingga bagian tengah ikan matang dan mudah dipisahkan dengan garpu. Tambahkan sisa daun bawang dan sajikan bersama kuahnya.",
    ],
  },
  {
    title: "Cumi tumis cabai hijau",
    ingredient: "Cumi",
    icon: "CookingPot",
    time: 20,
    ingredients: [
      "300 g cumi bersih, potong cincin",
      "4 cabai hijau besar, 3 bawang merah, 2 siung bawang putih, dan 1 tomat hijau",
      "1 sdm minyak, 1 sdm saus tiram, dan ½ sdt gula",
    ],
    steps: [
      "Iris cabai, bawang, dan tomat. Tiriskan cumi agar tumisan tidak terlalu berair.",
      "Panaskan minyak, tumis bawang hingga harum. Masukkan cabai dan tomat lalu aduk sampai sedikit layu.",
      "Besarkan api, masukkan cumi, saus tiram, dan gula. Aduk hingga cumi matang merata, lalu segera angkat agar teksturnya tetap empuk.",
    ],
  },
];

export const posts = categories.flatMap((category) => {
  const entries =
    category.articles?.map(([title, intro, ...body]) => ({
      title,
      intro,
      body,
    })) || recipes;
  return entries.map((entry) => ({
    ...entry,
    category,
    slug: entry.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, ""),
  }));
});

export { categories };
