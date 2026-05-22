const narxlar = [150, 300, 450, 100];

// reduce() funksiyasi hamma sonlarni qo'shib chiqadi
const umumiyYigindi = narxlar.reduce(( hisob, narx ) => hisob + narx, 0);

console.log("Umumiy summa:", umumiyYigindi); // Natija: 1000