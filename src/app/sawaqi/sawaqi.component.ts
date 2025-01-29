// components/sawaqi.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SawaqiService } from '../_shared/_services/sawaqi.service';
import { DetailedResult, SawaqiResult } from '../_shared/_models/sawaqi.types';
// Update sawaqi.component.ts

@Component({
  selector: 'app-sawaqi',
  standalone: true,
  imports: [CommonModule],
  template: `
      <div class="container mx-auto p-4">
          <h1 class="text-2xl font-bold mb-4">SAWQI Calculator</h1>
          
          <div class="bg-white shadow rounded-lg p-6">
              <h2 class="text-xl mb-4">Detailed Calculations</h2>
              
              <table class="w-full mb-6">
                  <thead>
                      <tr>
                          <th class="text-left">Parameter</th>
                          <th class="text-right">Success Tests</th>
                          <th class="text-right">Weight (Wi)</th>
                          <th class="text-right">AAD</th>
                          <th class="text-right">Wr</th>
                          <th class="text-right">AAD×Wr</th>
                      </tr>
                  </thead>
                  <tbody>
                      <tr *ngFor="let calc of result.parameterCalculations">
                          <td>{{calc.parameter}}</td>
                          <td class="text-right">{{calc.successTests}}</td>
                          <td class="text-right">{{calc.weight}}</td>
                          <td class="text-right">{{calc.aad}}</td>
                          <td class="text-right">{{calc.wr}}</td>
                          <td class="text-right">{{calc.aadWr}}</td>
                      </tr>
                  </tbody>
              </table>

              <div class="border-t pt-4">
                  <p class="text-lg mb-2">A Value: {{result.A}}</p>
                  <p class="text-lg mb-2">D Value: {{result.D}}</p>
                  <p class="text-lg mb-2">Final Index: {{result.finalIndex}}</p>
                  <p class="text-lg font-bold">Quality: {{result.quality}}</p>
              </div>
          </div>
      </div>
  `
})
export class SawaqiComponent implements OnInit {
  result!: DetailedResult;

  constructor(private sawaqiService: SawaqiService) { }

  ngOnInit() {
    const seedData = this.sawaqiService.getSeedData();
    this.result = this.sawaqiService.calculateDetailedSawqi(seedData);
  }
}