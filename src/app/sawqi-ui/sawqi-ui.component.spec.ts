import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { SawqiUiComponent } from './sawqi-ui.component';
import { DgaToasterService } from '../_shared/_dga-toaster/services/dga-toaster.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { of } from 'rxjs';

describe('SawqiUiComponent', () => {
  let component: SawqiUiComponent;
  let fixture: ComponentFixture<SawqiUiComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        BrowserAnimationsModule,
        RouterModule
      ],
      providers: [
        FormBuilder,
        { provide: PLATFORM_ID, useValue: 'browser' },
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of({}),
            queryParamMap: of({}),
            snapshot: {
              paramMap: {
                get: () => null
              },
              queryParamMap: {
                get: () => null
              }
            }
          }
        }
      ],
      declarations: []
    }).compileComponents();

    fixture = TestBed.createComponent(SawqiUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  describe('processData function', () => {
    function createValidTestData() {
      return [
        ['Sl.No', 'pH', 'Temperature', 'Calcium as Ca', 'Alkalinity as CaCO₃', 'TDS', 'Chloride'],
        [1, 8.2, 25, 30, 80, 350, 150],
        [2, 8.3, 26, 32, 82, 360, 155]
      ];
    }

    it('should process valid data correctly', () => {
      spyOn(component, 'calculateAQI');
      const validData = createValidTestData();
      
      // Execute
      component['processData'](validData);
      
      // Verify
      expect(component.parametersLogic.length).toBeGreaterThan(0);
      expect(component.rowLength).toBe(2);
      expect(component.calculateAQI).toHaveBeenCalled();
    });
  });

  it('should set hasRequiredParams to true when all LSI required parameters are present', () => {
    // Setup
    spyOn(component, 'calculateAQI');
    spyOn(component, 'calculateLSI').and.returnValue(0.2);
    
    // Create test data with all the required parameters for LSI calculation
    const lsiCompleteData = [
      ['Sl.No', 'pH', 'Temperature', 'Calcium as Ca', 'Alkalinity as CaCO₃', 'TDS'],
      [1, 7.8, 25, 30, 80, 350],
      [2, 7.9, 26, 32, 82, 360]
    ];
    
    // Execute
    component['processData'](lsiCompleteData);
    
    // Verify
    expect(component.hasRequiredParams).toBe(true);
    expect(component.calculateLSI).toHaveBeenCalled();
    
    // The LSI column should be added to the data array
    // This implicitly means LSI calculations were performed
    const lsiParam = component.parametersLogic.find(param => param.name === 'LSI');
    expect(lsiParam).toBeDefined();
  });

  describe('DgaPageContainer integration', () => {
    it('should pass correct language property to page container', () => {
      // Set up the language property
      component.language = 'ar';
      fixture.detectChanges();
      
      // Find the page container component
      const pageContainerEl = fixture.nativeElement.querySelector('app-dga-page-container');
      const pageContainerComponent = fixture.debugElement.query(el => 
        el.name === 'app-dga-page-container'
      ).componentInstance;
      
      // Verify
      expect(pageContainerEl).toBeTruthy('Page container should be in the DOM');
      expect(pageContainerComponent.language).toBe('ar', 'Language property should be passed correctly');
    });
  
    it('should pass correct previousRoutes to page container', () => {
      // Set up previousRoutes according to the IPreviousRoutes interface
      const testRoutes = [
        { title: { en: 'Home', ar: 'الرئيسية' }, link: { path: '/home' } },
        { title: { en: 'Dashboard', ar: 'لوحة التحكم' } }
      ];
      component.previousRoutes = testRoutes;
      fixture.detectChanges();
      
      // Get the page container component
      const pageContainerComponent = fixture.debugElement.query(el => 
        el.name === 'app-dga-page-container'
      ).componentInstance;
      
      // Verify
      expect(pageContainerComponent.previousRoutes).toBe(testRoutes);
    });
  
    it('should set isBodyOverlapped to true for page container', () => {
      fixture.detectChanges();
      
      // Get the page container component
      const pageContainerComponent = fixture.debugElement.query(el => 
        el.name === 'app-dga-page-container'
      ).componentInstance;
      
      // Verify
      expect(pageContainerComponent.isBodyOverlapped).toBe(true);
    });
  
    it('should pass correct pageName to page container', () => {
      // The pageName is initialized in the component, so we can just check its value
      fixture.detectChanges();
      
      // Get the page container component
      const pageContainerComponent = fixture.debugElement.query(el => 
        el.name === 'app-dga-page-container'
      ).componentInstance;
      
      // Verify
      expect(pageContainerComponent.pageName).toEqual({
        en: 'Saudi Water Quality Index',
        ar: 'مؤشر جودة المياه السعودي'
      });
    });
  });
});