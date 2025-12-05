import { Component, signal } from '@angular/core';
import { Ip } from './service/ip';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('projet1');
  currentDateTime = signal(new Date());

  constructor(private ipService:Ip){
    this.getIP()
    this.startClock()
  }

  ipAddress: string = 'Inconnue IP';

  getIP()
  {
    this.ipService.getIPAddress().subscribe((res:any)=>{
      this.ipAddress=res.ip;
    });
  }

  startClock() {
    setInterval(() => {
      this.currentDateTime.set(new Date());
    }, 1000);
  }
}