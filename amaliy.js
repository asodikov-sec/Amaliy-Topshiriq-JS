// 1. Ismni saqlash
let ism = "Ali";
console.log(ism);
console.log(typeof ism);

// 2. Yoshni 5 yilga oshirish
let yosh = 20;
yosh = yosh + 5;
console.log(yosh);
console.log(typeof yosh);

// 3. Konstanta
const PI = 3.14;
console.log(PI);
console.log(typeof PI);

// 4. Ikki son yig'indisi
let a = 10;
let b = 5;
console.log(a + b);

// 5. Har xil turdagi o'zgaruvchilar
let str = "Salom";
let num = 25;
let bool = true;
let und;
let nul = null;
console.log(typeof str, typeof num, typeof bool, typeof und, typeof nul);

// 6. Var orqali ismni o'zgartirish
var name = "Vali";
name = "Gani";
console.log(name);

// 7. 2026-yilga nisbatan yoshni hisoblash (2025 o'rniga 2026 ishlatildi)
let tugilganYil = 2000;
console.log(2026 - tugilganYil);

// 8. Ism va familiyani birlashtirish
let firstName = "Ali";
let lastName = "Aliyev";
console.log(firstName + " " + lastName);

// 9. Template literal
let name2 = "Ali";
let age2 = 25;
console.log(`Salom, men ${name2}man, yoshim ${age2}`);

// 10. Undefined
let qiymat;
console.log(qiymat);

// 11. Null
let empty = null;
console.log(empty);

// 12. 3 xil o'zgaruvchi
let ismi = "Ali";
let yoshi = 20;
let talabami = true;
console.log(typeof ismi, typeof yoshi, typeof talabami);

// 13. Matn uzunligi
let text = "JavaScript";
console.log(text.length);

// 14. Matnni songa aylantirish
let numText = "25";
console.log(Number(numText));

// 15. Sonni matnga aylantirish
let numVal = 100;
console.log(String(numVal));

// 16. 3 ga ko'paytirish
let son = 10;
let natija = son * 3;
console.log(natija);

// 17. Hello World
let h = "Hello";
let w = "World";
console.log(h + " " + w);

// 18. Rang o'zgaruvchisi
let rang = "qizil";
rang = "kok";
console.log(rang);

// 19. 3 ta o'zgaruvchi
let ad = "Ali";
let fam = "Aliyev";
let yoshim = 20;
console.log(ad, fam, yoshim);

// 20. Boolean
let rost = true;
let yolgon = false;
console.log(rost, yolgon);

// 21. typeof null vs undefined
console.log(typeof null);      // object
console.log(typeof undefined); // undefined

// 22. Qo'shtirnoqli matn
console.log('Men "JS" ni o\'rganyapman');

// 23. Sonni 1 ga oshirish
let son1 = 10;
son1++;
console.log(son1);

// 24. Bir qatorda e'lon qilish
let ism2 = "Ali", yosh2 = 20, kasb = "Dasturchi";
console.log(ism2, yosh2, kasb);

// 25. Tug'ilgan yil bo'yicha yosh
let birthYear = 2000;
console.log(2026 - birthYear);
