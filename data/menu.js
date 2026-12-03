// BakeMyDay menu — yahi ek file edit karo to poori site update ho jayegi.
// price: null  => "Not available" dikhega.
//
// Order copy ke hisaab se hai:
//   page 1  -> Special elements
//   page 2,3,4(upar) -> Cakes (½ kg)
//   page 4(neeche)   -> Indian sweet flavour cakes
//   page 5           -> Dry cakes (½ kg)

/* ---------------- 1. Special elements (copy page 1) ---------------- */

export const cupcakes = {
  note: "Minimum quantity 4 pieces",
  rows: [
    { name: "Premix cup cake", pack4: 200, pack6: 280 },
    { name: "Scratch cup cake", pack4: 240, pack6: 340 },
  ],
};

export const tacos = [
  { name: "Dark chocolate taco", small: 100, large: 150 },
  { name: "White chocolate taco", small: 130, large: 180 },
];

export const tiramisu = { name: "Tiramisu", note: "In bento", price: 350 };

// Bento cake Cakes section ke sabse upar highlight hota hai (sabse sasta cake)
export const bento = {
  name: "Bento cake",
  from: 250,
  eyebrow: "Lowest price cake",
  line: "Small, fully decorated, and the easiest way to taste before you order a big one.",
};

/* ---------------- 2. Cakes, ½ kg (copy page 2, 3 aur 4 ka upar ka hissa) --------
   Normal cake: premix + scratch.
   Jiske alag options hain (Red Velvet) uske liye options [] likho.          */

export const cakes = [
  { name: "Vanilla Cake", premix: 350, scratch: 400 },
  { name: "Pineapple Cake", premix: 370, scratch: 420 },
  { name: "Butterscotch Cake", premix: 370, scratch: 420 },
  { name: "Strawberry Cake", premix: 370, scratch: 420 },
  { name: "Blueberry Cake", premix: 400, scratch: 450 },
  {
    name: "Red Velvet Cake",
    options: [
      { label: "Regular cream", price: 430 },
      { label: "Cream cheese + white choco chip", price: 600 },
    ],
  },
  { name: "Chocolate Cake", premix: 400, scratch: 450 },
  { name: "Chocolate Orange Cake", premix: 430, scratch: 500 },
  { name: "Truffle Cake", premix: 550, scratch: 600 },
  { name: "Oreo Cake", premix: 450, scratch: 480 },
  { name: "KitKat Cake", premix: 450, scratch: 500 },
  { name: "Black Forest Cake", premix: 400, scratch: 450 },
  { name: "White Forest Cake", premix: 430, scratch: 480 },
  { name: "Dream Cake", premix: 450, scratch: 500 },
  { name: "Cassata Cake", note: "Vanilla + Kaju + Pineapple", premix: 400, scratch: 450 },
  { name: "Kaju Malai Cake", premix: 450, scratch: 550 },
  { name: "Coconut Cake", premix: 400, scratch: 450 },
  { name: "Paan Cake", premix: 400, scratch: 450 },
];

/* ---------------- 3. Indian sweet flavour cakes (copy page 4 neeche) ---------- */

export const indianCakes = [
  { name: "Gulab Jamun Cake", premix: 430, scratch: 480 },
  { name: "Rasmalai Cake", premix: 450, scratch: 500 },
  { name: "Motichoor Rabdi Cake", premix: 500, scratch: 550 },
];

/* ---------------- 4. Dry cakes, ½ kg (copy page 5) --------------------------- */

export const dryCakes = [
  { name: "Vanilla Cake", price: 320 },
  { name: "Pineapple Cake", price: 320 },
  { name: "Strawberry Cake", price: 320 },
  { name: "Chocolate Cake", price: 380 },
  { name: "Marble Cake", price: 340 },
  { name: "Kaju Malai Cake", price: 380 },
  { name: "Coconut Cake", price: 350 },
  { name: "Paan Cake", price: 400 },
  { name: "Mawa Cake", price: null },
  { name: "Atta Jaggery", price: 310 },
  { name: "Atta Plum Cake", price: 370 },
  { name: "Besan Badam Cake", price: 380 },
  { name: "Chocolate Orange Cake", price: 400 },
  { name: "Atta Dates Cake", price: 370 },
];

export const rupee = (n) => `₹${n}`;
