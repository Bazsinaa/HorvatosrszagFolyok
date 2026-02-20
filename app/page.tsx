import Solution from "@/app/Solution";


export default function HomePage() {

  const s: Solution = new Solution("HR_rivers.txt")

  return (
    <div>
      <div>5. feladat: Tengerbe ömlő (torkolló) folyók száma: {s.seaRivers}</div>
      <div>6. feladat: Az "a" betűre végződő folyók átlagos hossza: {s.averageLenghtWithA}</div>
      <div>7. feladat: A leghosszabb (Horvátországban) folyó adatai: <br /> {s.longestInHRPrint}</div>
      <div>8. feladat: Statisztika <br />  {s.statPrint}</div>
      <div>9. feladat {s.riversToFile("HR_rivers2.txt")}</div>
    </div>
  );
}
