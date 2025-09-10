import cliente from "./cliente.js";

export default class casa {
    private _cambio50: number = 0;
    private _cambio20: number = 0;
    private _cambio10: number = 0;

    private acB50: number = 0;
    private acB20: number = 0;
    private acB10: number = 0;
    private cntB100: number = 0;
    private acValor: number = 0;

    constructor(c50: number, c20: number, c10: number) {
        this._cambio50 = c50;
        this._cambio20 = c20;
        this._cambio10 = c10;
    }
    set cambio50(c50: number) {
        this._cambio50 = +c50;
    }
    get cambio50(): number {
        return this._cambio50;
    }
    set cambio20(c20: number) {
        this._cambio20 = +c20;
    }
    get cambio20(): number {
        return this._cambio20;
    }
    set cambio10(c10: number) {
        this._cambio10 = +c10;
    }
    get cambio10(): number {
        return this._cambio10;
    }

    procesarCliente(c: cliente): void {
        this.acValor += c.billete;
        this.acB50 += c.cantidad50;
        this.acB20 += c.cantidad20;
        this.acB10 += c.cantidad10;

        if(c.billete === 100)
            this.cntB100++;
    }
    cambio(): number {
        return this.acValor;
    }
    b100(): number {
        return this.cntB100;
    }
    b50(): number {
        return this.cambio50 - this.acB50;
    }
    b20(): number {
        return this._cambio20 - this.acB20;
    }
    b10(): number {
        return this.cambio10 - this.acB10;
    }
}