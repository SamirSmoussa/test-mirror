import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-dga-tag',
  templateUrl: './dga-tag.component.html',
  styleUrls: ['./dga-tag.component.scss'],
  imports: [CommonModule],
})
export class DgaTagComponent {
  @Input() title = '';
  @Input() color = '';
  border = '';
  bgcolor = '';
  textcolor = '';


  constructor() { }

  ngOnInit(): void {

  }

  ngAfterViewInit(): void {
    this.border = 'border-[' + this.color + ']/30';
    this.bgcolor = 'bg-[' + this.color + ']/60';
    this.textcolor = 'text-[' + this.color + ']';

  }
}
