import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class HamsAIChatBotServiceService {
  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {}

  loadScript(lang: string = 'ar') {
    if (isPlatformBrowser(this.platformId)) {
      const script = this.document.createElement('script');
      script.type = 'text/javascript';
      //old script (widget.js) provided by hams ai team
      // script.innerHTML = lang === 'ar' 
      // ? `
      //   (function(d){
      //     function load(){
      //       var s=d.createElement('script');
      //       s.src='https://storage.googleapis.com/hams-chatbot/widget.js';
      //       s.async=true;
      //       s.onload=()=>setTimeout(()=>window.HamsWidget?.load({
      //         agentId:'aea25a1d-d21c-475f-a0fc-21b168be26ff',
      //         environment:'production',
      //         show_powered_by: false
      //       }),100);
      //       d.head.appendChild(s);
      //     }
      //     d.readyState==='loading'?d.addEventListener('DOMContentLoaded',load):load();
      //   })(document)
      // `
      // : 
      
      // `(function(d){
      //   function load(){
      //     var s=d.createElement('script');
      //     s.src='https://storage.googleapis.com/hams-chatbot/widget.js';
      //     s.async=true;
      //     s.onload=()=>setTimeout(()=>window.HamsWidget?.load({
      //       agentId:'623b2eeb-6246-4144-b2aa-5c769e8e2d57',
      //       environment:'production',
      //       show_powered_by: false
      //     }),100);
      //     d.head.appendChild(s);
      //   }
      //   d.readyState==='loading'?d.addEventListener('DOMContentLoaded',load):load();
      // })(document)`;

      //new script (widget_V2.js) provide by hams ai team
      script.innerHTML = lang === 'ar' 
      ? `
        (function(d){
          function load(){
            var s=d.createElement('script');
            s.src='https://storage.googleapis.com/hams-chatbot/widget_v2.js';
            s.async=true;
            s.onload=()=>setTimeout(()=>window.HamsWidget?.load({
              agentId:'18e35b55-885f-4fa2-bac2-2f8ec45ba868',
              environment:'production',
              publicKey:'pk_A6j_KmQ8p1_kKtIh8WXNzZ4ZAbqxuPCgH2xgsEQJnJU'
            }),100);
            d.head.appendChild(s);
          }
          d.readyState==='loading'?d.addEventListener('DOMContentLoaded',load):load();
        })(document)
      `
      : 
      
      `(function(d){
          function load(){
            var s=d.createElement('script');
            s.src='https://storage.googleapis.com/hams-chatbot/widget_v2.js';
            s.async=true;
            s.onload=()=>setTimeout(()=>window.HamsWidget?.load({
              agentId:'ebef8147-7a18-4eb9-a7ce-f26fce904c44',
              environment:'production',
              publicKey:'pk_A6j_KmQ8p1_kKtIh8WXNzZ4ZAbqxuPCgH2xgsEQJnJU'
            }),100);
            d.head.appendChild(s);
          }
          d.readyState==='loading'?d.addEventListener('DOMContentLoaded',load):load();
        })(document)`;
      this.document.body.appendChild(script);
    }
  }
}

