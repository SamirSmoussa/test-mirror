import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { register } from 'swiper/element/bundle';

register();

@Component({
  selector: 'app-vision-v2',
  templateUrl: './vision-v2.component.html',
  styleUrls: ['./vision-v2.component.scss'],
  standalone: true,
  imports: [CommonModule, RouterModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})

export class VisionV2Component implements OnInit, AfterViewInit  {
    
    en = $localize`:@@en:en`;
    vision: string = this.en == 'en' ? 'Water security for countries is one of the most important issues addressed by various policies to protect and preserve it from future challenges due to changes in our world today. The government of the Custodian of the Two Holy Mosques - may Allah protect and preserve him - has given full attention and care to the water security of the Kingdom through Saudi Vision 2030, which is an integral part of its overall security. This is achieved by setting indicators and targets within suitable mechanisms to ensure the protection and sustainability of water resources, ensuring their suitability for drinking for future generations. Hence, the leading role of the authority for the Kingdom water security comes through its regulatory oversight, sustainable water management, improving service quality, enhancing capabilities and economic growth, innovation and technology, and environmental protection, while maintaining our commitment to phased responsibilities during the transformation phase.' : 'يعد الأمن المائي للدول من أهم ما تعمل عليه السياسات المتنوعة للاعتناء به وصونه من أي تحديات مستقبلية نتيجة المتغيرات في عالمنا اليوم؛ وقد أولت حكومة خادم الحرمين الشريفين - حفظه الله ورعاه - عبر رؤية ً السعودية 2030 كامل الرعاية والاهتمام لأمن المملكة المائي، والذي يعتبر جزءا لا يتجزأ من أمنها ككل؛ وذلك عبر وضع المؤشرات والمستهدفات ضمن آليات ملائمة لها؛ لتحقيق كل ما يضمن حماية الموارد المائية واستدامتها، وضمان صالحيتها للشرب للأجيال القادمة، ومن هنا جاء دور الهيئة الريادي لأمن المملكة  في واجبها الذي تقوم به من خلال الرقابة التنظيمية والإشراف، وإدارة المياه المستدامة، وتحسين جودة الخدمات، وتعزيز القدرات والنمو الاقتصادي، والابتكار والتكنولوجيا، وحماية البيئة مع الحفاظ على التزامنا بالمسؤوليات المرحلية خلال مرحلة التحول.'

    @ViewChild('swiperRef') swiper!: any;
    currentSlideIndex = 1;
    totalSlides: number = 0;

    ngOnInit(): void {
        this.totalSlides = this.cards.length;
        this.updateProgressBar();
    }

    ngAfterViewInit(): void {
        this.swiper.nativeElement?.initialize();
    }

    swiperId: number = 2;

    scrollLeft() {
        // if (this.currentSlideIndex > 0) {
        //     this.currentSlideIndex--;
        //     this.swiper.nativeElement?.swiper.slideNext();
        //     this.updateProgressBar();
        // }

        this.swiper.nativeElement?.swiper.slideNext();
    }

    scrollRight() {
        // if (this.currentSlideIndex < this.totalSlides) {
        //     this.currentSlideIndex++;
        //     this.swiper.nativeElement?.swiper.slidePrev();
        //     this.updateProgressBar();
        // }

        this.swiper.nativeElement?.swiper.slidePrev();
    }

    updateProgressBar() {
        //const progressBar: any = document.getElementById('progress-bar');
        //const progressPercentage = ((this.currentSlideIndex) / this.totalSlides) * 100;
        // progressBar.style.width = `${progressPercentage}%`;
        //progressBar.style.width = 100/this.totalSlides + '%';
      }

    cards: any[] = [
        {
            image: '../../assets/images/vision/2.jpg',
            title: 'The Board of Directors of the Saudi Water Authority holds its first meeting, chaired by His Excellency the Minister of Environment, Water and Agriculture',
            titleAr: 'برنامج التحول الوطني',
            descriptionAr: 'تحقيق الاستدامة البيئية والمائية بمراقبة تطبيق معايير الاستدامة البيئية والحوكمة في قطاع المياه',
            descriptionEn: 'Achieving environmental and water sustainability by monitoring the application of environmental sustainability and governance standards in the water sector'
        },
        {
            image: '../../assets/images/vision/2.jpg',
            title: 'Human Capacity Development Program',
            titleAr: 'برنامج تنمية القدرات البشرية'
        },
        {
            image: '../../assets/images/vision/3.jpeg',
            title: 'National Industry Development and Logistics Program',
            titleAr: 'برنامج تطوير الصناعة الوطنية والخدمات اللوجستية'
        },
        {
            image: '../../assets/images/vision/4.jpeg',
            title: 'Financial Sustainability Program',
            titleAr: 'برنامج الاستدامة المالية'
        }
    ];

}
