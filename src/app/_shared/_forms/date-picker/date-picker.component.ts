// date-picker.component.ts
import { Component, forwardRef, Input, OnInit, ElementRef, HostListener, Self, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  NgControl,
  FormControl,
  ReactiveFormsModule,
  Validators,
  ValidationErrors,
  ValidatorFn,
  AbstractControl,
} from '@angular/forms';
type CalendarViewMode = 'day' | 'month' | 'year';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.scss'],

})
export class DatePickerComponent implements OnInit, ControlValueAccessor {
  @Input() label: string = '';
  @Input() placeholder: string = 'يوم / شهر / سنة';
  @Input() isRequired: boolean = false;
  @Input() isRtl: boolean = true;
  @Input() minDate: Date | null = null;
  @Input() maxDate: Date | null = null;
  @Input() isCurrent: boolean = false;
  @Input() noFuture: boolean = false;
  // @Input() control: AbstractControl | null = null;

  // Calendar state
  selectedDate: Date | null = null;
  displayedMonth: Date = new Date();
  calendarVisible: boolean = false;
  displayValue: string = '';
  viewMode: CalendarViewMode = 'day';
  isInvalid: boolean = false;

  today = new Date();
  // Year view state
  yearRangeStart: number = 2020;
  yearsList: number[] = [];

  // Day names
  weekdays: string[] = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  weekdaysAr: string[] = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
  calendarDays: Date[] = [];

  onChange: any = () => { };
  onTouch: any = () => { };


  en = $localize`:@@en:en`;

  constructor(@Self() public ngControl: NgControl, private cdr: ChangeDetectorRef, private elementRef: ElementRef) {
    this.ngControl.valueAccessor = this;
    this.isRtl = this.en === 'en' ? false : true;

    this.placeholder = this.en === 'en' ? 'Day / Month / Year' : 'يوم / شهر / سنة';

  }

  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    // Close calendar when clicking outside
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside && this.calendarVisible) {
      this.calendarVisible = false;
    }
  }

  get control(): FormControl {
    return this.ngControl.control as FormControl;
  }

  ngOnInit(): void {
    this.generateCalendarDays();
    this.generateYearsList();

    this.updateValidators();

    // If isCurrent is true, set date range to current year and next year
    if (this.isCurrent) {
      const today = new Date();
      const currentYear = today.getFullYear();

      // Start from January 1st of current year
      this.minDate = new Date(currentYear, 0, 1);

      // End at December 31st of next year
      this.maxDate = new Date(currentYear + 1, 11, 31, 23, 59, 59, 999);
    }

    // If noFuture is true, set maxDate to today
    if (this.noFuture && !this.maxDate) {
      const today = new Date();
      today.setHours(23, 59, 59, 999);
      this.maxDate = today;
    }
  }

  writeValue(value: Date | null): void {
    if (value) {
      this.selectedDate = new Date(value);
      this.displayedMonth = new Date(this.selectedDate);
      this.updateDisplayValue();

      // Update year range to include the selected year
      this.updateYearRangeForYear(this.selectedDate.getFullYear());
    } else {
      this.selectedDate = null;
      this.displayValue = '';
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  // Toggle calendar visibility
  toggleCalendar(): void {
    this.calendarVisible = !this.calendarVisible;
    if (this.calendarVisible) {
      this.viewMode = 'day';

      // If isCurrent is true, ensure we're in current or next year
      if (this.isCurrent) {
        const today = new Date();
        const currentYear = today.getFullYear();
        const nextYear = currentYear + 1;

        // If displayed year is not current or next year, set to current year
        if (this.displayedMonth.getFullYear() < currentYear ||
          this.displayedMonth.getFullYear() > nextYear) {
          this.displayedMonth = new Date(currentYear, this.displayedMonth.getMonth(), 1);
        }
      }

      this.generateCalendarDays();

      if (this.selectedDate) {
        this.displayedMonth = new Date(this.selectedDate);
        this.updateYearRangeForYear(this.displayedMonth.getFullYear());
      } else {
        const today = new Date();
        this.updateYearRangeForYear(today.getFullYear());
      }

      this.generateYearsList();
    }
    this.onTouch();
  }

  // Switch to day selection view
  switchToDayView(): void {
    this.viewMode = 'day';
    this.generateCalendarDays();
  }

  // Switch to month selection view
  switchToMonthView(): void {
    this.viewMode = 'month';
  }

  // Switch to year selection view
  switchToYearView(): void {
    this.viewMode = 'year';
    this.updateYearRangeForYear(this.displayedMonth.getFullYear());
    this.generateYearsList();
  }

  // Generate list of years for the year selector
  generateYearsList(): void {
    this.yearsList = [];
    const currentYear = new Date().getFullYear();
    const nextYear = currentYear + 1;

    if (this.isCurrent) {
      // If isCurrent is true, only show current year and next year
      this.yearsList = [currentYear, nextYear];
    } else {
      // Original behavior with potential upper limit
      for (let i = 0; i < 12; i++) {
        const year = this.yearRangeStart + i;
        if (!this.noFuture || year <= currentYear) {
          this.yearsList.push(year);
        }
      }
    }
  }

  // Update the year range to include the given year
  updateYearRangeForYear(year: number): void {
    if (this.isCurrent) {
      // If isCurrent is true, keep the year range at the current year
      const currentYear = new Date().getFullYear();
      this.yearRangeStart = currentYear;
    } else {
      this.yearRangeStart = Math.floor(year / 12) * 12;
    }
    this.generateYearsList();
  }

  // Navigate to previous year range in year view
  prevYearRange(): void {
    if (this.isCurrent) return; // Prevent navigation if isCurrent is true
    this.yearRangeStart -= 12;
    this.generateYearsList();
  }

  // Navigate to next year range in year view
  nextYearRange(): void {
    if (this.isCurrent) return; // Prevent navigation if isCurrent is true

    const currentYear = new Date().getFullYear();
    if (this.noFuture && this.yearRangeStart + 12 > currentYear) {
      // Don't exceed current year if noFuture is true
      return;
    }

    this.yearRangeStart += 12;
    this.generateYearsList();
  }

  // Navigate to previous year in month view
  prevYear(): void {
    if (this.isCurrent) {
      const today = new Date();
      const currentYear = today.getFullYear();
      const nextYear = currentYear + 1;

      // Only allow navigation to previous year if we're in next year
      // and only if current year is within allowed range
      if (this.displayedMonth.getFullYear() === nextYear) {
        this.displayedMonth = new Date(currentYear, this.displayedMonth.getMonth(), 1);
        this.generateCalendarDays();
      }
      return;
    }

    // Original behavior for non-isCurrent mode
    this.displayedMonth = new Date(
      this.displayedMonth.getFullYear() - 1,
      this.displayedMonth.getMonth(),
      1
    );
    this.generateCalendarDays();
  }

  // Navigate to next year in month view
  nextYear(): void {
    if (this.isCurrent) {
      const today = new Date();
      const currentYear = today.getFullYear();
      const nextYear = currentYear + 1;

      // Only allow navigation to next year if we're in current year
      // and only if next year is within allowed range
      if (this.displayedMonth.getFullYear() === currentYear) {
        this.displayedMonth = new Date(nextYear, this.displayedMonth.getMonth(), 1);
        this.generateCalendarDays();
      }
      return;
    }

    // Original behavior for non-isCurrent mode
    const currentYear = new Date().getFullYear();
    if (this.noFuture && this.displayedMonth.getFullYear() + 1 > currentYear) {
      // Don't exceed current year if noFuture is true
      return;
    }

    this.displayedMonth = new Date(
      this.displayedMonth.getFullYear() + 1,
      this.displayedMonth.getMonth(),
      1
    );
    this.generateCalendarDays();
  }

  // Select a year from year view
  selectYear(year: number): void {
    this.displayedMonth = new Date(
      year,
      this.displayedMonth.getMonth(),
      1
    );
    this.switchToMonthView();
  }

  // Select a month from month view
  selectMonth(month: number): void {
    this.displayedMonth = new Date(
      this.displayedMonth.getFullYear(),
      month,
      1
    );
    this.switchToDayView();
  }

  // Generate the calendar days for the current month
  generateCalendarDays(): void {
    const year = this.displayedMonth.getFullYear();
    const month = this.displayedMonth.getMonth();

    // First day of the month
    const firstDay = new Date(year, month, 1);
    // Last day of the month
    const lastDay = new Date(year, month + 1, 0);

    // Get the day of week for the first day (0-6, where 0 is Sunday)
    const firstDayOfWeek = firstDay.getDay();

    // Array to hold all the days we need to display
    const daysArray: Date[] = [];

    // Add days from previous month to fill the first week
    for (let i = 0; i < firstDayOfWeek; i++) {
      const prevDate = new Date(year, month, -i);
      daysArray.unshift(prevDate);
    }

    // Add days from the current month
    for (let i = 1; i <= lastDay.getDate(); i++) {
      daysArray.push(new Date(year, month, i));
    }

    // Add days from next month to complete the grid
    const remainingDays = 42 - daysArray.length; // 6 rows x 7 columns = 42 cells
    for (let i = 1; i <= remainingDays; i++) {
      daysArray.push(new Date(year, month + 1, i));
    }

    this.calendarDays = daysArray;
  }

  // Navigate to the previous month
  prevMonth(): void {
    // If isCurrent is true, only limit to minimum date
    if (this.isCurrent && this.minDate) {
      const nextMonth = new Date(
        this.displayedMonth.getFullYear(),
        this.displayedMonth.getMonth() - 1,
        1
      );

      // If previous month is before minDate, don't navigate
      if (nextMonth < this.minDate) {
        return;
      }
    }

    this.displayedMonth = new Date(
      this.displayedMonth.getFullYear(),
      this.displayedMonth.getMonth() - 1,
      1
    );
    this.generateCalendarDays();
  }

  // Navigate to the next month
  nextMonth(): void {
    // If isCurrent is true, only limit to maximum date
    if (this.isCurrent && this.maxDate) {
      const nextMonth = new Date(
        this.displayedMonth.getFullYear(),
        this.displayedMonth.getMonth() + 1,
        1
      );

      // If next month is after maxDate, don't navigate
      if (nextMonth.getFullYear() > this.maxDate.getFullYear() ||
        (nextMonth.getFullYear() === this.maxDate.getFullYear() &&
          nextMonth.getMonth() > this.maxDate.getMonth())) {
        return;
      }
    }

    if (this.noFuture) {
      const nextMonth = new Date(
        this.displayedMonth.getFullYear(),
        this.displayedMonth.getMonth() + 1,
        1
      );

      // Check if the next month is in the future
      if (nextMonth > this.today) {
        return; // Don't navigate if it's in the future
      }
    }

    this.displayedMonth = new Date(
      this.displayedMonth.getFullYear(),
      this.displayedMonth.getMonth() + 1,
      1
    );
    this.generateCalendarDays();
  }

  // Select today's date
  selectToday(): void {
    const today = new Date();
    if (!this.isDisabled(today)) {
      this.selectDate(today);
    }
  }

  // Select a date from the calendar
  selectDate(date: Date): void {
    if (this.isDisabled(date)) return;

    // Create a new date with the selected date components but with noon time
    // to avoid timezone issues
    const selectedYear = date.getFullYear();
    const selectedMonth = date.getMonth();
    const selectedDay = date.getDate();

    // Create date with noon time to avoid timezone boundary issues
    this.selectedDate = new Date(selectedYear, selectedMonth, selectedDay, 12, 0, 0);

    this.updateDisplayValue();
    this.onChange(this.selectedDate);
    this.onTouch();
    this.calendarVisible = false;
  }

  // Update the display value based on the selected date
  updateDisplayValue(): void {
    if (!this.selectedDate) {
      this.displayValue = '';
      return;
    }

    const day = this.selectedDate.getDate().toString().padStart(2, '0');
    const month = (this.selectedDate.getMonth() + 1).toString().padStart(2, '0');
    const year = this.selectedDate.getFullYear();

    // Format as day / month / year for Arabic display
    this.displayValue = `${day} / ${month} / ${year}`;
  }

  // Check if a date is the currently selected date
  isSelectedDate(date: Date): boolean {
    if (!this.selectedDate) return false;
    return (
      date.getDate() === this.selectedDate.getDate() &&
      date.getMonth() === this.selectedDate.getMonth() &&
      date.getFullYear() === this.selectedDate.getFullYear()
    );
  }

  // Check if a date is in the current month
  isCurrentMonth(date: Date): boolean {
    return date.getMonth() === this.displayedMonth.getMonth();
  }

  // Check if a date is today
  isToday(date: Date): boolean {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }

  // Check if a date is disabled (outside min/max range)
  isDisabled(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Start of today
    const currentYear = today.getFullYear();
    const nextYear = currentYear + 1;

    // Check regular min/max date constraints
    if (this.minDate && date < this.minDate) return true;
    if (this.maxDate && date > this.maxDate) return true;

    // If isCurrent is true, disable dates before today and after end of next year
    if (this.isCurrent) {
      // Disable dates before today
      if (date < today) return true;

      // Disable dates after next year
      if (date.getFullYear() > nextYear) return true;
    }

    // If noFuture is true, disable future dates
    if (this.noFuture) {
      // Set today to end of day to include today
      const todayEnd = new Date(today);
      todayEnd.setHours(23, 59, 59, 999);
      if (date > todayEnd) return true;
    }

    return false;
  }

  // Get month name in English
  getMonthName(month: number): string {
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return monthNames[month];
  }

  // Get short month name in English
  getMonthShortName(month: number): string {
    const monthNames = [
      'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
      'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
    ];
    return monthNames[month];
  }

  // Get month name in Arabic
  getMonthNameAr(month: number): string {
    const monthNamesAr = [
      'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
      'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
    ];
    return monthNamesAr[month];
  }

  // Get short month name in Arabic
  getMonthShortNameAr(month: number): string {
    const monthNamesAr = [
      'ينا', 'فبر', 'مار', 'أبر', 'مايو', 'يون',
      'يول', 'أغس', 'سبت', 'أكت', 'نوف', 'ديس'
    ];
    return monthNamesAr[month];
  }

  // Get weekday names based on language
  get displayWeekdays(): string[] {
    return this.isRtl ? this.weekdaysAr : this.weekdays;
  }

  // Get current month name based on language
  get currentMonthName(): string {
    return this.isRtl
      ? this.getMonthNameAr(this.displayedMonth.getMonth())
      : this.getMonthName(this.displayedMonth.getMonth());
  }


  private updateValidators(): void {
    const validators = this.control.validator ? [this.control.validator] : [];

    this.control.setValidators(validators);
    this.control.updateValueAndValidity({ emitEvent: false });
    this.cdr.detectChanges(); // Force change detection
  }
}