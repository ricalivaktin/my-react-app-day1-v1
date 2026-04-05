// React'ten useState hook'unu import ediyoruz
import { useState } from "react";

// Ana component (uygulamanın kalbi)
// function App() {
//   // --- STATE (DURUM) TANIMLAMALARI ---

//   // count: Ekranda gördüğümüz ana sayaç değeri (Başlangıç 0)
//   const [count, setCount] = useState(0);

//   // amaunt: Input alanından gelen ve çoklu artış/azalışı belirleyen miktar (Başlangıç 1)
//   const [amaunt, setAmaunt] = useState(1);

//   // --- 1'ER ARTIRIP AZALTAN FONKSİYONLAR ---

//   // Sadece 1 artırır
//   const handleIncrease = () => {
//     setCount(count + 1); // Mevcut sayıya 1 ekle
//   };

//   // Sadece 1 azaltır
//   const handleDecrease = () => {
//     setCount(count - 1); // Mevcut sayıdan 1 çıkar
//   };

//   // Sayacı ve miktar girişini sıfırlayan fonksiyon
//   const handleReflesh = () => {
//     setCount(0); // Sayacı 0 yap
//     setAmaunt(1); // Giriş miktarını varsayılan 1 yap
//   };

//   // --- ÇOKLU (INPUTTAN GELEN) HESAPLAMA FONKSİYONLARI ---

//   // Input içindeki sayı değiştikçe 'amaunt' state'ini günceller
//   const handleAmountChange = (e) => {
//     // Inputtan gelen string değeri Number() ile sayıya çevirip state'e aktarır
//     const value = Number(e.target.value);
//     setAmaunt(value);
//   };

//   // Inputa yazılan miktar kadar artırır (Örn: 5 yazarsa 5 artırır)
//   const handleIncreaseVery = () => {
//     setCount(count + amaunt); // Count ile amaunt değerini topla
//   };

//   // Inputa yazılan miktar kadar azaltır (Örn: 8 yazarsa 8 azaltır)
//   const handleDecreaseVery = () => {
//     setCount(count - amaunt); // Count değerinden amaunt değerini çıkar
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       {/* Başlık */}
//       <h1>Gün 1 React Uygulaması Dersleri</h1>

//       {/* Ana sayaç değerini ekranda gösteren alan */}
//       <div
//         style={{ fontSize: "48px", marginBottom: "20px", fontWeight: "bold" }}
//       >
//         {count}
//       </div>

//       {/* Standart (1'er birim) kontrol butonları */}
//       <button onClick={handleIncrease}>Sayı Arttır +1</button>
//       <button onClick={handleDecrease} style={{ margin: "0 10px" }}>
//         Sayı Azalt -1
//       </button>
//       <button onClick={handleReflesh}>Sıfırla</button>

//       {/* Çoklu miktar belirleme alanı */}
//       <h2 style={{ marginTop: "40px" }}>Çoklu Girdi Alanı</h2>

//       <div style={{ marginBottom: "20px" }}>
//         <label style={{ display: "block", marginBottom: "10px" }}>
//           Değişim miktarını belirle:
//         </label>

//         {/* Sayı miktarını belirlediğimiz input */}
//         <input
//           type="number"
//           value={amaunt} // State ile bağlantılı
//           onChange={handleAmountChange} // Yazıldığında tetiklenir
//           style={{
//             padding: "10px",
//             fontSize: "18px",
//             width: "80px",
//             textAlign: "center",
//           }}
//         />
//       </div>

//       <div>
//         {/* DİKKAT: Burada senin yazdığın 'handleIncreaseVery' fonksiyonunu çağırdık */}
//         <button
//           onClick={handleIncreaseVery}
//           style={{ backgroundColor: "#e1f5fe", padding: "10px" }}
//         >
//           {amaunt} Artır (+)
//         </button>

//         {/* DİKKAT: Burada senin yazdığın 'handleDecreaseVery' fonksiyonunu çağırdık */}
//         <button
//           onClick={handleDecreaseVery}
//           style={{
//             backgroundColor: "#ffebee",
//             padding: "10px",
//             marginLeft: "10px",
//           }}
//         >
//           {amaunt} Azalt (-)
//         </button>
//       </div>
//     </div>
//   );
// }

//! mini app  odev di aşagısı
function App() {
  const [value, setValue] = useState("");
  const [textList, setTextList] = useState([]);

  const handle_Event_GetValue = (e) => {
    const value = e.target.value;
    setValue(value);
  };

  const handleResfleshValue = () => {
    setValue("");
  };

  const handleGetText = () => {
    if (value != "") {
      setTextList([...textList, value]);
      setValue("");
    }
  };
  const handleDeleteText = () => {
    setTextList([]);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h3>Girdi ile yazma ... </h3>
      <h1>{value}</h1>
      <input type="text" value={value} onChange={handle_Event_GetValue} />
      <br />
      <hr />
      <button onClick={handleResfleshValue}>yazıyı sıfırla </button>
      <button onClick={handleGetText}>veri kaydet</button>
      <button onClick={handleDeleteText}>kaydedilen veri sil</button>
      <br />
      <hr />
      <h1>{textList + " "}</h1>
    </div>
  );
}

// Component dışarı export edilir
export default App;
