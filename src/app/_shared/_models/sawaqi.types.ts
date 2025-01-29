// models/sawaqi.types.ts
export interface Parameter {
    name: string;
    value: number[];  // Array of 31 values
    min: number;
    max: number;
    weight: number;
}

export interface SawaqiData {
    pH: Parameter;
    temperature: Parameter;
    tds: Parameter;
    chloride: Parameter;
    caH: Parameter;
    alkalinity: Parameter;
}

export interface SawaqiResult {
    A: number;
    D: number;
    finalIndex: number;
    quality: string;
}

// Add to sawaqi.types.ts
export interface DetailedCalculations {
    parameter: string;
    successTests: number;
    weight: number;
    aad: number;
    wr: number;
    aadWr: number;
}

export interface DetailedResult {
    parameterCalculations: DetailedCalculations[];
    A: number;
    D: number;
    finalIndex: number;
    quality: string;
}