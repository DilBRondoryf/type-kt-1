class Visa {
    private _country: string;
    private _isValid: boolean;
    private _year: number;

    get Country(): string {
        return this._country;
    }

    get IsValid(): boolean {
        return this._isValid;
    }

    get Year(): number {
        return this._year;
    }

    constructor() {
        const countries = ["Арстоцка", "Колечия", "Орбистан"];
        this._country = countries[Math.floor(Math.random() * countries.length)];
        
        this._isValid = Math.random() > 0.5;
        
        this._year = Math.floor(Math.random() * (2050 - 2000 + 1)) + 2000;
    }

    ShowInfo(): void {
        console.log(`=== Информация о визе ===`);
        console.log(`Страна: ${this._country}`);
        console.log(`Подлинная: ${this._isValid ? "Да" : "Нет (подделка)"}`);
        console.log(`Год выдачи: ${this._year}`);
        console.log(`========================\n`);
    }
}

class BorderGuard {
    CheckVisa(visa: Visa): string {
        if (visa.Country !== "Арстоцка" && visa.Country !== "Орбистан") {
            return "Враждебная страна";
        }

        if (!visa.IsValid) {
            return "ПОДДЕЛКА!";
        }

        const currentYear = new Date().getFullYear();
        const visaLifetime = 5;
        
        if (visa.Year + visaLifetime < currentYear) {
            return "Некорректный год выпуска (виза просрочена)";
        }
        
        if (visa.Year > currentYear) {
            return "Некорректный год выпуска (виза из будущего)";
        }

        return "Въезд разрешен";
    }
}

function Main(): void {
    console.log("=== ПРОВЕРКА ВИЗ НА ГРАНИЦЕ ===\n");
    
    const visas: Visa[] = [];
    const visaCount = 5;
    
    for (let i = 0; i < visaCount; i++) {
        visas.push(new Visa());
    }
    
    const borderGuard = new BorderGuard();
    
    visas.forEach((visa, index) => {
        console.log(`Визa #${index + 1}:`);
        visa.ShowInfo();
        
        const result = borderGuard.CheckVisa(visa);
        console.log(`Результат проверки: ${result}`);
        console.log("=".repeat(40) + "\n");
    });
}

Main();