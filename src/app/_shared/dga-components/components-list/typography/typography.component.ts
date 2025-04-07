import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-typography',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './typography.component.html',
  styleUrls: ['./typography.component.scss'],
})
export class TypographyComponent {
  displayStyles = [
    { name: 'Display lg', class: 'text-display-lg', lineHeight: '3.75rem' },
    { name: 'Display md', class: 'text-display-md', lineHeight: '2.75rem' },
    { name: 'Display sm', class: 'text-display-sm', lineHeight: '2.375rem' },
    { name: 'Display xs', class: 'text-display-xs', lineHeight: '2rem' },
  ];

  textStyles = [
    { name: 'Text xl', class: 'text-xl' },
    { name: 'Text lg', class: 'text-lg' },
    { name: 'Text md', class: 'text-base' },
    { name: 'Text sm', class: 'text-sm' },
    { name: 'Text xs', class: 'text-xs' },
  ];

  fontWeights = ['font-normal', 'font-medium', 'font-semibold', 'font-bold'];

  additionalStyles = [
    { name: 'Italic', class: 'italic' },
    { name: 'Underline', class: 'underline' },
    { name: 'Strikethrough', class: 'line-through' },
    { name: 'Uppercase', class: 'uppercase' },
    { name: 'Lowercase', class: 'lowercase' },
    { name: 'Capitalize', class: 'capitalize' },
  ];
}
