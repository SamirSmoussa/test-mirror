import { Injectable } from '@angular/core';
import { DetailedResult, Parameter, SawaqiData, SawaqiResult } from '../_models/sawaqi.types';

@Injectable({
    providedIn: 'root'
})
export class SawaqiService {
    private standardData: SawaqiData = {
        pH: { name: 'pH', min: 6.5, max: 8.5, weight: 4, value: [] },
        temperature: { name: 'Temperature', min: 0, max: 40, weight: 4, value: [] },
        tds: { name: 'TDS', min: 100, max: 1000, weight: 5, value: [] },
        chloride: { name: 'Chloride', min: 0, max: 250, weight: 4, value: [] },
        caH: { name: 'CaH', min: 30, max: 50000, weight: 4, value: [] },
        alkalinity: { name: 'Alkalinity', min: 30, max: 50000, weight: 4, value: [] }
    };

    constructor() { }

    private calculateTestResult(value: number, min: number, max: number): number {
        return (value >= min && value <= max) ? 1 : 0;
    }

    // services/sawaqi.service.ts
    private calculateA(data: SawaqiData): number {
        const parameters = Object.values(data);
        const totalWeight = parameters.reduce((sum: number, p) => sum + p.weight, 0);

        const successRates = parameters.map(param => {
            const successTests = param.value.reduce((sum: number, v: number) =>
                sum + this.calculateTestResult(v, param.min, param.max), 0);
            return (successTests * param.weight * 100) / param.value.length;
        });

        return successRates.reduce((sum: number, rate) => sum + rate, 0) / totalWeight;
    }

    private calculateAAD(values: number[], vnValues: number[]): number {
        let sumDeviations = 0;

        for (let i = 0; i < values.length; i++) {
            const value = values[i];
            const vn = vnValues[i];

            // Check if vn is not exactly 0 (using very small epsilon)
            if (Math.abs(vn) > 1e-10) {  // Check if not zero
                const deviation = Math.abs(value - vn) / vn;
                console.log(`Value: ${value}, VN: ${vn}, Deviation: ${deviation}`);
                sumDeviations += deviation;
            }
        }

        const aad = sumDeviations / 31;
        console.log('Final AAD:', aad);
        return aad;
    }

    private calculateVn(value: number, testResult: number, min: number, max: number): number {
        if (testResult === 0) { // If test failed
            return value < min ? min : max;
        }
        return 0; // If test passed, return 0
    }

    private calculateD(data: SawaqiData): number {
        const parameters = Object.values(data);
        const totalWeight = parameters.reduce((sum: number, p) => sum + p.weight, 0);
        const weightRatios = parameters.map(p => p.weight / totalWeight);

        const aadValues = parameters.map(param => {
            const testResults = param.value.map((v: number) =>
                this.calculateTestResult(v, param.min, param.max)
            );

            const vnValues = param.value.map((v: number, i: number) =>
                this.calculateVn(v, testResults[i], param.min, param.max)
            );

            return this.calculateAAD(param.value, vnValues);
        });

        return aadValues.reduce((sum: number, aad, i) => sum + (aad * weightRatios[i]), 0) * 100;
    }

    calculateSawqi(data: SawaqiData): SawaqiResult {
        const A = this.calculateA(data);
        const D = this.calculateD(data);
        const finalIndex = A - D;

        return {
            A,
            D,
            finalIndex,
            quality: this.getQualityRating(finalIndex)
        };
    }

    private getQualityRating(index: number): string {
        if (index >= 95) return 'High Quality';
        if (index >= 85) return 'Very Good';
        if (index >= 75) return 'Medium Quality';
        if (index >= 65) return 'Low Quality';
        return 'Poor';
    }

    getSeedData(): SawaqiData {
        return {
            pH: {
                ...this.standardData.pH,
                value: [8.47, 8.45, 8.43, 8.45, 8.42, 8.46, 8.4, 8.39, 8.39, 8.43,
                    8.42, 8.44, 8.45, 8.47, 8.45, 8.41, 8.41, 8.42, 8.28, 8.45,
                    8.4, 8.45, 8.4, 8.41, 8.41, 8.41, 8.43, 8.41, 8.39, 8.42, 8.41]
            },
            temperature: {
                ...this.standardData.temperature,
                value: [39.5, 40, 40, 39.9, 40, 39.1, 39.9, 39.9, 39.9, 37.1,
                    37.5, 38.5, 36.3, 35.6, 36.5, 36.5, 36.5, 35.2, 35.2, 35.7,
                    35.5, 35.3, 35.7, 35.7, 35.5, 35.5, 35.4, 35.6, 35.2, 34.6, 35.1]
            },
            tds: {
                ...this.standardData.tds,
                value: [
                    107, 105, 118, 105, 116, 1580, 1050, 1120, 116, 116,
                    137, 117.5, 121.6, 130.5, 129, 135, 111.5, 111.5, 114, 122.4,
                    118.6, 121.1, 118, 112, 103, 107, 107.5, 118.3, 103, 107.1,
                    105.6
                ]
            },
            chloride: {
                ...this.standardData.chloride,
                value: [43, 43, 43, 43, 43, 300, 280, 340, 44, 42,
                    45, 54, 52, 49, 48, 48, 48, 45, 45, 45,
                    44, 44, 45, 44, 45, 44, 46, 48, 39, 44, 43]
            },
            caH: {
                ...this.standardData.caH,
                value: [40, 40, 41, 40, 38, 40, 39, 40, 40, 41,
                    41, 41, 42, 41, 42, 39, 39, 40, 40, 38,
                    38, 38, 39, 39, 40, 40, 40, 39, 41, 40, 40]
            },
            alkalinity: {
                ...this.standardData.alkalinity,
                value: [53, 53, 54, 52, 53, 42, 52, 52, 52, 53,
                    55, 51, 54, 53, 53, 51, 51, 48, 54, 54,
                    53, 52, 52, 50, 50, 48, 48, 51, 54, 51, 50]
            }
        };
    }

    // services/sawaqi.service.ts
    calculateDetailedSawqi(data: SawaqiData): DetailedResult {
        const parameters = Object.values(data);
        const totalWeight = parameters.reduce((sum: number, p) => sum + p.weight, 0);

        const detailedCalcs = parameters.map(param => {
            // Calculate success tests
            const successTests = param.value.reduce((sum: number, v: number) =>
                sum + this.calculateTestResult(v, param.min, param.max), 0);

            // Calculate AAD
            const testResults = param.value.map((v: number) =>
                this.calculateTestResult(v, param.min, param.max)
            );
            const vnValues = param.value.map((v: number, i: number) =>
                this.calculateVn(v, testResults[i], param.min, param.max)
            );
            const aad = this.calculateAAD(param.value, vnValues);

            // Calculate Wr
            const wr = param.weight / totalWeight;

            return {
                parameter: param.name,
                successTests,
                weight: param.weight,
                aad,
                wr,
                aadWr: aad * wr
            };
        });

        // Calculate A - Fixed the param reference error
        const A = detailedCalcs.reduce((sum: number, calc) =>
            sum + (calc.successTests * calc.weight * 100) / 31, 0) / totalWeight;

        // Calculate D
        const D = detailedCalcs.reduce((sum: number, calc) =>
            sum + calc.aadWr, 0) * 100;

        return {
            parameterCalculations: detailedCalcs,
            A,
            D,
            finalIndex: A - D,
            quality: this.getQualityRating(A - D)
        };
    }
}