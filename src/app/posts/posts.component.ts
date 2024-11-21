import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../src/services/api.service';
import { OpenDataService2 } from '../_shared/_services/opendata2.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'app-posts',
  template: `
    <h1>Posts</h1>
    <ul *ngIf="posts">
      <li *ngFor="let post of posts">{{ post.title }}</li>
    </ul>
  `,
})
export class PostsComponent implements OnInit {
  posts: any;
  organizationData: any;
  error: string | null = null;
  constructor(
    private apiService: ApiService,
    private openDataService: OpenDataService2
  ) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.openDataService.getOrganizationData().subscribe(
      (data) => {
        console.log(data);
        this.organizationData = data;
        this.error = null;
      },
      (error) => {
        console.error('Error fetching data:', error);
        this.error =
          'Failed to load organization data. Please try again later.';
      }
    );
  }
}
