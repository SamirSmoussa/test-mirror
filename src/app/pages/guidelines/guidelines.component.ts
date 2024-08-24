import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { DummyService } from '../../_shared/_services/dummy.service';

@Component({
  selector: 'app-guidelines',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './guidelines.component.html',
  styleUrl: './guidelines.component.scss'
})
export class GuidelinesComponent {
  menuTab = [
    {
      title:'All',
      imagePath:"../../../assets/dashboard/menutab-icon/droplet.svg",
      alt:'All',
    },
    {
      title:"Business",
      imagePath:"../../../assets/dashboard/menutab-icon/building-bank.svg",
      alt:"Business",
    },
    {
      title:"Indivdalules",
      imagePath:"../../../assets/dashboard/menutab-icon/user.svg",
      alt:"Indivdalules",
    },
  ]
  guideLinesData:any;
  filterdGuideLines:any;
  selctedType = "All";
  searchQuery: string = '';

  constructor(private router:Router, private service:DummyService) {};

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData(){
    this.service.getGuidelinesData().subscribe((data:any)=>{
      this.guideLinesData = data;
      this.filterServiceData('All');
    });
  }

  filterServiceData(type: string){
    this.selctedType = type;
    this.filterdGuideLines = type === 'All' ? this.guideLinesData : this.guideLinesData.filter((data:any)=>data.type === type);
  }

  onSearch(event: Event){
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value.toLowerCase();
    if (this.searchQuery) {
      if(this.searchQuery !== 'all'){
        let filtered = this.guideLinesData.filter((service:any) => service.type.toLowerCase().includes(this.searchQuery));
        this.filterdGuideLines = filtered;
      }else{
        this.filterdGuideLines = this.guideLinesData;
      }
    }else{
      this.filterdGuideLines = this.guideLinesData;
    }
  }
}
