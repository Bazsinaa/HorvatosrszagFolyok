export default class River{
    #name: string;
    #HRLenght: number;
    #totalLenght: number;
    #drainsInto: string;

    get name(): string{
        return this.#name
    }

    get HRLenght(): number{
        return this.#HRLenght
    }

    get totalLenght(): number{
        return this.#totalLenght
    }

    get drainsInto(): string{
        return this.#drainsInto
    } 

    get locatedInHR(): number{
        return Math.round(this.#HRLenght / this.#totalLenght * 100);
        //MIÉRT NAN?
    }

    constructor(line: string){
        const m: string[] = line.split(";")
        this.#name = m[0];
        this.#HRLenght = Number(m[1]);
        this.#totalLenght = Number(m[2]);
        this.#drainsInto = m[3]
    }
}