// This file defines shared TypeScript types used throughout the application.

export interface LotteryGame {
    id: string;
    name: string;
    numbersToPick: number;
    maxNumber: number;
    specialNumbers?: {
        name: string;
        count: number;
        max: number;
    };
    addOn?: {
        id: string;
        name: string;
        numbersToPick: number;
        maxNumber: number;
    };
    displayType: 'balls' | 'ticket';
    urlSlug: string;
    // Juegos que SOLO muestran resultados (Quiniela, Quinigol, Lototurf,
    // Quíntuple): aparecen en el Historial pero no en el Comprobador.
    resultsOnly?: boolean;
}

// Un partido de una apuesta deportiva (Quiniela / Quinigol).
export interface MatchResult {
    local: string;
    visitante: string;
    marcador: string;
    signo: string;
}

export interface PrizeTier {
    category: string;
    winners: string | number;
    prize: string | number;
}

export interface LotteryResult {
    date: string;
    jackpot: string | number | null;
    nextJackpot?: string;
    mainNumbers: (string | number)[];
    specialNumbers?: (string | number)[] | string | number;
    prizeLocation?: string;
    prizeTiers?: PrizeTier[];
    // Juegos "solo resultados":
    jornada?: string | null;        // jornada deportiva (Quiniela / Quinigol)
    combinacion?: string;           // combinación en bruto
    extraInfo?: string;             // p. ej. "Caballo ganador: 10 · Reintegro: 5"
    matches?: MatchResult[];        // partidos (Quiniela / Quinigol)
}

export interface FeaturedResult {
    gameId: string;
    gameName: string;
    date: string;
    jackpot: string | number;
    mainNumbers: (string | number)[];
    specialNumbers?: (string | number)[];
}

export interface WeeklyTickerResult {
    gameName: string;
    numbers: string;
    date: string;
}

export interface CheckResult {
    isWinner: boolean;
    prizeAmount: string; // Keep as string for "Pendiente de Escrutinio" etc.
    winningNumbers: {
        main: (string | number)[];
        special?: (string | number)[];
    };
    matchedNumbers: {
        main: (string | number)[];
        special?: (string | number)[];
    };
    message: string;
    prizeTiers?: PrizeTier[];
    drawDate?: string;
}
