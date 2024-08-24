import { DummyService } from './../../_shared/_services/dummy.service';
import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-e-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './e-services.component.html',
  styleUrl: './e-services.component.scss'
})
export class EServicesComponent {
  en = $localize`:@@en:en`;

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
  serviceData:any;
  filterdService:any;
  selctedType = "All";
  searchQuery: string = '';

  constructor(@Inject(PLATFORM_ID) private platformId: Object, private eService:DummyService, private router:Router) {};

  ngOnInit(): void {
    this.loadInitialData();
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {}
  }

  loadInitialData(){
    this.eService.getEservice().subscribe((data:any)=>{
      this.serviceData = data;
      this.filterServiceData('All');
    });
  }

  filterServiceData(type: string){
    this.selctedType = type;
    this.filterdService = type === 'All' ? this.serviceData : this.serviceData.filter((service:any)=>service.serviceType === type);
  }

  navigateToServiceDetails(id:number){
    this.router.navigate(['/service-details/' + id]);
  }

  onSearch(event: Event){
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value.toLowerCase();
    if (this.searchQuery) {
      if(this.searchQuery !== 'all'){
        let filtered = this.serviceData.filter((service:any) => service.serviceType.toLowerCase().includes(this.searchQuery));
        this.filterdService = filtered;
      }else{
        this.filterdService = this.serviceData;
      }
    }else{
      this.filterdService = this.serviceData;
    }
  }
}
