import River from "@/app/River";
import fs from "fs";
import { get } from "http";

export default class Solution{
    #rivers: River[] = []

    get seaRivers(): number{
        let counter: number = 0;
        for (const river of this.#rivers) {
            if (river.drainsInto.includes("Sea")) counter += 1;
        }
        return counter
    }

    get averageLenghtWithA(): number{
        let actTotalLenght: number = 0;
        let counter: number = 0;
        for (const river of this.#rivers) {
            if (river.name.endsWith("a")){
              actTotalLenght += river.totalLenght;  
              counter+= 1;
            }    
        }
        return Math.round((actTotalLenght / counter) * 100) / 100;
        //MIÉRT NAN?
    }

    get #longestInHR(): River{
        let actLongest: River = this.#rivers[0];
        for (const river of this.#rivers.slice(1)) {
            if (river.HRLenght > actLongest.HRLenght) actLongest = river;        
        }
        return actLongest;
    }

    get longestInHRPrint(): string{
        const longest: River = this.#longestInHR
        return `\n\tFolyó neve: ${longest.name}\n\tHossza Horvátországban: ${longest.HRLenght} Km\n\tTeljes hossza: ${longest.totalLenght} Km\n\tIde ömlik: ${longest.drainsInto}`
    }

    get #stat(): Map<string, number> {
        const stat: Map<string, number> = new Map<string, number>();
        for (const river of this.#rivers) {
            if (stat.has(river.drainsInto)){
                const oldValue: number = stat.get(river.drainsInto) as number;
                stat.set(river.drainsInto, oldValue + 1);
            } else {
                stat.set(river.drainsInto, 1);
            }
        }
        return stat
    }

    get statPrint(): string{
        let back: string = ""
        const stat: Map<string, number> = this.#stat
        for (const [key, value] of stat) {
            if (value > 3){
                back += `\n\t${key} - ${value} db`
            }
        }
        return back
    }


    constructor(source: string) {
    const lines: string[] = fs.readFileSync(source).toString().split("\n").slice(1);
    for (const line of lines) {
      const actLine = line.trim();
      if (actLine.length > 0) this.#rivers.push(new River(actLine));
        }
    }

    riversToFile(fileName: string): void{
        let ki: string = "name;length_in_hr;located_in_HR;drains_into"
        for (const river of this.#rivers) {
            ki += `\r\n${river.name};${river.HRLenght}Km;${river.locatedInHR}%;${river.drainsInto}`
        }
        fs.writeFileSync(fileName, ki)
  }
}